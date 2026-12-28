package app.vercel.foliocampus;

import android.content.Context;
import android.content.SharedPreferences;
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;

final class FolioLanguage {
    static final String[] CODES={"cs","en","ru","uk","sk","de","es","fr","pl","zh"};
    static final String[] NAMES={"Čeština","English","Русский","Українська","Slovenčina","Deutsch","Español","Français","Polski","中文"};
    // words.txt: the English text and its translations. Czech and Russian stand next to the English text in the code.
    private static final Map<String,List<String>> WORDS=new HashMap<>();
    static void load(Context context){
        if(!WORDS.isEmpty())return;
        try(BufferedReader in=new BufferedReader(new InputStreamReader(context.getAssets().open("words.txt"),"UTF-8"))){
            String line;while((line=in.readLine())!=null){List<String> row=Arrays.asList(line.split("[|]"));WORDS.put(row.get(0),row);}
        }catch(IOException e){throw new IllegalStateException(e);}
    }
    static boolean valid(String lang){
        return Arrays.asList(CODES).contains(lang);
    }
    static String current(SharedPreferences prefs){
        String lang=prefs.getString("folioLang",Locale.getDefault().getLanguage());
        return valid(lang)?lang:"en";
    }
    static String text(SharedPreferences prefs,String en,String cs,String ru){
        String lang=current(prefs);
        if("cs".equals(lang))return cs;
        if("ru".equals(lang))return ru;
        // The first row names the languages.
        List<String> row=WORDS.get(en),names=WORDS.get("en");
        int column=names==null?-1:names.indexOf(lang);
        return row==null||column<0?en:row.get(column);
    }
    static String catalog(SharedPreferences prefs){
        String lang=current(prefs);
        return "ru".equals(lang)?"catalog.txt":"catalog."+lang+".txt";
    }
}
