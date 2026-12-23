package app.vercel.foliocampus;

import android.app.*;
import android.content.*;
import android.net.Uri;
import android.view.*;
import android.widget.*;
import org.json.*;
import java.util.*;
import java.io.*;
import java.net.*;

final class Library {
    final MainActivity a;
    final SharedPreferences db;
    final Map<String,JSONObject> saved=new LinkedHashMap<>();
    final TreeSet<String> folders=new TreeSet<>();
    String folder="",term="";
    int source,field,page,request;
    JSONObject found;
    boolean loading,failed;
    Library(MainActivity a){
        this.a=a;db=a.getSharedPreferences("library",0);
        folders.addAll(db.getStringSet("folders",Collections.emptySet()));
        for(Map.Entry<String,?> entry:db.getAll().entrySet())if(entry.getKey().startsWith("paper:")){
            try{saved.put(entry.getKey(),new JSONObject((String)entry.getValue()));}catch(JSONException ignored){}
        }
    }
    String key(JSONObject p){return "paper:"+p.optString("doi", "").trim()+"|"+p.optString("id","");}
    String url(JSONObject p){
        String doi=p.optString("doi","");
        return doi.isEmpty()?"https://cuni.primo.exlibrisgroup.com/discovery/search?vid=420CKIS_INST:UKAZ&query=any,contains,"+Uri.encode(p.optString("title")):"https://doi.org/"+Uri.encode(doi,"/");
    }
    void persist(JSONObject p){saved.put(key(p),p);db.edit().putString(key(p),p.toString()).apply();}
    void storeFolders(){db.edit().putStringSet("folders",new HashSet<>(folders)).apply();}
    void editFolder(String old){
        EditText input=a.input("Название папки",old,60);
        AlertDialog d=a.dialog().setTitle(old.isEmpty()?"Создать папку":"Переименовать").setView(input)
            .setNegativeButton("Отмена",null).setPositiveButton("Сохранить",null).show();
        d.getButton(-1).setOnClickListener(v->{
            String name=input.getText().toString().trim();
            if(name.isEmpty()||folders.contains(name)){input.setError("Нужно уникальное название");return;}
            if(!old.isEmpty())replaceFolder(old,name);
            folders.add(name);storeFolders();folder=name;reset();d.dismiss();a.render();
        });
    }
    void replaceFolder(String old,String name){
        folders.remove(old);
        for(JSONObject p:saved.values()){
            JSONArray arr=p.optJSONArray("folders");
            if(arr==null)continue;
            for(int i=0;i<arr.length();i++)if(arr.optString(i).equals(old)){
                arr.remove(i);if(!name.isEmpty())arr.put(name);persist(p);break;
            }
        }
        storeFolders();
    }
    boolean contains(JSONObject p,String name){
        JSONArray arr=p.optJSONArray("folders");
        if(arr!=null)for(int i=0;i<arr.length();i++)if(arr.optString(i).equals(name))return true;
        return false;
    }
    void save(JSONObject paper){
        JSONObject p=saved.getOrDefault(key(paper),paper);
        String[] names=folders.toArray(new String[0]);boolean[] checked=new boolean[names.length];
        for(int i=0;i<names.length;i++)checked[i]=contains(p,names[i]);
        AlertDialog.Builder b=a.dialog().setTitle("Моя библиотека").setMultiChoiceItems(names,checked,(d,i,on)->checked[i]=on)
            .setNegativeButton("Отмена",null).setPositiveButton("Сохранить",(d,k)->{
                JSONArray arr=new JSONArray();
                for(int i=0;i<names.length;i++)if(checked[i])arr.put(names[i]);
                try{p.put("folders",arr);}catch(JSONException e){throw new IllegalStateException(e);}
                persist(p);a.rows();
            });
        if(saved.containsKey(key(p)))b.setNeutralButton("Убрать",(d,k)->{
            saved.remove(key(p));db.edit().remove(key(p)).apply();a.rows();
        });
        b.show();
    }
    void reset(){request++;term="";loading=failed=false;found=null;a.query="";a.filter=0;}
    void menu(LinearLayout body){
        LinearLayout row=a.box(true);
        a.grow(row,a.button("UKAŽ",source==0,()->{source=0;if(!term.isEmpty())search(0);else a.render();}));
        a.gap(row,6);a.grow(row,a.button("Crossref",source==1,()->{source=1;if(!term.isEmpty())search(0);else a.render();}));
        body.addView(row);a.gap(body,8);
    }
    void tools(LinearLayout body){
        LinearLayout row=a.box(true);
        String[] fields={"Все поля","Название","Автор"};
        a.grow(row,a.button(fields[field]+" ▾",false,()->a.dialog().setItems(fields,(d,i)->{field=i;a.render();}).show()));
        a.gap(row,8);a.grow(row,a.button("Искать",true,()->search(0)));body.addView(row);
        a.gap(body,14);LinearLayout foldersBar=a.box(true);
        a.grow(foldersBar,a.text("Моя библиотека · "+saved.size(),17,a.ink,true));
        foldersBar.addView(a.button("+ Папка",false,()->editFolder("")));body.addView(foldersBar);a.gap(body,8);
        HorizontalScrollView strip=new HorizontalScrollView(a);row=a.box(true);strip.addView(row);body.addView(strip);
        for(String name:new ArrayList<String>(){{add("");addAll(folders);}}){
            row.addView(a.button(name.isEmpty()?"Все материалы":name,term.isEmpty()&&folder.equals(name),()->{
                folder=name;reset();a.render();
            }));a.gap(row,6);
        }
        if(!folder.isEmpty()&&term.isEmpty()){
            a.gap(body,8);LinearLayout actions=a.box(true);
            actions.addView(a.button("Переименовать",false,()->editFolder(folder)));a.gap(actions,6);
            actions.addView(a.button("Удалить",false,()->a.dialog().setTitle("Удалить папку?")
                .setMessage("Статьи останутся в библиотеке.").setNegativeButton("Отмена",null)
                .setPositiveButton("Удалить",(d,k)->{replaceFolder(folder,"");folder="";a.render();}).show()));
            body.addView(actions);
        }
    }
    void search(int next){
        if(a.query.trim().isEmpty()){a.toast("Введи тему, название или автора");return;}
        term=a.query.trim();page=next;loading=true;failed=false;found=null;folder="";
        int token=++request;
        String path="https://folio-campus.vercel.app/api/papers?q="+Uri.encode(term)+"&src="+(source==0?"uk":"cross")+"&page="+page+"&field="+field;
        a.render();
        new Thread(()->{
            JSONObject response=null;
            try{
                HttpURLConnection c=(HttpURLConnection)new URL(path).openConnection();
                c.setConnectTimeout(10000);c.setReadTimeout(22000);c.setInstanceFollowRedirects(false);
                try(BufferedReader in=new BufferedReader(new InputStreamReader(c.getInputStream(),"UTF-8"))){
                    StringBuilder data=new StringBuilder();String line;
                    while((line=in.readLine())!=null)data.append(line);
                    response=new JSONObject(data.toString());response.getJSONArray("rows");
                }finally{c.disconnect();}
            }catch(Exception e){response=null;}
            JSONObject result=response;
            a.runOnUiThread(()->{
                if(token!=request||a.isDestroyed())return;
                found=result;loading=false;failed=found==null;
                if(a.tab==2)a.rows();
            });
        }).start();
    }
    boolean display(LinearLayout list){
        if(!term.isEmpty()){
            a.gap(list,14);
            if(loading){list.addView(new ProgressBar(a));return true;}
            if(failed){list.addView(a.button("Нет ответа · повторить",false,()->search(page)));return true;}
            JSONArray rows=found.optJSONArray("rows");
            list.addView(a.text("Найдено "+found.optInt("total")+" · "+term,16,a.ink,true));
            for(int i=0;i<rows.length();i++)card(list,rows.optJSONObject(i));
            LinearLayout paging=a.box(true);a.gap(list,12);list.addView(paging);
            if(page>0)paging.addView(a.button("Назад",false,()->search(page-1)));
            if(page<99&&(page+1)*15<found.optInt("total"))paging.addView(a.button("Далее",true,()->search(page+1)));
            return true;
        }
        for(JSONObject p:saved.values())if((folder.isEmpty()||contains(p,folder))&&
            (p.optString("title")+" "+p.optString("author")).toLowerCase(Locale.ROOT).contains(a.query.trim().toLowerCase(Locale.ROOT)))card(list,p);
        if(!folder.isEmpty()&&list.getChildCount()==0)list.addView(a.text("Сохрани статью из поиска в эту папку",15,a.muted,false));
        return !folder.isEmpty();
    }
    void card(LinearLayout list,JSONObject p){
        a.gap(list,12);LinearLayout card=a.box(false);a.shape(card,a.surface,18,14);list.addView(card);
        card.addView(a.text(p.optString("author")+" · "+p.optString("year"),13,a.muted,false));
        a.gap(card,6);card.addView(a.text(p.optString("title"),17,a.ink,true));a.gap(card,8);
        TextView summary=a.text(p.optString("summary"),14,a.muted,false);
        if(summary.length()>0){summary.setMaxLines(4);a.tap(summary,()->summary.setMaxLines(summary.getMaxLines()==4?500:4));card.addView(summary);}
        LinearLayout actions=a.box(true);card.addView(actions);
        a.grow(actions,a.button(saved.containsKey(key(p))?"В папках":"Сохранить",false,()->save(p)));
        a.gap(actions,6);a.grow(actions,a.button("Открыть",true,()->{
            try{a.startActivity(new Intent(Intent.ACTION_VIEW,Uri.parse(url(p))));}catch(ActivityNotFoundException e){a.toast("Нет приложения для ссылки");}
        }));
        a.action(actions,R.drawable.edit,a.accent,"Поделиться в ленте",()->{a.go(0);a.compose(p.optString("title")+"\n"+url(p));});
    }
}
