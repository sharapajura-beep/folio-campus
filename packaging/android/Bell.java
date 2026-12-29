package app.vercel.foliocampus;

import android.app.*;
import android.content.*;
import android.os.Build;
import org.json.*;

/** Reminders before a class. The page hands over a list, and the phone rings by itself: with Folio closed and without a connection. */
public final class Bell extends BroadcastReceiver {
    static final String CHANNEL="lessons";
    private static SharedPreferences store(Context c){return c.getSharedPreferences("bells",Context.MODE_PRIVATE);}
    private static JSONArray list(Context c){
        try{return new JSONArray(store(c).getString("list","[]"));}catch(JSONException e){return new JSONArray();}
    }
    /** Every item is [when to ring, when the class begins, title, "In {n} min", hour and room], in the order of time. */
    static boolean save(Context c,String text){
        try{
            JSONArray list=new JSONArray(text==null?"":text);
            if(list.length()>300)return false;
            for(int i=0;i<list.length();i++){
                JSONArray x=list.getJSONArray(i);
                if(x.length()!=5||x.getLong(0)<=0||x.getLong(1)<x.getLong(0))return false;
                for(int n=2;n<5;n++)if(x.getString(n).length()>500)return false;
            }
            store(c).edit().putString("list",list.toString()).apply();
        }catch(JSONException e){return false;}
        order(c);
        return true;
    }
    /** The name stands in the settings of the phone, where reminders can be silenced. */
    static void channel(Context c,String name){
        if(Build.VERSION.SDK_INT>=26)c.getSystemService(NotificationManager.class).createNotificationChannel(new NotificationChannel(CHANNEL,name,NotificationManager.IMPORTANCE_HIGH));
    }
    /** Only the nearest reminder waits in the system. When it rings, it orders the next one. */
    static void order(Context c){
        AlarmManager alarms=(AlarmManager)c.getSystemService(Context.ALARM_SERVICE);
        PendingIntent ring=PendingIntent.getBroadcast(c,0,new Intent(c,Bell.class),PendingIntent.FLAG_UPDATE_CURRENT|PendingIntent.FLAG_IMMUTABLE);
        JSONArray next=list(c).optJSONArray(0);
        if(next==null){alarms.cancel(ring);return;}
        long at=next.optLong(0);
        if(Build.VERSION.SDK_INT>=31&&!alarms.canScheduleExactAlarms())alarms.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP,at,ring);
        else alarms.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP,at,ring);
    }
    // Also after the phone was switched on or the app was updated: the system forgets its alarms then.
    @Override public void onReceive(Context c,Intent intent){
        long now=System.currentTimeMillis();
        JSONArray left=new JSONArray(),due=null,all=list(c);
        for(int i=0;i<all.length();i++){
            JSONArray x=all.optJSONArray(i);
            if(x.optLong(0)>now+1000)left.put(x);
            else if(x.optLong(1)>now)due=x;
        }
        store(c).edit().putString("list",left.toString()).apply();
        if(due!=null)show(c,due,now);
        order(c);
    }
    private static void show(Context c,JSONArray x,long now){
        long minutes=Math.max(1,Math.round((x.optLong(1)-now)/60000d));
        String text=x.optString(3).replace("{n}",Long.toString(minutes))+" · "+x.optString(4);
        Intent open=new Intent(c,CampusActivity.class).putExtra("lessons",true).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        Notification.Builder n=Build.VERSION.SDK_INT>=26?new Notification.Builder(c,CHANNEL):new Notification.Builder(c).setPriority(Notification.PRIORITY_HIGH).setDefaults(Notification.DEFAULT_ALL);
        n.setSmallIcon(R.drawable.bell).setColor(0xffbd1030).setContentTitle(x.optString(2)).setContentText(text)
            .setStyle(new Notification.BigTextStyle().bigText(text)).setCategory(Notification.CATEGORY_REMINDER).setAutoCancel(true)
            // When the class has begun, the reminder goes away.
            .setContentIntent(PendingIntent.getActivity(c,1,open,PendingIntent.FLAG_UPDATE_CURRENT|PendingIntent.FLAG_IMMUTABLE));
        if(Build.VERSION.SDK_INT>=26)n.setTimeoutAfter(x.optLong(1)-now);
        ((NotificationManager)c.getSystemService(Context.NOTIFICATION_SERVICE)).notify(1,n.build());
    }
}
