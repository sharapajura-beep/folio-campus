// Charles Bridge with Prague Castle behind it. The picture is much wider than any screen needs,
// so it always reaches both edges; the bridge tower stays near the middle.
const range=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const spire=(x,base,w,top)=>`M${x-w/2} ${base}V${top+w*1.1}L${x} ${top}L${x+w/2} ${top+w*1.1}V${base}Z`
const house=(x,w,h,r)=>`M${x} 176V${176-h}L${x+w/2} ${176-h-r}L${x+w} ${176-h}V176Z`
// Houses under the castle. Fixed sizes, so the picture is the same every time.
const town=range(38,i=>house(i*54-14,46+i*7%9,24+i*37%23,12+i*5%9))
const castle='M210 176Q330 100 520 92T860 112T1230 176Z'
const palace='M452 112V78H560V68H640V78H752V112Z'
const cathedral=spire(596,74,11,14)+spire(616,74,11,14)+'M590 80V48H664L672 60V80Z'+spire(664,64,14,2)
const dome='M1216 176V112Q1216 92 1236 90V80L1240 68L1244 80V90Q1264 92 1264 112V176Z'+spire(1284,176,14,74)
const DECK=172,STEP=136
// Deck and piers in one shape: the arches are cut out of it.
const bridge=`M-20 ${DECK}H2020V270H-20Z`+range(16,i=>{const x=-76+i*STEP;return `M${x+14} 270V232A55 46 0 0 1 ${x+124} 232V270Z`})
const piers=range(16,i=>{const x=-76+i*STEP;return `M${x-14} 270V214L${x+1} 200L${x+15} 214V270Z`})
const statue=(x,flip)=>`<path transform="translate(${x} ${DECK-7})${flip?' scale(-1 1)':''}" d="M-7 0V-6H7V0ZM-4-6Q-6-17-2-21A3.6 3.6 0 1 1 3-21Q5-18 9-25L11-24Q8-14 5-13L5-6Z"/>`
const statues=range(16,i=>{const x=-75+i*STEP;return x>900&&x<1130||x>380&&x<500?'':statue(x,i%2)})
const lamps=range(16,i=>{const x=-7+i*STEP;return x>900&&x<1130||x>380&&x<500?'':`M${x} ${DECK-6}v-19m-4 0h8l-1.500-7h-5z`})
const tower=(x,w,h,gate)=>{
 const top=DECK-h,l=x-w/2,r=x+w/2
 return `M${l} ${DECK+2}V${top}H${l-3}V${top-7}H${r+3}V${top}H${r}V${DECK+2}`+(gate?`H${x+13}V${DECK-26}Q${x+11} ${DECK-42} ${x} ${DECK-48}Q${x-11} ${DECK-42} ${x-13} ${DECK-26}V${DECK+2}`:'')+'Z'+
 `M${l+4} ${top-7}L${x-w*.13} ${top-w*.95}H${x+w*.13}L${r-4} ${top-7}Z`+spire(l+2,top-4,9,top-w*.62)+spire(r-2,top-4,9,top-w*.62)
}
export const scene=(attributes='')=>`<svg class=pragueScene aria-hidden=true viewBox="0 0 2000 270" preserveAspectRatio="xMidYMax slice" ${attributes}>
<circle class=sceneSun cx=1150 cy=78 r=50 fill="#ffb196"/>
<g opacity=.5><path fill="#f5aa9b" d="${palace}${cathedral}${dome}"/><path fill="#f8c9bf" d="${castle}"/><path fill="#f3b0a2" d="${town}"/></g>
<path fill="#7d0f28" d="${piers}"/>
<path fill="#a31433" d="${tower(1012,56,82,true)}${tower(424,40,54,false)}${tower(470,30,40,false)}"/>
<path fill="#a31433" fill-rule=evenodd d="${bridge}"/>
<g fill="#7d0f28">${statues}</g>
<path fill=none stroke="#7d0f28" stroke-width=2 d="${lamps}"/>
<path fill="#7d0f28" d="M-20 ${DECK-7}H984V${DECK}H-20ZM1040 ${DECK-7}H2020V${DECK}H1040Z"/>
<path fill=none stroke="#ffd0c2" stroke-width=1.600 opacity=.85 d="M-20 ${DECK+6}H2020${range(16,i=>`M${8+i*STEP-76} 232A61 52 0 0 1 ${130+i*STEP-76} 232`)}M984 ${DECK-60}h13m30 0h13M988 ${DECK-72}v8m16-8v8m16-8v8m16-8v8"/>
<g class=sceneWater stroke="#ffd0c2" stroke-width=1.600 opacity=.7>${range(16,i=>`<path d="M${i*STEP-40} 252h${30+i*11%26}m-52 10h${36+i*17%30}"/>`)}</g>
</svg>`
