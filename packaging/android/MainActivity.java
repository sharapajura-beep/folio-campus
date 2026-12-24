package app.vercel.foliocampus;
import android.app.*;
import android.content.*;
import android.graphics.*;
import android.graphics.drawable.GradientDrawable;
import android.os.Bundle;
import android.text.*;
import android.text.InputFilter;
import android.view.*;
import android.widget.*;
import java.util.*;
import java.io.*;

public class MainActivity extends Activity {
    String[] TABS;
    static final int[] ICONS={R.drawable.feed,R.drawable.campus,R.drawable.books,R.drawable.saved,R.drawable.person};
    String[][] FILTERS;
    String[] COLORS;
    static final int[] DAY={0xff003657,0xff6638c8,0xff135cbe,0xff00755e,0xffa34406,0xffbe1035};
    static final int[] NIGHT={0xff9ccbee,0xffbea4ff,0xff87bcff,0xff60dfbc,0xffffb575,0xffff879e};
    final List<String[]> items=new ArrayList<>();
    SharedPreferences prefs;
    String tr(String en,String cs,String ru){return FolioLanguage.text(prefs,en,cs,ru);}
    Library library;
    EditText input(String hint,String value,int max){
        EditText v=new EditText(dialog().getContext());v.setHint(hint);v.setText(value);
        v.setFilters(new InputFilter[]{new InputFilter.LengthFilter(max)});return v;
    }
    void toast(String message){Toast.makeText(this,message,Toast.LENGTH_SHORT).show();}
    TextView button(String title,boolean strong,Runnable run){
        TextView v=pill(title,strong?surface:accent,strong?accent:tint);
        v.setMinHeight(dp(42));tap(v,run);return v;
    }
    LinearLayout root,list;
    ScrollView scroll;
    int tab,filter,mode,tone,ink,muted,surface,base,line,accent,tint;
    boolean dark,settings,topRated;
    String query="";
    int dp(int n){return Math.round(n*getResources().getDisplayMetrics().density);}
    LinearLayout box(boolean row){
        LinearLayout l=new LinearLayout(this);
        l.setOrientation(row?0:1);
        if(row)l.setGravity(Gravity.CENTER_VERTICAL);
        return l;
    }
    void pad(View v,int x,int y){v.setPadding(dp(x),dp(y),dp(x),dp(y));}
    void shape(View v,int c,int radius,int padding){
        GradientDrawable g=new GradientDrawable();
        g.setColor(c);g.setCornerRadius(dp(radius));
        if(c==surface)g.setStroke(dp(1),line);
        v.setBackground(g);pad(v,padding,padding);
    }
    void grow(LinearLayout l,View v){l.addView(v,new LinearLayout.LayoutParams(0,-2,1));}
    void gap(LinearLayout l,int n){l.addView(new Space(this),dp(n),dp(n));}
    void tap(View v,Runnable action){
        v.setFocusable(true);
        v.setForeground(new android.graphics.drawable.RippleDrawable(
            android.content.res.ColorStateList.valueOf(0x28888888),null,
            new android.graphics.drawable.ColorDrawable(Color.WHITE)));
        v.setOnClickListener(x->action.run());
    }
    TextView text(String s,int size,int color,boolean bold){
        TextView t=new TextView(this);t.setText(s);t.setTextSize(size);t.setTextColor(color);
        if(bold)t.setTypeface(Typeface.DEFAULT_BOLD);
        return t;
    }
    TextView pill(String s,int fg,int bg){
        TextView t=text(s,13,fg,true);shape(t,bg,18,0);pad(t,12,7);t.setGravity(Gravity.CENTER);return t;
    }
    ImageView icon(int id,int color){
        ImageView i=new ImageView(this);i.setImageResource(id);i.setColorFilter(color);return i;
    }
    void action(LinearLayout row,int id,int color,String title,Runnable run){
        ImageView v=icon(id,color);pad(v,10,10);v.setContentDescription(title);
        tap(v,run);row.addView(v,dp(44),dp(44));
    }
    String name(){return prefs.getString("name",tr("Me","Já","Я"));}
    TextView avatar(String s){
        TextView t=pill(s.substring(0,s.offsetByCodePoints(0,1)).toUpperCase(Locale.ROOT),accent,tint);
        pad(t,0,0);t.setTextSize(16);return t;
    }
    @Override public void onCreate(Bundle b){
        super.onCreate(b);
        prefs=getSharedPreferences("presentation",MODE_PRIVATE);
        TABS=new String[]{tr("Feed","Nástěnka","Лента"),tr("Campus","Kampus","Кампус"),tr("Library","Knihovna","Библиотека"),tr("Saved","Uložené","Закладки"),tr("Profile","Profil","Профиль")};
        FILTERS=new String[][]{{tr("All","Vše","Все"),tr("Study","Studium","Учёба"),tr("Events","Akce","События"),tr("Campus","Kampus","Кампус"),tr("Marketplace","Bazar","Барахолка")},{tr("All","Vše","Все"),tr("Study","Studium","Учёба"),tr("Events","Akce","События"),tr("Groups","Skupiny","Группы"),tr("Mine","Moje","Мои")},
        {tr("All","Vše","Все"),tr("Psychology","Psychologie","Психология"),tr("Research","Výzkum","Исследования"),tr("Languages","Jazyky","Языки")},{tr("All","Vše","Все"),tr("Feed","Nástěnka","Лента"),tr("Campus","Kampus","Кампус"),tr("Library","Knihovna","Библиотека")},{tr("Posts","Příspěvky","Посты"),tr("Anonymous","Anonymně","Без имени"),tr("Meetups","Setkání","Встречи")}};
        COLORS=new String[]{"Folio",tr("Indigo","Indigová","Индиго"),tr("Ocean","Oceánská","Океан"),tr("Mint","Mátová","Мята"),tr("Amber","Jantarová","Янтарь"),tr("Carmine","Karmínová","Кармин")};
        library=new Library(this);
        try(BufferedReader input=new BufferedReader(new InputStreamReader(getAssets().open(FolioLanguage.catalog(prefs)),"UTF-8"))){
            String line;while((line=input.readLine())!=null)items.add(line.split("[|]",5));
        }catch(IOException ex){throw new IllegalStateException(ex);}
        for(int i=1;i<=prefs.getInt("count",0);i++)items.add(0,post(i,prefs.getString("post"+i,"")));
        root=box(false);
        root.setOnApplyWindowInsetsListener((v,insets)->{
            v.setPadding(insets.getSystemWindowInsetLeft(),insets.getSystemWindowInsetTop(),insets.getSystemWindowInsetRight(),insets.getSystemWindowInsetBottom());
            return insets;
        });
        setContentView(root);
        if(b!=null){settings=b.getBoolean("settings");topRated=b.getBoolean("top");tab=b.getInt("tab");filter=b.getInt("filter");query=b.getString("query","");}
        render();
    }
    @Override protected void onSaveInstanceState(Bundle b){
        super.onSaveInstanceState(b);b.putBoolean("settings",settings);b.putBoolean("top",topRated);b.putInt("tab",tab);b.putInt("filter",filter);b.putString("query",query);
    }
    String[] post(int n,String s){String id="local"+n;
        return new String[]{on("event"+id)?"1":"0",id,tr("You","Vy","Вы"),s,prefs.getString("details"+id,"")};}
    void theme(){
        mode=prefs.getInt("mode",0);tone=prefs.getInt("tone",0);
        dark=mode==2 || (mode==0 && (getResources().getConfiguration().uiMode & 48)==32);
        ink=dark?0xfff7f6fa:0xff211f25;muted=dark?0xffb7b6c1:0xff686671;
        surface=dark?0xff212127:Color.WHITE;base=dark?0xff141419:0xfff6f6f8;
        line=dark?0xff34343d:0xffe9e9ee;
        accent=(dark?NIGHT:DAY)[tone];
        tint=android.graphics.Color.rgb((Color.red(surface)*5+Color.red(accent))/6,
            (Color.green(surface)*5+Color.green(accent))/6,(Color.blue(surface)*5+Color.blue(accent))/6);
        root.setBackgroundColor(surface);
        getWindow().setStatusBarColor(surface);
        boolean modern=android.os.Build.VERSION.SDK_INT>=26;
        getWindow().setNavigationBarColor(modern?surface:Color.BLACK);
        getWindow().getDecorView().setSystemUiVisibility(dark?0:View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR |
            (modern?View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR:0));
    }
    @Override public void onBackPressed(){
        if(settings)go(4);else if(tab!=0)go(0);else super.onBackPressed();
    }
    void go(int i){library.reset();settings=false;tab=i;filter=0;query="";render();}
    void render(){
        theme();root.removeAllViews();
        LinearLayout top=box(true);pad(top,14,7);
        ImageView logo=new ImageView(this);logo.setImageResource(R.drawable.dialog);
        top.addView(logo,dp(36),dp(36));gap(top,8);
        top.addView(text("Folio ",19,ink,true));grow(top,text("Campus",19,accent,true));
        top.addView(pill(tr("Demo","Ukázka","Демо"),accent,tint));
        gap(top,10);
        TextView me=avatar(name());tap(me,()->go(4));top.addView(me,dp(36),dp(36));
        root.addView(top);
        scroll=new ScrollView(this);scroll.setBackgroundColor(base);
        LinearLayout body=box(false);pad(body,16,18);
        body.setFocusableInTouchMode(true);scroll.addView(body);
        root.addView(scroll,new LinearLayout.LayoutParams(-1,0,1));
        LinearLayout head=box(true);
        if(tab==0){
            head.addView(text("Folio ",30,ink,true));head.addView(text("/ ",30,accent,true));
            grow(head,text("UK",30,ink,true));
        }else grow(head,text(settings?tr("Settings","Nastavení","Настройки"):TABS[tab],28,ink,true));
        if(tab==4){
            TextView button=pill(settings?tr("Back to profile","Zpět na profil","К профилю"):tr("Settings","Nastavení","Настройки"),accent,tint);
            tap(button,()->{settings=!settings;render();});head.addView(button);
        }else if(tab==0||tab==1)head.addView(createButton());
        body.addView(head);gap(body,14);
        if(settings)preferences(body);else if(tab==4)profile(body);
        else{
            if(tab==0){
                LinearLayout write=box(true);shape(write,surface,20,12);
                write.addView(avatar(name()),dp(36),dp(36));gap(write,10);
                grow(write,text(tr("What would you like to share?","Co chcete sdílet?","Чем хочешь поделиться?"),15,muted,false));
                write.addView(icon(R.drawable.edit,accent),dp(21),dp(21));
                tap(write,this::compose);body.addView(write);gap(body,12);
            }
            if(tab==2)library.menu(body);
            controls(body);
        }
        if(!settings){list=box(false);body.addView(list);rows();}
        LinearLayout nav=box(true);pad(nav,2,7);
        for(int i=0;i<5;i++){
            int t=i,c=t==tab?accent:muted;
            LinearLayout cell=box(false);cell.setGravity(Gravity.CENTER);
            ImageView glyph=icon(ICONS[t],c);
            if(t==tab)shape(glyph,tint,16,0);
            pad(glyph,13,4);cell.addView(glyph,dp(52),dp(32));gap(cell,3);
            TextView title=text(TABS[t],10,c,t==tab);title.setGravity(Gravity.CENTER);
            cell.addView(title);tap(cell,()->go(t));grow(nav,cell);
        }
        root.addView(nav);
    }
    void controls(LinearLayout body){
        LinearLayout bar=box(true);shape(bar,surface,16,0);pad(bar,12,0);
        bar.addView(icon(R.drawable.search,muted),dp(20),dp(20));gap(bar,8);
        EditText input=new EditText(this);input.setSingleLine();input.setTextSize(15);
        input.setHint(tr("Search · ","Hledat · ","Поиск · ")+TABS[tab]);input.setHintTextColor(muted);input.setTextColor(ink);
        input.setBackground(null);input.setMinHeight(dp(46));input.setText(query);
        input.addTextChangedListener(new TextWatcher(){
            public void beforeTextChanged(CharSequence s,int a,int b,int c){}
            public void onTextChanged(CharSequence s,int a,int b,int c){}
            public void afterTextChanged(Editable s){query=s.toString();rows();}
        });
        if(tab==2){
            input.setHint(tr("Topic, author or article title","Téma, autor nebo název článku","Тема, автор или название статьи"));
            input.setImeOptions(android.view.inputmethod.EditorInfo.IME_ACTION_SEARCH);
            input.setOnEditorActionListener((v,id,e)->{library.search(0);return true;});
        }
        grow(bar,input);body.addView(bar);gap(body,12);
        if(tab==2){library.tools(body);return;}
        if(tab==0){
            LinearLayout sort=box(true);
            for(String label:new String[]{tr("New","Nové","Новые"),tr("Top","Nejlepší","Топ")}){
                boolean ranked=label.equals(tr("Top","Nejlepší","Топ"));
                TextView t=pill(label,ranked==topRated?accent:muted,ranked==topRated?tint:base);
                tap(t,()->{topRated=ranked;render();});sort.addView(t);
            }
            body.addView(sort);gap(body,8);
        }
        filters(body);
    }
    void filters(LinearLayout body){
        HorizontalScrollView strip=new HorizontalScrollView(this);strip.setHorizontalScrollBarEnabled(false);
        LinearLayout chips=box(true);strip.addView(chips);body.addView(strip);
        for(int i=0;i<FILTERS[tab].length;i++){
            int k=i;
            TextView t=pill(FILTERS[tab][i],ink,surface);chips.addView(t);gap(chips,6);
            tap(t,()->{filter=k;select(chips);rows();});
        }
        select(chips);
    }
    void select(LinearLayout chips){
        for(int i=0;i<chips.getChildCount();i+=2){
            TextView t=(TextView)chips.getChildAt(i);boolean active=filter==i/2;
            shape(t,active?ink:surface,20,0);pad(t,14,9);t.setTextColor(active?surface:ink);
            t.setSelected(active);
        }
    }
    void choose(String key,int value){
        prefs.edit().putInt(key,value).apply();
        int y=scroll.getScrollY();render();scroll.post(()->scroll.scrollTo(0,y));
    }
    void profile(LinearLayout body){
        LinearLayout banner=box(true);shape(banner,accent,22,18);
        banner.addView(avatar(name()),dp(42),dp(42));gap(banner,12);
        LinearLayout title=box(false);title.addView(text(name(),21,surface,true));
        title.addView(text(tr("Charles University · Demo","Univerzita Karlova · Ukázka","Charles University · Демо"),13,surface,false));grow(banner,title);
        body.addView(banner);gap(body,14);
        LinearLayout row=box(true);grow(row,text(tr("My posts","Moje příspěvky","Мои публикации"),18,ink,true));row.addView(createButton());
        body.addView(row);gap(body,12);filters(body);
    }
    TextView createButton(){
        TextView v=pill(tab==1?tr("+ Create","+ Vytvořit","+ Создать"):tr("+ Post","+ Příspěvek","+ Пост"),surface,accent);
        v.setMinHeight(dp(44));tap(v,this::compose);return v;
    }
    void preferences(LinearLayout body){
        TextView language=pill(tr("Language","Jazyk","Язык"),accent,tint);
        tap(language,()->dialog().setTitle(language.getText()).setItems(
            new String[]{"English","Čeština",tr("Russian","Ruština","Русский")},(d,i)->{
                prefs.edit().putString("folioLang",new String[]{"en","cs","ru"}[i]).apply();recreate();
            }).show());
        body.addView(language);gap(body,12);
        TextView rename=pill(tr("Edit name · ","Upravit jméno · ","Изменить имя · ")+name(),accent,tint);
        rename.setMinHeight(dp(46));tap(rename,this::rename);body.addView(rename);gap(body,16);
        LinearLayout card=box(false);shape(card,surface,20,16);body.addView(card);
        card.addView(text(tr("Appearance","Vzhled","Оформление"),19,ink,true));gap(card,14);
        LinearLayout modes=box(true);card.addView(modes);
        String[] names={tr("System","Systém","Система"),tr("Light","Světlý","Светлая"),tr("Dark","Tmavý","Тёмная")};
        for(int i=0;i<3;i++){
            int k=i;TextView v=pill(names[i],mode==i?surface:muted,mode==i?accent:base);
            pad(v,2,12);tap(v,()->choose("mode",k));v.setSelected(i==mode);grow(modes,v);
            if(i<2)gap(modes,5);
        }
        gap(card,18);card.addView(text(tr("Accent colour · ","Barva zvýraznění · ","Цвет акцента · ")+COLORS[tone],15,ink,true));gap(card,8);
        LinearLayout swatches=box(true);card.addView(swatches);
        for(int i=0;i<COLORS.length;i++){
            int k=i;LinearLayout cell=box(true);cell.setGravity(Gravity.CENTER);pad(cell,0,5);
            ImageView v=new ImageView(this);shape(v,(dark?NIGHT:DAY)[i],20,8);
            if(i==tone){v.setImageResource(R.drawable.check);v.setColorFilter(surface);}
            cell.addView(v,dp(40),dp(40));cell.setContentDescription(COLORS[i]);cell.setSelected(i==tone);
            tap(cell,()->choose("tone",k));grow(swatches,cell);
        }
    }
    AlertDialog.Builder dialog(){
        return new AlertDialog.Builder(this,dark?android.R.style.Theme_Material_Dialog_Alert:
            android.R.style.Theme_Material_Light_Dialog_Alert);
    }
    void rename(){
        AlertDialog.Builder builder=dialog();
        EditText input=new EditText(builder.getContext());input.setSingleLine();input.setText(name());
        input.setFilters(new InputFilter[]{new InputFilter.LengthFilter(32)});
        LinearLayout wrap=box(false);pad(wrap,20,8);wrap.addView(input);
        AlertDialog d=builder.setTitle(tr("Profile name","Jméno na profilu","Имя профиля")).setView(wrap)
            .setNegativeButton(tr("Cancel","Zrušit","Отмена"),null).setPositiveButton(tr("Save","Uložit","Сохранить"),null).show();
        d.getButton(-1).setOnClickListener(v->{
            String value=input.getText().toString().trim();
            if(value.isEmpty()){input.setError(tr("Enter a name","Zadejte jméno","Введите имя"));return;}
            prefs.edit().putString("name",value).apply();d.dismiss();render();
        });
    }
    void compose(){compose("");}
    void compose(String draft){
        boolean event=tab==1;
        AlertDialog.Builder builder=dialog();
        Context ctx=builder.getContext();
        LinearLayout wrap=box(false);pad(wrap,20,6);
        String[] options=event?new String[]{tr("Study","Studium","Учёба"),tr("Event","Akce","Событие"),tr("Group","Skupina","Группа")}:
            new String[]{tr("Study","Studium","Учёба"),tr("Events","Akce","События"),tr("Campus","Kampus","Кампус"),tr("Marketplace","Bazar","Барахолка")};
        Spinner category=new Spinner(ctx);
        category.setAdapter(new ArrayAdapter<String>(ctx,android.R.layout.simple_spinner_dropdown_item,options));
        category.setSelection(tab!=4&&filter>0&&filter<=options.length?filter-1:event?0:2);
        wrap.addView(category,-1,dp(48));
        EditText input=new EditText(ctx);input.setHint(event?tr("Title","Název","Название"):tr("What would you like to share?","Co chcete sdílet?","Чем хочешь поделиться?"));
        if(!draft.isEmpty()){input.setText(draft);category.setSelection(0);}
        input.setMinLines(event?1:3);input.setGravity(Gravity.TOP);input.setMaxLines(6);wrap.addView(input);
        CheckBox hidden=new CheckBox(ctx);hidden.setText(tr("Anonymous","Anonymně","Без имени"));hidden.setChecked(tab==4&&filter==1);
        EditText details=new EditText(ctx);details.setHint(tr("Location, time and details","Místo, čas a popis","Место, время и описание"));
        if(event)wrap.addView(details);else wrap.addView(hidden);
        ScrollView form=new ScrollView(ctx);form.addView(wrap);
        AlertDialog d=builder.setTitle(event?tr("New meetup","Nové setkání","Новая встреча"):tr("New post","Nový příspěvek","Новый пост")).setMessage(tr("Demo · only on this device","Ukázka · pouze na tomto zařízení","Демо · только на этом устройстве"))
            .setView(form).setNegativeButton(tr("Cancel","Zrušit","Отмена"),null).setPositiveButton(tr("Publish","Zveřejnit","Опубликовать"),null).show();
        d.getButton(-1).setTextColor(accent);d.getButton(-2).setTextColor(muted);
        d.getButton(-1).setOnClickListener(v->{
            String value=input.getText().toString().trim();
            if(value.isEmpty()){input.setError(tr("Enter some text","Zadejte text","Введите текст"));return;}
            int n=prefs.getInt("count",0)+1;String id="local"+n;
            prefs.edit().putString("post"+n,value).putInt("count",n)
                .putBoolean("event"+id,event).putString("details"+id,details.getText().toString().trim())
                .putInt("category"+id,category.getSelectedItemPosition()+1)
                .putBoolean("hidden"+id,hidden.isChecked()).putBoolean("join"+id,event).apply();
            items.add(0,post(n,value));d.dismiss();topRated=false;
            filter=tab==4&&hidden.isChecked()?1:0;query="";render();
            Toast.makeText(this,tr("Published on this device","Zveřejněno na tomto zařízení","Опубликовано на устройстве"),Toast.LENGTH_SHORT).show();
        });
        input.requestFocus();
        d.getWindow().setSoftInputMode(WindowManager.LayoutParams.SOFT_INPUT_STATE_ALWAYS_VISIBLE |
            WindowManager.LayoutParams.SOFT_INPUT_ADJUST_RESIZE);
    }
    int likes(String id){
        int initial=id.equals("p1")?12:id.equals("p2")?24:id.equals("p3")?7:0;
        return initial+(on("like"+id)?1:0);
    }
    boolean on(String key){return prefs.getBoolean(key,false);}
    void flip(String key){prefs.edit().putBoolean(key,!on(key)).apply();rows();}
    void rows(){
        list.removeAllViews();
        if(tab==2&&library.display(list))return;
        String needle=query.trim().toLowerCase(Locale.ROOT);
        List<String[]> ordered=new ArrayList<>(items);
        if(tab==0&&topRated)ordered.sort((a,b)->Integer.compare(likes(b[1]),likes(a[1])));
        for(String[] r:ordered){
            int kind=Integer.parseInt(r[0]);String id=r[1];boolean mine=id.startsWith("local");
            boolean hidden=on("hidden"+id),joined=on("join"+id);
            int category=mine?prefs.getInt("category"+id,3):id.charAt(1)-'0';
            if(tab==4){
                if(filter==2?!joined:!mine||kind!=0||hidden!=(filter==1))continue;
            }else{
                if(tab==3?!on("save"+id):tab!=kind)continue;
                if(tab==1&&filter==4){if(!joined)continue;}
                else if(filter!=0&&filter!=(tab==3?kind+1:category))continue;
            }
            String author=mine?(hidden?tr("Anonymous","Anonymně","Без имени"):name()):r[2];
            if(mine&&kind==1)author=FILTERS[1][category]+" · "+author;
            if(!(author+" "+r[3]+" "+r[4]).toLowerCase(Locale.ROOT).contains(needle))continue;
            gap(list,12);LinearLayout card=box(false);shape(card,surface,20,16);list.addView(card);
            LinearLayout meta=box(true);card.addView(meta);
            if(kind==0)meta.addView(avatar(author),dp(38),dp(38));
            else{
                ImageView badge=icon(ICONS[kind],accent);shape(badge,tint,13,8);meta.addView(badge,dp(38),dp(38));
            }
            gap(meta,10);LinearLayout by=box(false);grow(meta,by);
            by.addView(text(author,14,ink,true));
            if(kind==0)by.addView(text(FILTERS[0][category],12,accent,true));
            String save="save"+id;
            action(meta,on(save)?R.drawable.saved_on:R.drawable.saved,on(save)?accent:muted,
                on(save)?tr("Remove bookmark","Odebrat záložku","Убрать из закладок"):tr("Bookmark","Uložit do záložek","В закладки"),()->flip(save));
            gap(card,10);card.addView(text(r[3],18,ink,true));
            if(!r[4].isEmpty()){
                gap(card,7);TextView desc=text(r[4],15,muted,false);desc.setLineSpacing(dp(2),1);card.addView(desc);
            }
            if(kind==1&&!mine){
                gap(card,14);String key="join"+id;
                TextView join=pill(on(key)?tr("Leave","Odhlásit se","Отменить запись"):tr("Join","Přihlásit se","Записаться"),on(key)?accent:surface,on(key)?tint:accent);
                join.setMinHeight(dp(44));tap(join,()->flip(key));card.addView(join);
            }else if(kind==0){
                gap(card,10);String key="like"+id;boolean liked=on(key);
                LinearLayout likes=box(true);int color=liked?accent:muted;
                likes.addView(icon(liked?R.drawable.heart_on:R.drawable.heart,color),dp(21),dp(21));gap(likes,7);
                int count=likes(id);
                likes.addView(text(count==0?tr("Like","To se mi líbí","Нравится"):String.valueOf(count),14,color,true));
                likes.setMinimumHeight(dp(38));likes.setContentDescription((liked?tr("Unlike","Už se mi to nelíbí","Убрать отметку"):tr("Like","To se mi líbí","Нравится"))+" · "+count);
                tap(likes,()->flip(key));card.addView(likes,-2,-2);
            }
        }
        if(list.getChildCount()==0){
            gap(list,18);LinearLayout empty=box(false);shape(empty,tint,20,24);list.addView(empty);
            boolean searching=tab!=4&&(filter!=0||!needle.isEmpty());
            empty.addView(icon(searching?R.drawable.search:ICONS[tab],accent),dp(32),dp(32));gap(empty,12);
            empty.addView(text(searching?tr("No results","Žádné výsledky","Ничего не найдено"):tab==3?tr("No bookmarks yet","Zatím žádné záložky","Пока нет закладок"):tr("Nothing here yet","Zatím tu nic není","Пока здесь пусто"),18,ink,true));
            gap(empty,6);empty.addView(text(tab==4?(filter==2?tr("Your campus meetups will appear here.","Tady se zobrazí vaše setkání z kampusu.","Здесь появятся твои встречи из кампуса."):filter==1?tr("Select Anonymous when posting.","Při zveřejnění zvolte Anonymně.","Выбери «Без имени» при публикации."):tr("Write your first post.","Napište svůj první příspěvek.","Напиши первый пост для ленты.")):searching?tr("Try a different search or filter.","Zkuste jiný dotaz nebo filtr.","Измени запрос или фильтр."):tab==3?
                tr("Tap the bookmark on a card to save it here.","Kartu sem uložíte klepnutím na záložku.","Нажми на закладку в карточке, чтобы вернуться к ней здесь."):tr("Write a post or join a meetup on campus.","Napište příspěvek nebo se přihlaste na setkání v kampusu.","Добавь запись в ленту или выбери встречу в кампусе."),15,muted,false));
            gap(empty,14);TextView link=pill(tab==4?(filter==2?tr("Open campus","Otevřít kampus","Открыть кампус"):tr("Write a post","Napsat příspěvek","Написать пост")):searching?tr("Reset","Obnovit","Сбросить"):tr("Open feed","Otevřít nástěnku","Открыть ленту"),surface,accent);
            tap(link,()->{if(tab==4&&filter!=2)compose();else go(tab==4?1:searching?tab:0);});empty.addView(link);
        }
    }
}
