package app.vercel.foliocampus;

import android.app.*;
import android.content.*;
import android.content.pm.PackageManager;
import android.graphics.*;
import android.net.Uri;
import android.os.Bundle;
import android.view.*;
import android.webkit.*;
import android.widget.*;
import java.io.*;
import java.net.*;
import java.nio.charset.StandardCharsets;
import java.util.*;
import org.json.JSONObject;

public final class CampusActivity extends Activity {
    static final String LOCAL="https://appassets.androidplatform.net", SITE="https://folio-campus.vercel.app";
    static final String DEMO=LOCAL+"/demo.html";
    SignIn login;
    WebView web;
    FrameLayout root;
    SharedPreferences prefs;
    String tr(String en,String cs,String ru){return FolioLanguage.text(prefs,en,cs,ru);}
    ValueCallback<Uri[]> picker;
    PermissionRequest camera;
    String mobile;
    boolean dark,resetHistory,ready,lessons;
    static boolean origin(Uri u,String site){
        return u!=null&&"https".equals(u.getScheme())&&site.equals("https://"+u.getEncodedAuthority());
    }
    static boolean trusted(Uri u){return origin(u,LOCAL)||origin(u,SITE);}
    @Override public void onCreate(Bundle state){
        super.onCreate(state);
        FolioLanguage.load(this);
        login=new SignIn(this);
        prefs=getSharedPreferences("presentation",MODE_PRIVATE);
        root=new FrameLayout(this);
        root.setOnApplyWindowInsetsListener((v,i)->{
            v.setPadding(i.getSystemWindowInsetLeft(),i.getSystemWindowInsetTop(),i.getSystemWindowInsetRight(),i.getSystemWindowInsetBottom());
            return i;
        });
        setContentView(root);
        try(InputStream in=getAssets().open("mobile.js")){mobile=read(in);}
        catch(IOException e){throw new IllegalStateException(e);}
        try{web=new WebView(this);}catch(RuntimeException missing){
            startActivity(new Intent(this,MainActivity.class));finish();return;
        }
        // Android Emulator software GPUs can leave stale WebView tiles after tab changes.
        if("ranchu".equals(android.os.Build.HARDWARE))web.setLayerType(View.LAYER_TYPE_SOFTWARE,null);
        root.addView(web);
        WebSettings settings=web.getSettings();
        settings.setJavaScriptEnabled(true);settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(false);settings.setAllowContentAccess(false);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        // The site offers a newer app if this version is too old.
        try{settings.setUserAgentString(settings.getUserAgentString()+" FolioApp/"+getPackageManager().getPackageInfo(getPackageName(),0).versionName+" FolioBells FolioSis");}
        catch(PackageManager.NameNotFoundException ignored){}
        web.setWebViewClient(new Client());
        web.setWebChromeClient(new Chrome());
        applyTheme();
        if(state==null||web.restoreState(state)==null)web.loadUrl(prefs.getBoolean("online",false)?SITE+"/api/campus":DEMO);
        login.receive(getIntent());
        // An activity that is only restored, or opened from the list of recent apps, still carries its old intent.
        if(state==null&&(getIntent().getFlags()&Intent.FLAG_ACTIVITY_LAUNCHED_FROM_HISTORY)==0)tapped(getIntent());
    }
    @Override protected void onNewIntent(Intent intent){
        super.onNewIntent(intent);login.receive(intent);
        tapped(intent);
    }
    /** A tap on a reminder opens the timetable, at once or as soon as the page is ready. The page does it itself, so nothing written there is lost. */
    void tapped(Intent intent){
        lessons=intent.getBooleanExtra("lessons",false);
        if(ready)openLessons();
    }
    void openLessons(){
        if(lessons)web.evaluateJavascript("location.hash='lessons'",null);
        lessons=false;
    }
    static String read(InputStream in)throws IOException{return read(in,Integer.MAX_VALUE);}
    static String read(InputStream in,int most)throws IOException{
        ByteArrayOutputStream out=new ByteArrayOutputStream();byte[] buf=new byte[8192];
        int n;while((n=in.read(buf))!=-1){out.write(buf,0,n);if(out.size()>most)throw new IOException("Too long");}
        return new String(out.toByteArray(),StandardCharsets.UTF_8);
    }
    void applyTheme(){
        int mode=prefs.getInt("mode",0),tone=prefs.getInt("tone",0);
        dark=mode==2||mode==0&&(getResources().getConfiguration().uiMode&48)==32;
        // The same as --bg in lib/style.js.
        int color=dark?0xff110f1c:0xfff5f4fb;
        root.setBackgroundColor(color);web.setBackgroundColor(color);
        getWindow().setStatusBarColor(color);
        getWindow().setNavigationBarColor(android.os.Build.VERSION.SDK_INT>=26?color:Color.BLACK);
        getWindow().getDecorView().setSystemUiVisibility(dark?0:View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR|
            (android.os.Build.VERSION.SDK_INT>=26?View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR:0));
        if(web.getUrl()!=null&&trusted(Uri.parse(web.getUrl()))){
            // The first choice keeps the colours of the website.
            String accent=tone==0?"":String.format(Locale.ROOT,"#%06x",MainActivity.DAY[tone]&0xffffff);
            web.evaluateJavascript("("+mobile+")("+dark+",'"+accent+"',"+JSONObject.quote(prefs.getString("folioLang",""))+")",null);
        }
    }
    void appearance(){
        String[] choices={tr("System theme","Systémový motiv","Системная тема"),tr("Light theme","Světlý motiv","Светлая тема"),tr("Dark theme","Tmavý motiv","Тёмная тема"),"Folio",tr("Indigo","Indigová","Индиго"),tr("Ocean","Oceánská","Океан"),tr("Mint","Mátová","Мята"),tr("Amber","Jantarová","Янтарь"),tr("Carmine","Karmínová","Кармин")};
        int mode=prefs.getInt("mode",0),tone=prefs.getInt("tone",0);
        for(int i=0;i<choices.length;i++)if(i==mode||i==tone+3)choices[i]="✓  "+choices[i];
        new AlertDialog.Builder(this,dark?android.R.style.Theme_Material_Dialog_Alert:android.R.style.Theme_Material_Light_Dialog_Alert)
            .setTitle(tr("Appearance","Vzhled","Оформление")).setItems(choices,(d,i)->{
                prefs.edit().putInt(i<3?"mode":"tone",i<3?i:i-3).apply();applyTheme();
            }).setNegativeButton(tr("Close","Zavřít","Закрыть"),null).show();
    }
    WebResourceResponse error(int code){
        return new WebResourceResponse("text/plain","utf-8",code,"Unavailable",Collections.emptyMap(),new ByteArrayInputStream(new byte[0]));
    }
    WebResourceResponse json(String value){
        return new WebResourceResponse("application/json","utf-8",200,"OK",Collections.singletonMap("Cache-Control","no-store"),
            new ByteArrayInputStream(value.getBytes(StandardCharsets.UTF_8)));
    }
    WebResourceResponse local(Uri u){
        String path=u.getPath();
        try{
            if("/legacy.json".equals(path)){
                JSONObject obj=new JSONObject();
                for(Map.Entry<String,?> entry:prefs.getAll().entrySet())
                    if(entry.getKey().matches("name|count|post[0-9]+|(?:event|details|category|hidden|like|save|join)(?:local|[pcb])[0-9]+"))
                        obj.put(entry.getKey(),entry.getValue());
                return json(obj.toString());
            }
            if("/api/papers".equals(path)){
                HttpURLConnection c=(HttpURLConnection)new URL(SITE+"/api/papers?"+u.getEncodedQuery()).openConnection();
                c.setInstanceFollowRedirects(false);c.setConnectTimeout(9000);c.setReadTimeout(18000);
                try(InputStream in=c.getInputStream()){return json(read(in));}finally{c.disconnect();}
            }
            if(!path.matches("/(demo[.]html|device[.]js|glass[.]js|manifest[.]webmanifest|(?:32|180|192|512)[.]png)"))return error(404);
            String type=path.endsWith("png")?"image/png":path.endsWith("html")?"text/html":path.endsWith("js")?"text/javascript":"application/manifest+json";
            Map<String,String> headers=new HashMap<>();
            headers.put("Cache-Control","no-store");
            headers.put("Content-Security-Policy","default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' blob: data:; font-src data:; media-src blob:; frame-src 'none'; object-src 'none'; base-uri 'none'");
            return new WebResourceResponse(type,type.equals("image/png")?null:"utf-8",200,"OK",headers,getAssets().open(path.substring(1)));
        }catch(Exception e){return error(503);}
    }
    class Client extends WebViewClient {
        @Override public WebResourceResponse shouldInterceptRequest(WebView v,WebResourceRequest req){
            Uri u=req.getUrl();
            if(origin(u,LOCAL))return local(u);
            return null;
        }
        @Override public boolean shouldOverrideUrlLoading(WebView v,WebResourceRequest req){
            if(!req.isForMainFrame())return false;
            Uri u=req.getUrl();String path=u.getPath();
            if(trusted(u)){
                if("/appearance".equals(path)){appearance();return true;}
                if("/reminders".equals(path)){reminders(u.getQueryParameter("list"));return true;}
                if("/timetable".equals(path)){timetable(u.getQueryParameter("link"));return true;}
                if(("/online".equals(path)||"/google".equals(path))&&origin(u,LOCAL)){login.start("/google".equals(path));return true;}
                if("/demo.html".equals(path)&&origin(u,SITE)){v.loadUrl(DEMO);return true;}
                return false;
            }
            if("https".equals(u.getScheme())||"http".equals(u.getScheme())||"mailto".equals(u.getScheme())){
                try{startActivity(new Intent(Intent.ACTION_VIEW,u));}
                catch(ActivityNotFoundException e){
                    ((ClipboardManager)getSystemService(CLIPBOARD_SERVICE)).setPrimaryClip(ClipData.newPlainText("Folio",u.toString()));
                    Toast.makeText(CampusActivity.this,tr("Link copied","Odkaz zkopírován","Ссылка скопирована"),Toast.LENGTH_SHORT).show();
                }
            }
            return true;
        }
        @Override public void onPageStarted(WebView v,String url,Bitmap icon){ready=false;}
        @Override public void onPageFinished(WebView v,String url){
            if(!url.equals(v.getUrl()))return;
            Uri u=Uri.parse(url);if(!trusted(u))return;
            boolean cloud=origin(u,SITE);
            if(cloud&&"/".equals(u.getPath())){
                // Signed out: the classes of this person must not appear here any more.
                Bell.save(CampusActivity.this,"[]");
                prefs.edit().putBoolean("online",false).apply();
                resetHistory=true;v.loadUrl(DEMO);return;
            }
            if(cloud&&"/api/campus".equals(u.getPath())){
                if(!prefs.getBoolean("online",false))v.clearHistory();
                prefs.edit().putBoolean("online",true).apply();
                ready=true;openLessons();
            }else if(!cloud){
                lessons=false;
                prefs.edit().putBoolean("online",false).apply();
                if(resetHistory){v.clearHistory();resetHistory=false;}
            }
            applyTheme();
        }
        @Override public void onReceivedError(WebView v,WebResourceRequest req,WebResourceError e){
            if(!req.isForMainFrame()||isFinishing())return;
            new AlertDialog.Builder(CampusActivity.this).setTitle(tr("Could not open Folio","Folio se nepodařilo otevřít","Не удалось открыть Folio"))
                .setPositiveButton(tr("Try again","Zkusit znovu","Повторить"),(d,k)->v.reload()).setNegativeButton(tr("Demo","Ukázka","Демо"),(d,k)->v.loadUrl(DEMO)).show();
        }
    }
    class Chrome extends WebChromeClient {
        private boolean showMessage(WebView view,String message,JsResult result,boolean confirm){
            if(view.getUrl()==null||!trusted(Uri.parse(view.getUrl()))||isFinishing()){
                result.cancel();
                return true;
            }
            AlertDialog.Builder dialog=new AlertDialog.Builder(CampusActivity.this)
                .setMessage(message)
                .setPositiveButton(confirm?tr("Confirm","Potvrdit","Подтвердить"):"OK",(d,i)->result.confirm())
                .setOnCancelListener(d->result.cancel());
            if(confirm)dialog.setNegativeButton(tr("Cancel","Zrušit","Отмена"),(d,i)->result.cancel());
            dialog.show();
            return true;
        }
        @Override public boolean onJsAlert(WebView view,String url,String message,JsResult result){
            return showMessage(view,message,result,false);
        }
        @Override public boolean onJsConfirm(WebView view,String url,String message,JsResult result){
            return showMessage(view,message,result,true);
        }
        @Override public void onReceivedTitle(WebView v,String title){
            super.onReceivedTitle(v,title);
            if(v.getUrl()==null||!trusted(Uri.parse(v.getUrl()))||title==null)return;
            final String prefix="Folio Campus · ";
            if(title.startsWith(prefix)){
                String lang=title.substring(prefix.length());
                if(FolioLanguage.valid(lang))prefs.edit().putString("folioLang",lang).apply();
            }
        }
        @Override public boolean onShowFileChooser(WebView v,ValueCallback<Uri[]> callback,FileChooserParams params){
            if(v.getUrl()==null||!trusted(Uri.parse(v.getUrl())))return false;
            if(picker!=null)picker.onReceiveValue(null);
            picker=callback;
            try{startActivityForResult(new Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE)
                .setType("*/*").putExtra(Intent.EXTRA_MIME_TYPES,mimeTypes(params)),41);}
            catch(ActivityNotFoundException e){picker.onReceiveValue(null);picker=null;}
            return true;
        }
        // Chats also take a PDF and the timetable a calendar. Everything else on the site asks for a picture.
        String[] mimeTypes(FileChooserParams params){
            // File managers give calendars many different types, so the page checks the file itself.
            for(String type:params.getAcceptTypes())if(type.contains("calendar")||type.contains("ics"))return new String[]{"*/*"};
            for(String type:params.getAcceptTypes())if(type.contains("pdf"))return new String[]{"application/pdf","image/jpeg","image/png"};
            return new String[]{"image/jpeg","image/png","image/webp"};
        }
        @Override public void onPermissionRequest(PermissionRequest r){
            if(!trusted(r.getOrigin())||!Arrays.asList(r.getResources()).contains(PermissionRequest.RESOURCE_VIDEO_CAPTURE)||camera!=null){
                r.deny();return;
            }
            camera=r;
            if(checkSelfPermission(android.Manifest.permission.CAMERA)==PackageManager.PERMISSION_GRANTED)answer(true);
            else requestPermissions(new String[]{android.Manifest.permission.CAMERA},42);
        }
        @Override public void onPermissionRequestCanceled(PermissionRequest r){if(camera==r)camera=null;}
    }
    /** The page that SIS made for calendars, with the private key of the student. No other address is ever asked. */
    static boolean sis(Uri u){
        return origin(u,"https://is.cuni.cz")&&u.getPath()!=null&&u.getPath().matches("/studium/(?:eng/)?rozvrhng/roz_externi[.]php")
            &&u.getQueryParameter("auth_key")!=null&&!u.getQueryParameter("auth_key").isEmpty();
    }
    /** The app loads the timetable by itself: SIS answers the student's own phone, but often refuses our server. */
    void timetable(String link){
        new Thread(()->{
            String text=null;
            try{
                if(link!=null&&sis(Uri.parse(link))){
                    HttpURLConnection c=(HttpURLConnection)new URL(link).openConnection();
                    c.setInstanceFollowRedirects(false);c.setConnectTimeout(9000);c.setReadTimeout(18000);
                    c.setRequestProperty("User-Agent","FolioCampus/"+getPackageManager().getPackageInfo(getPackageName(),0).versionName);
                    try{
                        if(c.getResponseCode()==200)try(InputStream in=c.getInputStream()){text=read(in,1400000);}
                    }finally{c.disconnect();}
                }
            }catch(Exception ignored){text=null;}
            String detail=text==null?"null":JSONObject.quote(text);
            runOnUiThread(()->{
                if(web!=null&&!isDestroyed())web.evaluateJavascript("dispatchEvent(new CustomEvent('folioSis',{detail:"+detail+"}))",null);
            });
        }).start();
    }
    void reminders(String list){
        Bell.channel(this,tr("Timetable","Rozvrh","Расписание"));
        if(!Bell.save(this,list)){remindersAnswer(false);return;}
        if("[]".equals(list)||getSystemService(NotificationManager.class).areNotificationsEnabled()){remindersAnswer(true);return;}
        if(android.os.Build.VERSION.SDK_INT>=33)requestPermissions(new String[]{android.Manifest.permission.POST_NOTIFICATIONS},43);
        else remindersAnswer(false);
    }
    void remindersAnswer(boolean on){
        if(!on)Bell.save(this,"[]");
        if(web!=null)web.evaluateJavascript("dispatchEvent(new CustomEvent('folioBells',{detail:"+on+"}))",null);
    }
    void answer(boolean granted){
        if(camera==null)return;
        if(granted)camera.grant(new String[]{PermissionRequest.RESOURCE_VIDEO_CAPTURE});else camera.deny();
        camera=null;
    }
    @Override public void onRequestPermissionsResult(int code,String[] perms,int[] results){
        super.onRequestPermissionsResult(code,perms,results);
        boolean granted=results.length>0&&results[0]==PackageManager.PERMISSION_GRANTED;
        if(code==42)answer(granted);
        if(code==43)remindersAnswer(granted);
    }
    @Override public void onActivityResult(int code,int result,Intent data){
        super.onActivityResult(code,result,data);
        if(code!=41||picker==null)return;
        Uri u=result==RESULT_OK&&data!=null?data.getData():null;
        picker.onReceiveValue(u!=null&&"content".equals(u.getScheme())?new Uri[]{u}:null);picker=null;
    }
    @Override public void onBackPressed(){
        web.evaluateJavascript("(()=>{const d=[...document.querySelectorAll('dialog[open]')].pop();if(d){if(d.dispatchEvent(new Event('cancel',{cancelable:true})))d.close();return true}return false})()",r->{
            if("true".equals(r))return;
            if(web.canGoBack())web.goBack();else if(web.getUrl()!=null&&Uri.parse(web.getUrl()).getFragment()!=null)web.loadUrl(web.getUrl().split("#")[0]);else finish();
        });
    }
    @Override protected void onSaveInstanceState(Bundle b){super.onSaveInstanceState(b);if(web!=null)web.saveState(b);}
    @Override protected void onPause(){if(web!=null)web.onPause();super.onPause();}
    @Override protected void onResume(){super.onResume();if(web!=null)web.onResume();}
    @Override protected void onDestroy(){
        if(picker!=null)picker.onReceiveValue(null);
        answer(false);
        if(web!=null){root.removeView(web);web.destroy();}
        super.onDestroy();
    }
}
