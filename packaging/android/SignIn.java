package app.vercel.foliocampus;

import android.content.*;
import android.net.Uri;
import android.util.Base64;
import android.webkit.CookieManager;
import android.widget.Toast;
import java.net.*;
import java.security.*;
import java.nio.charset.StandardCharsets;
import java.util.*;
import org.json.JSONObject;

final class SignIn {
    final CampusActivity app;
    final SharedPreferences flow;
    SignIn(CampusActivity app){this.app=app;flow=app.getSharedPreferences("loginFlow",0);}
    static String encode(byte[] bytes){
        return Base64.encodeToString(bytes,Base64.URL_SAFE|Base64.NO_WRAP|Base64.NO_PADDING);
    }
    static String random(){
        byte[] bytes=new byte[32];new SecureRandom().nextBytes(bytes);return encode(bytes);
    }
    void message(String value){Toast.makeText(app,value,Toast.LENGTH_LONG).show();}
    void start(boolean google){
        try{
            String verifier=random(),state=random();
            String challenge=encode(MessageDigest.getInstance("SHA-256").digest(verifier.getBytes(StandardCharsets.US_ASCII)));
            flow.edit().putString("verifier",verifier).putString("state",state).putLong("until",System.currentTimeMillis()+600000).apply();
            app.startActivity(new Intent(Intent.ACTION_VIEW,Uri.parse(CampusActivity.SITE+"/android.html?lang="+FolioLanguage.current(app.prefs)+"#"+challenge+"."+state+(google?".android.google":"")))
                .addCategory(Intent.CATEGORY_BROWSABLE));
        }catch(Exception e){flow.edit().clear().apply();message(app.tr("A browser is required to sign in","K přihlášení je potřeba prohlížeč","Для входа нужен системный браузер"));}
    }
    void receive(Intent intent){
        Uri u=intent.getData();
        if(u==null||!"app.vercel.foliocampus".equals(u.getScheme())||!"login".equals(u.getHost())||!"/complete".equals(u.getPath()))return;
        String code=u.getQueryParameter("code"),state=u.getQueryParameter("state"),verifier=flow.getString("verifier",null);
        app.setIntent(new Intent(app,CampusActivity.class));
        if(code==null||!code.matches("[A-Za-z0-9_-]{43}")||state==null||!state.equals(flow.getString("state",null))
                ||verifier==null||flow.getLong("until",0)<System.currentTimeMillis()){
            message(app.tr("Start sign-in again in the app","Spusťte přihlášení znovu v aplikaci","Начни вход заново из приложения"));return;
        }
        flow.edit().clear().apply();
        new Thread(()->{
            String session=null;
            try{
                HttpURLConnection c=(HttpURLConnection)new URL(CampusActivity.SITE+"/api/campus?op=android-redeem").openConnection();
                c.setConnectTimeout(10000);c.setReadTimeout(15000);c.setInstanceFollowRedirects(false);
                c.setRequestMethod("POST");c.setDoOutput(true);
                c.setRequestProperty("Origin",CampusActivity.SITE);c.setRequestProperty("Content-Type","application/json");
                try{
                    byte[] data=new JSONObject().put("code",code).put("verifier",verifier).toString().getBytes(StandardCharsets.UTF_8);
                    try(java.io.OutputStream out=c.getOutputStream()){out.write(data);}
                    if(c.getResponseCode()==200){
                        for(Map.Entry<String,List<String>> h:c.getHeaderFields().entrySet())if("Set-Cookie".equalsIgnoreCase(h.getKey()))
                            for(String value:h.getValue())if(value.startsWith("__Host-folio="))session=value;
                    }
                }finally{c.disconnect();}
            }catch(Exception ignored){}
            String cookie=session;
            app.runOnUiThread(()->{
                if(app.isDestroyed())return;
                if(cookie==null){message(app.tr("Sign-in failed. Try again.","Přihlášení se nezdařilo. Zkuste to znovu.","Вход не завершён. Повтори попытку."));return;}
                CookieManager jar=CookieManager.getInstance();
                jar.setCookie(CampusActivity.SITE+"/",cookie,ok->{
                    if(!ok){message(app.tr("Could not save your session","Relaci se nepodařilo uložit","Не удалось сохранить сеанс"));return;}
                    jar.flush();
                    if(!app.isDestroyed())app.web.loadUrl(CampusActivity.SITE+"/api/campus");
                });
            });
        }).start();
    }
}
