// The whole look of the app. Rules of the system, so it stays consistent:
// text --foot --sub --body (12 14 16, on a phone 13 15 17 as in Apple's guidelines) 20 28 32 · weights 400 500 600, titles and buttons in Manrope 700 800 · corners --r (controls) --rl (cards) and round
// every topic has one colour pair: --kb behind, --kf in front (see Topic colours)
// spacing 4 8 12 16 24 32 · red is only for the logo, counters and warnings; the main action is violet.
const face=(file,range)=>`@font-face{font-family:Manrope;src:url(/manrope-${file}.woff2) format("woff2");font-weight:600 800;font-display:swap;unicode-range:${range}}`
const faces=face('latin','U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD')+
 face('latin-ext','U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+2113')+
 face('cyrillic','U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116')
export default faces+`
*{box-sizing:border-box}
button,summary,label,.netLink{-webkit-tap-highlight-color:transparent}
:root{color-scheme:light;--lens:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%235f5c75' stroke-width='1.7' stroke-linecap='round'%3E%3Ccircle cx='11' cy='11' r='7'/%3E%3Cpath d='M16 16l5 5'/%3E%3C/svg%3E");--chev:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%235f5c75' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E");--t1:#2d7c5a;--t2:#3b6ac4;--t3:#c15439;--blueb:#e4edfc;--bluef:#2c5aa8;--coralb:#fce7e1;--coralf:#a6432b;--amberb:#fdf0d2;--amberf:#855c21;--greenb:#dcf4e7;--greenf:#266c4c;--violetb:#ece6fc;--violetf:#614baf;--pinkb:#fce3ee;--pinkf:#a63a61;--red:#a9333b;--primary:#4a44a5;--primary-hover:#3b358e;--accent:#443e9c;--solid:#4a44a5;--tint:#eceafa;--ink:#1a1730;--grey:#5f5c75;--rule:#e6e4f0;--edge:#cbc8dc;--paper:#fff;--card:#fff;--field:#6c648f1f;--bg:#f5f4fb;--soft:#f1f0f8;--rose:#fdf0f2;--ok:#276749;--ok-tint:#e7f4ee;--foot:12px;--sub:14px;--body:16px;--ease:cubic-bezier(.22,.75,.23,1);--r:12px;--rl:20px;--title:Manrope,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif;--flame:linear-gradient(135deg,#674ab9,#b4456d 62%,#d46251);--lift:0 1px 2px #1a17300d,0 6px 20px #1a17300a;--dusk:linear-gradient(#172749,#503d75 52%,#cf6e7e 88%,#eca083);--spring:cubic-bezier(.3,1.6,.5,1);--shadow:0 12px 40px #0f1b2826;--top:0px}
:root[data-theme=dark]{color-scheme:dark;--lens:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23aaa6c2' stroke-width='1.7' stroke-linecap='round'%3E%3Ccircle cx='11' cy='11' r='7'/%3E%3Cpath d='M16 16l5 5'/%3E%3C/svg%3E");--chev:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23aaa6c2' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E");--blueb:#20314f;--bluef:#a2c3f5;--coralb:#462821;--coralf:#f7b2a0;--amberb:#403417;--amberf:#f9d48c;--greenb:#1b3b2d;--greenf:#94dfba;--violetb:#322a52;--violetf:#c8b8f6;--pinkb:#462334;--pinkf:#f7acc7;--red:#f493a2;--primary:#5f59bf;--primary-hover:#6f68cd;--accent:#beb6f5;--solid:#5650b3;--tint:#2c294c;--ink:#eeecf8;--grey:#aaa6c2;--rule:#2c293f;--edge:#4b4862;--paper:#110f1c;--card:#1b1829;--field:#aaa2d426;--bg:#110f1c;--soft:#272439;--lift:none;--rose:#43242d;--ok:#97d9b7;--ok-tint:#1d3b30;--shadow:0 12px 40px #0009}

/* Base */
body{margin:0;color:var(--ink);font:var(--body)/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif;background:var(--bg)}
button,input,textarea,select,a{color:inherit;font:inherit}
button,a,summary,select{cursor:pointer;touch-action:manipulation}
[hidden]{display:none!important}
h1,h2,h3,p{margin:0 0 12px}
h1,h2{font:800 28px/1.2 var(--title);letter-spacing:-.03em;text-wrap:balance}
main :is(h1,h2,h3):focus,h2:focus{outline:none}
h3{font:700 var(--body)/1.35 var(--title);letter-spacing:-.01em}
b,strong{font-weight:600}
small,.muted,time{color:var(--grey);font-size:var(--sub)}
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
:is(.tag.study,.stamp.study,.tone-study,.tone-me,.tone-lib,[data-a$=":study"],.shade0){--kb:var(--blueb);--kf:var(--bluef)}
:is(.tag.events,.stamp.event,.tone-event,.tone-events,[data-a$=":event"],[data-a$=":events"],.shade1){--kb:var(--coralb);--kf:var(--coralf)}
:is(.tag.market,.tone-market,.tone-search,.stamp.exam,.tone-exam,[data-a$=":market"],[data-a$=":exam"],.shade2){--kb:var(--amberb);--kf:var(--amberf)}
:is(.stamp.group,.tone-group,[data-a$=":group"],.shade3){--kb:var(--greenb);--kf:var(--greenf)}
:is(.tag.life,.tone-life,.tone-chat,[data-a$=":life"],.shade4){--kb:var(--violetb);--kf:var(--violetf)}
:is(.tone-saved,[data-a$=":mine"],.shade5){--kb:var(--pinkb);--kf:var(--pinkf)}

/* Buttons */
button{display:inline-flex;align-items:center;justify-content:center;gap:8px;font:700 var(--sub)/20px var(--title);padding:8px 12px;border:0;border-radius:var(--r);background:none;transition:background .15s,color .15s,border-color .15s,transform .2s var(--spring),box-shadow .2s}
button:active:not(:disabled){transform:scale(.95)}
button:hover{background-color:var(--soft)}
button:disabled{opacity:.5;cursor:default}
.primary{color:#fff;background:var(--primary);padding:10px 18px;border-radius:24px}
.primary:hover{color:#fff;background-color:var(--primary-hover)}
.soft,.editUser,.blockUser{background:var(--card);border:1px solid var(--edge);color:var(--ink);padding:9px 17px;border-radius:24px}
.soft:hover,.editUser:hover,.blockUser:hover{background-color:var(--soft)}
.danger{color:var(--red)}
.danger:hover{color:var(--red);background:var(--rose)}
.marked{color:var(--accent)}
.marked .i{fill:currentColor}

/* Fields */
input,select,textarea{width:100%;min-width:0;padding:9px 12px;border:1px solid transparent;border-radius:var(--r);background-color:var(--field);line-height:22px}
input::placeholder,textarea::placeholder{color:var(--grey);opacity:1}
input:focus,textarea:focus,select:focus{outline:2px solid var(--accent);outline-offset:-1px}
input:is([type=checkbox],[type=radio]){width:18px;height:18px;margin:0;padding:0;flex:none;accent-color:var(--accent)}
input[type=search]{appearance:none}
:is(#bookmarkSearch,#bookFilter){padding-left:40px;background-image:var(--lens);background-repeat:no-repeat;background-position:12px 50%;background-size:20px}
select{appearance:none;padding-right:32px;text-overflow:ellipsis;background-image:var(--chev);background-size:18px;background-repeat:no-repeat;background-position:calc(100% - 9px) 50%}
textarea{resize:none;field-sizing:content;min-height:120px;max-height:50vh}
label{display:block;font-size:var(--sub);font-weight:500;margin:16px 0}
label :is(input:not([type=checkbox],[type=radio]),textarea,select){display:block;font-size:var(--body);font-weight:400;margin-top:6px}
#error{color:var(--red);font-size:var(--sub)}
details{margin:16px 0}
summary{display:flex;align-items:center;gap:8px;font-weight:500;list-style:none}
summary::-webkit-details-marker{display:none}
summary::before{content:'';width:7px;height:7px;margin:0 4px 0 2px;border:solid currentColor;border-width:0 2px 2px 0;transform:rotate(-45deg);transition:transform .25s var(--spring);flex:none}
details[open]>summary::before{transform:rotate(45deg)}
summary>:last-child:not(:only-child){margin-left:auto}
code{display:block;overflow-wrap:anywhere;background:var(--soft);border-radius:var(--r);padding:12px;font-size:var(--sub);user-select:all;margin:8px 0}

/* Shell: a side bar on a computer, a top bar and tabs on a phone */
header{background:var(--card);z-index:5}
header img{width:32px;height:32px;border-radius:var(--r)}
header b{font:800 17px/1.4 var(--title);letter-spacing:-.03em;white-space:nowrap;color:var(--accent)}
header b span{color:#b80f2e}
[data-theme=dark] header b span{color:#ff8b9f}
.beta{display:inline-block;margin-left:5px;padding:2px 5px;border-radius:6px;background:var(--tint);color:var(--accent);font:700 10px/1.2 var(--title);letter-spacing:0;vertical-align:6px}
.name{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}
.avatar{position:relative;overflow:hidden;display:inline-grid;place-items:center;flex:none;width:40px;height:40px;border-radius:50%;font:800 14px/1 var(--title)}
.avatar{background:var(--kb);color:var(--kf)}
.avatar img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.badge{display:inline-grid;place-items:center;min-width:20px;height:20px;padding:0 6px;border-radius:10px;background:#b33a46;color:#fff;font-size:12px;font-weight:600;line-height:1}
main{width:min(1000px,100%);padding:0 32px;margin:32px auto 64px;display:grid;grid-template-columns:minmax(0,1fr) 248px;gap:40px}
#main h2{margin-bottom:16px}
body:not(.new) #lang{display:none}
body.new header{border-bottom:1px solid var(--rule)}
body.new header>div{max-width:1000px;margin:auto;padding:0 32px;display:flex;align-items:center;height:64px;gap:12px}
#lang{width:auto;border:0;background-color:transparent;font-size:var(--sub);color:var(--grey)}
body.new :is(nav,.profile,.right){display:none}
nav{isolation:isolate;position:relative}
#marker{position:absolute;inset:0 auto auto 0;z-index:-1;transition:transform .38s var(--spring);pointer-events:none}
#marker::before{content:'';display:block;margin:auto;background:var(--tint)}
nav .on .i,#inbox[aria-current=page] .i{animation:hop .45s var(--spring);fill:color-mix(in srgb,currentColor 24%,transparent)}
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
 body:not(.new)>header>div{grid-template:auto auto auto auto 1fr/40px;padding-inline:12px}
 body:not(.new) header img{margin-left:4px}
 .name{display:none}
 body:not(.new) header b{margin:6px 0 0;font-size:0;line-height:0;text-align:center}
 .beta{margin:0;vertical-align:0}
 nav button,#inbox{font-size:0;gap:0;padding:10px}
 #profile{padding:4px;min-height:40px}
 :is(#inbox,#profile) .badge{position:absolute;top:0;right:-4px;margin:0}
 main{padding:0 24px;gap:32px;grid-template-columns:minmax(0,1fr) 232px}
}
@media(min-width:811px) and (max-width:1000px){body:not(.new) main{display:block;max-width:728px}.right{display:none}}
@media(max-width:810px){
 :root{--top:56px}
 body>header{position:sticky;top:0;background:none}
 body>header::before{content:'';position:absolute;inset:0;z-index:-1;background:color-mix(in srgb,var(--card) 82%,transparent);backdrop-filter:blur(18px) saturate(1.7);-webkit-backdrop-filter:blur(18px) saturate(1.7);border-bottom:1px solid var(--rule)}
 body>header>div,body.new header>div{height:56px;padding:0 16px;display:flex;align-items:center;gap:8px}
 header img{width:28px;height:28px}
 .name{display:none}
 body:not(.new) header .profile{margin-left:auto}
 #inbox:not([hidden]){margin-left:auto}
 #inbox:not([hidden])+#profile#profile{margin-left:0}
 #inbox{position:relative;padding:12px;color:var(--ink)}
 #inbox[aria-current=page]{color:var(--accent);background:var(--tint)}
 :is(#inbox,#profile) .badge{position:absolute;top:-1px;right:-3px;border:2px solid var(--card);box-sizing:content-box;min-width:10px;height:16px;padding:0 3px}
 #profile{padding:6px;min-width:44px;min-height:44px}
 #profile .avatar{width:32px;height:32px;font-size:12px}
 nav{position:fixed;inset:auto 12px calc(10px + env(safe-area-inset-bottom));display:flex;height:60px;padding:4px;border-radius:32px;background:var(--card);box-shadow:0 0 0 1px var(--rule),0 10px 30px #1a173029}
 nav button{flex:1;min-width:0;flex-direction:column;gap:2px;font-size:11px;line-height:14px;letter-spacing:-.02em;padding:6px 0;border-radius:28px;color:var(--grey);white-space:nowrap}
 nav button:hover{background:none}
 nav .on{color:var(--accent)}
 nav [data-a=account],#marker[data-n="4"]{display:none}
 nav .launchCreate.launchCreate{display:grid;place-items:center;flex:0 0 20%;padding:0;color:#fff;border-radius:0}
 .launchCreate .i{box-sizing:content-box;width:24px;height:24px;padding:12px;border-radius:50%;background:var(--flame);box-shadow:0 6px 16px #8339754d;stroke-width:2.2}
 nav .launchCreate:active:not(:disabled){transform:scale(.9)}
 #marker{inset:4px auto 4px 4px;width:calc((100% - 8px)/5);transform:translateX(calc(var(--m)*100%))}
 #marker::before{height:100%;border-radius:28px}
 main,body.new main{display:block;max-width:660px;margin:16px auto calc(96px + env(safe-area-inset-bottom));padding:0 16px}
 .right{display:none}
}
@media(max-width:374px){nav button{letter-spacing:-.05em}main,body.new main{padding:0 12px}}

/* Cards share one frame */
.box,.publish,.activity,.paperCard,.prefCard,.userPanel,.talkList,.talk,.catalogWait,.firstPost,.quietBoard,.bookmarkIntro,.emptyBooks,.blankUser{background:var(--card);border:1px solid var(--rule);border-radius:var(--rl);box-shadow:var(--lift)}
.box{padding:20px;margin:0 0 12px}
.pageNote,.bookmarkPrivate{display:flex;align-items:center;gap:6px;margin:-12px 0 16px}
.bookmarkPrivate .i{width:16px;height:16px}
.bookmarkHead{display:flex;align-items:baseline;gap:8px}
.bookmarkHead>.only{margin-left:auto;align-self:center}
.bookmarkHead>.primary.only{width:44px;height:44px;padding:0;flex:none;border-radius:50%}
.bookmarkHead b{font-size:var(--body);font-weight:400;color:var(--grey)}

/* Empty places */
.firstPost,.quietBoard,.bookmarkIntro,.emptyBooks,.blankUser{display:grid;justify-items:center;text-align:center;padding:32px 24px}
.blank{position:relative;display:block;width:232px;max-width:100%;margin-bottom:12px}
.blank::before{content:'';position:absolute;inset:36% 8px 6px;border-radius:60px 74px 48px 66px;background:var(--kb)}
.blank svg{position:relative;display:block;width:100%;height:auto;aspect-ratio:4/3;fill:var(--ink);fill-rule:evenodd}
.blank .pop{fill:var(--kf);fill:color-mix(in srgb,var(--kf) 62%,var(--kb))}
.drawing{display:block;width:96px;height:72px;fill:currentColor;overflow:visible}
:is(.firstPost,.quietBoard,.bookmarkIntro,.emptyBooks,.blankUser) h3{margin:0}
:is(.firstPost,.quietBoard,.bookmarkIntro,.emptyBooks,.blankUser) p{margin:4px 0 0;max-width:340px;font-size:var(--sub);color:var(--grey)}
:is(.firstPost,.quietBoard,.bookmarkIntro,.emptyBooks,.blankUser) button{margin-top:20px}

/* Right column: plain lists, no frames */
.right{align-self:start;position:sticky;top:32px}
.right .box{padding:16px;margin:0 0 12px}
.right>small{display:block;padding:4px 16px}
.right h3{font-size:var(--sub);margin:0 0 6px}
.right .box>:last-child{padding-bottom:0}
.right a,.right button{display:flex;width:100%;justify-content:space-between;padding:8px 0;font-size:var(--sub);font-weight:400;color:var(--grey);border:0;border-radius:0;background:none;text-align:left}
.right :is(a,button):hover{color:var(--accent);background:none;text-decoration:none}
.right a{align-items:center}
.right a::after{content:'';width:14px;height:14px;background:currentColor;opacity:.7;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 18L18 6M8 6h10v10'/%3E%3C/svg%3E") center/contain no-repeat;transition:transform .25s var(--spring)}
.right a:hover::after{transform:translate(2px,-2px)}
.right .side button,.right .agenda .soft{justify-content:flex-start}
.right .agenda button:not(.soft){justify-content:flex-start;gap:12px;color:var(--ink);overflow-wrap:anywhere;font-weight:600;line-height:18px}
.right .agenda .stamp{flex:none;width:44px;height:44px;font-size:11px;line-height:13px}
.right .agenda .stamp strong{font-size:18px;line-height:19px}
.right .agenda small{display:block}
.right small{font-size:var(--foot);line-height:1.5}

/* Feed */
.feedHead{position:relative;isolation:isolate;overflow:hidden;color:#fff;background:var(--dusk);border-radius:28px;padding:20px 20px 104px;margin-bottom:-60px}
.feedHead .pragueScene{position:absolute;inset:auto 0 0;width:100%;height:132px;z-index:-1}
.feedHead .sceneSun{fill:#fadaab;transform:translateY(44px)}
#main .feedHead h2{font-size:32px}
.feedHead .choose select{color:#fff;border-color:#fff3;background-color:#ffffff2b;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23fff' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")}
.feedHead .choose option{color:var(--ink);background:var(--card)}
.feedHead button{color:#fff}
.feedHead button:hover{background:#ffffff2b}
.feedHead+.publish{position:relative;margin:0 20px 24px;border-color:transparent;box-shadow:0 10px 30px #1a17301f}
.feedTools{display:flex;align-items:center;gap:8px}
#main .feedTools h2{margin:0 auto 0 0;white-space:nowrap}
.choose select{width:auto;max-width:260px;font-size:var(--sub);font-weight:500;padding-block:7px}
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
.shelfSwitch{display:flex;flex:none;background:var(--soft);border-radius:20px;padding:3px}
.shelfSwitch button{padding:5px 12px;border-radius:17px;color:var(--grey);white-space:nowrap}
.shelfSwitch [aria-pressed=true]{background:var(--card);color:var(--ink);box-shadow:0 1px 2px #0f1b2829}
[data-theme=dark] :is(.shelfSwitch [aria-pressed=true]){background:var(--edge)}
#order{display:block;flex:none;width:auto;max-width:42%;border:0;border-radius:20px;background-color:var(--card);box-shadow:var(--lift);font:700 var(--sub)/20px var(--title);padding-block:7px}
.chips,.boardTabs{display:flex;gap:4px;min-width:0;overflow-x:auto;scrollbar-width:none}
.feedBar .chips{order:-1}
:is(.chips,.boardTabs) button{flex:none;padding:6px 12px;color:var(--grey);white-space:nowrap}
:is(.chips,.boardTabs) button:hover{color:var(--ink)}
:is(.chips,.boardTabs) button{border-radius:20px}
:is(.chips,.boardTabs) button{gap:6px}
:is(.chips,.boardTabs) .i{width:18px;height:18px;color:var(--kf)}
:is(.chips,.boardTabs){isolation:isolate}
@media(max-width:660px){main{overflow-x:clip}}
@media(min-width:811px) and (max-width:1160px){.feedBar{gap:8px}.feedBar .chips{gap:0}.feedBar .chips button{padding-inline:8px;gap:5px}.feedBar .chips .i{width:16px;height:16px}.feedBar .sortBar button{padding-inline:9px}}
.helloCard{display:grid;grid-template-columns:56px 1fr 40px;gap:0 12px;align-items:start}
.helloCard .drawing{width:56px;color:var(--violetf);--line:var(--card)}
.helloCard h3{margin:0 0 4px}
.helloCard p{margin:0}
.helloCard .row{grid-column:1/-1;flex-wrap:wrap;gap:8px;margin-top:12px}
.helloCard .row button{white-space:nowrap}
.helloAway{width:44px;height:44px;padding:0;margin:-10px -10px 0 0;color:var(--grey);border-radius:50%}
@media(min-width:811px){.helloCard .drawing{grid-row:1/3}.helloCard .row{grid-column:2/-1}}
.noteMore{margin:4px 0 0 36px}
.noteCard{margin-top:16px}
:is(.chips .active,.boardTabs [aria-pressed=true]),:is(.chips .active,.boardTabs [aria-pressed=true]):hover{background:var(--kf);color:var(--kb)}
.person{padding:0;gap:12px;font-size:var(--body);text-align:left;justify-content:flex-start;overflow-wrap:anywhere;min-width:0}
.person:hover{background:none}
.person:hover b{text-decoration:underline}
.person b{min-width:0;overflow-wrap:anywhere;line-height:20px}
.mask{display:flex;align-items:center;gap:12px}
.mask .avatar{--kb:var(--soft);--kf:var(--grey)}
.who{align-items:flex-start}
.who>div{min-width:0}
.who :is(.person,.mask) b{align-self:flex-start;padding-bottom:20px}
.who .meta{display:block;position:relative;margin:-20px 0 0 52px;line-height:20px;pointer-events:none}
.who>.dots{flex:none;width:32px;height:32px;padding:0;margin:-5px -6px 0 -2px;color:var(--grey);border-radius:50%}
.dots .i{stroke-width:3}
.dots.danger{color:var(--red)}
.tag{flex:none;font:700 var(--foot)/22px var(--title);padding:0 10px;border-radius:10px;background:var(--kb);color:var(--kf)}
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
.voteBar b{font:800 var(--sub)/20px var(--title);min-width:16px;text-align:center;color:var(--ink)}
.voteBar .voted{color:var(--accent)}
.voteBar .voted .i{stroke-width:2.6}
.score{display:inline-flex;justify-content:center;font-variant-numeric:tabular-nums}
.digit{display:inline-grid;overflow:hidden}
.digit i{grid-area:1/1;font-style:normal;animation:.38s var(--ease) both}
.digit.up i:first-child{animation-name:upOut}.digit.up i:last-child{animation-name:upIn}
.digit.down i:first-child{animation-name:downOut}.digit.down i:last-child{animation-name:downIn}
@keyframes upOut{to{transform:translateY(-100%);opacity:0}}@keyframes upIn{from{transform:translateY(100%);opacity:0}}
@keyframes downOut{to{transform:translateY(100%);opacity:0}}@keyframes downIn{from{transform:translateY(-100%);opacity:0}}
.replies{margin-top:16px;border-top:1px solid var(--rule);padding-top:4px}
.replies.unfold>*{animation:lift .34s var(--ease) backwards}
.replies.unfold>:nth-child(2){animation-delay:.05s}.replies.unfold>:nth-child(n+3){animation-delay:.1s}
.replyForm{align-items:flex-end;margin-top:12px}
.replyForm .avatar{width:32px;height:32px;font-size:12px;margin-bottom:5px}
.replyForm textarea{flex:1;min-height:42px;max-height:140px;padding:9px 16px;border-radius:21px;background:var(--soft);border-color:transparent}
.replyForm .primary{flex:none;width:42px;height:42px;padding:0;transition:opacity .2s,transform .25s var(--spring),background .15s}
.replyForm:has(textarea:placeholder-shown) .primary{opacity:.4;transform:scale(.86)}
.reply{margin:12px 0}
.reply .avatar{width:28px;height:28px;font-size:12px}
.reply .person{font-size:var(--sub);gap:8px}
.reply p{white-space:pre-wrap;overflow-wrap:anywhere;margin:0 0 0 36px}
.pollView{display:grid;gap:8px;margin:12px 0}
.pollView button{justify-content:space-between;text-align:left;padding:11px 16px;border:1px solid transparent;border-radius:22px;background:var(--soft);position:relative;isolation:isolate;overflow:hidden}
.pollView button::before{content:'';position:absolute;inset:0 auto 0 0;z-index:-1;width:var(--pct);border-radius:0 14px 14px 0;background:color-mix(in srgb,var(--accent) 13%,transparent)}
.pollView button[aria-pressed=true]::before{background:color-mix(in srgb,var(--accent) 22%,transparent)}
.pollView b{font:800 var(--sub)/20px var(--title);font-variant-numeric:tabular-nums}
.pollView button:hover{background-color:var(--soft);border-color:var(--accent)}
.pollView button[aria-pressed=true]{border-color:var(--accent);color:var(--accent)}
.pollView span{min-width:0;overflow-wrap:anywhere}
.hero{position:relative;isolation:isolate;overflow:hidden;background:linear-gradient(110deg,#172749,#503d75 60%,#cf6e7e);color:#fff;border-radius:var(--rl);padding:24px;margin-bottom:16px}
.hero h1{font-size:20px;margin-bottom:4px}
.hero p{margin:0;font-size:var(--sub);max-width:460px}
.hero a{display:inline-block;margin-top:12px;color:#fff;font-size:var(--sub);text-decoration:underline}
.hero img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.4;z-index:-1}
.hero.custom{background:#0c1a26}
.caps{font-size:var(--foot);font-weight:500;margin-bottom:8px;opacity:.8}
.stories{display:flex;gap:12px;overflow-x:auto;scrollbar-width:none;margin:0 0 16px;padding:4px 0}
.stories button{flex:none;flex-direction:column;gap:6px;padding:2px;font-size:var(--foot);line-height:16px;max-width:76px}
.stories button:hover{background:none}
.stories button>span:last-child{max-width:72px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ring.seen{background:var(--edge)}
.newstory,.ring{display:grid;place-items:center;width:60px;height:60px;border-radius:50%}
.ring{background:conic-gradient(#b4456d,#e37a67,#674ab9,#b4456d);transition:transform .3s var(--spring)}
.stories button:hover .ring{transform:scale(1.06) rotate(6deg)}
.ring .avatar{box-shadow:0 0 0 2px var(--bg)}
.newstory{border:2px dashed var(--edge);color:var(--accent)}
.ring .avatar{width:48px;height:48px}
.launchCreate{display:none}
@media(max-width:810px){
 .feedView .publish,#main .feedTools h2{display:none}
 .feedHead,.feedHead+.publish{margin:-16px -16px 16px}
 .feedHead{border-radius:0 0 28px 28px;padding:14px 16px 78px}
 .feedHead .pragueScene{height:92px}
 .feedTools{gap:8px}
 .choose{flex:1;min-width:0;justify-content:space-between}
 .feedHead .choose select{flex:0 1 auto;max-width:none;field-sizing:content;font:800 clamp(16px,10vw - 14px,24px)/32px var(--title);letter-spacing:-.03em;padding:4px 30px 4px 0;border:0;border-radius:var(--r);background-color:transparent;background-position:right 4px top 55%;background-size:22px}
 .feedHead .feedTools button{width:40px;height:40px;padding:0;flex:none;font-size:0;gap:0;border-radius:50%;background:#ffffff26}
 .feedBar{gap:8px}
 .feedBar .chips{flex:1;margin-left:-16px;padding:0 20px 0 16px;mask-image:linear-gradient(90deg,transparent,#000 16px calc(100% - 24px),transparent);-webkit-mask-image:linear-gradient(90deg,transparent,#000 16px calc(100% - 24px),transparent)}

 .box{padding:16px}
}

/* The sky over the bridge follows the clock */
.feedHead{background:var(--sky,var(--dusk))}
[data-sky=dawn]{--sky:linear-gradient(#294171,#745b92 48%,#dd908c 84%,#f8c9a5)}
[data-sky=day]{--sky:linear-gradient(#295897,#487fb9 50%,#8ebbdb 84%,#efd7b7)}
[data-sky=night]{--sky:linear-gradient(#0b112c,#1c2047 52%,#3b3368 86%,#5a467c)}
[data-sky=night] .feedHead .sceneSun{fill:#f5f0df;transform:translate(14px,34px) scale(.98)}
[data-sky=day] .feedHead .sceneSun{fill:#fdf1cc}
[data-sky=day] .feedHead :is([fill="#c1abd1"],[fill="#dacce5"]){fill:#5278ab}
[data-sky=day] .feedHead [fill="#b39ec6"]{fill:#43679a}
[data-sky=night] .feedHead::before{content:'';position:absolute;inset:0 0 40%;z-index:-1;background:radial-gradient(circle,#fff 0 1px,transparent 1.5px) 12px 9px/97px 61px,radial-gradient(circle,#ffffffa6 0 .8px,transparent 1.3px) 48px 33px/71px 47px;opacity:.7;mask-image:linear-gradient(#000 40%,transparent)}
.feedHead .sceneSun{animation:sunrise 1.1s var(--ease) backwards}

/* Campus */
.launchers{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin-bottom:24px}
.launchers button{display:grid;justify-content:stretch;justify-items:start;align-content:start;gap:2px;padding:16px;text-align:left;background:var(--kb);color:var(--kf);border-radius:24px;overflow-wrap:anywhere}
.launchers button:hover{transform:translateY(-2px)}
.launchers .drawing{margin-bottom:12px}
.launchers :is(strong,small){min-width:0;line-height:20px}
.launchers strong{font:800 17px/21px var(--title);letter-spacing:-.02em}
.launchers small{font-weight:400;font-size:var(--foot);line-height:16px;color:inherit}
.boardSearch{position:relative}
.boardSearch .i{position:absolute;left:12px;top:0;bottom:0;margin-block:auto;color:var(--grey);pointer-events:none}
#findActivity{padding-left:40px}
.boardTabs{margin:12px 0}
.activity{display:grid;grid-template-columns:48px minmax(0,1fr);gap:12px 16px;padding:20px;margin-bottom:12px;font-size:var(--sub);overflow-wrap:anywhere}
.activity h3{margin:2px 0 4px}
.activity h3 button{display:inline;padding:0;background:none;color:inherit;font:inherit;text-align:left;white-space:normal;overflow-wrap:anywhere}
.activity h3 button:hover{text-decoration:underline}
.activity:not(.whole){position:relative}
.activity h3 button::before{content:'';position:absolute;inset:0;border-radius:var(--rl)}
.activity h3 button:active:not(:disabled){transform:none}
.activity:not(.whole):has(h3 button:active){background:var(--soft)}
.activity:not(.whole) :is(.manage button,.facts a){position:relative;z-index:1}
.activity p{margin:8px 0;white-space:pre-wrap}
.activity:not(.whole) p{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;color:var(--grey)}
.activity p:empty{display:none!important}
.facts{display:grid;gap:4px;margin-top:6px}
.facts>div{display:flex;gap:8px;align-items:flex-start;min-width:0}
.facts span{min-width:0;overflow-wrap:anywhere}
.facts .i{width:16px;height:16px;margin-top:2.5px;color:var(--grey)}
.crowd{display:flex;align-items:center;gap:8px}
.stack{display:flex;padding-left:8px}
.stack .avatar{width:30px;height:30px;font-size:10px;letter-spacing:-.03em;margin-left:-8px;box-shadow:0 0 0 2px var(--card)}
.activity small{font-size:var(--foot)}
.stamp{display:grid;place-items:center;align-content:center;height:52px;border-radius:var(--r);background:var(--kb);color:var(--kf);font:700 12px/16px var(--title)}
.stamp strong{font:800 22px/24px var(--title)}
.stamp .hour{font-size:14px;line-height:20px}
.dayTitle{margin:24px 0 12px;font-size:var(--body)}
.dayTitle::first-letter{text-transform:uppercase}
.activity.whole{display:block;margin-top:12px;padding:0 20px 20px;overflow:hidden}
.activity.whole h3{font:800 26px/32px var(--title);letter-spacing:-.03em;margin:4px 0 12px;text-wrap:balance}
.eventCover{position:relative;height:148px;margin:0 -20px 40px;--line:var(--t3);background:radial-gradient(circle at 82% 30%,#ffffff3d,transparent 46%),linear-gradient(120deg,color-mix(in srgb,var(--line) 62%,#0a0a2b),var(--line));color:#fff}
.eventCover.group{--line:var(--t1)}.eventCover.exam{--line:var(--amberf)}.eventCover.study{--line:var(--t2)}
.eventCover .drawing{position:absolute;right:28px;top:22px;width:140px;height:105px}
.eventCover .stamp{position:absolute;left:20px;bottom:-28px;width:64px;height:64px;border-radius:18px;background:var(--card);box-shadow:var(--shadow)}
.whole .facts{gap:10px;font-size:var(--body)}
.whole .facts .i{width:20px;height:20px;margin-top:2px;color:var(--accent)}
.activity.whole p{font-size:var(--body);margin:16px 0}
.whole .guests{margin:16px 0}
.whole .guests .person{font-size:var(--sub);gap:8px;padding:4px 12px 4px 4px;border-radius:20px;background:var(--soft)}
.whole .guests .avatar{width:28px;height:28px;font-size:11px}
.guests{grid-column:1/-1}
.guests .row{gap:8px;flex-wrap:wrap;margin-top:8px}
.back .i{transform:rotate(180deg)}
.manage .only{width:40px;height:40px;padding:0}
.instead{display:flex;align-items:center;gap:12px;font-size:var(--sub)}
.instead button{flex:none}
.activity .manage{grid-column:1/-1;display:flex;align-items:center;gap:8px;flex-wrap:wrap;border-top:1px solid var(--rule);padding-top:12px}
.activity .manage>:first-child{margin:0 auto 0 0;min-width:0}
.activity summary{color:var(--grey)}
.activity details button{padding:4px 8px}
.activity .manage>button:not(.primary){color:var(--grey)}
/* On its own page an event has equal buttons in two columns, the main one across both */
.activity.whole .manage{display:grid;grid-template-columns:1fr 1fr;border:0;padding-top:4px}
.whole .manage>span:empty{display:none}
.activity.whole .manage>button{min-height:48px;margin:0;border-radius:24px;background:var(--soft);color:var(--accent)!important}
.activity.whole .manage>.primary{grid-column:1/-1;background-color:var(--primary);color:#fff!important}
.activity.whole .manage>:is([data-a^=withdraw],[data-a^=cancel]){color:var(--red)!important}
.activity .manage .soft{background-color:var(--soft);border-color:transparent;color:var(--accent)!important}
#dialogform .planHint{display:block;background:var(--soft);border-radius:var(--r);padding:12px}
#dialogform input[type=datetime-local]{max-width:100%;appearance:none;min-height:42px}
@media(max-width:600px){
 .launchers{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-bottom:16px}
 .launchers button{grid-template-columns:44px minmax(0,1fr);align-items:center;align-content:center;gap:8px;padding:8px 10px;border-radius:20px}
 .launchers .drawing{width:44px;height:33px;margin:0}
 .launchers strong{font-size:14px;line-height:17px;letter-spacing:-.02em;hyphens:auto}
 .launchers small{display:none}
 .activity{padding:16px;column-gap:12px}
 .activity.whole{padding:0 16px 16px}
 .eventCover{margin-inline:-16px}
 .eventCover .stamp{left:16px}
}
@media(max-width:374px){.launchers button{grid-template-columns:30px minmax(0,1fr);padding:8px}.launchers .drawing{width:30px;height:23px}.launchers strong{font-size:13px;line-height:16px}}

.menzaCard{display:flex;align-items:center;gap:16px;width:100%;padding:16px;margin-bottom:16px;text-align:left;color:var(--ink)}
.menzaCard span{flex:1;min-width:0}
.menzaCard :is(strong,small){display:block}
.menzaCard strong{font:800 var(--body)/22px var(--title)}
.menzaCard small{font-weight:400;color:var(--grey)}
.menzaCard .i:first-child{box-sizing:content-box;padding:12px;border-radius:14px;background:var(--coralb);color:var(--coralf)}
.menzaCard .i:last-child{width:16px;height:16px;color:var(--grey)}
.menzaCard:hover{background:var(--card);border-color:var(--edge)}
.menzaCard[data-a=lessons] .i:first-child{background:var(--tint);color:var(--accent)}

/* Lists: rows of one kind share one card and are divided by a hairline that starts under the text.
   After the card list of Ant Design Mobile (MIT) and "Lists and tables" of Apple's guidelines. */
.hub{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:12px;align-items:start;margin-bottom:28px}
.hubList{display:grid;padding:0;margin:0 0 12px;overflow:hidden}
.hub .hubList{margin:0}
.hubList .hubRow{gap:12px;min-height:60px;margin:0;padding:9px 16px 9px 14px;border-radius:0;background:none}
.hubList .hubRow+.hubRow{background:linear-gradient(var(--rule),var(--rule)) 66px 0/100% 1px no-repeat}
.hubList .hubRow .i:first-child{padding:10px;border-radius:12px}
.hubList .hubRow small{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;overflow-wrap:anywhere;line-height:18px}
.hubList .hubRow:focus-visible{outline-offset:-3px;border-radius:var(--rl)}
.hubList .hubRow:hover{background-color:var(--soft)}
/* A row answers with its colour and does not shrink */
:is(.hubRow,.talkRow,.prefRow,.dayRow>button):active:not(:disabled){transform:none;background-color:var(--soft);transition-duration:0s}
.boardHead{margin-bottom:12px}.boardHead h3{margin:0;font:800 20px/26px var(--title);letter-spacing:-.02em}
.hubRow .courseMark{display:grid;place-items:center;flex:none;width:40px;height:40px;border-radius:12px;background:var(--kb);color:var(--kf);font:800 14px/1 var(--title);letter-spacing:-.02em}
/* Steps: numbers on one line, after Steps of Ant Design Mobile */
.steps{list-style:none;counter-reset:step;margin:0 0 16px;padding:0;line-height:24px}
.steps li{position:relative;counter-increment:step;padding:0 0 14px 38px;overflow-wrap:anywhere}
.steps li::before{content:counter(step);position:absolute;left:0;top:0;width:24px;height:24px;border-radius:50%;background:var(--tint);color:var(--accent);font:800 13px/24px var(--title);text-align:center}
.steps li:not(:last-child)::after{content:'';position:absolute;left:11px;top:28px;bottom:4px;width:2px;border-radius:1px;background:var(--rule)}
.steps li:last-child{padding-bottom:0}
.steps a{text-decoration:underline;text-underline-offset:2px}
.lessonFile{display:block;margin-top:20px}
#lessonsBody .historyNote{color:var(--grey);line-height:1.45}
.lessonAlert{padding:12px 14px;margin-bottom:12px;border-radius:14px;background:var(--tint)}.lessonAlert p{margin:0 0 8px}#lessonWall{margin:16px 0 0}#lessonWall a{font-weight:700}
.weekLine{display:flex;align-items:center;justify-content:space-between;gap:8px}
.weekLine b{font:800 var(--body)/22px var(--title);text-align:center}
.weekLine button{min-width:44px;min-height:44px;justify-content:center}
.weekLine button:disabled{opacity:.3}
.weekDays .free:not([aria-pressed=true]){opacity:.55}
.lessonList{list-style:none;margin:0;padding:0}
.lessonList li{border-bottom:1px solid var(--rule)}
.lessonList summary{display:flex;align-items:center;gap:14px;padding:12px 2px;min-height:44px;cursor:pointer;list-style:none}
.lessonList summary::before{display:none}
.lessonList summary>.i{flex:none;width:16px;height:16px;color:var(--grey);transition:transform .2s}
.lessonList [open] summary>.i{transform:rotate(90deg)}
.lessonList .when{flex:none;width:52px;font-variant-numeric:tabular-nums}
.lessonList .what{flex:1;min-width:0;padding-left:12px;border-left:3px solid var(--rule);overflow-wrap:anywhere}
.lessonList :is(.when,.what) :is(b,strong,small){display:block}
.lessonList small{color:var(--grey);font-size:var(--foot)}
.lessonList .past summary{opacity:.55}
.lessonList .now .what{border-color:var(--accent)}.lessonList .now .what small{color:var(--accent);font-weight:700}
.lessonMore{display:grid;gap:8px;padding:2px 2px 14px 80px}
.lessonMore>div:not(.row,.sessionList){display:flex;gap:8px;font-size:var(--sub);overflow-wrap:anywhere}
.lessonMore>div>.i{flex:none;width:18px;height:18px;color:var(--grey)}
.lessonMore .sessionList{margin:4px 0 0}
.prefRow.lessonBell{--kb:var(--violetb);--kf:var(--violetf);margin-top:14px;padding-inline:12px;border-radius:18px;background:var(--soft)}.lessonBell small{color:var(--grey)}
@media(min-width:1001px){.dayRow.lessonsHome{display:none}}
@media(max-width:1000px){.dayRow.spare.spare{display:none}}
.menzaCard[data-a=exams] .i:first-child{background:var(--amberb);color:var(--amberf)}
.examIntro,.examPending{display:flex;align-items:center;gap:12px;flex-wrap:wrap}
.examIntro .drawing{width:64px;height:48px;color:var(--amberf);--line:var(--card)}
.examIntro:has(.drawing) .primary{flex-grow:1}
.examIntro small{flex:1 1 220px}
.examIntro a{display:inline-block;font-weight:600}
.examPending{margin:12px 0}
.examPending button{white-space:normal;overflow-wrap:anywhere;max-width:100%}
.examPending small{margin-right:auto}
.sitting{display:grid;gap:12px;grid-template-columns:minmax(0,1fr)}
.sitting h3{margin:2px 0 0;font-size:20px}
.sitting .stamp{width:52px;flex:none}
.sitting .row>*{min-width:0;overflow-wrap:anywhere}
.examWhen,.examCue,.examClash{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:0;font-size:var(--sub)}
.examWhen strong{flex:1 1 180px}
.examWhen .i{color:var(--grey)}
.examCue,.examClash,.dayLine .examReminder.due button{border-radius:var(--r);padding:10px 12px;background:var(--amberb);color:var(--amberf)}
.examClash{background:var(--rose);color:var(--red)}
.examTopics{border-block:1px solid var(--rule);padding:12px 0 4px}
.examTopics progress{flex:1;min-width:0;height:6px;accent-color:var(--accent)}
.topicTick{width:100%;text-align:left;justify-content:flex-start;min-height:44px;padding:8px 0;word-break:break-word}
.topicTick:before,.topicTick .i{width:20px;height:20px;border-radius:6px;flex:none}
.topicTick[aria-pressed=false]:before{content:"";box-shadow:inset 0 0 0 2px var(--edge)}
.topicTick[aria-pressed=true]{color:var(--grey);text-decoration:line-through}
.topicTick .i{background:var(--greenb);color:var(--greenf)}
.dayLine .examReminder button{color:var(--accent);white-space:normal}
#dialogform :is(input[type=date],input[type=time]){max-width:100%;appearance:none;min-height:42px}
.menzaCard[data-a=credits] .i:first-child{background:var(--violetb);color:var(--violetf)}
.creditSetup{display:grid;gap:12px}.creditSetup :is(h3,p){margin:0}.creditSetup .boardTabs{margin:0;padding:0;flex-wrap:wrap;overflow:visible;mask-image:none;-webkit-mask-image:none}.creditSetup .catalogWait{border:0;box-shadow:none}
.creditFoot{margin-top:4px}.creditSetup .steps{margin:0}#creditPaste{min-height:64px;resize:none}#creditBad{color:var(--red);font-size:var(--sub)}#creditBad:empty{display:none}
.creditPick{display:grid;gap:6px}
.creditPick button{justify-content:space-between;gap:12px;min-height:48px;padding:10px 14px;border-radius:14px;background:var(--soft);text-align:left;font-weight:600;overflow-wrap:anywhere}
.creditPick button:hover{background:var(--tint)}.creditPick span{min-width:0}.creditPick small{display:block;font-weight:400;color:var(--grey)}.creditPick .i{flex:none;width:16px;height:16px;color:var(--grey)}
.creditHead{display:flex;align-items:center;justify-content:space-between;gap:12px}.creditHead p{margin:0;color:var(--grey);font:700 20px/1.1 var(--title)}.creditHead p b{font:800 44px/1 var(--title);letter-spacing:-.03em;color:var(--ink)}
.creditHead .only{width:44px;height:44px;padding:0;justify-content:center;border-radius:50%;background:var(--soft)}
.creditBar{display:flex;height:14px;margin:14px 0 12px;border-radius:7px;overflow:hidden;background:var(--soft)}.creditBar i{background:#40a071}.creditBar .now{background:#ebb35c}.creditBar.thin{height:6px;margin:6px 0 4px}
.creditReqs{display:grid;gap:10px}
.creditReqTop{display:flex;align-items:baseline;justify-content:space-between;gap:12px;flex-wrap:wrap}.creditReqTop h3{margin:0;font:800 var(--body)/22px var(--title)}.creditReqTop a{font-size:var(--foot);font-weight:600;white-space:nowrap}
.creditReqs.unverified .creditReqTop{display:block;font-size:var(--sub);line-height:20px}.creditReqs.unverified .creditReqTop strong{font-weight:600}
.creditTracks{margin:0;padding:0;flex-wrap:wrap;overflow:visible;mask-image:none;-webkit-mask-image:none}
.creditFlag{display:flex;align-items:center;gap:8px;padding:10px 12px;border-radius:12px;font-size:var(--sub);font-weight:600;line-height:19px}.creditFlag .i{flex:none;width:18px;height:18px}
.creditFlag.ok{background:var(--greenb);color:var(--greenf)}.creditFlag.track{background:var(--amberb);color:var(--amberf)}.creditFlag.warn{background:var(--rose);color:var(--red)}.creditFlag.pick{background:var(--soft);color:var(--ink)}
.creditReqList{display:grid;gap:6px}
.creditReqItem{display:block;width:100%;padding:10px 12px;border-radius:12px;background:var(--soft);text-align:left;color:var(--ink);font:inherit;overflow-wrap:anywhere}
button.creditReqItem:hover{background:var(--tint)}
.creditReqItem.s-met{background:var(--greenb);color:var(--greenf)}.creditReqItem.s-track{background:var(--amberb);color:var(--amberf)}.creditReqItem.s-short{box-shadow:inset 3px 0 0 var(--red)}
.creditReqHead{display:flex;align-items:baseline;justify-content:space-between;gap:10px}.creditReqHead strong{min-width:0;font-weight:700;font-size:var(--sub);line-height:20px}.creditReqHead small{font-weight:400;opacity:.72}.creditReqNum{flex:none;font-size:var(--sub);font-weight:700;font-variant-numeric:tabular-nums;white-space:nowrap}
.creditReqSub{display:block;margin-top:2px;font-size:var(--foot);opacity:.85}
.creditModNote{margin:6px 0 4px;color:var(--grey);font-size:var(--foot);line-height:18px}.creditCode{font-weight:400;color:var(--grey);font-size:var(--foot)}
.creditFacts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-bottom:12px}.creditFacts span{padding:10px 12px;border-radius:14px;background:var(--soft);font-size:var(--foot);overflow-wrap:anywhere}.creditFacts b{display:block;font:800 20px/24px var(--title)}
.creditFacts .m2{background:var(--greenb);color:var(--greenf)}.creditFacts .m1{background:var(--amberb);color:var(--amberf)}
.creditTotal>small{color:var(--grey)}
.creditTools{display:flex;gap:8px}.creditTools .boardSearch{flex:1;min-width:0}.creditTools .only{width:44px;min-height:44px;padding:0;flex:none;justify-content:center}
#creditFind{padding-left:40px}
.creditPart{padding:0 16px}.creditPart>summary{display:flex;align-items:center;gap:10px;min-height:56px;cursor:pointer;list-style:none}.creditPart>summary::before{display:none}.creditPart>summary strong{flex:1;min-width:0;font:800 var(--body)/22px var(--title)}
.creditPart>summary small{color:var(--grey);font-variant-numeric:tabular-nums}.creditPart>summary .i{width:16px;height:16px;color:var(--grey);transition:transform .2s}.creditPart[open]>summary .i{transform:rotate(90deg)}
.creditPart h4{display:flex;justify-content:space-between;gap:12px;margin:12px 0 0;font-size:var(--foot);line-height:18px;color:var(--grey);overflow-wrap:anywhere}.creditPart h4 small{flex:none;font-variant-numeric:tabular-nums}
.creditPart>.soft{margin:8px 0 16px}
.creditList{list-style:none;margin:0;padding:0}.creditList li{display:flex;align-items:center;gap:8px;padding:10px 0;border-top:1px solid var(--rule)}.creditList li>span{flex:1;min-width:0;overflow-wrap:anywhere}.creditList :is(strong,small){display:block}.creditList strong{font-weight:600;line-height:20px}.creditList small{color:var(--grey);font-size:var(--foot)}
.box>.creditList:first-child li:first-child{border-top:0}.creditList .off>span{opacity:.6}
.tick{flex:none;width:44px;height:44px;padding:0;justify-content:center;border-radius:50%;background:var(--soft);color:var(--grey)}.tick .i{width:20px;height:20px}
.menzaCard[data-a=semester] .i:first-child{background:var(--greenb);color:var(--greenf)}
.menzaCard[data-a=courses] .i:first-child{background:var(--tint);color:var(--accent)}
.menzaCard[data-a=week] .i:first-child{background:var(--coralb);color:var(--coralf)}
.weekBox{display:grid;gap:10px;justify-items:start}.weekBox h3{margin:0;font:800 var(--body)/22px var(--title)}.weekBox h3::first-letter{text-transform:uppercase}.weekBox>small{color:var(--grey)}.weekBox.today h3{color:var(--accent)}.weekBox{scroll-margin-top:calc(var(--top,0px) + 12px)}.weekBox.free{display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin:0 0 12px;padding:4px 20px}.weekBox.free h3{font-size:var(--sub)}.weekBox.free small{text-align:right}.weekBox>button{max-width:100%;white-space:normal;text-align:left;overflow-wrap:anywhere}
.weekList{list-style:none;margin:0;padding:0;width:100%}.weekRow{display:flex;gap:12px;align-items:flex-start;padding:10px 0;border-bottom:1px solid var(--rule)}.weekRow:last-child{border:0;padding-bottom:0}.weekRow>div{flex:1;min-width:0;overflow-wrap:anywhere}.weekRow :is(strong,small){display:block}.weekRow small{color:var(--grey);line-height:1.4}
.weekRow .when{flex:none;box-sizing:border-box;width:64px;white-space:nowrap;padding-right:10px;border-right:3px solid var(--tint);font-variant-numeric:tabular-nums}.weekRow .when :is(b,small){display:block}.weekRow.exam .when{border-color:var(--amberf)}.weekRow:is(.work,.prep) .when{border-color:var(--greenf)}.weekRow.meeting .when{border-color:var(--coralf)}.weekRow.past{opacity:.6}
.weekRow.done strong{text-decoration:line-through;color:var(--grey)}.weekRow .row{margin:10px 0 0}.taskTick{flex:none}
.weekStrip{padding:8px 12px 12px}.weekStrip .weekLine button{border-radius:50%}
.weekCells{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:2px;margin-top:4px}
.weekCells button{flex-direction:column;gap:3px;min-width:0;min-height:68px;padding:6px 0;border-radius:16px}
.weekCells small{font:600 var(--foot)/16px var(--title);color:var(--grey);white-space:nowrap}
.weekCells b{display:grid;place-items:center;width:34px;height:34px;border-radius:50%;font:800 var(--body)/1 var(--title);font-variant-numeric:tabular-nums}
.weekCells .past b{color:var(--grey);font-weight:700}
.weekCells .today b{background:var(--primary);color:#fff}
.dots7{display:flex;justify-content:center;gap:3px;height:6px}
.dots7 span{width:6px;height:6px;border-radius:50%;background:var(--accent)}.dots7 .exam{background:var(--amberf)}.dots7 .meeting{background:var(--coralf)}.dots7 .work{background:var(--greenf)}.dots7 .due{background:var(--red)}
.weekNews{margin:0 0 12px}.changeMark{flex:none;display:grid;place-items:center;width:36px;height:36px;border-radius:12px;background:var(--soft);color:var(--grey)}.changeRow.fresh .changeMark{background:var(--tint);color:var(--accent)}.changeRow p{margin:4px 0}.changeRow p :is(s,b){display:block}.changeRow s{color:var(--grey)}.changeRow .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}.remindBox{display:grid;gap:4px}.remindBox h3{margin:0 0 4px;font:800 var(--body)/22px var(--title)}.remindBox .prefRow{padding-inline:0}.remindBox .prefRow small{display:block;color:var(--grey)}.quietHours{display:grid;gap:8px;margin-top:12px}.quietHours label{margin:0}.remindBox small{color:var(--grey)}.remindMore{margin-top:8px}.weekAdd{justify-content:center;margin:16px 0}.weekBack{justify-content:center;margin:0 0 12px}.weekSlots{display:grid;gap:8px;margin:8px 0 16px}.weekSlots button{justify-content:flex-start}.taskTwo{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px}@media(max-width:360px){.taskTwo{grid-template-columns:1fr}}
.courseCard .semesterTags{margin-top:8px}.courseCard :is(strong,small){overflow-wrap:anywhere}
.courseBox{display:grid;gap:12px}.courseBox p{margin:0;line-height:1.5}.courseBox>small{color:var(--grey);line-height:1.45}.courseBox .semesterList a{font-weight:600;color:var(--accent);overflow-wrap:anywhere}.courseBox .sessionList{margin:0}.courseBox .row{margin:0}
.courseLine{display:flex;gap:10px;align-items:flex-start;line-height:1.45}.courseLine .i{flex:none;width:20px;height:20px;color:var(--grey)}.courseLine span{min-width:0;overflow-wrap:anywhere}.courseLine :is(b,small){display:block}.courseLine small{color:var(--grey)}
.courseName{all:unset;cursor:pointer;overflow-wrap:anywhere}.courseName:hover{text-decoration:underline;text-underline-offset:3px}.courseName:focus-visible{outline:2px solid var(--accent);outline-offset:3px;border-radius:4px}
.partner p{margin:8px 0;white-space:pre-line}.partner .row{margin-top:12px}.semesterTag.plain{background:var(--soft);color:var(--ink)}.semesterTag.open{background:var(--greenb);color:var(--greenf)}.courseBox .courseFind{margin:0;grid-template-columns:repeat(auto-fit,minmax(150px,1fr))}.courseStart{justify-content:center}.courseLoose h3{margin:0;font:800 var(--body)/22px var(--title)}
.semesterTop strong,.semesterTop small{display:block}.semesterTop strong{font:800 20px/26px var(--title)}.semesterTop small{color:var(--grey);margin-top:2px}.semesterTop a{font-weight:600;text-decoration:underline;text-underline-offset:2px}
.semesterOld{flex-wrap:wrap;margin-top:12px}.semesterOld span{flex:1 1 180px}
.semesterStart{display:grid;gap:14px}.semesterStart p{margin:0;line-height:1.5}
.semesterFacts{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin:0 0 12px}.semesterFacts span{padding:10px 8px;border-radius:14px;background:var(--soft);color:var(--grey);font-size:var(--foot);line-height:1.25;text-align:center;overflow-wrap:anywhere;hyphens:auto}.semesterFacts b{display:block;font:800 20px/26px var(--title);color:var(--ink);white-space:nowrap}.semesterFacts .bad{background:var(--rose);color:var(--red)}.semesterFacts .bad b{color:var(--red)}
@media(max-width:420px){.semesterFacts{grid-template-columns:repeat(2,minmax(0,1fr))}}
#main>.creditFlag{margin-bottom:12px;overflow-wrap:anywhere}.semesterAlert ul{margin:0;padding-left:18px;min-width:0}
.semesterWeek{display:flex;gap:4px;padding:12px 10px}.weekHours{flex:none;width:18px;padding-top:24px;color:var(--grey);font-size:11px;line-height:1;font-variant-numeric:tabular-nums}.weekHours span{display:block;height:44px;text-align:right}
.weekDay{flex:1;min-width:0}.weekDay>strong{display:block;height:24px;text-align:center;font-size:var(--foot);line-height:18px;color:var(--grey)}.weekDay>div{position:relative;height:calc(var(--hours)*44px);border-radius:8px;background:repeating-linear-gradient(var(--rule) 0 1px,transparent 1px 44px)}
.weekDay :is(button,i){position:absolute;overflow:hidden;border-radius:8px}.weekDay button{display:block;padding:4px 5px;border:1px solid var(--card);background:var(--tint);color:var(--accent);text-align:left;font-size:11px;line-height:13px;overflow-wrap:anywhere}.weekDay button :is(b,small){display:block;font-size:inherit;line-height:inherit;color:inherit}.weekDay button:hover{filter:brightness(.97)}.weekDay button:focus-visible{z-index:1}
.weekDay button.bad{background:var(--rose);color:var(--red);border:2px solid var(--red);padding:3px 4px}.weekDay button.taken{background:repeating-linear-gradient(135deg,var(--soft) 0 6px,var(--edge) 6px 8px);color:var(--ink)}
.weekDay i{left:2px;right:2px;display:grid;place-items:center;border:1px dashed var(--edge);color:var(--grey);font-size:11px;font-style:normal;line-height:13px;text-align:center}
.semesterHead{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}.semesterHead h3,:is(.semesterGoals,.semesterReal,.semesterEnrol)>h3{margin:0;font:800 var(--body)/22px var(--title)}.semesterMore>small{display:block;margin-top:8px;color:var(--grey);line-height:1.45}
.semesterList{list-style:none;margin:0;padding:0}.semesterList li{display:flex;align-items:flex-start;gap:10px;padding:12px 0;border-bottom:1px solid var(--rule)}.semesterList li:last-child{border:0;padding-bottom:0}.semesterList li>div:first-child{flex:1;min-width:0;overflow-wrap:anywhere}.semesterList :is(strong,small){display:block}.semesterList small{color:var(--grey);line-height:1.4}.semesterList .semesterWhen{color:var(--ink);font-variant-numeric:tabular-nums}
.semesterDo{display:flex;flex:none;align-items:center;gap:6px}@media(max-width:600px){.weekDay [data-tight]{writing-mode:vertical-rl;padding:4px 2px}.weekDay [data-tight] small{display:none}}@media(max-width:480px){.semesterList li:has(.semesterDo){flex-wrap:wrap}.semesterList li:has(.semesterDo)>div:first-child{flex-basis:100%}}
.semesterTags{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}.semesterTags:empty{display:none}.semesterTags .semesterTag{flex:none;max-width:100%}.semesterTag{display:inline-flex;align-items:center;gap:4px;padding:3px 9px;border-radius:12px;font-size:var(--foot);font-weight:600;line-height:17px;overflow-wrap:anywhere;text-align:left;white-space:normal}.semesterTag .i{flex:none;width:14px;height:14px}.semesterTag.ok{background:var(--greenb);color:var(--greenf)}.semesterTag.bad{background:var(--rose);color:var(--red)}.semesterTag.wait{background:var(--amberb);color:var(--amberf)}
.semesterGoals,.semesterReal,.semesterEnrol{display:grid;gap:10px;justify-items:stretch}:is(.semesterGoals,.semesterReal,.semesterEnrol) p{margin:0;line-height:1.5}:is(.semesterGoals,.semesterEnrol)>small{color:var(--grey);line-height:1.45}:is(.semesterGoals,.semesterReal)>button{justify-self:start}.semesterGoals .creditFlag{flex-wrap:wrap}
.semesterEnrol ul{list-style:none;margin:0;padding:0;display:grid;gap:6px}.semesterEnrol li{display:grid;gap:2px;padding:10px 12px;border-radius:12px;background:var(--soft);font-size:var(--sub);line-height:20px}.semesterEnrol .mine{background:var(--tint)}.semesterEnrol a{justify-self:start;font-size:var(--foot);font-weight:600;text-decoration:underline;text-underline-offset:2px}
.semesterTable{width:100%;border-collapse:collapse;font-size:var(--sub)}.semesterTable :is(th,td){padding:10px 6px;border-bottom:1px solid var(--rule);text-align:right;vertical-align:top;overflow-wrap:anywhere}.semesterTable th[scope=row]{text-align:left;font-weight:400;color:var(--grey);padding-left:0}.semesterTable .better{color:var(--greenf);font-weight:700}.semesterTable .better .i{width:14px;height:14px;margin-right:4px;vertical-align:-2px}
.semesterTable th[colspan]{text-align:left;padding:18px 0 8px}.semesterTable~h4{margin:18px 0 0}.semesterTable~.semesterList li{padding:8px 0}.semesterGoals .creditBar{background:var(--edge)}
.semesterFoot{justify-content:center;margin:12px 0}
#semesterRows{margin-top:12px}#dialogform .boardSearch{margin-bottom:10px}#dialogform .boardSearch input{padding-left:42px;margin:0}.semesterPick{display:grid;gap:6px}.semesterPick button{display:block;width:100%;padding:12px 14px;border-radius:14px;background:var(--soft);color:var(--ink);text-align:left;overflow-wrap:anywhere}.semesterPick button:hover{background:var(--tint)}.semesterPick :is(strong,small){display:block}.semesterPick small{font-weight:400;color:var(--grey)}
.semesterSlot{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr) minmax(0,1fr) 44px;gap:8px;align-items:end;margin-bottom:10px}.semesterSlot label{margin:0;min-width:0;font-size:var(--foot)}@media(max-width:480px){.semesterSlot{grid-template-columns:minmax(0,1fr) minmax(0,1fr) 44px}.semesterSlot label:first-child{grid-column:1/-1}}.semesterTip{display:block;margin-top:12px;color:var(--grey)}.semesterTip a{font-weight:600;text-decoration:underline}#semesterCheck{margin-top:12px}#semesterCheck .semesterTag{margin-right:6px}
.tick.m1[aria-pressed=true]{background:#ebb35c;color:#382609}.tick.m2[aria-pressed=true]{background:#2f7d54;color:#fff}
.creditState{display:flex;gap:24px;margin:4px 0 12px}.creditState label{display:flex;align-items:center;gap:8px;min-height:44px;margin:0}.creditState input{width:auto;margin:0}
.lessonsSide .when{flex:none;width:44px;font-variant-numeric:tabular-nums}
.lessonsSide .what{flex:1;min-width:0;padding-left:10px;border-left:3px solid var(--rule)}.lessonsSide .now .what{border-color:var(--accent)}.lessonsSide .now .what small{color:var(--accent)}
.right .lessonsSide button:not(.soft){gap:8px}.lessonsSide .what.what{padding-left:8px}.lessonsSide strong{letter-spacing:-.03em;hyphens:auto}.lessonsSide strong{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.lessonsSide :is(b,strong){font-weight:700}.lessonsSide button small{color:var(--grey);font-weight:400}
.lessonFoot{display:flex;align-items:center;gap:8px;margin-top:12px}.lessonFoot small{margin-right:auto;color:var(--grey);font-size:var(--foot)}
@media(max-width:480px){.lessonMore{padding-left:2px}}
.dishes{list-style:none;margin:0 0 16px;padding:0}
.dishes li{display:flex;gap:16px;justify-content:space-between;padding:12px 0;border-bottom:1px solid var(--rule)}
.dishes li>div:first-child{min-width:0;overflow-wrap:anywhere}
.dishes :is(b,li>div>small){display:block}
.dishes small{color:var(--grey);font-size:var(--foot)}
.dishes abbr{text-decoration:none}
.cost{flex:none;display:grid;align-content:start;justify-items:end;font-size:var(--sub);font-variant-numeric:tabular-nums}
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
#search select{flex:1;font-size:var(--sub);padding-block:7px}
#catalogMenu{position:absolute;inset:calc(100% + 6px) 0 auto;z-index:4;border:1px solid var(--rule);background:var(--card);box-shadow:var(--shadow);border-radius:var(--r);max-height:min(420px,48dvh);overflow-y:auto;overscroll-behavior:contain}
#catalogItems [role=option]{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 12px;cursor:pointer}
#catalogItems [role=option]:is(:hover,[aria-selected=true]){background:var(--tint)}
#catalogItems span{min-width:0}
#catalogItems b{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font-size:var(--sub);font-weight:500}
#catalogItems small{display:block;font-size:var(--foot);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#catalogItems [role=option]>small{flex:none}
#catalogStatus:not(:empty){padding:10px 12px;color:var(--grey);font-size:var(--sub)}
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
.paperCard{padding:20px;margin:0 0 12px;font-size:var(--sub)}
.paperCard h3{margin:0 0 4px}
.paperCard p{margin:0 0 12px}
.paperCard>.row{border-top:1px solid var(--rule);padding-top:12px;gap:16px}
.folderTags{display:flex;gap:4px;flex-wrap:wrap}
.folderTags:not(:empty){margin-bottom:12px}
.folderTags button{padding:2px 8px;font-size:var(--foot);border-radius:6px;background:var(--soft);color:var(--grey)}
#paperResults>.row{margin-bottom:12px}
#paperResults>.soft{margin-bottom:12px}
#paperResults>a{display:inline-block;margin:0 12px 12px 0;font-size:var(--sub)}
.catalogWait{display:grid;justify-items:center;gap:12px;padding:24px;color:var(--grey);font-size:var(--sub)}
.folderChoices{max-height:30vh;overflow:auto}
.folderChoices label{display:flex;align-items:center;gap:12px;padding:10px 0;margin:0;border-bottom:1px solid var(--rule);cursor:pointer}
@media(max-width:600px){
 #search .primary span{display:none}
 #search .queryRow .primary{padding:0}
 #search select{font-size:var(--body)}
 .folders{grid-template-columns:repeat(2,minmax(0,1fr))}
 .paperCard{padding:16px}
 .paperCard>.row{gap:12px;flex-wrap:nowrap}
 .paperFolders.paperFolders{width:44px;height:44px;padding:0;gap:0;font-size:0;border:0;border-radius:50%;background:none;box-shadow:none}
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
.accountCover.cover-sunset{background:radial-gradient(ellipse 75% 100% at 108% 143%,#4e284b 68%,transparent 69%),radial-gradient(ellipse 90% 116% at 0% 143%,#a4415c 67%,transparent 68%),radial-gradient(circle at 68% 60%,#fdf3c1 0 11%,transparent 11.3%),linear-gradient(150deg,#9a4675,#f28675 56%,#f9d596)}
.accountCover.cover-waves{background:repeating-radial-gradient(ellipse 75% 170% at 5% 160%,transparent 0 6%,#ffffff66 6.1% 6.4%,transparent 6.5% 9%),linear-gradient(124deg,#1f3a5f,#31708b 50%,#94d9cb)}
.accountCover.cover-graphite{background:linear-gradient(132deg,#24232a 34%,transparent 34%),linear-gradient(65deg,#44424d 58%,#cf5056 58% 60%,#16151b 60% 83%,#35343c 83%)}
.coverWrap{position:relative}
.coverWrap .accountCover,#coverPreview .accountCover{aspect-ratio:4/1}
.coverChange{position:absolute;right:12px;top:12px;background:#0c1a26b3;color:#fff;font-size:var(--foot);padding:6px 10px}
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
.userFaculty,.onlyMe{display:flex;align-items:center;gap:8px;color:var(--grey);font-size:var(--sub)}
.bio{white-space:pre-wrap;overflow-wrap:anywhere}
.userInfo .bio{margin:16px 0 0}
.userLinks{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,150px),1fr));gap:8px;margin-top:16px;max-width:440px}
.netLink{display:flex;align-items:center;gap:10px;min-width:0;padding:8px 12px 8px 8px;border-radius:18px;background:var(--soft);color:var(--ink);text-decoration:none;transition:transform .2s var(--spring),background .2s}
.netLink:hover{background:var(--tint);text-decoration:none}.netLink:active{transform:scale(.96)}
.netLink>span:last-child{min-width:0}
.netLink :is(b,small){display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.netLink b{font:700 var(--sub)/18px var(--title)}.netLink small{font-size:var(--foot);line-height:16px;color:var(--grey)}
.socialMark{display:grid;place-items:center;flex:none;width:36px;height:36px;border-radius:12px;color:#fff;background:#111}
.socialMark svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
.on-instagram{background:radial-gradient(circle at 28% 108%,#ffd35c 8%,#ff6a3d 32%,#e22f73 58%,#8b3bd0 92%)}
.on-tiktok{background:#111015;box-shadow:inset 0 0 0 1px #ffffff1f}.on-tiktok svg{filter:drop-shadow(-1px -.6px 0 #25f4ee) drop-shadow(1px .6px 0 #fe2c55)}
.on-facebook{background:#1877f2}.on-facebook svg{stroke-width:2.6}
.on-snapchat{background:#fffc00;color:#111}.on-snapchat svg{fill:#fff;stroke-width:1.5}
.handleName{display:flex;align-items:center;gap:8px}
.handleName .socialMark{width:26px;height:26px;border-radius:9px}.handleName svg{width:17px;height:17px}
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
@media(max-width:480px){.blockUser{font-size:0;gap:0;padding:9px}.userTabs{gap:20px;overflow-x:auto;scrollbar-width:none;white-space:nowrap}.userTabs .primary{display:none}}

/* Friends */
.userNick{display:block;padding:0;margin:-2px 0 8px;color:var(--accent);font:700 var(--body)/22px var(--title);overflow-wrap:anywhere;text-align:left}
button.userNick,.qrNick{flex-direction:row-reverse}
button.userNick{display:inline-flex;gap:6px;padding:4px 10px 4px 0;margin:-6px 0 4px}
.userNick .i{width:15px;height:15px;opacity:.7}
.codeButton{flex:none;padding:9px;font-size:0;gap:0}
.codeButton+.editUser{white-space:nowrap}
@media(max-width:480px){.codeButton+.editUser{padding:9px 14px}.codeButton+.editUser .i{display:none}}
.userActions .codeButton+.editUser{margin-top:16px}
.bond{margin-top:20px}
.bond{flex-wrap:wrap}
.bond button{flex:3 0 auto;padding:12px 16px;border-radius:24px;font-size:15px}
.bond .soft{flex:1 0 auto}
.bond button{white-space:nowrap}
.bond .only.only{flex:none;width:46px;height:46px;padding:0}
@media(max-width:380px){.bond:has(.only) button{padding:12px 8px}.bond:has(.only) .primary svg{display:none}}
.bond .soft:first-child{color:var(--accent);background-color:var(--tint);border-color:transparent}
.bondNote{display:flex;gap:10px;align-items:flex-start;margin:20px 0 -4px;padding:12px 14px;border-radius:16px;background:var(--tint);color:var(--accent);font-size:var(--sub);line-height:20px;font-weight:500}
.beckon{animation:beckon 1.6s .3s ease-out 3}
@keyframes beckon{0%{box-shadow:0 0 0 0 color-mix(in srgb,var(--primary) 55%,transparent)}70%,to{box-shadow:0 0 0 16px transparent}}
.friendTools{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:24px}
.friendTools .soft,.friendTools .primary{padding:10px 16px}
@media(max-width:600px){.friendTools{display:grid;grid-template-columns:1fr 1fr}.friendTools .primary{grid-column:1/-1}.friendTools .primary,.friendTools .soft{padding:12px}}
.friendBox{padding:4px 16px;margin-bottom:24px}
.friendRow{display:flex;align-items:center;gap:8px;padding:12px 0}
.friendRow+.friendRow{border-top:1px solid var(--rule)}
.friendRow .person{flex:1}
.friendRow .person:hover{background:none}
.friendRow .primary{padding:8px 14px}
.only.only{flex:none;width:40px;height:40px;padding:0}
.qrModal{text-align:center}
.qrModal .row{text-align:left}
.qrCard{padding:20px 20px 16px;border-radius:28px;color:#fff;background:radial-gradient(circle at 100% 0,#ef796c 0,transparent 48%),radial-gradient(circle at 0 0,#7967d7 0,transparent 55%),linear-gradient(160deg,#4a44a5,#99304d)}
.qrPaper{position:relative;width:min(272px,100%);margin:0 auto 14px;padding:16px;border-radius:24px;background:#fff}
.qr{display:block;width:100%}
.qrPaper img{position:absolute;inset:0;margin:auto;width:17%;height:auto;border-radius:27%}
.qrCard>b{display:block;font:800 20px/26px var(--title);letter-spacing:-.02em;overflow-wrap:anywhere}
.qrNick{padding:4px 10px;color:#fff;font-size:15px;opacity:.92}
.qrNick:hover{background:#ffffff26}
.qrNick .i{width:15px;height:15px}
.qrHelp{margin:16px 8px;color:var(--grey);font-size:var(--sub);line-height:20px;text-align:center;text-wrap:balance}
.qrTools button{flex:1;padding:12px 16px}
.qrModal .quiet{margin:10px auto -8px;color:var(--grey);font-weight:600}
.replyForm{scroll-margin-bottom:120px}
.nickField span{position:relative;display:block}
.nickField i{position:absolute;left:14px;top:10px;font-style:normal;color:var(--grey)}
.nickField input{padding-left:33px}
.scanView{position:relative;aspect-ratio:1;border-radius:24px;overflow:hidden;background:#0d1014}
.scanView video{width:100%;height:100%;object-fit:cover;display:block}
.scanView i{position:absolute;inset:16%;border-radius:28px;box-shadow:0 0 0 400px #0d101480;outline:3px solid #fff;outline-offset:-3px;animation:aim 1.8s ease-in-out infinite alternate}
@keyframes aim{to{inset:19%}}
.partyModal{text-align:center;overflow:hidden}
.partyModal h2{margin-left:32px;flex:1}
.partyFaces{display:flex;justify-content:center;align-items:center;padding:20px 0 16px;position:relative}
.partyFaces .avatar{width:92px;height:92px;font-size:30px;box-shadow:0 0 0 5px var(--card)}
.partyFaces .avatar:first-child{margin-right:-14px;animation:fromLeft .55s var(--ease) both}
.partyFaces .avatar:last-child{margin-left:-14px;animation:fromRight .55s var(--ease) both}
.partyFaces i{z-index:1;display:grid;place-items:center;width:40px;height:40px;border-radius:50%;background:var(--greenf);color:var(--card);box-shadow:0 0 0 4px var(--card);animation:stampIn .4s .4s var(--ease) both}
.partyFaces i .i{stroke-width:2.6}
.partyName{margin-bottom:20px}.partyName b{display:block;font:800 20px/26px var(--title)}
.partyModal .primary{width:100%;padding:12px}
@keyframes fromLeft{from{transform:translateX(-70px) rotate(-14deg);opacity:0}}
@keyframes fromRight{from{transform:translateX(70px) rotate(14deg);opacity:0}}
@keyframes stampIn{from{transform:scale(0)}60%{transform:scale(1.25)}}

/* Settings */
.editProfile main{max-width:664px}
.returnAccount,.backPrefs{padding:4px 0;margin-bottom:12px;color:var(--grey)}
:is(.returnAccount,.backPrefs):hover{background:none;color:var(--ink)}
:is(.returnAccount,.backPrefs) .i{transform:rotate(180deg);width:16px;height:16px}
.prefGrid h3{font-size:var(--sub);color:var(--grey);margin:24px 0 8px}
.prefCard{overflow:hidden}
.accountCard .accountCover{display:none}
.accountBody{display:flex;width:100%;justify-content:flex-start;text-align:left;gap:16px;padding:12px 16px;border-radius:0;color:var(--ink)}
.accountBody .avatar{width:56px;height:56px;font-size:20px}
.accountBody>span:not(.avatar){flex:1;min-width:0;overflow-wrap:anywhere}
.accountBody :is(b,small){display:block}
.accountBody b{font:700 20px/26px var(--title);letter-spacing:-.02em}
.accountBody small{font-weight:400}
.accountBody>.i{width:16px;height:16px;color:var(--grey)}
.prefRow{margin:0;padding:14px 16px;min-height:52px;display:flex;align-items:center;text-align:left;gap:12px;width:100%;font-size:var(--sub);font-weight:500;border-radius:0;color:var(--ink)}
/* The line between rows starts under the words, as in the settings of a phone */
.prefRow+.prefRow,.securityButtons+.prefRow{background-image:linear-gradient(var(--rule),var(--rule));background-size:100% 1px;background-position:60px 0;background-repeat:no-repeat}
a.prefRow:hover{text-decoration:none;background:var(--soft)}
.prefRow>.i{width:16px;height:16px;color:var(--grey)}
.prefIcon{display:grid;place-items:center;flex:none;width:32px;height:32px;border-radius:10px;background:var(--kb);color:var(--kf)}
.prefIcon .i{width:18px;height:18px}
.prefCard>:nth-child(5n+1){--kb:var(--blueb);--kf:var(--bluef)}.prefCard>:nth-child(5n+2){--kb:var(--violetb);--kf:var(--violetf)}.prefCard>:nth-child(5n+3){--kb:var(--pinkb);--kf:var(--pinkf)}.prefCard>:nth-child(5n+4){--kb:var(--greenb);--kf:var(--greenf)}.prefCard>:nth-child(5n){--kb:var(--amberb);--kf:var(--amberf)}
.prefText{flex:1;min-width:0;overflow-wrap:anywhere}
.prefText small{display:block;font-weight:400}
#prefLang,#prefTheme{margin:0;width:auto;max-width:52%;font-size:inherit;padding-block:6px;background-color:transparent;color:var(--grey);text-align-last:right}
.securityState{font-size:var(--foot);font-weight:500;padding:2px 8px;background:var(--soft);color:var(--grey);border-radius:6px}
.securityState.secure{background:var(--ok-tint);color:var(--ok)}
.securityButtons{display:flex;gap:8px;flex-wrap:wrap;padding:0 16px 16px 60px}
.prefLinks a{display:flex;align-items:center;justify-content:space-between;padding:12px 16px;color:var(--ink);font-size:var(--sub)}
.prefLinks a+a{border-top:1px solid var(--rule)}
.prefLinks a:hover{background:var(--soft);text-decoration:none}
.prefLinks .i{width:16px;height:16px;color:var(--grey)}
.prefLogout{display:block}
.prefOut{margin-top:24px}
.prefOut button{width:100%;min-height:52px;border-radius:0;color:var(--red)}
.prefOut .prefDelete{border-top:1px solid var(--rule)}
.unlockExit button{color:var(--red)}
.prefNote{display:block;margin-top:24px;border-top:1px solid var(--rule);padding-top:16px;font-size:var(--foot)}
.blockedRow{padding:8px 0}
.updateCard{margin-bottom:16px}
.appLinks{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:16px}
.appLinks a{display:inline-flex;align-items:center;gap:8px;background:var(--tint);padding:10px 14px;border-radius:12px;font-size:var(--sub);font-weight:600}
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
:is(.welcome,.feedHead) :is([fill="#c1abd1"],[fill="#dacce5"]){fill:#674679}
:is(.welcome,.feedHead) [fill="#b39ec6"]{fill:#583c6d}
:is(.welcome,.feedHead) [fill="#2d3468"]{fill:#252c55}
:is(.welcome,.feedHead) [fill="#1f254a"]{fill:#181e40}
#settings{padding:24px;margin:0}
#settings h2{margin:0 0 20px}
#settings .muted{margin:0 0 16px}
#settings textarea{min-height:84px}
#settings details{border-block:1px solid var(--rule);margin:16px 0}
#socials+#options{margin-top:-17px}
#settings summary{padding:14px 0;font-size:var(--sub)}
#count,#length{float:right}
#follow{max-height:290px;overflow:auto;overscroll-behavior:contain}
.school{display:flex;gap:12px;align-items:center;padding:10px 4px;margin:0;font-weight:400;border-top:1px solid var(--rule);cursor:pointer}
.school b{min-width:48px}
#settings .handle{display:grid;grid-template-columns:120px 1fr;align-items:center}
#settings .handle input{margin:0}
.new .stick button{width:100%}
.photoedit{gap:16px;margin:0 0 20px}
.photoedit small{display:block;margin-top:6px;font-size:var(--foot)}
#sample .avatar{width:72px;height:72px;font-size:24px}
#main:has(#unlock){display:block}
#unlock,.unlockExit{max-width:440px;margin:24px auto 0}
#unlock .primary{width:100%}
@media(max-width:810px){
 body.new #main:has(#settings){display:block}
 .welcome{position:relative;top:0;min-height:0;padding:20px 20px 88px;margin-bottom:16px}
 .welcome h1{font-size:20px;margin-bottom:4px}
 .welcome p{font-size:var(--sub)}
 .welcome svg{height:72px}
 #settings{padding:16px}
}

/* Dialogs */
dialog{border:0;border-radius:28px;color:inherit;background:var(--card);width:min(480px,94%);max-height:90dvh;padding:24px;overscroll-behavior:contain;box-shadow:var(--shadow)}
dialog::backdrop{background:#120f2680;transition:background .26s,display .26s allow-discrete,overlay .26s allow-discrete}
dialog{transition:opacity .2s,transform .26s var(--ease),display .26s allow-discrete,overlay .26s allow-discrete}
dialog:not([open]){opacity:0;transform:translateY(10px) scale(.98)}
dialog:not([open])::backdrop{background:#120f2600}
.parting{position:fixed;inset:0;z-index:99}.parting dialog,.parting dialog *,.parting dialog *::before{animation:none!important;transition:none!important}
.asking{width:min(340px,88%);text-align:center;padding:28px 20px 20px}
.asking p{margin:0 0 20px;font:700 17px/1.4 var(--title);text-wrap:balance;overflow-wrap:anywhere}
.asking .row{margin:0!important}
.asking button{flex:1;padding-block:11px}
.asking .row{flex-direction:row-reverse}.asking button{align-self:stretch;padding-inline:12px;border:0;border-radius:24px;background:var(--soft);font-size:var(--body)}.asking button:hover{background:var(--tint)}.asking .yes{color:var(--accent)}.asking .yes.erase{color:var(--red)}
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
.mediaPick small{display:block;font-size:var(--foot);font-weight:400;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#dialogform .mediaPick input{position:absolute;inset:0;opacity:0;width:100%;height:100%;cursor:pointer;margin:0;padding:0}
.toggleLine{display:flex;flex-direction:row-reverse;justify-content:space-between;gap:12px;align-items:center;cursor:pointer}
.topics{display:flex;flex-wrap:wrap;gap:8px}
.topic.topic{display:flex;margin:0;padding:8px 14px;border-radius:20px;background:var(--kb);color:var(--kf);font:700 var(--sub)/20px var(--title);cursor:pointer;transition:background .2s,color .2s,transform .2s var(--spring)}
.topic:active{transform:scale(.95)}
.topic:has(:checked){background:var(--kf);color:var(--kb)}
.topic input{position:absolute;opacity:0;width:1px;height:1px}
.topic:focus-within:has(:focus-visible){outline:2px solid var(--accent);outline-offset:2px}
.privacyNote{display:block;margin:-8px 0 12px;font-size:var(--foot)}
#optionsBlock input{margin-bottom:8px}
.createMenu{display:grid;gap:4px;margin:0 -8px}
.createMenu button{justify-content:flex-start;gap:16px;padding:8px;font-size:var(--body);border-radius:20px}
.createMenu .i{box-sizing:content-box;padding:10px;border-radius:14px;background:var(--kb);color:var(--kf)}
.createMenu button:nth-child(1){--kb:var(--violetb);--kf:var(--violetf)}.createMenu button:nth-child(2){--kb:var(--blueb);--kf:var(--bluef)}.createMenu button:nth-child(3){--kb:var(--pinkb);--kf:var(--pinkf)}.createMenu button:nth-child(4){--kb:var(--coralb);--kf:var(--coralf)}
.createMenu .danger{--kb:var(--rose)!important;--kf:var(--red)!important}
.cover{width:100%;display:block;max-height:180px;object-fit:contain;margin-bottom:12px}
.qr svg{display:block;width:min(205px,100%);height:auto;margin:auto}
.storyview{border-radius:var(--r);overflow:auto;max-height:58vh;margin:16px 0;background:linear-gradient(150deg,#172749,#503d75 60%,#a85272);color:#fff;font-size:20px}
.storyview p{padding:32px 24px;margin:0;white-space:pre-wrap}
.storyview.withpic{background:#14181d;font-size:var(--body)}
.withpic p{padding:12px 16px}
.storyview img{width:100%;display:block;max-height:48vh;object-fit:contain}
#coverPreview{border-radius:var(--r);overflow:hidden;margin:12px 0;background:var(--soft)}
#coverPreview canvas{width:100%;height:auto;display:block;touch-action:none;cursor:grab}
#coverPreview canvas:active{cursor:grabbing}
#coverPreview canvas:focus-visible{outline-offset:-3px}
#zoomCover{padding:0;accent-color:var(--accent)}
.coverTypes{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin:16px 0}
.coverTypes button{flex-direction:column;justify-content:start;gap:6px;padding:4px;border:2px solid transparent;min-width:0;font-size:var(--foot);overflow-wrap:anywhere}
.coverTypes button[aria-pressed=true]{border-color:var(--accent);color:var(--accent)}
.coverTypes .accountCover{width:100%;height:36px;border-radius:4px}
.coverTypes span{max-width:100%}
.coverHint{display:block;margin-top:8px}
@media(max-width:600px){
 dialog:not(.studioModal,.asking){width:100%;max-width:100%;margin:auto auto 0;border-radius:28px 28px 0 0;padding:28px 16px calc(20px + env(safe-area-inset-bottom))}
 dialog:not(.studioModal,.asking,.quickMenu):not([open]){opacity:1;transform:translateY(100%)}
 #modal:not(.studioModal,.quickMenu,.storyModal)::before{content:'';position:absolute;inset:10px 0 auto;margin:auto;width:36px;height:5px;border-radius:3px;background:var(--edge)}
 #modal>.row:first-child{touch-action:none}
 dialog :is(input,textarea,select){font-size:var(--body)}
 .coverTypes{grid-template-columns:1fr 1fr}
}

/* The menu of the plus: it grows out of the button, and the button itself becomes the cross */
@media(max-width:810px){
 dialog.quickMenu.quickMenu{display:flex;flex-direction:column-reverse;align-items:center;gap:20px;width:min(300px,92%);margin:auto auto calc(16px + env(safe-area-inset-bottom));padding:0;background:none;box-shadow:none;border-radius:0;overflow:visible;animation:none}
 dialog.quickMenu.quickMenu:not([open]){display:none;opacity:0;transform:none}
 .quickMenu>.row.row{margin:0}
 .quickMenu h2{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
 .quickMenu [data-a=close][data-a=close]{width:48px;height:48px;margin:0;color:#fff;background:var(--flame);box-shadow:0 6px 16px #8339754d}
 .quickMenu [data-a=close] .i{width:22px;height:22px;stroke-width:2.2;animation:turn .4s var(--spring)}
 .quickMenu form{width:100%;padding:8px;border-radius:28px;background:var(--card);box-shadow:var(--shadow);transform-origin:50% calc(100% + 44px);animation:sprout .36s var(--spring);transition:transform .22s var(--ease),opacity .18s}
 .quickMenu:not([open]) form{transform:scale(.4);opacity:0}
 .quickMenu:not([open]) [data-a=close] .i{transform:rotate(-45deg);transition:transform .22s}
 .quickMenu .createMenu{margin:0}
 .quickMenu .createMenu button{animation:lift .32s var(--ease) backwards}
 .quickMenu .createMenu button:nth-last-child(1){animation-delay:.04s}.quickMenu .createMenu button:nth-last-child(2){animation-delay:.08s}.quickMenu .createMenu button:nth-last-child(3){animation-delay:.12s}.quickMenu .createMenu button:nth-last-child(4){animation-delay:.16s}
}
@keyframes sprout{from{transform:scale(.3);opacity:0}}
@keyframes turn{from{transform:rotate(-45deg)}}

/* Watching a story: the whole screen of a phone, a tall card on a computer */
dialog.storyModal.storyModal{width:min(420px,94vw);height:min(760px,92dvh);max-height:none;padding:0;overflow:hidden;background:#14181d;color:#fff}
.storyModal>.row.row{position:absolute;top:24px;right:12px;z-index:3;margin:0}
.storyModal h2{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
.storyModal [data-a=close][data-a=close]{background:#0003;color:#fff}
.storyModal #dialogform{height:100%;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
.storyModal .storyview{position:absolute;inset:0;display:grid;place-items:center;max-height:none;margin:0;border-radius:0;touch-action:none}
.storyModal .storyview p{padding:96px 32px;font:800 28px/1.3 var(--title);letter-spacing:-.02em;text-align:center;text-wrap:balance;overflow-wrap:anywhere}
.sky0{background:linear-gradient(160deg,#172749,#503d75 55%,#cf6e7e)}
.sky1{background:linear-gradient(160deg,#163a47,#2d6e6d 55%,#89c5a4)}
.sky2{background:linear-gradient(160deg,#561e3e,#a6465e 55%,#e6906b)}
.sky3{background:linear-gradient(160deg,#1b204f,#4442a3 55%,#8f82ea)}
.storyModal .withpic{background:#0d1014}
.storyModal .withpic img{max-height:none;height:100%;position:absolute;inset:0}
/* The rest of the frame around a photo is the same photo, out of focus */
.haze.haze.haze{object-fit:cover;filter:blur(28px) brightness(.62) saturate(1.2);transform:scale(1.2)}
.storyModal .withpic p{align-self:end;width:100%;padding:72px 24px 76px;font-size:18px;text-align:left;background:linear-gradient(transparent,#0d1014d9 60%);z-index:1}
.storyBars{position:absolute;inset:12px 12px auto;z-index:3;display:flex;gap:4px}
.storyBars i{flex:1;height:3px;border-radius:2px;background:#ffffff4d;overflow:hidden}
.storyBars i::before{content:'';display:block;height:100%;border-radius:inherit;background:#fff;transform-origin:0 50%;transform:scaleX(0)}
.storyBars .past::before{transform:none}
.storyBars .now::before{animation:fill 6s linear forwards}
@keyframes fill{to{transform:none}}
.storyBy{position:absolute;inset:24px 56px auto 12px;z-index:3;gap:8px}
.storyBy .person{color:#fff;font-size:var(--sub);gap:8px}
.storyBy .avatar{width:36px;height:36px;font-size:12px}
.storyBy small{color:#ffffffc4;font-size:var(--foot);white-space:nowrap}
.storyTap.storyTap{position:absolute;inset:80px 0 72px auto;z-index:2;width:50%;padding:12px;justify-content:flex-end;background:none;color:#fff;border-radius:0;touch-action:manipulation}
.storyTap.prior{inset:80px auto 72px 0;width:32%;justify-content:flex-start}
.storyTap.storyTap:active{transform:none}
.storyTap .i{box-sizing:content-box;padding:10px;border-radius:50%;background:#0003;opacity:0;transition:opacity .2s}
.storyTap.prior .i{transform:rotate(180deg)}
@media(hover:hover){.storyTap:hover .i,.storyTap:focus-visible .i{opacity:1}}
.storyTools{position:absolute;inset:auto 12px 12px;z-index:3}
.storyTools button{color:#fff;border-radius:20px}
.storyTools button:hover{color:#fff;background:#ffffff26}
.storyModal #error{position:absolute;inset:auto 16px 56px;z-index:3;color:#fff;margin:0}
.held .storyBars i::before{animation-play-state:paused}
.held :is(.storyBars,.storyBy,.storyTools){opacity:0;transition:opacity .2s .15s}
@media(max-width:600px){dialog.storyModal.storyModal{width:100vw;max-width:none;height:100dvh;border-radius:0}.storyBars{top:calc(12px + env(safe-area-inset-top))}.storyBy,.storyModal>.row.row{top:calc(24px + env(safe-area-inset-top))}.storyTools{bottom:calc(12px + env(safe-area-inset-bottom))}}
@media(prefers-reduced-motion:reduce){.storyBars .now::before{transform:none}}

/* Story studio */
dialog.studioModal{width:min(760px,94vw);max-height:94dvh}
.storyStudio{display:grid;grid-template-columns:minmax(0,43%) minmax(0,1fr);gap:24px;align-items:stretch}
.studioFrame{container-type:size;height:min(68vh,600px);display:grid;place-items:center;min-width:0}
#storyStage{border-radius:var(--rl);background:#14181d;isolation:isolate;position:relative;overflow:hidden;width:min(100cqw,56.25cqh);aspect-ratio:9/16;color:#fff;display:flex;align-items:center;justify-content:center}
#storyStage video,#storyStage img:not(.avatar img),.studioSky{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;z-index:-1}
#storyStage video,#storyStage .haze,.filled #storyImage{object-fit:cover!important}
.filled #storyWords{pointer-events:none}
#storyVideo.selfie{transform:scaleX(-1)}
.filled #storyImage{touch-action:none;cursor:grab}
#storyFill{position:absolute;top:26px;right:10px;z-index:1;width:40px;height:40px;padding:0;border-radius:50%;background:#10141866;color:#fff}
.studioBy{pointer-events:none}.still .studioBy>span{margin-right:44px}
.studioSky{background:var(--dusk);overflow:hidden}
.studioSky .accountCover{position:absolute;bottom:0;right:0;width:135%;height:39%;background:none}
.studioSky .accountCover svg{width:100%}
.still .studioSky,.shooting .studioSky{display:none}
.studioBy{position:absolute;inset:0 0 auto;padding:16px 16px 24px;background:linear-gradient(#0c1a2666,transparent);font-size:var(--sub);font-weight:500}
.studioBy>div{height:2px;background:#fffd;border-radius:2px;margin-bottom:12px}
.studioBy>span{display:flex;align-items:center;gap:8px;overflow-wrap:anywhere}
.studioBy .avatar{width:32px;height:32px;font-size:12px}
#storyWords{overflow:auto;max-height:66%;white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.3;font-size:20px;font-weight:600;padding:20px;width:100%;text-align:center}
.still #storyWords:not(:empty){position:absolute;bottom:0;max-height:43%;font-size:var(--body);line-height:1.4;text-align:left;background:linear-gradient(transparent,#101418d9 35%);padding-top:40px}
.studioControls{display:flex;flex-direction:column;justify-content:center;min-width:0}
.studioInputs{display:flex;align-items:stretch;gap:8px}
.studioInputs button{flex:1;min-width:0;min-height:44px;border:1px solid var(--edge)}
#storyRemove{flex:0 0 44px;color:var(--red)}
#storyHint{display:block;font-size:var(--foot);margin:8px 0 0}
#storyWriting{position:relative;margin:20px 0 16px}
#storyWriting label{margin:0 0 6px}
#storyCaption{display:block;min-height:128px;resize:none;padding-bottom:28px}
#storyCount{position:absolute;bottom:8px;right:12px;font-size:var(--foot);color:var(--grey)}
.studioAudience{display:flex;align-items:center;gap:8px;font-size:var(--foot);margin-top:auto}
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
 dialog.studioModal.studioModal{width:100vw;max-width:none;height:100dvh;max-height:none;border-radius:0;padding:calc(12px + env(safe-area-inset-top)) 16px calc(12px + env(safe-area-inset-bottom));display:flex;flex-direction:column}
 dialog.studioModal.studioModal:not([open]){display:none}
 .studioModal>.row{margin-bottom:8px}
 .studioModal #dialogform,.storyStudio{flex:1;min-height:0;display:flex;flex-direction:column}
 .storyStudio{gap:12px;align-items:stretch}
 .studioFrame{flex:1;height:auto;min-height:220px}
 .studioControls{flex:none}
 #storyWriting{margin:12px 0}
 #storyWriting label{display:none}
 #storyCaption{min-height:0;height:64px}
 .studioBy{padding:12px 12px 20px}
 #storyFill{top:20px}
}

/* Chats */
.chatsTop{margin-bottom:16px}
#main .chatsTop h2{margin:0}
.chatsTop button{width:40px;height:40px;padding:0;flex:none}
.chats #main>h3{font-size:var(--sub);color:var(--grey);margin:0 0 8px}
.talkList{overflow:hidden;margin-bottom:20px}
.talkRow{display:flex;width:100%;justify-content:flex-start;text-align:left;gap:12px;padding:12px 16px;border-radius:0;font-weight:400}
.talkRow+.talkRow{border-top:1px solid var(--rule)}
.groupFace .i{width:20px;height:20px}
.talkText{flex:1;min-width:0;display:grid}
:is(.talkText,.talkName) :is(b,small){overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.talkRow.fresh .talkText small{color:var(--ink);font-weight:500}
.talkSide{display:grid;justify-items:end;gap:4px;flex:none}
.talkSide small{font-size:var(--foot)}
.chatNote{display:block;font-size:var(--foot);text-align:center;margin-top:16px}
.chatWait{display:grid;place-items:center;padding:20px}
.talk{position:relative;top:var(--away,0px);display:flex;flex-direction:column;height:calc(var(--seen,100dvh) - 48px - var(--strip,0px));overflow:hidden}
.inChat main{margin-block:24px 0}
.talkTop{padding:8px 12px;border-bottom:1px solid var(--rule);gap:4px;flex:none}
.talkTop .back{width:40px;height:40px;padding:0;flex:none}
.talkTop .back .i{transform:rotate(180deg)}
.talkName{min-width:0;justify-content:flex-start;gap:12px;text-align:left;padding:4px 8px}
.talkName .avatar{width:36px;height:36px}
.talkName span:last-child{display:grid;min-width:0}
.talkName small{font-weight:400;font-size:var(--foot);line-height:16px}
#talkLog{flex:1;overflow-y:auto;overscroll-behavior:contain;padding:12px 16px;display:flex;flex-direction:column}
#talkLog>:first-child{margin-top:auto}
.talkDay,.talkEvent{align-self:center;text-align:center;font-size:var(--foot);color:var(--grey);margin:12px 0 4px;overflow-wrap:anywhere}
.bubble{align-self:flex-start;max-width:80%;margin-top:12px}
.bubble.same{margin-top:2px}
.bubble.mine{align-self:flex-end}
.bubble .line{display:flex;align-items:center;gap:4px}
.bubble.mine .line{flex-direction:row-reverse}
.bubble p{margin:0;padding:8px 14px;border-radius:20px 20px 20px 6px;background:var(--soft);white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.4;min-width:0}
.bubble.same p{border-radius:6px 20px 20px 6px}
.bubble.mine p{background:var(--solid);color:#fff;border-radius:20px 20px 6px 20px}
.bubble.mine.same p{border-radius:20px 6px 6px 20px}
.bubble p small{float:right;font-size:var(--foot);margin:4px 0 -2px 12px}
.bubble.mine p small{color:#ffffffc4}
.bubble .from{padding:0 12px 2px;font-size:var(--foot);color:var(--accent);background:none}
.bubble .tool{padding:6px;color:var(--grey);opacity:.5;flex:none}
.bubble .tool .i{width:16px;height:16px}
.bubble .tool:is(:hover,:focus-visible,.danger){opacity:1}
.bubble .tool.danger{color:var(--red)}
#talkFoot{border-top:1px solid var(--rule);padding:12px;flex:none}
#say{margin:0}
#say .row{align-items:flex-end}
#say textarea{flex:1;margin:0;resize:none;max-height:140px;min-height:42px;height:42px;border-radius:21px;padding-inline:16px;background:var(--soft);border-color:transparent}
#say button{transition:opacity .2s,transform .25s var(--spring),background .15s}
#say:has(textarea:placeholder-shown) button{opacity:.4;transform:scale(.86)}
.ghosts .talkRow{pointer-events:none}
.ghosts i{display:block;border-radius:8px;height:12px;width:120px;background:linear-gradient(100deg,var(--soft) 40%,var(--rule) 50%,var(--soft) 60%) 0/300% 100%;animation:sheen 1.3s linear infinite}
.ghosts .talkRow>i{width:40px;height:40px;border-radius:50%;flex:none}
.ghosts span{display:grid;gap:8px;align-content:center}
.ghosts span i:last-child{width:190px;max-width:44vw}
@keyframes sheen{from{background-position:100% 0}to{background-position:0 0}}
#say button{width:42px;height:42px;padding:0;flex:none}
#say.sending button{opacity:.5}
#say small{display:block;margin:0 0 8px;font-size:var(--foot)}
.askBox{margin:0;text-align:center;font-size:var(--sub);color:var(--grey)}
.askBox p{margin:0 0 12px}
.askBox .row{justify-content:center}
#found{max-height:44vh;overflow:auto;margin-top:8px}
#found .talkRow{padding:8px 4px}
#chosen{flex-wrap:wrap;margin-top:8px}
#chosen button{padding:4px 8px}
.groupEnd{margin-top:16px;flex-wrap:wrap}
@media(max-width:810px){
 .inChat nav{display:none}
 /* The chat lies exactly over the visible part, wherever the keyboard has moved it. */
 .inChat{position:fixed;inset:var(--away,0px) 0 auto;height:var(--seen,100dvh);display:flex;flex-direction:column;overflow:hidden}
 .inChat>*{flex:none}
 .inChat main{flex:1;min-height:0;margin:0;padding:0;max-width:none}
 .inChat #main,.talk{height:100%}
 .talk{top:0;border:0;border-radius:0}
 #talkFoot{padding-bottom:calc(12px + env(safe-area-inset-bottom))}
 [data-keys] #talkFoot{padding-bottom:12px}
 .inChat #note{bottom:auto;top:calc(var(--away,0px) + var(--top) + 12px + env(safe-area-inset-top))}
}

/* Messages at the bottom, start screen */
#note{position:fixed;left:50%;bottom:32px;transform:translateX(-50%);background:#17142b;color:#fff;z-index:20;padding:12px 20px;border-radius:24px;font-weight:500;font-size:var(--sub);width:max-content;max-width:90%;box-shadow:var(--shadow)}
#note:empty{display:none}
#note:has(button){display:flex;align-items:center;gap:8px;padding:6px 8px 6px 20px}
#note button{flex:none;min-height:44px;padding:8px 14px;border-radius:20px;color:#cdc5ff}
#note button:hover{background:#ffffff1f}
#note :focus-visible{outline-color:#cdc5ff}
/* Pulled down by the finger, the page is loaded again */
.pulls{overscroll-behavior-y:contain}
#tug{position:fixed;z-index:6;top:calc(env(safe-area-inset-top) + 64px);left:calc(50% - 22px);width:44px;height:44px;display:grid;place-items:center;border-radius:50%;background:var(--card);color:var(--grey);box-shadow:var(--shadow);opacity:0;visibility:hidden;transform:translateY(-52px) scale(.7);transition:transform .25s var(--ease),opacity .2s,visibility .2s;pointer-events:none}
#tug.on{opacity:1;visibility:visible;transform:translateY(calc(var(--d) - 40px));transition:none}
#tug.on .i{transform:rotate(calc(var(--n)*3deg))}
#tug.ready{color:var(--accent)}
#tug.busy{transform:translateY(16px);transition:transform .25s var(--ease)}
#tug.busy .i{transform:none;animation:spin .8s linear infinite}
@keyframes spin{to{transform:rotate(1turn)}}
@media(max-width:810px){#note{bottom:calc(84px + env(safe-area-inset-bottom))}}
body:has(#folioLaunch){padding:0}
body:has(#folioLaunch)>:is(header,#demomode){display:none}
#folioLaunch{position:fixed;inset:0;z-index:10;display:grid;place-items:center;overflow:hidden;background:var(--bg);color:var(--ink)}
[data-theme=dark] #folioLaunch{background:linear-gradient(#11161b 40%,#2c254a 68%,#844f6a)}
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
@keyframes grow{from{width:0}}
dialog[open]{animation:lift .32s var(--spring)}
dialog[open]::backdrop{animation:shade .2s}
@keyframes shade{from{opacity:0}}
@keyframes uncover{from{opacity:0}to{opacity:1}}
details[open] #follow{animation:lift .18s var(--ease)}
@media(max-width:600px){dialog[open]:not(.studioModal,.asking,.quickMenu){animation:sheet .34s var(--ease)}html:has(dialog[open]){overflow:hidden}}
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
#main.fresh .launchers button:nth-child(4){animation-delay:.26s}
.pop{position:relative}
.pop .i{animation:pop .5s var(--spring)}
.pop::after{content:'';position:absolute;inset:0;border-radius:50%;border:3px solid currentColor;animation:burst .5s ease-out forwards;pointer-events:none}
.pollView .pop::after{display:none}
.pollView.grow button::before{animation:grow .6s var(--ease)}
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
.launchCreate .i{transition:transform .25s var(--spring)}
.launchCreate:active .i{transform:rotate(45deg)}
.badge.hop{animation:pop .4s var(--spring)}
#note:not(:empty){animation:toast .35s var(--spring)}
@keyframes toast{from{opacity:0;transform:translate(-50%,16px)}}
[data-a=reload]:active .i{transform:rotate(180deg);transition:transform .3s}

/* Pages glide. The bars stay where they are and only the page between them moves. */
[data-turn] body>header{view-transition-name:bar}
[data-turn] nav{view-transition-name:nav}
[data-turn]::view-transition-group(*){animation:none}
[data-turn]::view-transition-image-pair(root){isolation:auto}
[data-turn]::view-transition-group(bar),[data-turn]::view-transition-group(nav){z-index:2}
[data-turn]::view-transition-old(bar),[data-turn]::view-transition-old(nav){display:none}
[data-turn]::view-transition-new(bar),[data-turn]::view-transition-new(nav){animation:none}
[data-turn]::view-transition-old(nav):only-child{display:block;animation:fadeAway .2s forwards}
[data-turn]::view-transition-new(nav):only-child{animation:shade .3s}
[data-turn]::view-transition-old(root){mix-blend-mode:normal;animation:fadeAway .16s ease-out both}
[data-turn]::view-transition-new(root){mix-blend-mode:normal;animation:lift .34s var(--ease) both}
@keyframes fadeAway{to{opacity:0}}
@media(max-width:810px){
 /* Safari loses a sticky bar when the page behind it is scrolled during the glide */
 [data-turn] body>header{position:fixed;left:0;right:0}
 [data-turn] body{padding-top:var(--bar)}
 [data-turn=right]::view-transition-old(root){animation:stepOut .2s ease-out both;--far:-24px}
 [data-turn=left]::view-transition-old(root){animation:stepOut .2s ease-out both;--far:24px}
 [data-turn=right]::view-transition-new(root){animation:stepIn .34s cubic-bezier(.2,.8,.2,1) both;--far:44px}
 [data-turn=left]::view-transition-new(root){animation:stepIn .34s cubic-bezier(.2,.8,.2,1) both;--far:-44px}
 [data-turn=in]::view-transition-old(root){animation:sink .42s cubic-bezier(.32,.72,0,1) both}
 [data-turn=in]::view-transition-new(root){animation:enter .42s cubic-bezier(.32,.72,0,1) both;box-shadow:0 0 40px #0004}
 [data-turn=out]::view-transition-new(root){animation:surface .42s cubic-bezier(.32,.72,0,1) both}
 [data-turn=out]::view-transition-old(root){animation:leave .42s cubic-bezier(.32,.72,0,1) both;box-shadow:0 0 40px #0004;z-index:1}
}
@keyframes stepOut{to{opacity:0;transform:translateX(var(--far))}}
@keyframes stepIn{from{opacity:0;transform:translateX(var(--far))}}
@keyframes enter{from{transform:translateX(100%)}}
@keyframes leave{to{transform:translateX(100%)}}
@keyframes sink{to{transform:translateX(-26%);filter:brightness(.86)}}
@keyframes surface{from{transform:translateX(-26%);filter:brightness(.86)}}

/* A new theme spreads from its switch */
.inking::view-transition-old(root){animation:none}
.inking::view-transition-new(root){mix-blend-mode:normal;animation:ink .6s var(--ease)}
@keyframes ink{from{clip-path:circle(0 at var(--x) var(--y))}to{clip-path:circle(150vmax at var(--x) var(--y))}}

/* A phone, by Apple's guidelines: text is 17, 15 and 13, whatever can be tapped is 44 high,
   cards lie on the page without frames. A small button keeps its look and only answers in a wider place. */
@media(max-width:810px){
 :root{--foot:13px;--sub:15px;--body:17px;--r:14px;--rl:24px}
 #main>h2,.bookmarkHead h2,.chatsTop h2{font-size:32px}
 .bookmarkHead b{font-size:20px}
 .box,.publish,.activity,.paperCard,.prefCard,.userPanel,.talkList,.catalogWait,.firstPost,.quietBoard,.bookmarkIntro,.emptyBooks,.blankUser{border-color:transparent}
 .avatar,.stamp,.badge,body>header,nav{-webkit-text-size-adjust:100%;text-size-adjust:100%}
 .stack .avatar{font-size:11px}
 input:not([type=checkbox],[type=radio],[type=range]),select{min-height:44px;padding-block:10px}
 textarea{padding-block:10px}
 :is(.primary,.soft,.editUser,.blockUser){min-height:44px;min-width:44px}
 #search .queryRow .primary{width:44px;min-width:44px;height:44px}
 .only.only,.codeButton,.chatsTop button,.talkTop .back,.manage .only{width:44px;height:44px;min-width:44px}
 #dialogform>button.primary,.partyModal .primary,#unlock .primary{min-height:50px;font-size:var(--body);border-radius:25px}
 .feedHead .feedTools button{width:44px;height:44px}
 .feedHead .choose select{min-height:44px}
 /* Pills look 36 high and are 44 high for the finger */
 :is(.chips,.boardTabs){gap:0}
 .boardTabs{margin:8px -16px;padding:0 24px 0 12px;scroll-padding:0 24px;mask-image:linear-gradient(90deg,transparent,#000 12px calc(100% - 24px),transparent);-webkit-mask-image:linear-gradient(90deg,transparent,#000 12px calc(100% - 24px),transparent)}
 #bookmarkSearch+.chips{margin:8px -4px}
 :is(.chips,.boardTabs:not(.segments,.picks)) button{min-height:44px;border:4px solid transparent;border-radius:24px;background-clip:padding-box!important}
 .segments button{min-height:44px;font-size:14px}
 .feedBar{margin-bottom:8px}
 .feedBar .chips{padding-left:12px}
 #order#order{min-height:44px;font-size:16px;border:4px solid transparent;border-radius:24px;background-clip:padding-box;box-shadow:none}
 .shelfSwitch button{min-height:40px}
 /* Wider place for the finger */
 :is(.foot button,.who .person,.userNick,.folderTags button,.guests .person,.reply .row button,.storyBy .person,.storyTools button,dialog [data-a=close],.bubble .tool,.qrNick,.replyForm button){position:relative}
 :is(.foot button,.who .person,.userNick,.folderTags button,.guests .person,.reply .row button,.storyBy .person,.storyTools button,dialog [data-a=close],.bubble .tool,.qrNick,.replyForm button,.coverChange)::before{content:'';position:absolute;top:50%;left:50%;width:max(100%,44px);height:44px;transform:translate(-50%,-50%)}
 .userActions .codeButton+.editUser{white-space:nowrap}
 .who>.dots{width:44px;height:44px;margin:-12px -14px -12px -10px}
 .folderTags{gap:12px 8px}
 .folderTags button{padding:6px 12px;border-radius:16px}
 .paperCard>.row{gap:4px;padding-top:8px}
 .paperCard>.row>a{display:inline-flex;align-items:center;justify-content:center;min-width:44px;min-height:44px}
 .paperCard>.row>.danger{min-width:44px;min-height:44px}
 .toggleLine{min-height:44px;margin:4px 0}
 :is(.returnAccount,.backPrefs,.back){min-height:44px;color:var(--accent)}
 :is(.returnAccount,.backPrefs,#main>.back){margin:-8px 0 4px;padding-inline:0 12px;font-size:var(--body);font-weight:600}
 /* Lists: 17 for the name of a row, 13 for what stands under it */
 .prefRow,.prefOut button{font-size:var(--body);line-height:22px;font-weight:400}
 .prefRow{padding-block:11px;min-height:54px}
 .prefOut button{font-weight:600}
 .prefText small,.accountBody small{font-size:var(--foot);line-height:18px}
 .prefLinks a{min-height:52px;font-size:var(--body);font-weight:400}
 .prefGrid h3{margin:28px 16px 8px}
 .talkRow+.talkRow{border-top:0;background-image:linear-gradient(var(--rule),var(--rule));background-size:100% 1px;background-position:68px 0;background-repeat:no-repeat}
 :is(.switch.switch,.toggleLine input){width:51px;height:31px;border-radius:16px}
 :is(.switch,.toggleLine input)::after{inset:2px auto 2px 2px;width:27px;border-radius:14px}
 :is(.switch,.toggleLine input):active::after{width:31px}
 :is(.switch,.toggleLine input):checked::after{transform:translateX(20px)}
 :is(.switch,.toggleLine input):checked:active::after{transform:translateX(16px)}
 /* Two or three lists of one person: one switch */
 .userTabs:has(button){gap:0;padding:3px;border:0;border-radius:22px;background:var(--field)}
 .userTabs button:not(.primary){flex:1 0 auto;min-height:44px;margin:0;padding:8px 10px;border:3px solid transparent;border-width:3px 0;border-radius:22px;background-clip:padding-box;color:var(--ink);font-size:14px}
 .userTabs:has(button){padding-block:0}
 .userTabs button.current{background-color:var(--card);color:var(--ink)}
 [data-theme=dark] .userTabs button.current{background-color:var(--edge)}
 .launchers button{min-height:60px}
 #main .activity h3{font-size:var(--body);line-height:22px}
 #main .activity.whole h3{font-size:26px;line-height:32px}
 #say button,.replyForm .primary{width:44px;height:44px;min-height:0}
 #say textarea,.replyForm textarea{min-height:44px;border-radius:22px}
 #say textarea{height:44px}
 .writeUser,.bond button{font-size:var(--sub)}
}
/* The narrowest phones: long words of a language still fit */
@media(max-width:374px){
 .userActions{gap:8px}
 .userActions .avatar{width:72px;height:72px}
 .userActions .codeButton+.editUser{padding:4px 12px;white-space:normal;font-size:14px;line-height:17px}
 .userTabs button:not(.primary){padding-inline:7px;font-size:13px;letter-spacing:-.02em}
}
/* A question on a phone stands at the bottom, next to the thumb */
@media(max-width:600px){
 .asking.asking{width:calc(100% - 16px);max-width:none;margin:auto auto calc(8px + env(safe-area-inset-bottom));padding:24px 16px 16px;border-radius:32px}
 .asking .row{flex-direction:column;gap:8px}
 .asking button{width:100%;min-height:50px;border-radius:25px}
}
/* Large text chosen in the settings of an iPhone: lines get room, titles grow only a little,
   and what stood side by side stands one under another. */
[data-big] :is(main,dialog) *{line-height:1.3!important}
[data-big] :is(h1,h2,h3,.accountBody b,.folders,input,.who .person,.feedHead,.launchers,.userTabs,.badge,.chips,.boardTabs,#order,.stamp){-webkit-text-size-adjust:108%}
[data-big] .launchers{grid-template-columns:1fr}
[data-big] .launchers button{display:flex;align-items:center;gap:14px;min-height:64px;padding:8px 16px;text-align:left}
[data-big] .launchers .drawing{margin:0}
[data-big] .folders{grid-template-columns:1fr}
[data-big] .launchers strong{font-size:var(--body)}
/* A phone on its side: nothing hides under the camera */
@media(orientation:landscape){
 body:not(.new)>header{margin-left:env(safe-area-inset-left)}
 main{padding-inline:max(16px,env(safe-area-inset-left)) max(16px,env(safe-area-inset-right))}
}
@media(min-width:811px) and (max-height:500px){body:not(.new){padding-left:calc(72px + env(safe-area-inset-left))}}
/* "Increase contrast" in the phone's settings */
@media(prefers-contrast:more){
 :root{--grey:#454257;--rule:#a5a1ba;--edge:#6d6985}
 :root[data-theme=dark]{--grey:#d3d0e0;--rule:#6b6782;--edge:#928eaa}
 input,select,textarea,.box,.publish,.activity,.paperCard,.prefCard,.userPanel,.talkList{border-color:var(--edge)}
}

/* Raised buttons: one material, smooth enamel. Light falls from above, the lower edge is visible,
   a pressed button sinks. Only what is a button is raised; posts and labels stay flat.
   After "skeuomorphic-ui" of MengTo/Skills and micheltucker/pressable.css, both MIT. */
:root{--sheen:linear-gradient(180deg,#ffffff38,#ffffff0a 46%,#0000 50%,#0000001f);--satin:linear-gradient(180deg,#fff,#fff0 55%,#4f459412);--glaze:linear-gradient(180deg,#ffffff8c,#fff0 60%,#4f45940d);--lit:#fff;--ring:#1a173017;--side:#cdc8e2;--fall:#1a173033}
:root[data-theme=dark]{--satin:linear-gradient(180deg,#ffffff1c,#fff0 55%,#0003);--glaze:linear-gradient(180deg,#ffffff1f,#fff0 60%,#0003);--lit:#ffffff2e;--ring:#ffffff12;--side:#0b0914;--fall:#000a}
:is(.primary,.topic:has(:checked)){--c:var(--primary);--dark:color-mix(in srgb,var(--c) 66%,#000);background-image:var(--sheen);box-shadow:inset 0 1px 0 #ffffff80,inset 0 0 0 1px #ffffff1f,inset 0 -3px 4px -2px #0004,0 2px 0 var(--dark),0 4px 4px -1px var(--fall),0 10px 18px -6px color-mix(in srgb,var(--c) 62%,transparent)}
.primary{text-shadow:0 1px 1px #0003}
.topic:has(:checked){--c:var(--kf)}
:is(.soft,.editUser,.blockUser,.activity .manage>button:not(.primary),dialog:not(.storyModal,.quickMenu) [data-a=close]){background-image:var(--satin);box-shadow:inset 0 1px 0 var(--lit),0 2px 0 var(--side),0 5px 10px -3px var(--fall)}
:is(.soft,.editUser,.blockUser){border-color:color-mix(in srgb,var(--edge) 60%,transparent)}
.topic:not(:has(:checked)){box-shadow:inset 0 1px 0 var(--lit),0 2px 0 color-mix(in srgb,var(--kb) 78%,var(--kf)),0 4px 8px -3px var(--fall)}
/* Those without a frame get a thin one, so that the upper edge is seen on white */
:is(.activity .manage>button:not(.primary),dialog:not(.storyModal,.quickMenu) [data-a=close],.bond .soft:first-child){background-image:var(--glaze);box-shadow:inset 0 0 0 1px var(--ring),inset 0 2px 0 -1px var(--lit),0 2px 0 var(--side),0 5px 10px -3px var(--fall)}
.right .agenda .soft.soft{background-image:none;box-shadow:none}
/* Pressed: it goes down by the height of its edge */
:is(.primary,.soft,.editUser,.blockUser,.activity .manage>button,dialog [data-a=close]):active:not(:disabled),.topic:active{transform:translateY(2px);box-shadow:inset 0 2px 5px #0005,inset 0 0 0 1px #0001,0 0 0 var(--side);transition-duration:.06s}
:is(.soft,.editUser,.blockUser,dialog [data-a=close]):active:not(:disabled){box-shadow:inset 0 2px 5px #1a173038}
.primary:active:not(:disabled){background-color:color-mix(in srgb,var(--primary) 88%,#000)}
/* The chosen filter */
@media(min-width:811px){:is(.chips,.boardTabs){padding-block:2px 8px;margin-bottom:-6px}.boardTabs{margin-block:10px 6px}}
:is(.chips .active,.boardTabs [aria-pressed=true]),:is(.chips .active,.boardTabs [aria-pressed=true]):hover{position:relative;z-index:-1;isolation:isolate;background:none}
:is(.chips .active,.boardTabs [aria-pressed=true]) .i{color:inherit}
:is(.chips .active,.boardTabs [aria-pressed=true])::before{content:'';position:absolute;inset:0;z-index:-1;border-radius:20px;background:var(--sheen) var(--kf);box-shadow:inset 0 1px 0 #ffffff80,inset 0 -3px 4px -2px #0004,0 2px 0 color-mix(in srgb,var(--kf) 66%,#000),0 3px 4px var(--fall)}
/* Big coloured keys on the campus and in the search */
:is(.launchers,.topicGrid) button{background-image:var(--glaze);box-shadow:inset 0 1.5px 0 var(--lit),inset 0 0 0 1px color-mix(in srgb,var(--kf) 12%,transparent),0 3px 0 color-mix(in srgb,var(--kb) 72%,var(--kf)),0 10px 18px -8px color-mix(in srgb,var(--kf) 55%,transparent)}
:is(.launchers,.topicGrid) button:hover{background-color:var(--kb)}
:is(.launchers,.topicGrid) button:active:not(:disabled){transform:translateY(3px);box-shadow:inset 0 2px 6px color-mix(in srgb,var(--kf) 40%,transparent)}
/* The plus is a polished ball */
:is(.launchCreate .i,.quickMenu [data-a=close][data-a=close]){box-shadow:inset 0 1.5px 1px #ffffff8c,inset 0 8px 10px -5px #ffffff59,inset 0 -5px 8px -3px #370f4480,0 2px 0 #762740,0 8px 16px -2px #83397580}
/* Tracks are pressed into the page, what slides in them is raised */
:is(.switch,.toggleLine input){box-shadow:inset 0 2px 4px #1a173040,inset 0 0 0 1px #1a17300f}
:is(.switch,.toggleLine input)::after{background:linear-gradient(180deg,#fff,#e9e6f3);box-shadow:inset 0 1px 0 #fff,0 1px 1px #0003,0 3px 6px #0004}
:is(.shelfSwitch){box-shadow:inset 0 1px 3px #1a173026}
:is(.shelfSwitch [aria-pressed=true]){background-image:var(--satin);box-shadow:inset 0 1px 0 var(--lit),0 1px 0 var(--side),0 3px 6px -1px var(--fall)}
@media(max-width:810px){
 .userTabs:has(button){box-shadow:inset 0 1px 3px #1a173026}
 .userTabs button.current{position:relative;isolation:isolate;background:none}
 .userTabs button.current::before{content:'';position:absolute;inset:0 3px 1px;z-index:-1;border-radius:20px;background:var(--satin) var(--card);box-shadow:inset 0 1px 0 var(--lit),0 1px 0 var(--side),0 3px 6px -1px var(--fall)}
 [data-theme=dark] .userTabs button.current{background:none}
 [data-theme=dark] .userTabs button.current::before{background-color:var(--edge)}
}
/* Segments: two or three views of the same thing. The track is pressed in, the chosen part is raised and glides.
   After Segmented of Ant Design Mobile and "Segmented controls" of Apple's guidelines. */
.boardTabs.segments{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:0;margin:12px 0;padding:3px;overflow:visible;border-radius:22px;background:var(--field);box-shadow:inset 0 1px 3px #1a173026;mask-image:none;-webkit-mask-image:none}
.segments button{min-height:38px;padding:5px 8px;border:0;border-radius:19px;white-space:normal;text-wrap:balance;line-height:17px;color:var(--ink);overflow-wrap:anywhere}
.boardTabs.segments [aria-pressed=true]{color:var(--ink);background:none}
.boardTabs.segments [aria-pressed=true]::before{border-radius:19px;background:var(--satin) var(--card);box-shadow:inset 0 1px 0 var(--lit),0 1px 0 var(--side),0 3px 6px -1px var(--fall)}
[data-theme=dark] .boardTabs.segments [aria-pressed=true]::before{background-color:var(--edge)}
/* One answer out of a few: tiles of one size, the chosen one is framed and ticked. After Selector of Ant Design Mobile. */
.boardTabs.picks{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,112px),1fr));gap:8px;margin:0}
.picks button{position:relative;min-height:46px;padding:8px 12px;border:0;border-radius:var(--r);background:var(--soft);color:var(--ink);white-space:normal}
.boardTabs.picks [aria-pressed=true]{z-index:auto;background:var(--tint);color:var(--accent);box-shadow:inset 0 0 0 2px var(--accent)}
.boardTabs.picks [aria-pressed=true]::before{inset:auto 0 0 auto;z-index:0;width:22px;height:20px;border-radius:12px 0 var(--r) 0;box-shadow:none;background:var(--accent) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23fff' stroke-width='3.6' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 12.500L10.500 17L18 8'/%3E%3C/svg%3E") 55% 55%/13px no-repeat}
[data-theme=dark] .boardTabs.picks [aria-pressed=true]::before{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%231b1829' stroke-width='3.6' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 12.500L10.500 17L18 8'/%3E%3C/svg%3E")}
@media(forced-colors:active),(prefers-contrast:more){:is(.primary,.soft,.editUser,.blockUser,.topic,.launchers button){background-image:none;text-shadow:none}}

/* Liquid glass, switched on in the settings. As in Apple's own rules, only what floats above the
   page is glass: menus, bars, windows. Posts stay solid, so they are easy to read. The menus are
   drawn by public/glass.js (see packaging/glass); until it draws, and where it cannot, they are
   the plain blurred panels below. */
[data-glass]{--glass:#ffffffb8;--shine:inset 0 1px 1px #ffffffe6,inset 0 0 0 1px #ffffff59;--glow:0 0 0 .5px #1a173026,0 12px 34px #1a17302e;--blur:blur(14px) saturate(1.6)}
[data-glass][data-theme=dark]{--glass:#1b1829c4;--shine:inset 0 1px 1px #ffffff40,inset 0 0 0 1px #ffffff1a;--glow:0 0 0 .5px #0006,0 12px 34px #0009}
[data-glass] :is(header,nav){background:none}
[data-glass] body:not(.new)>header,[data-glass] nav{border-color:transparent;box-shadow:none}
[data-glass] nav button,[data-glass] #inbox{color:var(--ink)}
[data-glass] nav .on,[data-glass] #inbox[aria-current=page]{color:var(--accent)}
[data-glass] #demomode{background:none!important}
[data-glass] #note{background:#1a1730b3;box-shadow:inset 0 1px 1px #ffffff59,inset 0 0 0 1px #ffffff26,0 12px 34px #1a17304d;backdrop-filter:var(--blur);-webkit-backdrop-filter:var(--blur);border-radius:24px}
[data-glass] #catalogMenu{border-color:transparent;border-radius:20px}
[data-glass] dialog:not(.studioModal,.quickMenu,.storyModal){background:color-mix(in srgb,var(--card) 95%,transparent);box-shadow:var(--shine),var(--glow);backdrop-filter:blur(30px) saturate(1.6);-webkit-backdrop-filter:blur(30px) saturate(1.6)}
[data-glass] dialog::backdrop{background:#1a173047}
[data-glass-host]{-webkit-tap-highlight-color:transparent}
[data-glass-host]>style{display:none}
/* The light on the edge of the glass: white from two sides, with a hint of colour where it bends. It turns with the
   pointer (packaging/glass/edge.ts). After liquid-glass-react by Max Rovensky, MIT. */
.glassEdge{--light:#ffffffd9;--cool:#6fa8e066;--warm:#e58fb066;position:absolute;inset:0;z-index:2;border:1.5px solid transparent;border-radius:inherit;pointer-events:none;background:linear-gradient(var(--turn,135deg),var(--light) 0,#fff0 calc(30% + var(--slide,0%)),#fff0 calc(66% + var(--slide,0%)),var(--light) 100%) border-box,linear-gradient(var(--turn,135deg),var(--cool),#fff0 42%,#fff0 58%,var(--warm)) border-box;-webkit-mask:linear-gradient(#000 0 0) padding-box,linear-gradient(#000 0 0) border-box;-webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) padding-box exclude,linear-gradient(#000 0 0) border-box}
[data-theme=dark] .glassEdge{--light:#ffffff80;--cool:#7db4ee59;--warm:#f09cbc59}
@media(min-width:811px){
 /* A little colour behind the side menu: without it the glass has nothing to show. */
 [data-glass] body:not(.new){background-image:radial-gradient(circle at 20px 120px,#7c71e54d,transparent 340px),radial-gradient(circle at 220px calc(100vh - 160px),#f389a940,transparent 320px);background-attachment:fixed}
 [data-glass] #marker::before{background:color-mix(in srgb,var(--accent) 12%,transparent)}
 [data-glass] body>header:not([data-glass-ready])::before{content:'';position:absolute;inset:0;z-index:-1;border-radius:inherit;background:var(--glass);box-shadow:var(--shine),var(--glow);backdrop-filter:var(--blur);-webkit-backdrop-filter:var(--blur);pointer-events:none}
}
@media(max-width:810px){
 [data-glass] nav:not([data-glass-ready])::before{content:'';position:absolute;inset:0;z-index:-2;border-radius:inherit;background:var(--glass);box-shadow:var(--shine),var(--glow);backdrop-filter:var(--blur);-webkit-backdrop-filter:var(--blur)}
 /* Nothing but the round buttons floats at the top: posts fade out under them. */
 /* One glass bar holds the logo, the messages and the picture. It floats like the menu below. */
 [data-glass] body:not(.new){--top:64px}
 [data-glass] body:not(.new)>header{display:flow-root;overflow-x:clip}
 [data-glass] body:not(.new)>header>div{position:relative;isolation:isolate;height:52px;margin:6px 12px;padding:0 6px 0 12px;border-radius:26px}
 [data-glass] body:not(.new)>header>div:not([data-glass-ready])::before{content:'';position:absolute;inset:0;z-index:-1;border-radius:inherit;background:var(--glass);box-shadow:var(--shine),var(--glow);backdrop-filter:var(--blur);-webkit-backdrop-filter:var(--blur)}
 /* A white breath over the glass: the red of the name reads on an evening sky too. */
 [data-glass]:not([data-theme=dark]) body:not(.new)>header>div[data-glass-ready]::after{content:'';position:absolute;inset:0;z-index:-1;border-radius:inherit;background:#ffffff66;pointer-events:none}
 /* Posts fade out above the bar; at the very top of a page there is nothing to fade. */
 [data-glass] body>header::before{background:linear-gradient(var(--bg) 20%,transparent);border:0;backdrop-filter:none;-webkit-backdrop-filter:none}
 [data-glass] body.feedView>header::before{opacity:0}
 @supports(animation-timeline:scroll()){[data-glass] body>header::before{animation:uncover linear both;animation-timeline:scroll();animation-range:0 90px}}
 [data-glass] :is(#inbox,#profile){border-radius:50%;width:44px;height:44px}
 [data-glass] #inbox{padding:11px}
 [data-glass] body:not(.new)>header>div{gap:4px}
 /* The sky of the feed goes on behind the bar. */
 [data-glass] body:not(.new):not(:has(#demomode)) .feedHead{margin-top:calc(-16px - var(--top) - env(safe-area-inset-top));padding-top:calc(14px + var(--top) + env(safe-area-inset-top))}
 /* In the light theme the phone's clock is black: the sky begins under it. */
 [data-glass]:not([data-theme=dark]) body:not(.new):not(:has(#demomode)) .feedHead{mask-image:linear-gradient(transparent calc(.7*env(safe-area-inset-top)),#000 calc(1.15*env(safe-area-inset-top)));-webkit-mask-image:linear-gradient(transparent calc(.7*env(safe-area-inset-top)),#000 calc(1.15*env(safe-area-inset-top)))}
 [data-glass] .launchCreate .i{color:#fff}
 nav[data-glass-host] .launchCreate{z-index:31}
 nav[data-glass-host] .launchCreate:active:not(:disabled){transform:none}
 nav[data-glass-host] .launchCreate:active .i{transform:scale(.9)}
 nav[data-glass-host] #marker{inset:4px auto 4px calc(4px + var(--m)*(100% - 16px)/5);width:calc((100% - 16px)/5 + 8px);transform:none;transition:none;border-radius:28px;background:#0000000f;color:var(--accent)}
 [data-theme=dark] nav[data-glass-host] #marker{background:#00000057}
 nav[data-glass-host] #marker::before{display:none}
 [data-glass] nav[data-glass-moving] .on{color:var(--ink)}
 nav[data-glass-moving] .on .i{fill:none}
 .navLens{position:absolute;z-index:30;max-width:none;pointer-events:none;width:0;height:0;opacity:0}
}
/* No blur in the browser, or the person asked for less transparency: the same shapes, but solid. */
@media(prefers-reduced-transparency:reduce),(prefers-contrast:more){[data-glass]{--glass:var(--card)}[data-glass] dialog:not(.studioModal,.quickMenu,.storyModal){background:var(--card)}}
@supports not ((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))){[data-glass]{--glass:var(--card)}[data-glass] dialog:not(.studioModal,.quickMenu,.storyModal){background:var(--card)}}

.joinExit,#demomode{display:flex;align-items:center;justify-content:center;gap:12px}
.joinExit{grid-column:1/-1;margin-bottom:24px}.joinExit .prefLogout{margin:0}.joinExit .prefLogout button{width:auto;padding:8px 14px}
#demomode>span{overflow:hidden;text-overflow:ellipsis}#demomode>a{font-weight:700}
#demomode button{padding:4px;min-height:28px}.optionalProfile>summary{color:var(--accent);cursor:pointer;padding:12px 0}
.optionalProfile[open]>.photoedit{margin:12px 0}

.dayLine,.linkedMeeting,.pinRow{border:1px solid var(--rule);border-radius:18px;padding:10px 14px;margin:0 0 12px;background:var(--card);overflow-wrap:anywhere}
.linkedMeeting,.pinRow,.dayTop,.dayRow,.examReminder{display:flex;align-items:center;gap:8px}
.dayLine{padding:4px 14px;border-radius:var(--rl);box-shadow:var(--lift)}
.dayTop{flex-wrap:wrap;gap:0 8px}.dayTop b{margin-right:auto;font:800 var(--body)/22px var(--title)}.dayTop button{padding:7px;min-height:44px;font-size:var(--sub)}
:is(.dayRow,.examReminder){border-top:1px solid var(--rule)}
.dayRow>button:first-child{flex:1;min-width:0;gap:12px;justify-content:flex-start;text-align:left;margin-left:-6px;padding:9px 6px;border-radius:14px}
.dayRow>button>.i:first-child{box-sizing:content-box;width:18px;height:18px;padding:9px;border-radius:11px;background:var(--kb);color:var(--kf)}
.dayRow>button>span{min-width:0}.dayRow :is(small,b){display:block;overflow-wrap:anywhere}.dayRow b{font:700 var(--body)/21px var(--title)}.dayRow small{font-size:var(--foot);line-height:17px;font-weight:400}
.examReminder button{flex:1;min-width:0;justify-content:flex-start;text-align:left;overflow-wrap:anywhere;padding:10px 0;font-size:var(--sub)}
.dayLine .marked,.foundReply,.linkedMeeting,.pinRow{background:var(--tint);color:var(--ink)}
.feedSearch{margin-bottom:10px}#feedSearch{padding-left:40px;background-color:var(--card)}

.linkedMeeting{flex-wrap:wrap;margin:12px 0 4px}
.linkedMeeting>button:first-child{flex:1;min-width:0;flex-basis:190px;padding:2px;gap:12px;text-align:left;justify-content:flex-start;overflow-wrap:anywhere}
.linkedMeeting .stamp{display:grid;flex:none;width:46px;height:48px;font-size:11px;line-height:13px}.linkedMeeting .stamp strong{font-size:20px;line-height:21px}
.linkedMeeting{padding:10px 12px}
.linkedMeeting :is(span,small){display:block;min-width:0;white-space:normal;line-height:1.45}
.linkedMeeting small,.sessionList,.historyNote{margin-top:5px}
.historyNote,.retentionNote,.replyList small,.pinRow small{display:block;font-size:var(--foot)}
.retentionNote,.sessionList{margin-bottom:12px}
.sessionList,.replyList,.replyList button{display:grid;gap:6px;min-width:0}
.replyList button{text-align:left;justify-items:start;justify-content:stretch;overflow-wrap:anywhere;padding:12px;border-radius:14px}
.foundReply{border-radius:14px;padding:10px;scroll-margin-block:96px}
.reply .row{gap:4px}.reply .row>button:not(.person){flex:none;padding-inline:6px}
.reply .row>.person{overflow:hidden;min-width:0}
.post a,.pinRow a,.reply p a,.bubble a,.paperPreview a,.activity p a{overflow-wrap:anywhere;text-decoration:underline;text-underline-offset:2px}
.bubble.mine :is(a,.fileLink){color:inherit}
.fileLink{display:flex;white-space:normal;overflow-wrap:anywhere;text-align:left;padding:6px 0;text-decoration:underline;max-width:100%}
.talkEvent{white-space:pre-line}.talkEvent button{display:flex;margin:2px auto 0}
.sessionList button{justify-content:flex-start;text-align:left}
#offerPlan{margin:14px 0 4px}#offerPlan small{display:block;margin-top:8px;font-size:var(--foot);line-height:1.45}
#dialogform [type=file]::file-selector-button{font:700 var(--sub) var(--title);color:var(--accent);background:var(--tint);border:0;border-radius:99px;padding:9px 14px;margin-right:10px}
.filePicture{display:block;max-width:100%;max-height:70vh;margin:auto;border-radius:12px}
.pinRow{border:0;margin:6px 10px 0;font-size:var(--sub);padding:8px 12px}
.pinRow>div{flex:1;max-height:100px;overflow:auto;white-space:pre-wrap}
.pinRow small{color:var(--accent);font-weight:700}
#say:has(textarea:placeholder-shown) button.only{opacity:1;transform:none}
#say textarea{min-width:0}.talkName{min-width:0}
.paperPreview{white-space:pre-wrap;overflow-wrap:anywhere}
@media(max-width:810px){
 .publish .quick{display:none}
 .dayLine{border-color:transparent}
 .linkedMeeting .primary{flex:auto}
 .bubble{max-width:92%}
}
/* A finger needs about 44px. What looks smaller than that on a phone feels it past its own edge. */
@media(max-width:810px){
 :is([data-a^="likes:"],[data-a^="down:"],[data-a^="saves:"],[data-a^="chat:"],[data-a^="share:"],[data-a^="shareSaved:"],[data-a=dropLessons],.person,.courseName,.shelfSwitch button,[data-a=nick]){position:relative}
 :is([data-a^="likes:"],[data-a^="down:"],[data-a^="saves:"],[data-a^="chat:"],[data-a^="share:"],[data-a^="shareSaved:"],[data-a=dropLessons],.person,.courseName,.shelfSwitch button,[data-a=nick])::after{content:'';position:absolute;inset:-4px}
 .person::after{inset:-2px}
 .courseName::after{inset:-9px 0}
 .weekRow>div{position:relative}
 .weekRow .courseName{position:static}
 .weekRow .courseName::after{inset:-4px 0}
 :is(.shelfSwitch button,[data-a=nick])::after{inset:-7px 0}
 .segments button{min-height:44px;border-radius:22px}
}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{transition:none!important;animation:none!important}.loadTrack:after{width:100%}}
`
