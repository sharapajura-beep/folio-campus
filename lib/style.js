// The whole look of the app. Rules of the system, so it stays consistent:
// text 12 14 16 20 28 32 · weights 400 500 600, titles and buttons in Manrope 700 800 · corners --r (controls) --rl (cards) and round
// every topic has one colour pair: --kb behind, --kf in front (see Topic colours)
// spacing 4 8 12 16 24 32 · red is only for the logo, counters and warnings; the main action is violet.
const face=(file,range)=>`@font-face{font-family:Manrope;src:url(/manrope-${file}.woff2) format("woff2");font-weight:600 800;font-display:swap;unicode-range:${range}}`
const faces=face('latin','U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD')+
 face('latin-ext','U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+2113')+
 face('cyrillic','U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116')
export default faces+`
*{box-sizing:border-box}
:root{color-scheme:light;--blueb:#e2edff;--bluef:#1d57b8;--coralb:#ffe6df;--coralf:#b23514;--amberb:#fff0cc;--amberf:#8a5a00;--greenb:#d9f5e6;--greenf:#0c6e49;--violetb:#ece5ff;--violetf:#6340c4;--pinkb:#ffe2ee;--pinkf:#b3245f;--red:#b80f2e;--primary:#4a39ba;--primary-hover:#3b2c9e;--accent:#4433b0;--solid:#4a39ba;--tint:#eceafd;--ink:#1a1730;--grey:#5f5c75;--rule:#e6e4f0;--edge:#cbc8dc;--paper:#fff;--card:#fff;--field:#fff;--bg:#f5f4fb;--soft:#f1f0f8;--rose:#fdf0f2;--ok:#126946;--ok-tint:#e5f5ee;--ease:cubic-bezier(.22,.75,.23,1);--r:12px;--rl:20px;--title:Manrope,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif;--flame:linear-gradient(135deg,#6a3bd0,#c22f6c 62%,#e4513f);--lift:0 1px 2px #1a17300d,0 6px 20px #1a17300a;--dusk:linear-gradient(#14264f,#513a7d 52%,#d9657a 88%,#f59b78);--spring:cubic-bezier(.3,1.6,.5,1);--shadow:0 12px 40px #0f1b2826;--top:0px}
:root[data-theme=dark]{color-scheme:dark;--blueb:#1c3154;--bluef:#9cc3ff;--coralb:#4a261e;--coralf:#ffae98;--amberb:#42330f;--amberf:#ffd27a;--greenb:#143c2c;--greenf:#86e2b6;--violetb:#322858;--violetf:#c9b5ff;--pinkb:#4a2035;--pinkf:#ffa6c8;--red:#ff8b9f;--primary:#5f4fd6;--primary-hover:#6f60e2;--accent:#beb4ff;--solid:#5646c8;--tint:#2c2752;--ink:#eeecf8;--grey:#aaa6c2;--rule:#2c293f;--edge:#4b4766;--paper:#110f1c;--card:#1b1829;--field:#211e31;--bg:#110f1c;--soft:#272439;--lift:none;--rose:#43242d;--ok:#8bdcb4;--ok-tint:#1d3b30;--shadow:0 12px 40px #0009}

/* Base */
body{margin:0;color:var(--ink);font:16px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif;background:var(--bg)}
button,input,textarea,select,a{color:inherit;font:inherit}
button,a,summary,select{cursor:pointer;touch-action:manipulation}
[hidden]{display:none!important}
h1,h2,h3,p{margin:0 0 12px}
h1,h2{font:800 28px/1.2 var(--title);letter-spacing:-.03em}
h3{font:700 16px/1.35 var(--title);letter-spacing:-.01em}
b,strong{font-weight:600}
small,.muted,time{color:var(--grey);font-size:14px}
a{color:var(--accent);text-decoration:none;font-weight:500}
a:hover{text-decoration:underline}
:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.i{height:20px;width:20px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;flex:none}
.row,.who{display:flex;align-items:center;gap:8px}
.push{margin-left:auto}
.wrap{flex-wrap:wrap}
section,aside{min-width:0;overflow-wrap:anywhere}

/* Topic colours */
:root{--kb:var(--tint);--kf:var(--accent)}
:is(.tag.study,.stamp.study,.tone-study,.tone-lib,[data-a$=":study"],.shade0){--kb:var(--blueb);--kf:var(--bluef)}
:is(.tag.events,.stamp.event,.tone-event,.tone-events,[data-a$=":event"],[data-a$=":events"],.shade1){--kb:var(--coralb);--kf:var(--coralf)}
:is(.tag.market,.tone-market,.tone-search,[data-a$=":market"],.shade2){--kb:var(--amberb);--kf:var(--amberf)}
:is(.stamp.group,.tone-group,[data-a$=":group"],.shade3){--kb:var(--greenb);--kf:var(--greenf)}
:is(.tag.life,.tone-life,.tone-chat,[data-a$=":life"],.shade4){--kb:var(--violetb);--kf:var(--violetf)}
:is(.tone-saved,.shade5){--kb:var(--pinkb);--kf:var(--pinkf)}

/* Buttons */
button{display:inline-flex;align-items:center;justify-content:center;gap:8px;font:700 14px/20px var(--title);padding:8px 12px;border:0;border-radius:var(--r);background:none;transition:background .15s,color .15s,border-color .15s,transform .2s var(--spring),box-shadow .2s}
button:active:not(:disabled){transform:scale(.95)}
button:hover{background:var(--soft)}
button:disabled{opacity:.5;cursor:default}
.primary{color:#fff;background:var(--primary);padding:10px 18px;border-radius:24px}
.primary:hover{color:#fff;background:var(--primary-hover)}
.soft,.editUser,.blockUser{background:var(--card);border:1px solid var(--edge);color:var(--ink);padding:9px 17px;border-radius:24px}
.soft:hover,.editUser:hover,.blockUser:hover{background:var(--soft)}
.danger{color:var(--red)}
.danger:hover{color:var(--red);background:var(--rose)}
.marked{color:var(--accent)}
.marked .i{fill:currentColor}

/* Fields */
input,select,textarea{width:100%;min-width:0;padding:9px 12px;border:1px solid var(--edge);border-radius:var(--r);background-color:var(--field);line-height:22px}
input::placeholder,textarea::placeholder{color:var(--grey);opacity:1}
input:focus,textarea:focus,select:focus{outline:2px solid var(--accent);outline-offset:-1px}
input:is([type=checkbox],[type=radio]){width:18px;height:18px;margin:0;padding:0;flex:none;accent-color:var(--accent)}
input[type=search]{appearance:none}
select{appearance:none;padding-right:32px;text-overflow:ellipsis;background-image:linear-gradient(45deg,transparent 50%,var(--grey) 50%),linear-gradient(135deg,var(--grey) 50%,transparent 50%);background-size:5px 5px;background-repeat:no-repeat;background-position:calc(100% - 17px) 52%,calc(100% - 12px) 52%}
textarea{resize:none;field-sizing:content;min-height:120px;max-height:50vh}
label{display:block;font-size:14px;font-weight:500;margin:16px 0}
label :is(input:not([type=checkbox],[type=radio]),textarea,select){display:block;font-size:16px;font-weight:400;margin-top:6px}
#error{color:var(--red);font-size:14px}
details{margin:16px 0}
summary{display:flex;align-items:center;gap:8px;font-weight:500;list-style:none}
summary::-webkit-details-marker{display:none}
summary::before{content:'';width:7px;height:7px;margin:0 4px 0 2px;border:solid currentColor;border-width:0 2px 2px 0;transform:rotate(-45deg);transition:transform .25s var(--spring);flex:none}
details[open]>summary::before{transform:rotate(45deg)}
summary>:last-child:not(:only-child){margin-left:auto}
code{display:block;overflow-wrap:anywhere;background:var(--soft);border-radius:var(--r);padding:12px;font-size:14px;user-select:all;margin:8px 0}

/* Shell: a side bar on a computer, a top bar and tabs on a phone */
header{background:var(--card);z-index:5}
header img{width:32px;height:32px;border-radius:var(--r)}
header b{font:800 17px/1.4 var(--title);letter-spacing:-.03em;white-space:nowrap;color:var(--accent)}
header b span{color:var(--red)}
.name{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}
.avatar{position:relative;overflow:hidden;display:inline-grid;place-items:center;flex:none;width:40px;height:40px;border-radius:50%;font:800 14px/1 var(--title)}
.avatar{background:var(--kb);color:var(--kf)}
.avatar img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.badge{display:inline-grid;place-items:center;min-width:20px;height:20px;padding:0 6px;border-radius:10px;background:#c4183a;color:#fff;font-size:12px;font-weight:600;line-height:1}
main{width:min(1000px,100%);padding:0 32px;margin:32px auto 64px;display:grid;grid-template-columns:minmax(0,1fr) 248px;gap:40px}
#main h2{margin-bottom:16px}
body:not(.new) #lang{display:none}
body.new header{border-bottom:1px solid var(--rule)}
body.new header>div{max-width:1000px;margin:auto;padding:0 32px;display:flex;align-items:center;height:64px;gap:12px}
#lang{width:auto;border:0;background-color:transparent;font-size:14px;color:var(--grey)}
body.new :is(nav,.profile,.right){display:none}
nav{isolation:isolate;position:relative}
#marker{position:absolute;inset:0 auto auto 0;z-index:-1;transition:transform .38s var(--spring);pointer-events:none}
#marker::before{content:'';display:block;margin:auto;background:var(--tint)}
nav .on .i,#inbox[aria-current=page] .i{animation:hop .45s var(--spring)}
@media(min-width:811px){
 body:not(.new){padding-left:240px}
 body:not(.new)>header{position:fixed;inset:12px auto 12px 12px;width:228px;border-radius:24px;box-shadow:var(--lift)}
 body:not(.new)>header>div{height:100%;padding:20px 12px 12px;display:grid;grid-template:auto auto auto 1fr/32px minmax(0,1fr);align-content:start;gap:0 12px;overflow:hidden auto;scrollbar-width:none}
 body:not(.new) header img{margin-left:8px}
 body:not(.new) header b{align-self:center;margin-left:8px}
 nav{grid-column:1/-1;display:grid;gap:2px;margin-top:24px}
 nav button,#inbox,#profile{width:100%;justify-content:flex-start;gap:12px;padding:10px 12px;color:var(--grey);text-align:left}
 #inbox,#profile{grid-column:1/-1;position:relative}
 #inbox{margin-top:2px}
 :is(#inbox,#profile) .badge{margin-left:auto}
 #profile{align-self:end;padding:8px;color:var(--ink);min-height:48px}
 #profile .avatar{width:32px;height:32px;font-size:12px}
 #profile>.i{margin:0 6px}
 :is(nav button,#inbox):hover{color:var(--ink)}
 #inbox[aria-current=page]{background:var(--tint)}
 :is(nav .on,#inbox[aria-current=page]){color:var(--accent);font-weight:800}
 #marker{width:100%;transform:translateY(calc(var(--n)*42px))}
 #marker::before{height:40px;border-radius:20px}
 :is(nav button,#inbox,#profile){border-radius:20px}
 nav button:hover{background:none}
}
@media(min-width:811px) and (max-width:1300px){main{gap:24px;grid-template-columns:minmax(0,1fr) 216px}}
@media(min-width:811px) and (max-width:1160px){
 body:not(.new){padding-left:72px}
 body:not(.new)>header{width:64px;inset-inline-start:8px}
 body:not(.new)>header>div{grid-template-columns:40px;padding-inline:12px}
 body:not(.new) header img{margin-left:4px}
 body:not(.new) header b,.name{display:none}
 nav button,#inbox{font-size:0;gap:0;padding:10px}
 #profile{padding:4px;min-height:40px}
 :is(#inbox,#profile) .badge{position:absolute;top:0;right:-4px;margin:0}
 main{padding:0 24px;gap:32px;grid-template-columns:minmax(0,1fr) 232px}
}
@media(min-width:811px) and (max-width:1000px){body:not(.new) main{display:block;max-width:728px}.right{display:none}}
@media(max-width:810px){
 :root{--top:56px}
 body>header{position:sticky;top:0;border-bottom:1px solid var(--rule)}
 body>header>div,body.new header>div{height:56px;padding:0 16px;display:flex;align-items:center;gap:8px}
 header img{width:28px;height:28px}
 .name{display:none}
 body:not(.new) header .profile{margin-left:auto}
 #inbox:not([hidden]){margin-left:auto}
 #inbox:not([hidden])+#profile#profile{margin-left:0}
 #inbox{position:relative;padding:10px;color:var(--ink)}
 #inbox[aria-current=page]{color:var(--accent);background:var(--tint)}
 :is(#inbox,#profile) .badge{position:absolute;top:-1px;right:-3px;border:2px solid var(--card);box-sizing:content-box;min-width:10px;height:16px;padding:0 3px}
 #profile{padding:4px;min-width:40px;min-height:40px}
 #profile .avatar{width:32px;height:32px;font-size:12px}
 nav{position:fixed;inset:auto 12px calc(10px + env(safe-area-inset-bottom));display:flex;height:60px;padding:4px;border-radius:32px;background:var(--card);box-shadow:0 0 0 1px var(--rule),0 10px 30px #1a173029}
 nav button{flex:1;min-width:0;flex-direction:column;gap:2px;font-size:11px;line-height:14px;letter-spacing:-.02em;padding:6px 0;border-radius:28px;color:var(--grey);white-space:nowrap}
 nav button:hover{background:none}
 nav .on{color:var(--accent)}
 #marker{inset:4px auto 4px 4px;width:calc((100% - 8px)/5);transform:translateX(calc(var(--n)*100%))}
 #marker::before{height:100%;border-radius:28px}
 main,body.new main{display:block;max-width:660px;margin:16px auto calc(96px + env(safe-area-inset-bottom));padding:0 16px}
 .right{display:none}
}
@media(max-width:374px){nav button{font-size:10px;letter-spacing:-.03em}main,body.new main{padding:0 12px}}

/* Cards share one frame */
.box,.publish,.activity,.paperCard,.prefCard,.userPanel,.talkList,.talk,.catalogWait,.firstPost,.quietBoard,.bookmarkIntro,.emptyBooks,.blankUser{background:var(--card);border:1px solid var(--rule);border-radius:var(--rl);box-shadow:var(--lift)}
.box{padding:20px;margin:0 0 12px}
.pageNote,.bookmarkPrivate{display:flex;align-items:center;gap:6px;margin:-12px 0 16px}
.bookmarkPrivate .i{width:16px;height:16px}
.bookmarkHead{display:flex;align-items:baseline;gap:8px}
.bookmarkHead b{font-size:16px;font-weight:400;color:var(--grey)}

/* Empty places */
.firstPost,.quietBoard,.bookmarkIntro,.emptyBooks,.blankUser{display:grid;justify-items:center;text-align:center;padding:32px 24px}
.blank{display:grid;place-items:center;width:148px;height:112px;border-radius:44px;background:var(--kb);color:var(--kf);margin-bottom:16px}
.drawing{display:block;width:96px;height:72px;fill:currentColor;overflow:visible}
:is(.firstPost,.quietBoard,.bookmarkIntro,.emptyBooks,.blankUser) h3{margin:0}
:is(.firstPost,.quietBoard,.bookmarkIntro,.emptyBooks,.blankUser) p{margin:4px 0 0;max-width:340px;font-size:14px;color:var(--grey)}
:is(.firstPost,.quietBoard,.bookmarkIntro,.emptyBooks,.blankUser) button{margin-top:20px}

/* Right column: plain lists, no frames */
.right{align-self:start;position:sticky;top:32px}
.right .box{padding:16px;margin:0 0 12px}
.right>small{display:block;padding:4px 16px}
.right h3{font-size:14px;margin:0 0 6px}
.right .box>:last-child{padding-bottom:0}
.right a,.right button{display:flex;width:100%;justify-content:space-between;padding:8px 0;font-size:14px;font-weight:400;color:var(--grey);border:0;border-radius:0;background:none;text-align:left}
.right :is(a,button):hover{color:var(--accent);background:none;text-decoration:none}
.right a::after{content:'↗';font-size:12px}
.right .side button,.right .agenda .soft{justify-content:flex-start}
.right .agenda button:not(.soft){display:block;color:var(--ink);overflow-wrap:anywhere}
.right .agenda small{display:block}
.right small{font-size:12px;line-height:1.5}

/* Feed */
.feedHead{position:relative;isolation:isolate;overflow:hidden;color:#fff;background:var(--dusk);border-radius:28px;padding:20px 20px 104px;margin-bottom:-60px}
.feedHead .pragueScene{position:absolute;inset:auto 0 0;width:100%;height:132px;z-index:-1}
.feedHead .sceneSun{fill:#ffd9a0;transform:translateY(44px)}
#main .feedHead h2{font-size:32px}
.feedHead .choose select{color:#fff;border-color:#fff3;background-color:#ffffff2b;background-image:linear-gradient(45deg,transparent 50%,#fff 50%),linear-gradient(135deg,#fff 50%,transparent 50%)}
.feedHead .choose option{color:var(--ink);background:var(--card)}
.feedHead button{color:#fff}
.feedHead button:hover{background:#ffffff2b}
.feedHead+.publish{position:relative;margin:0 20px 24px;border-color:transparent;box-shadow:0 10px 30px #1a17301f}
.feedTools{display:flex;align-items:center;gap:8px}
#main .feedTools h2{margin:0 auto 0 0;white-space:nowrap}
.choose select{width:auto;max-width:260px;font-size:14px;font-weight:500;padding-block:7px}
.choose button{white-space:nowrap}
.publish{padding:16px 16px 8px;margin-bottom:24px}
.publish .row{gap:12px}
.writeHere{flex:1;justify-content:space-between;border-radius:24px;background:var(--soft);color:var(--grey);font-weight:400;padding:10px 12px;text-align:left}
.writeHere:hover{background:var(--tint)}
.writeHere .i{order:2}
.quick{display:flex;gap:4px;margin:8px 0 0 40px}
.quick button{color:var(--grey);white-space:nowrap}
.quick .i{color:var(--violetf)}.quick button:nth-child(2) .i{color:var(--pinkf)}.quick button:nth-child(3) .i{color:var(--coralf)}
.quick button:hover{color:var(--ink)}
.feedBar{display:flex;align-items:center;justify-content:space-between;gap:16px;margin-bottom:12px}
.sortBar,.shelfSwitch{display:flex;flex:none;background:var(--soft);border-radius:20px;padding:3px}
.sortBar button,.shelfSwitch button{padding:5px 12px;border-radius:17px;color:var(--grey);white-space:nowrap}
.sortBar .chosen,.shelfSwitch [aria-pressed=true]{background:var(--card);color:var(--ink);box-shadow:0 1px 2px #0f1b2829}
[data-theme=dark] :is(.sortBar .chosen,.shelfSwitch [aria-pressed=true]){background:var(--edge)}
#order{display:none}
.chips,.boardTabs{display:flex;gap:4px;min-width:0;overflow-x:auto;scrollbar-width:none}
.feedBar .chips{order:-1}
:is(.chips,.boardTabs) button{flex:none;padding:6px 12px;color:var(--grey);white-space:nowrap}
:is(.chips,.boardTabs) button:hover{color:var(--ink)}
:is(.chips,.boardTabs) button{border-radius:20px}
:is(.chips .active,.boardTabs [aria-pressed=true]),:is(.chips .active,.boardTabs [aria-pressed=true]):hover{background:var(--kf);color:var(--kb)}
.person{padding:0;gap:12px;font-size:16px;text-align:left;justify-content:flex-start;overflow-wrap:anywhere;min-width:0}
.person:hover{background:none}
.person:hover b{text-decoration:underline}
.person b{min-width:0;overflow-wrap:anywhere;line-height:20px}
.mask{display:flex;align-items:center;gap:12px}
.mask .avatar{--kb:var(--soft);--kf:var(--grey)}
.who{align-items:flex-start}
.who>div{min-width:0}
.who :is(.person,.mask) b{align-self:flex-start;padding-bottom:20px}
.who .meta{display:block;position:relative;margin:-20px 0 0 52px;line-height:20px;pointer-events:none}
.tag{flex:none;font:700 12px/22px var(--title);padding:0 10px;border-radius:10px;background:var(--kb);color:var(--kf)}
.social article.box{transition:border-color .2s,box-shadow .2s}
@media(hover:hover){.social article.box:hover{border-color:var(--edge);box-shadow:0 6px 20px #0f1b280f}}
.post{white-space:pre-wrap;overflow-wrap:anywhere;margin:12px 0 16px;font-size:17px;line-height:1.5}
.foot{gap:8px;flex-wrap:wrap;color:var(--grey);margin:0 -4px -4px}
.foot button{padding:8px}
.foot .marked{color:var(--accent)}
.foot .danger{color:var(--red)}
.voteBar,.foot [data-a^="chat:"]{border-radius:20px;background:var(--soft)}
.voteBar{display:flex;align-items:center;transition:background .2s}
.voteBar:has(.voted){background:var(--tint)}
.voteBar button{border-radius:50%}
.foot [data-a^="chat:"]{padding-inline:12px}
.voteBar b{font:800 14px/20px var(--title);min-width:16px;text-align:center;color:var(--ink)}
.voteBar .voted{color:var(--accent)}
.voteBar .voted .i{stroke-width:2.6}
.reply{border-left:2px solid var(--rule);padding-left:16px;margin:16px 0}
.reply .avatar{width:28px;height:28px;font-size:12px}
.reply .person{font-size:14px;gap:8px}
.reply p{white-space:pre-wrap;overflow-wrap:anywhere;margin:4px 0 0}
.pollView{display:grid;gap:8px;margin:12px 0}
.pollView button{justify-content:space-between;text-align:left;padding:11px 16px;border:1px solid transparent;border-radius:22px;background:linear-gradient(var(--violetb),var(--violetb)) 0/var(--pct) 100% no-repeat var(--soft)}
.pollView button:hover{background-color:var(--soft);border-color:var(--accent)}
.pollView button[aria-pressed=true]{border-color:var(--accent);color:var(--accent)}
.pollView span{min-width:0;overflow-wrap:anywhere}
.hero{position:relative;isolation:isolate;overflow:hidden;background:linear-gradient(110deg,#14264f,#513a7d 60%,#d9657a);color:#fff;border-radius:var(--rl);padding:24px;margin-bottom:16px}
.hero h1{font-size:20px;margin-bottom:4px}
.hero p{margin:0;font-size:14px;max-width:460px}
.hero a{display:inline-block;margin-top:12px;color:#fff;font-size:14px;text-decoration:underline}
.hero img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.4;z-index:-1}
.hero.custom{background:#0c1a26}
.caps{font-size:12px;font-weight:500;margin-bottom:8px;opacity:.8}
.stories{display:flex;gap:12px;overflow-x:auto;scrollbar-width:none;margin:0 0 16px;padding:4px 0}
.stories button{flex:none;flex-direction:column;gap:6px;padding:2px;font-size:12px;line-height:16px;max-width:76px}
.stories button:hover{background:none}
.stories button>span:last-child{max-width:72px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.newstory,.ring{display:grid;place-items:center;width:60px;height:60px;border-radius:50%}
.ring{background:conic-gradient(#c22f6c,#f0705a,#6a3bd0,#c22f6c);transition:transform .3s var(--spring)}
.stories button:hover .ring{transform:scale(1.06) rotate(6deg)}
.ring .avatar{box-shadow:0 0 0 2px var(--bg)}
.newstory{border:2px dashed var(--edge);color:var(--accent)}
.ring .avatar{width:48px;height:48px}
.launchCreate{display:none}
@media(max-width:810px){
 .feedView .publish,#main .feedTools h2{display:none}
 .feedHead,.feedHead+.publish{margin:-16px -16px 16px}
 .feedHead{border-radius:0 0 28px 28px;padding:16px 16px 60px}
 .feedHead .pragueScene{height:76px}
 .feedTools{gap:4px}
 .choose{flex:1;min-width:0}
 .choose select{flex:1;max-width:none;font-size:16px}
 .choose button .i{display:none}
 .feedBar{gap:8px}
 .feedBar .chips{flex:1;margin-left:-16px;padding:0 20px 0 16px;mask-image:linear-gradient(90deg,transparent,#000 16px calc(100% - 24px),transparent);-webkit-mask-image:linear-gradient(90deg,transparent,#000 16px calc(100% - 24px),transparent)}
 .sortBar{display:none}
 #order{display:block;flex:none;width:auto;max-width:42%;border:0;border-radius:20px;background-color:var(--card);box-shadow:var(--lift);font:700 14px/20px var(--title);padding-block:7px}
 .box{padding:16px}
 .feedView .launchCreate{display:flex;position:fixed;z-index:4;bottom:calc(84px + env(safe-area-inset-bottom));right:max(16px,calc(50vw - 314px));width:56px;height:56px;padding:0;border-radius:50%;color:#fff;background:var(--flame);box-shadow:0 8px 22px #8a2f7a59;transition:transform .2s var(--ease),opacity .2s}
 .launchCreate .i{width:24px;height:24px}
 body.feedView.scrolledDown .launchCreate:not(:focus-visible){transform:translateY(24px);opacity:0;pointer-events:none}
}

/* Campus */
.launchers{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-bottom:24px}
.launchers button{display:grid;justify-content:stretch;justify-items:start;align-content:start;gap:2px;padding:16px;text-align:left;background:var(--kf);color:var(--kb);--line:var(--kf);border-radius:24px;overflow-wrap:anywhere}
.launchers button:hover{transform:translateY(-4px);box-shadow:0 10px 24px color-mix(in srgb,var(--kf) 22%,transparent)}
.launchers .drawing{margin-bottom:12px}
.launchers :is(strong,small){min-width:0;line-height:20px}
.launchers strong{font:800 18px/22px var(--title);letter-spacing:-.02em}
.launchers small{font-weight:400;font-size:12px;line-height:16px;color:inherit}
.boardSearch{position:relative}
.boardSearch .i{position:absolute;left:12px;top:11px;color:var(--grey);pointer-events:none}
#findActivity{padding-left:40px}
.boardTabs{margin:12px 0}
.activity{display:grid;grid-template-columns:48px minmax(0,1fr);gap:12px 16px;padding:20px;margin-bottom:12px;font-size:14px;overflow-wrap:anywhere}
.activity h3{margin:2px 0 4px}
.activity h3 button{display:inline;padding:0;background:none;color:inherit;font:inherit;text-align:left;white-space:normal;overflow-wrap:anywhere}
.activity h3 button:hover{text-decoration:underline}
.activity p{margin:8px 0;white-space:pre-wrap}
.activity p:empty{display:none}
.activity small{font-size:12px}
.stamp{display:grid;place-items:center;align-content:center;height:52px;border-radius:var(--r);background:var(--kb);color:var(--kf);font:700 12px/16px var(--title)}
.stamp strong{font:800 22px/24px var(--title)}
.stamp .hour{font-size:14px;line-height:20px}
.dayTitle{margin:24px 0 12px;font-size:16px}
.dayTitle::first-letter{text-transform:uppercase}
.activity.whole{margin-top:12px}
.activity.whole h3{font-size:22px;line-height:28px}
.guests{grid-column:1/-1}
.guests .row{gap:8px;flex-wrap:wrap;margin-top:8px}
.back .i{transform:rotate(180deg)}
.manage .only{width:40px;height:40px;padding:0}
.instead{display:flex;align-items:center;gap:12px;font-size:14px}
.instead button{flex:none}
.activity .manage{grid-column:1/-1;display:flex;align-items:center;gap:8px;flex-wrap:wrap;border-top:1px solid var(--rule);padding-top:12px}
.activity .manage>:first-child{margin:0 auto 0 0;min-width:0}
.activity summary{color:var(--grey)}
.activity details button{padding:4px 8px}
.activity .manage>button:not(.primary){color:var(--grey)}
#dialogform .planHint{display:block;background:var(--soft);border-radius:var(--r);padding:12px}
#dialogform input[type=datetime-local]{max-width:100%;appearance:none;min-height:42px}
@media(max-width:600px){
 .launchers{gap:8px;margin-bottom:16px}
 .launchers button{padding:12px 10px;justify-items:center;text-align:center}
 .launchers .drawing{width:64px;height:48px;margin-bottom:8px}
 .launchers strong{font-size:14px;line-height:18px}
 .launchers small{display:none}
 .activity{padding:16px;column-gap:12px}
}
@media(max-width:374px){.launchers button{padding:10px 8px}.launchers strong{font-size:12px;line-height:16px}}

.menzaCard{display:flex;align-items:center;gap:16px;width:100%;padding:16px;margin-bottom:16px;text-align:left;color:var(--ink)}
.menzaCard span{flex:1;min-width:0}
.menzaCard :is(strong,small){display:block}
.menzaCard strong{font:800 16px/22px var(--title)}
.menzaCard small{font-weight:400;color:var(--grey)}
.menzaCard .i:first-child{color:var(--coralf)}
.dishes{list-style:none;margin:0 0 16px;padding:0}
.dishes li{display:flex;gap:16px;justify-content:space-between;padding:12px 0;border-bottom:1px solid var(--rule)}
.dishes li>div:first-child{min-width:0;overflow-wrap:anywhere}
.dishes :is(b,li>div>small){display:block}
.dishes small{color:var(--grey);font-size:12px}
.dishes abbr{text-decoration:none}
.cost{flex:none;display:grid;align-content:start;justify-items:end;font-size:14px;font-variant-numeric:tabular-nums}
.cost span:first-child{font-weight:700}
.noMenu{padding:24px 0;text-align:center}
.noMenu :is(h3,p){margin:0 0 4px}
.calendarLinks{display:grid;gap:8px;margin:16px 0}
.calendarLinks a{padding:12px 16px;border:1px solid var(--rule);border-radius:var(--r);font-weight:600}

/* Library */
#search{position:relative;padding:12px;margin-bottom:24px}
#search .row{gap:8px}
#search .row+.row{margin-top:8px}
#search .queryRow{position:relative}
#search .queryRow .primary{flex:none;white-space:nowrap;min-width:42px;min-height:42px}
#search select{flex:1;font-size:14px;padding-block:7px}
#catalogMenu{position:absolute;inset:calc(100% + 6px) 0 auto;z-index:4;border:1px solid var(--rule);background:var(--card);box-shadow:var(--shadow);border-radius:var(--r);max-height:min(420px,48dvh);overflow-y:auto;overscroll-behavior:contain}
#catalogItems [role=option]{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 12px;cursor:pointer}
#catalogItems [role=option]:is(:hover,[aria-selected=true]){background:var(--tint)}
#catalogItems span{min-width:0}
#catalogItems b{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font-size:14px;font-weight:500}
#catalogItems small{display:block;font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#catalogItems [role=option]>small{flex:none}
#catalogStatus:not(:empty){padding:10px 12px;color:var(--grey);font-size:14px}
.shelfSwitch{margin-bottom:16px}
.shelfSwitch button{flex:1}
.shelfTop,.shelfTitle{flex-wrap:wrap;margin-bottom:12px}
:is(.shelfTop,.shelfTitle) h3{margin:0;min-width:0;overflow-wrap:anywhere}
.shelfTitle h3{flex:1 1 110px}
.shelfTitle button{white-space:nowrap}
.folders{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:8px;max-height:240px;overflow:auto;margin:-2px -2px 22px;padding:2px}
.folders button{justify-content:flex-start;min-width:0;padding:11px 12px;background:var(--card);border:1px solid var(--rule);text-align:left}
.folders button:hover{border-color:var(--edge)}
.folders .i{color:var(--bluef);fill:var(--blueb)}
.folders button:nth-child(5n+3) .i{color:var(--coralf);fill:var(--coralb)}
.folders button:nth-child(5n+4) .i{color:var(--greenf);fill:var(--greenb)}
.folders button:nth-child(5n+5) .i{color:var(--violetf);fill:var(--violetb)}
.folders button:nth-child(5n+6) .i{color:var(--amberf);fill:var(--amberb)}
.folders b{flex:1;min-width:0;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.folders span{order:2;color:var(--grey);font-weight:400}
.folders button[aria-pressed=true]{background:var(--tint);border-color:var(--accent)}
.folders [aria-pressed=true] b{color:var(--accent)}
#bookFilter{margin-bottom:12px}
.paperCard{padding:20px;margin:0 0 12px;font-size:14px}
.paperCard h3{margin:0 0 4px}
.paperCard p{margin:0 0 12px}
.paperCard>.row{border-top:1px solid var(--rule);padding-top:12px;gap:16px}
.folderTags{display:flex;gap:4px;flex-wrap:wrap}
.folderTags:not(:empty){margin-bottom:12px}
.folderTags button{padding:2px 8px;font-size:12px;border-radius:6px;background:var(--soft);color:var(--grey)}
#paperResults>.row{margin-bottom:12px}
#paperResults>.soft{margin-bottom:12px}
#paperResults>a{display:inline-block;margin:0 12px 12px 0;font-size:14px}
.catalogWait{display:grid;justify-items:center;gap:12px;padding:24px;color:var(--grey);font-size:14px}
.folderChoices{max-height:30vh;overflow:auto}
.folderChoices label{display:flex;align-items:center;gap:12px;padding:10px 0;margin:0;border-bottom:1px solid var(--rule);cursor:pointer}
@media(max-width:600px){
 #search .primary span{display:none}
 #search .queryRow .primary{padding:0}
 #search select{font-size:16px}
 .folders{grid-template-columns:repeat(2,minmax(0,1fr))}
 .paperCard{padding:16px}
 .paperCard>.row{gap:12px}
}

/* Saved */
.topicTitle{margin:32px 0 12px}
.topicGrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.topicGrid button{justify-content:flex-start;gap:12px;padding:15px 16px;background:var(--kb);color:var(--kf);border-radius:var(--rl);text-align:left;overflow-wrap:anywhere}
.topicGrid button:hover{transform:translateY(-2px)}
.topicGrid button:hover .i{animation:hop .45s var(--spring)}
#bookmarkSearch+.chips{margin:12px 0}

/* Profile */
.editProfile main,.inChat main{display:block}
.inChat main{max-width:1000px}
:is(.editProfile,.inChat) .right{display:none}
@media(min-width:1001px){.preferences .prefLinks{display:none}}
.userPanel{overflow:hidden}
.accountCover{background:var(--dusk);overflow:hidden}
.accountCover svg{display:block;height:100%;max-width:100%;margin-left:auto}
.accountCover.photoCover img{width:100%;height:100%;object-fit:cover;display:block}
.accountCover.cover-sunset{background:radial-gradient(ellipse 75% 100% at 108% 143%,#52244e 68%,transparent 69%),radial-gradient(ellipse 90% 116% at 0% 143%,#ae3459 67%,transparent 68%),radial-gradient(circle at 68% 60%,#fff3b7 0 11%,transparent 11.3%),linear-gradient(150deg,#a23d77,#ff7c68 56%,#ffd487)}
.accountCover.cover-waves{background:repeating-radial-gradient(ellipse 75% 170% at 5% 160%,transparent 0 6%,#ffffff66 6.1% 6.4%,transparent 6.5% 9%),linear-gradient(124deg,#183966,#1e7191 50%,#87dccb)}
.accountCover.cover-graphite{background:linear-gradient(132deg,#24232a 34%,transparent 34%),linear-gradient(65deg,#44424d 58%,#e13549 58% 60%,#16151b 60% 83%,#35343c 83%)}
.coverWrap{position:relative}
.coverWrap .accountCover,#coverPreview .accountCover{aspect-ratio:4/1}
.coverChange{position:absolute;right:12px;top:12px;background:#0c1a26b3;color:#fff;font-size:12px;padding:6px 10px}
.coverChange:hover{background:#0c1a26e6}
.coverChange .i{width:16px;height:16px}
.userInfo{padding:0 24px 24px}
.userActions{align-items:flex-end;margin-bottom:12px}
.userActions .avatar{width:96px;height:96px;font-size:32px;box-shadow:0 0 0 4px var(--card)}
.userActions>.avatar,.liveFace{margin-top:-48px}
.liveFace{padding:0;border-radius:50%;box-shadow:0 0 0 6px var(--accent)}
.userActions .push{margin-top:16px}
.writeUser+.blockUser{margin-left:0}
.writeUser,.blockUser{white-space:nowrap}
.userInfo h1{margin:0 0 4px}
.userFaculty,.onlyMe{display:flex;align-items:center;gap:8px;color:var(--grey);font-size:14px}
.bio{white-space:pre-wrap;overflow-wrap:anywhere}
.userInfo .bio{margin:16px 0 0}
.userLinks{display:flex;gap:4px 16px;flex-wrap:wrap;margin-top:16px;font-size:14px}
.userTabs{display:flex;align-items:center;gap:24px;margin:16px 0;border-bottom:1px solid var(--rule)}
.userTabs h3{margin:12px 0}
.userTabs button:not(.primary){padding:12px 0;margin-bottom:-1px;color:var(--grey);border-radius:0;border-bottom:2px solid transparent}
.userTabs button:not(.primary):hover{background:none;color:var(--ink)}
.userTabs button.current{color:var(--accent);border-color:var(--accent)}
.userTabs .primary{padding:8px;margin-bottom:8px}
.onlyMe{margin:0 0 16px}
@media(max-width:810px){
 .userInfo{padding:0 16px 16px}
 .userActions .avatar{width:80px;height:80px;font-size:24px}
 .userActions>.avatar,.liveFace{margin-top:-40px}
 .userActions .push{margin-top:12px}
}
@media(max-width:480px){.writeUser+.blockUser{font-size:0;gap:0;padding:9px}}

/* Settings */
.editProfile main{max-width:664px}
.returnAccount,.backPrefs{padding:4px 0;margin-bottom:12px;color:var(--grey)}
:is(.returnAccount,.backPrefs):hover{background:none;color:var(--ink)}
:is(.returnAccount,.backPrefs) .i{transform:rotate(180deg);width:16px;height:16px}
.prefGrid h3{font-size:14px;color:var(--grey);margin:24px 0 8px}
.prefCard{overflow:hidden}
.accountCard .accountCover{display:none}
.accountBody{display:flex;align-items:center;gap:16px;padding:16px;flex-wrap:wrap}
.accountBody .avatar{width:56px;height:56px;font-size:20px}
.accountBody>div{flex:1;min-width:120px;overflow-wrap:anywhere}
.accountBody h3{font-size:16px;color:var(--ink);margin:0}
.prefRow{margin:0;padding:14px 16px;min-height:52px;display:flex;align-items:center;text-align:left;gap:12px;width:100%;font-size:14px;font-weight:500;border-radius:0;color:var(--ink)}
.prefRow+.prefRow,.securityButtons+.prefRow{border-top:1px solid var(--rule)}
a.prefRow:hover{text-decoration:none;background:var(--soft)}
.prefRow>.i{width:16px;height:16px;color:var(--grey)}
.prefIcon{display:grid;color:var(--grey)}
.prefText{flex:1;min-width:0;overflow-wrap:anywhere}
.prefText small{display:block;font-weight:400}
#prefLang,#prefTheme{margin:0;width:auto;max-width:48%;font-size:14px;padding-block:6px}
.securityState{font-size:12px;font-weight:500;padding:2px 8px;background:var(--soft);color:var(--grey);border-radius:6px}
.securityState.secure{background:var(--ok-tint);color:var(--ok)}
.securityButtons{display:flex;gap:8px;flex-wrap:wrap;padding:0 16px 16px 48px}
.prefLinks a{display:flex;align-items:center;justify-content:space-between;padding:12px 16px;color:var(--ink);font-size:14px}
.prefLinks a+a{border-top:1px solid var(--rule)}
.prefLinks a:hover{background:var(--soft);text-decoration:none}
.prefLinks .i{width:16px;height:16px;color:var(--grey)}
.prefLogout{display:block;margin-top:24px}
.prefLogout button,.prefDelete{padding-inline:8px;margin-left:-8px;color:var(--red)}
.prefDelete{color:var(--grey);margin-top:4px}
.prefNote{display:block;margin-top:24px;border-top:1px solid var(--rule);padding-top:16px;font-size:12px}
.blockedRow{padding:8px 0}
.updateCard{margin-bottom:16px}
.appLinks{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:16px}
.appLinks a{display:inline-flex;align-items:center;gap:8px;background:var(--tint);padding:10px 14px;border-radius:12px;font-size:14px;font-weight:600}
#profile{position:relative}
#closed p{overflow-wrap:anywhere}
.tools{flex-wrap:wrap;margin-top:12px}
.tools button{white-space:nowrap}
.closeUser{margin:8px 0 0 -8px;padding-inline:8px}
.inviteHint{display:block;margin:0 0 16px}

:is(.switch.switch,.toggleLine input){appearance:none;width:46px;height:28px;border:0;border-radius:14px;background:var(--edge);position:relative;cursor:pointer;transition:background .2s}
:is(.switch,.toggleLine input)::after{content:'';position:absolute;inset:3px auto 3px 3px;width:22px;border-radius:11px;background:#fff;box-shadow:0 1px 3px #0004;transition:transform .3s var(--spring),width .2s}
:is(.switch,.toggleLine input):active::after{width:26px}
:is(.switch,.toggleLine input):checked{background:var(--solid)}
:is(.switch,.toggleLine input):checked::after{transform:translateX(18px)}
:is(.switch,.toggleLine input):checked:active::after{transform:translateX(14px)}

/* First profile and editing it */
body.new main{display:block;max-width:1000px}
body.new #main:has(#settings){display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:32px;align-items:start}
.welcome{position:sticky;top:32px;overflow:hidden;background:var(--dusk);color:#fff;border-radius:var(--rl);min-height:520px;padding:32px}
.welcome h1{font-size:32px;line-height:1.2;margin:0 0 12px}
.welcome p{margin:0;opacity:.85}
.welcome svg{position:absolute;inset:auto 0 0;width:100%;height:200px}
.welcome .sceneSun{animation:sunrise 1.4s var(--ease) backwards}
:is(.welcome,.feedHead) .pragueScene g{opacity:1}
:is(.welcome,.feedHead) :is([fill="#c3a9d6"],[fill="#dccbe8"]){fill:#6a427f}
:is(.welcome,.feedHead) [fill="#b59ccc"]{fill:#5b3873}
:is(.welcome,.feedHead) [fill="#2b3270"]{fill:#232a5c}
:is(.welcome,.feedHead) [fill="#1d2450"]{fill:#171d45}
#settings{padding:24px;margin:0}
#settings h2{margin:0 0 20px}
#settings .muted{margin:0 0 16px}
#settings textarea{min-height:84px}
#settings details{border-block:1px solid var(--rule);margin:16px 0}
#socials+#options{margin-top:-17px}
#settings summary{padding:14px 0;font-size:14px}
#count,#length{float:right}
#follow{max-height:290px;overflow:auto;overscroll-behavior:contain}
.school{display:flex;gap:12px;align-items:center;padding:10px 4px;margin:0;font-weight:400;border-top:1px solid var(--rule);cursor:pointer}
.school b{min-width:48px}
#settings .handle{display:grid;grid-template-columns:104px 1fr;align-items:center}
#settings .handle input{margin:0}
.new .stick button{width:100%}
.photoedit{gap:16px;margin:0 0 20px}
.photoedit small{display:block;margin-top:6px;font-size:12px}
#sample .avatar{width:72px;height:72px;font-size:24px}
#main:has(#unlock){display:block}
#unlock,.unlockExit{max-width:440px;margin:24px auto 0}
#unlock .primary{width:100%}
@media(max-width:810px){
 body.new #main:has(#settings){display:block}
 .welcome{position:relative;top:0;min-height:0;padding:20px 20px 88px;margin-bottom:16px}
 .welcome h1{font-size:20px;margin-bottom:4px}
 .welcome p{font-size:14px}
 .welcome svg{height:72px}
 #settings{padding:16px}
}

/* Dialogs */
dialog{border:0;border-radius:28px;color:inherit;background:var(--card);width:min(480px,94%);max-height:90dvh;padding:24px;overscroll-behavior:contain;box-shadow:var(--shadow)}
dialog::backdrop{background:#0c1a2680}
dialog h2{margin:0;font-size:22px;overflow-wrap:anywhere}
dialog>.row:first-child{margin-bottom:16px}
dialog [data-a=close]{width:36px;height:36px;padding:0;flex:none;color:var(--grey);background:var(--soft);border-radius:50%}
dialog [data-a=close] .i{width:16px;height:16px;stroke-width:2.4}
#dialogform{overflow-wrap:anywhere}
#dialogform h3{margin:16px 0 8px}
#dialogform>#error{margin:12px 0 0}
#dialogform>#error:empty{display:none}
#dialogform>button.primary{width:100%;margin-top:16px}
#dialogform .mediaPick{position:relative;display:flex;align-items:center;gap:12px;padding:12px;border:1px dashed var(--edge);border-radius:var(--r);cursor:pointer}
.mediaPick:hover{border-color:var(--accent)!important}
.mediaPick:focus-within{outline:2px solid var(--accent);outline-offset:2px}
.mediaPick svg{width:24px;height:24px;color:var(--grey);flex:none;fill:none;stroke:currentColor;stroke-width:1.7}
.mediaPick span{min-width:0}
.mediaPick small{display:block;font-size:12px;font-weight:400;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#dialogform .mediaPick input{position:absolute;inset:0;opacity:0;width:100%;height:100%;cursor:pointer;margin:0;padding:0}
.toggleLine{display:flex;flex-direction:row-reverse;justify-content:space-between;gap:12px;align-items:center;cursor:pointer}
.topics{display:flex;flex-wrap:wrap;gap:8px}
.topic.topic{display:flex;margin:0;padding:8px 14px;border-radius:20px;background:var(--kb);color:var(--kf);font:700 14px/20px var(--title);cursor:pointer;transition:background .2s,color .2s,transform .2s var(--spring)}
.topic:active{transform:scale(.95)}
.topic:has(:checked){background:var(--kf);color:var(--kb)}
.topic input{position:absolute;opacity:0;width:1px;height:1px}
.topic:focus-within:has(:focus-visible){outline:2px solid var(--accent);outline-offset:2px}
.privacyNote{display:block;margin:-8px 0 12px;font-size:12px}
#optionsBlock input{margin-bottom:8px}
.createMenu{display:grid;gap:4px;margin:0 -8px}
.createMenu button{justify-content:flex-start;gap:16px;padding:14px 8px;font-size:16px}
.createMenu .i{color:var(--accent)}
.cover{width:100%;display:block;max-height:180px;object-fit:contain;margin-bottom:12px}
.qr svg{display:block;width:min(205px,100%);height:auto;margin:auto}
.storyview{border-radius:var(--r);overflow:auto;max-height:58vh;margin:16px 0;background:linear-gradient(150deg,#14264f,#513a7d 60%,#b04a72);color:#fff;font-size:20px}
.storyview p{padding:32px 24px;margin:0;white-space:pre-wrap}
.storyview.withpic{background:#14181d;font-size:16px}
.withpic p{padding:12px 16px}
.storyview img{width:100%;display:block;max-height:48vh;object-fit:contain}
#coverPreview{border-radius:var(--r);overflow:hidden;margin:12px 0;background:var(--soft)}
#coverPreview canvas{width:100%;height:auto;display:block;touch-action:none;cursor:grab}
#coverPreview canvas:active{cursor:grabbing}
#coverPreview canvas:focus-visible{outline-offset:-3px}
#zoomCover{padding:0;accent-color:var(--accent)}
.coverTypes{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin:16px 0}
.coverTypes button{flex-direction:column;justify-content:start;gap:6px;padding:4px;border:2px solid transparent;min-width:0;font-size:12px;overflow-wrap:anywhere}
.coverTypes button[aria-pressed=true]{border-color:var(--accent);color:var(--accent)}
.coverTypes .accountCover{width:100%;height:36px;border-radius:4px}
.coverTypes span{max-width:100%}
.coverHint{display:block;margin-top:8px}
@media(max-width:600px){
 dialog:not(.studioModal){width:100%;max-width:100%;margin:auto auto 0;border-radius:28px 28px 0 0;padding:20px 16px calc(20px + env(safe-area-inset-bottom))}
 dialog :is(input,textarea,select){font-size:16px}
 .coverTypes{grid-template-columns:1fr 1fr}
}

/* Story studio */
dialog.studioModal{width:min(760px,94vw);max-height:94dvh}
.storyStudio{display:grid;grid-template-columns:minmax(0,43%) minmax(0,1fr);gap:24px;align-items:stretch}
#storyStage{border-radius:var(--rl);background:#14181d;isolation:isolate;position:relative;overflow:hidden;min-height:320px;height:min(54vh,468px);color:#fff;display:flex;align-items:center;justify-content:center}
#storyStage video,#storyStage img:not(.avatar img),.studioSky{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;z-index:-1}
.studioSky{background:var(--dusk);overflow:hidden}
.studioSky .accountCover{position:absolute;bottom:0;right:0;width:135%;height:39%;background:none}
.studioSky .accountCover svg{width:100%}
.still .studioSky,.shooting .studioSky{display:none}
.studioBy{position:absolute;inset:0 0 auto;padding:16px 16px 24px;background:linear-gradient(#0c1a2666,transparent);font-size:14px;font-weight:500}
.studioBy>div{height:2px;background:#fffd;border-radius:2px;margin-bottom:12px}
.studioBy>span{display:flex;align-items:center;gap:8px;overflow-wrap:anywhere}
.studioBy .avatar{width:32px;height:32px;font-size:12px}
#storyWords{overflow:auto;max-height:66%;white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.3;font-size:20px;font-weight:600;padding:20px;width:100%;text-align:center}
.still #storyWords:not(:empty){position:absolute;bottom:0;max-height:43%;font-size:16px;line-height:1.4;text-align:left;background:linear-gradient(transparent,#101418d9 35%);padding-top:40px}
.studioControls{display:flex;flex-direction:column;justify-content:center;min-width:0}
.studioInputs{display:flex;align-items:stretch;gap:8px}
.studioInputs button{flex:1;min-width:0;min-height:44px;border:1px solid var(--edge)}
#storyRemove{flex:0 0 44px;color:var(--red)}
#storyHint{display:block;font-size:12px;margin:8px 0 0}
#storyWriting{position:relative;margin:20px 0 16px}
#storyWriting label{margin:0 0 6px}
#storyCaption{display:block;min-height:128px;resize:none;padding-bottom:28px}
#storyCount{position:absolute;bottom:8px;right:12px;font-size:12px;color:var(--grey)}
.studioAudience{display:flex;align-items:center;gap:8px;font-size:12px;margin-top:auto}
.studioAudience .i{width:16px;height:16px}
#sendStory{margin-top:12px;min-height:44px}
.studioModal #error{margin:8px 0 0}
.studioModal #error:empty,#storyHint:empty{display:none}
#liveTools{position:absolute;bottom:0;width:100%;display:grid;grid-template-columns:1fr 76px 1fr;align-items:center;justify-items:center;padding:24px 0 16px;background:linear-gradient(transparent,#101418ac)}
#liveTools button{background:#101418a8;color:#fff;border-radius:50%}
#liveTools #snapStory{width:64px;height:64px;background:#fff;border:4px solid #fff;box-shadow:inset 0 0 0 3px #14181d}
#storyFlip{height:44px;width:44px}
.touchStudio.shooting .studioAudience{display:none}
@media(max-width:650px){
 dialog.studioModal{padding:16px;width:96vw;max-height:96dvh}
 .storyStudio{grid-template-columns:1fr;gap:12px}
 #storyStage{height:clamp(155px,32dvh,350px);min-height:0}
 .shooting #storyStage{height:clamp(240px,calc(92dvh - 185px),700px)}
 #storyWriting{margin:12px 0}
 #storyWriting label{display:none}
 #storyCaption{min-height:0;height:84px}
 .studioBy{padding:12px 12px 20px}
}

/* Chats */
.chatsTop{margin-bottom:16px}
#main .chatsTop h2{margin:0}
.chatsTop button{width:40px;height:40px;padding:0;flex:none}
.chats #main>h3{font-size:14px;color:var(--grey);margin:0 0 8px}
.talkList{overflow:hidden;margin-bottom:20px}
.talkRow{display:flex;width:100%;justify-content:flex-start;text-align:left;gap:12px;padding:12px 16px;border-radius:0;font-weight:400}
.talkRow+.talkRow{border-top:1px solid var(--rule)}
.groupFace .i{width:20px;height:20px}
.talkText{flex:1;min-width:0;display:grid}
:is(.talkText,.talkName) :is(b,small){overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.talkRow.fresh .talkText small{color:var(--ink);font-weight:500}
.talkSide{display:grid;justify-items:end;gap:4px;flex:none}
.talkSide small{font-size:12px}
.chatNote{display:block;font-size:12px;text-align:center;margin-top:16px}
.chatWait{display:grid;place-items:center;padding:20px}
.talk{display:flex;flex-direction:column;height:calc(var(--seen,100dvh) - 48px - var(--strip,0px));overflow:hidden}
.inChat main{margin-block:24px 0}
.talkTop{padding:8px 12px;border-bottom:1px solid var(--rule);gap:4px;flex:none}
.talkTop .back{width:40px;height:40px;padding:0;flex:none}
.talkTop .back .i{transform:rotate(180deg)}
.talkName{min-width:0;justify-content:flex-start;gap:12px;text-align:left;padding:4px 8px}
.talkName .avatar{width:36px;height:36px}
.talkName span:last-child{display:grid;min-width:0}
.talkName small{font-weight:400;font-size:12px;line-height:16px}
#talkLog{flex:1;overflow-y:auto;overscroll-behavior:contain;padding:12px 16px;display:flex;flex-direction:column}
#talkLog>:first-child{margin-top:auto}
.talkDay,.talkEvent{align-self:center;text-align:center;font-size:12px;color:var(--grey);margin:12px 0 4px;overflow-wrap:anywhere}
.bubble{align-self:flex-start;max-width:80%;margin-top:12px}
.bubble.same{margin-top:2px}
.bubble.mine{align-self:flex-end}
.bubble .line{display:flex;align-items:center;gap:4px}
.bubble.mine .line{flex-direction:row-reverse}
.bubble p{margin:0;padding:8px 14px;border-radius:20px;background:var(--soft);white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.4;min-width:0}
.bubble.mine p{background:var(--solid);color:#fff}
.bubble p small{float:right;font-size:12px;margin:4px 0 -2px 12px}
.bubble.mine p small{color:#ffffffc4}
.bubble .from{padding:0 12px 2px;font-size:12px;color:var(--accent);background:none}
.bubble .tool{padding:6px;color:var(--grey);opacity:.5;flex:none}
.bubble .tool .i{width:16px;height:16px}
.bubble .tool:is(:hover,:focus-visible,.danger){opacity:1}
.bubble .tool.danger{color:var(--red)}
#talkFoot{border-top:1px solid var(--rule);padding:12px;flex:none}
#say{margin:0}
#say .row{align-items:flex-end}
#say textarea{flex:1;margin:0;resize:none;max-height:140px;min-height:42px;height:42px}
#say button{width:42px;height:42px;padding:0;flex:none}
#say.sending button{opacity:.5}
#say small{display:block;margin:0 0 8px;font-size:12px}
.askBox{margin:0;text-align:center;font-size:14px;color:var(--grey)}
.askBox p{margin:0 0 12px}
.askBox .row{justify-content:center}
#found{max-height:44vh;overflow:auto;margin-top:8px}
#found .talkRow{padding:8px 4px}
#chosen{flex-wrap:wrap;margin-top:8px}
#chosen button{padding:4px 8px}
.groupEnd{margin-top:16px;flex-wrap:wrap}
@media(max-width:810px){
 .inChat nav{display:none}
 .inChat main{margin:0;padding:0;max-width:none}
 .talk{height:calc(var(--seen,100dvh) - 57px - var(--strip,0px));border:0;border-radius:0}
 #talkFoot{padding-bottom:calc(12px + env(safe-area-inset-bottom))}
 .inChat #note{bottom:112px}
}

/* Messages at the bottom, start screen */
#note{position:fixed;left:50%;bottom:32px;transform:translateX(-50%);background:#17202a;color:#fff;z-index:20;padding:12px 16px;border-radius:var(--r);font-size:14px;width:max-content;max-width:90%;box-shadow:var(--shadow)}
#note:empty{display:none}
@media(max-width:810px){#note{bottom:calc(84px + env(safe-area-inset-bottom))}}
body:has(#folioLaunch){padding:0}
body:has(#folioLaunch)>:is(header,#demomode){display:none}
#folioLaunch{position:fixed;inset:0;z-index:10;display:grid;place-items:center;overflow:hidden;background:var(--bg);color:var(--ink)}
[data-theme=dark] #folioLaunch{background:linear-gradient(#11161b 40%,#2c2350 68%,#8a4a6c)}
#folioLaunch .brand{text-align:center;padding-bottom:clamp(60px,24vh,260px);position:relative;z-index:1}
#folioLaunch img{display:block;width:72px;height:72px;border-radius:16px;margin:0 auto 16px}
#folioLaunch b{font:800 26px/1.4 var(--title);letter-spacing:-.03em;color:var(--accent)}
#folioLaunch span{color:var(--red)}
#folioLaunch>svg{position:absolute;left:0;bottom:-1px;width:100%;height:clamp(150px,34vh,400px)}
.loadTrack{display:block;width:112px;height:3px;overflow:hidden;border-radius:2px;background:var(--rule)}
#folioLaunch .loadTrack{margin:24px auto 0}
.loadTrack:after{content:'';display:block;width:44%;height:100%;border-radius:inherit;background:var(--solid);animation:folioWait 1s ease-in-out infinite alternate}
@media(max-height:500px){#folioLaunch>svg{display:none}}
@keyframes folioWait{to{transform:translateX(128%)}}
@keyframes lift{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@keyframes hop{40%{transform:translateY(-4px) scale(1.12)}}
@keyframes pop{0%{transform:scale(.5)}55%{transform:scale(1.4) rotate(-10deg)}}
@keyframes burst{from{opacity:.7;transform:scale(.3)}to{opacity:0;transform:scale(1.5)}}
@keyframes float{to{transform:translateY(-4px)}}
@keyframes twinkle{50%{opacity:.25;transform:scale(.7)}}
@keyframes type{30%{transform:translateY(-4px)}60%{transform:none}}
@keyframes lean{to{transform:rotate(7deg)}}
@keyframes sunrise{from{transform:translateY(90px);opacity:0}}
@keyframes drift{to{transform:translateX(26px)}}
@keyframes grow{from{background-size:0 100%}}
dialog[open]{animation:lift .32s var(--spring)}
dialog[open]::backdrop{animation:shade .2s}
@keyframes shade{from{opacity:0}}
details[open] #follow{animation:lift .18s var(--ease)}
@media(max-width:600px){dialog[open]:not(.studioModal){animation:sheet .3s var(--ease)}}
@keyframes sheet{from{transform:translateY(100%)}}
#main.fresh>*,#main.fresh .launchers button,#main.fresh .topicGrid button{animation:lift .42s var(--ease) backwards}
#main.fresh>:nth-child(2){animation-delay:.04s}
#main.fresh>:nth-child(3){animation-delay:.08s}
#main.fresh>:nth-child(4){animation-delay:.12s}
#main.fresh>:nth-child(5){animation-delay:.16s}
#main.fresh>:nth-child(6){animation-delay:.2s}
#main.fresh>:nth-child(n+7){animation-delay:.24s}
#main.fresh .launchers button{animation-delay:.08s}
#main.fresh .launchers button:nth-child(2){animation-delay:.14s}
#main.fresh .launchers button:nth-child(3){animation-delay:.2s}
.pop{position:relative}
.pop .i{animation:pop .5s var(--spring)}
.pop::after{content:'';position:absolute;inset:0;border-radius:50%;border:3px solid currentColor;animation:burst .5s ease-out forwards;pointer-events:none}
.pollView .pop::after{display:none}
.pollView.grow button{animation:grow .6s var(--ease)}
.drawing :is(.floatA,.floatB){animation:float 2.4s ease-in-out infinite alternate}
.drawing .floatB{animation-delay:-1.2s}
.drawing .twinkle{transform-box:fill-box;transform-origin:center;animation:twinkle 2.6s ease-in-out infinite}
.drawing .twinkle:last-child{animation-delay:-1.3s}
.typing circle{animation:type 1.4s infinite}
.typing circle:nth-child(2){animation-delay:.15s}
.typing circle:nth-child(3){animation-delay:.3s}
.drawing .lean{transform-box:fill-box;transform-origin:bottom right;animation:lean 1.8s ease-in-out infinite alternate}
/* The tiles stay calm until someone points at them */
.launchers .drawing *{animation-play-state:paused}
.launchers button:is(:hover,:focus-visible) .drawing *{animation-play-state:running}
.sceneWater{animation:drift 4s ease-in-out infinite alternate}
.launchCreate:active .i{transform:rotate(90deg)}
.launchCreate .i{transition:transform .25s var(--spring)}
.badge{animation:pop .4s var(--spring)}
#note:not(:empty){animation:toast .35s var(--spring)}
@keyframes toast{from{opacity:0;transform:translate(-50%,16px)}}
[data-a=reload]:active .i{transform:rotate(180deg);transition:transform .3s}

/* Liquid glass, switched on in the settings. As in Apple's own rules, only what floats above the
   page is glass: menus, bars, windows. Posts stay solid, so they are easy to read. */
[data-glass]{--glass:#ffffff8f;--shine:inset 0 1px 1px #ffffffe6,inset 0 -1px 1px #ffffff73,inset 0 0 0 1px #ffffff4d,inset 0 0 14px #ffffff40;--glow:0 0 0 .5px #1a173026,0 12px 34px #1a17302e;--blur:blur(14px) saturate(1.9)}
[data-glass][data-theme=dark]{--glass:#1b1829b8;--shine:inset 0 1px 1px #ffffff59,inset 0 -1px 1px #ffffff1f,inset 0 0 0 1px #ffffff1a,inset 0 0 14px #ffffff0f;--glow:0 0 0 .5px #0006,0 12px 34px #0009}
[data-glass] body::before{content:'';position:fixed;inset:0;z-index:-1;pointer-events:none;background:radial-gradient(60vmax 50vmax at 0 0,#8f7bff66,transparent 70%),radial-gradient(55vmax 50vmax at 100% 25%,#ff9db866,transparent 70%),radial-gradient(60vmax 50vmax at 20% 100%,#7cc7ff66,transparent 70%),radial-gradient(45vmax 40vmax at 90% 100%,#ffc79966,transparent 70%)}
[data-glass][data-theme=dark] body::before{opacity:.42}
[data-glass] :is(header,nav){background:none}
[data-glass] body:not(.new)>header,[data-glass] nav{border-color:transparent;box-shadow:none}
[data-glass] body>header::before{content:'';position:absolute;inset:0;z-index:-1;border-radius:inherit;background:var(--glass);box-shadow:var(--shine),var(--glow);backdrop-filter:var(--blur);-webkit-backdrop-filter:var(--blur);pointer-events:none}
[data-glass] #marker::before{background:color-mix(in srgb,var(--accent) 15%,transparent);box-shadow:var(--shine)}
[data-glass] :is(nav button,#inbox){color:var(--ink)}
[data-glass] :is(nav .on,#inbox[aria-current=page]){color:var(--accent)}
[data-glass] #demomode{background:none!important}
[data-glass] #note{background:#1a1730b3;box-shadow:inset 0 1px 1px #ffffff59,inset 0 0 0 1px #ffffff26,0 12px 34px #1a17304d;backdrop-filter:var(--blur);-webkit-backdrop-filter:var(--blur);border-radius:24px}
[data-glass] #catalogMenu{border-color:transparent;border-radius:20px}
[data-glass] dialog:not(.studioModal){background:color-mix(in srgb,var(--card) 80%,transparent);box-shadow:var(--shine),var(--glow);backdrop-filter:blur(30px) saturate(1.9);-webkit-backdrop-filter:blur(30px) saturate(1.9)}
[data-glass] dialog::backdrop{background:#1a173047}
[data-glass] .feedHead .choose select{border-color:transparent;box-shadow:inset 0 1px 1px #ffffff99,inset 0 0 0 1px #ffffff33;border-radius:24px}
[data-glass] :is(.sortBar .chosen,.shelfSwitch [aria-pressed=true]){box-shadow:var(--shine),0 2px 6px #1a17301f}
@media(min-width:811px){[data-lens] body:not(.new)>header::before{backdrop-filter:blur(8px) url(#lens-bar) saturate(1.9)}}
@media(max-width:810px){
 [data-glass] nav::before{content:'';position:absolute;inset:0;z-index:-2;border-radius:inherit;background:var(--glass);box-shadow:var(--shine),var(--glow);backdrop-filter:var(--blur);-webkit-backdrop-filter:var(--blur)}
 [data-glass] body>header::before{box-shadow:inset 0 -1px 0 #ffffff40}
 [data-lens] nav::before{backdrop-filter:blur(5px) url(#lens-nav) saturate(1.9)}
 [data-glass] .feedView .launchCreate{background:linear-gradient(135deg,#6a3bd0c4,#c22f6cc4 62%,#e4513fc4);box-shadow:inset 0 1px 2px #ffffffb3,inset 0 0 0 1px #ffffff40,0 10px 26px #8a2f7a59;backdrop-filter:blur(8px) saturate(1.6);-webkit-backdrop-filter:blur(8px) saturate(1.6)}
 [data-lens] .feedView .launchCreate{backdrop-filter:blur(2px) url(#lens-add) saturate(1.6)}
}
/* No blur in the browser, or the person asked for less transparency: the same shapes, but solid. */
@media(prefers-reduced-transparency:reduce),(prefers-contrast:more){[data-glass]{--glass:var(--card)}[data-glass] dialog:not(.studioModal){background:var(--card)}[data-glass] body::before{display:none}}
@supports not ((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))){[data-glass]{--glass:var(--card)}[data-glass] dialog:not(.studioModal){background:var(--card)}}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{transition:none!important;animation:none!important}.loadTrack:after{width:100%}}
`
