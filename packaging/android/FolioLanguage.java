package app.vercel.foliocampus;

import android.content.SharedPreferences;
import java.util.Locale;

final class FolioLanguage {
    static boolean valid(String lang){
        return lang!=null && lang.matches("en|cs|ru|uk|de|fr|pl|es|sk|zh");
    }
    static String current(SharedPreferences prefs){
        String lang=prefs.getString("folioLang",Locale.getDefault().getLanguage());
        return valid(lang)?lang:"en";
    }
    static String text(SharedPreferences prefs,String en,String cs,String ru){
        switch(current(prefs)){
            case "cs":return cs;
            case "ru":return ru;
            default:return en;
        }
    }
    static String catalog(SharedPreferences prefs){
        String lang=current(prefs);
        return "ru".equals(lang)?"catalog.txt":"cs".equals(lang)?"catalog.cs.txt":"catalog.en.txt";
    }
}
