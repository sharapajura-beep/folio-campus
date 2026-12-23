using System;
using System.IO;
using System.Linq;
using System.Drawing;
using System.Windows.Forms;
using System.Reflection;
using System.Collections.Generic;
using System.Text;
class Folio:Form {
 static readonly Color Red=Color.FromArgb(189,16,48),Ink=Color.FromArgb(36,33,39),Soft=Color.FromArgb(255,235,240);
 static readonly string[] Names={"Лента","Кампус","Библиотека","Закладки","Профиль"};
 readonly string folder=Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),"FolioCampus","Demo");
 readonly HashSet<string> flags=new HashSet<string>();
 readonly List<string[]> items=new List<string[]>();
 readonly FlowLayoutPanel feed=new FlowLayoutPanel();
 readonly TextBox search=new TextBox();
 readonly Label heading=new Label();
 readonly Button[] nav=new Button[5];
 readonly Button compose;
 int tab;
 static Label LabelFor(string text,int size,bool bold=false){
  return new Label{Text=text,AutoSize=true,UseMnemonic=false,ForeColor=Ink,Font=new Font("Segoe UI",size,bold?FontStyle.Bold:FontStyle.Regular),Margin=new Padding(0,4,0,6)};
 }
 static Button Btn(string title,Action click,bool primary=false){
  var b=new Button{Text=title,FlatStyle=FlatStyle.Flat,AutoSize=true,Padding=new Padding(9,5,9,5),BackColor=primary?Red:Soft,ForeColor=primary?Color.White:Red,Cursor=Cursors.Hand};
  b.FlatAppearance.BorderSize=0;b.Click+=(s,e)=>click();return b;
 }
 Folio(){
  Font=new Font("Segoe UI",11);Text="Folio Campus · Демо";Size=new Size(1020,760);MinimumSize=new Size(820,620);
  StartPosition=FormStartPosition.CenterScreen;BackColor=Color.FromArgb(247,246,248);Icon=Icon.ExtractAssociatedIcon(Application.ExecutablePath);
  var asm=Assembly.GetExecutingAssembly();
  using(var input=new StreamReader(asm.GetManifestResourceStream("catalog")))
   while(!input.EndOfStream)items.Add(input.ReadLine().Split('|'));
  Directory.CreateDirectory(folder);
  if(File.Exists(Path.Combine(folder,"flags")))flags.UnionWith(File.ReadAllLines(Path.Combine(folder,"flags")));
  foreach(string file in Directory.GetFiles(folder,"*.post").OrderBy(x=>x))
   items.Insert(0,new[]{"0",Path.GetFileName(file),"Вы",File.ReadAllText(file),""});
  var sidebar=new Panel{Dock=DockStyle.Left,Width=215,BackColor=Color.White};
  var logo=new PictureBox{Image=Image.FromStream(asm.GetManifestResourceStream("icon")),SizeMode=PictureBoxSizeMode.Zoom};
  logo.SetBounds(18,24,38,38);sidebar.Controls.Add(logo);
  var brand=LabelFor("Folio Campus",14,true);brand.Location=new Point(62,30);sidebar.Controls.Add(brand);
  for(int i=0;i<5;i++){
   int idx=i;var b=Btn(Names[i],()=>{tab=idx;search.Clear();Render();});
   b.TextAlign=ContentAlignment.MiddleLeft;b.SetBounds(14,100+53*i,187,45);sidebar.Controls.Add(b);nav[i]=b;
  }
  var note=LabelFor("ДЕМО · Офлайн",10,true);note.ForeColor=Red;note.Location=new Point(20,405);sidebar.Controls.Add(note);
  var header=new Panel{Dock=DockStyle.Top,Height=136};
  heading.Font=new Font("Segoe UI",23,FontStyle.Bold);heading.SetBounds(24,18,340,50);header.Controls.Add(heading);
  compose=Btn("+  Новая запись",Compose,true);header.Controls.Add(compose);
  search.Font=new Font("Segoe UI",13);search.TextChanged+=(s,e)=>Render();header.Controls.Add(search);
  var caption=LabelFor("Поиск",11);caption.Location=new Point(26,84);header.Controls.Add(caption);
  header.Resize+=(s,e)=>{search.SetBounds(90,81,Math.Max(100,header.Width-120),32);compose.Location=new Point(header.Width-compose.Width-32,24);};
  feed.Dock=DockStyle.Fill;feed.WrapContents=false;feed.AutoScroll=true;feed.FlowDirection=FlowDirection.TopDown;feed.Padding=new Padding(20,0,0,20);
  Controls.Add(feed);Controls.Add(header);Controls.Add(sidebar);
  ResizeEnd+=(s,e)=>Render();Shown+=(s,e)=>Render();
 }
 void Compose(){
  using(var dialog=new Form{Text="Новая запись · Только на этом устройстве",Size=new Size(500,340),StartPosition=FormStartPosition.CenterParent,Font=Font}){
   var text=new TextBox{Multiline=true,MaxLength=2400,Dock=DockStyle.Fill};
   var submit=Btn("Добавить в ленту",()=>{if(text.Text.Trim().Length>0)dialog.DialogResult=DialogResult.OK;},true);
   submit.Dock=DockStyle.Bottom;dialog.Controls.Add(text);dialog.Controls.Add(submit);
   if(dialog.ShowDialog(this)!=DialogResult.OK)return;
   string id=DateTime.UtcNow.Ticks+".post";
   File.WriteAllText(Path.Combine(folder,id),text.Text.Trim());
   items.Insert(0,new[]{"0",id,"Вы",text.Text.Trim(),""});search.Clear();Render();
  }
 }
 void Toggle(string id){
  if(!flags.Add(id))flags.Remove(id);
  File.WriteAllLines(Path.Combine(folder,"flags"),flags);Render();
 }
 void Render(){
  heading.Text=Names[tab];compose.Visible=tab==0;
  for(int i=0;i<5;i++){nav[i].BackColor=i==tab?Soft:Color.White;nav[i].ForeColor=i==tab?Red:Ink;}
  feed.SuspendLayout();while(feed.Controls.Count>0)feed.Controls[0].Dispose();
  int width=Math.Max(390,feed.ClientSize.Width-65);
  if(tab==4)feed.Controls.Add(LabelFor("Мои записи и встречи · Данные только на этом устройстве",11));
  int count=0;
  foreach(var row in items){
   string save="s"+row[1],join="j"+row[1];
   if(!(tab==3?flags.Contains(save):tab==4?row[2]=="Вы"||flags.Contains(join):row[0]==tab.ToString()))continue;
   if(string.Join(" ",row.Skip(2)).IndexOf(search.Text.Trim(),StringComparison.CurrentCultureIgnoreCase)<0)continue;
   var card=new FlowLayoutPanel{AutoSize=true,FlowDirection=FlowDirection.TopDown,WrapContents=false,MinimumSize=new Size(width,0),BackColor=Color.White,Padding=new Padding(18),Margin=new Padding(4,0,4,14)};
   for(int i=2;i<5;i++){
    if(row[i].Length==0)continue;
    var l=LabelFor(row[i],i==3?15:11,i!=4);l.MaximumSize=new Size(width-40,0);if(i==2)l.ForeColor=Red;card.Controls.Add(l);
   }
   var actions=new FlowLayoutPanel{AutoSize=true,WrapContents=false};
   if(row[0]=="1")actions.Controls.Add(Btn(flags.Contains(join)?"Отменить запись":"Записаться",()=>Toggle(join),true));
   actions.Controls.Add(Btn(flags.Contains(save)?"Убрать из закладок":"В закладки",()=>Toggle(save)));
   card.Controls.Add(actions);feed.Controls.Add(card);count++;
  }
  if(count==0)feed.Controls.Add(LabelFor(search.Text.Length>0?"Ничего не найдено":tab==3?"Сохраните карточку из ленты, кампуса или библиотеки.":"Здесь появятся записи и встречи.",11));
  feed.ResumeLayout(true);
 }
 [STAThread] static void Main(){Application.EnableVisualStyles();Application.Run(new Folio());}
}
