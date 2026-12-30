import{ZM,cK}from"./shared-160-CCG7klEo.js";import{KN,vV}from"./shared-1-ocX01mgy.js";import{J$,QK,QZ,Ry,T4,UI,dM}from"./c3547e30a-CiiioU5H.js";import{F7}from"./shared-21-CkGOC4Kb.js";import"./c1108bc2e-Bz9at5zv.js";import{zL}from"./c60ea2d4f-ELARIR5Q.js";import{HG,Ox,Uq,VV,d8}from"./c02979482--zfo_vLB.js";import{SL,W6}from"./c75d3cf71-DrOPBU6P.js";function kw(e){let t=[];return e.forEach((n,r)=>{let i=[],a=new Map;for(let o of n){let n=o.label.trim().replace(/\s+/g," "),s=a.get(n)??0;a.set(n,s+1);let c=`${s} ${n}`,l=t.findIndex(e=>e.key===c);if(l===-1){let t=e.map((e,t)=>t===r?o:void 0);i.push({key:c,label:o.label,cells:t})}else t[l].cells[r]=o,t.splice(l,0,...i),i=[]}t.push(...i)}),t}var EA=cK(()=>/(?<=\])[\p{C}\p{DI}]*(?=\()|(?<=<)(?=ant[A-Z])/gu);function FE(e){return e?.replace(/!?\[([^[\]]*)\]\(<?(?:https?:|mailto:|\/\/|www\.)(?:[^()]|\([^()]*\))*\)/gi,"$1").replace(EA()," ")}function qF(e){return e.replace(/^[ \t]+/gm,"")}function HB(e,t){return t==="html"?qF(SL(e).map((e,t)=>t%3==2&&!/```|~~~|<\/?ant/.test(e)?`\`${e}\``:T4(e)).join("")):e}function gx(e,t,n){let r=t.replace(/[^\w+#-][^]*/,"");if(n!=="html"){let t=vV(e);return`${t}${r}\n${e}\n${t}`}return/```|~~~|<\/?ant/.test(e)?qF(T4(e)):`~~~${r||"text"}\n${e}\n~~~`}function iA({title:e,description:t=""},n,r){if(r==="speech"||QK(e)==="")return J$(n(e),n(t));let[i,...a]=W6(t.replace(/\r\n?/g,`
`)).map(e=>"code"in e?gx(e.code,e.info,r):HB(e.lines,r)),o=i.includes(`
`)?[QZ(n(e)),i]:[J$(n(e),i.trimStart())];return Ry([...o,...a],`
`)}function UN(e,t){let n=`${t+1}. `;return n+e.replace(/\n(?!\n)/g,`\n${" ".repeat(n.length)}`)}function DV({days:e},t,n){return e.map((r,i)=>{let a=r.stops.map(e=>`- ${Ry([t(e.time),J$(t(e.name),t(e.blurb))]," \u00B7 ")}`),o=QK(r.day_label)||n.formatMessage({defaultMessage:"Day {dayNumber}",id:"+H+e7xI8E8"},{dayNumber:i+1}),s=e.length>1?QZ(t(o)):"";return Ry([s,a.join(`
`)],`

`)}).join(`

`)}function sP({products:e},t,n){let r=e=>{let n=t(FE(e));return t===QK?n.replace(/(\\*)\|/g,"$1$1\\|"):n},i=e=>`| ${e.join(" | ")} |`,a=e=>typeof e=="string"?e:e===void 0?"\u2013":e?n.formatMessage({defaultMessage:"Yes",id:"a5msuh5ORp"}):n.formatMessage({defaultMessage:"No",id:"oUWADlOjJt"}),o=kw(e.map(e=>e.attributes)).map(({label:e,cells:t})=>i([r(e),...t.map(e=>r(a(e?.value)))]));return[i(["",...e.map(e=>Ry([r(e.name),r(e.price)]," \u00B7 "))]),i(["---",...e.map(()=>"---")]),...o].join(`
`)}function cA(e,t){let n=t==="speech"?null:ZM(e);if(n===null)return"";let{username:r,password:i,hostname:a}=new URL(n);if(r!==""||i!==""||a.includes(":"))return"";let o=n.replace(/[[\]]/g,encodeURIComponent);return t==="html"?`<${o}>`:o}function Qm(e,t,n,r){let i=e=>{let r=FE(F7(e,1/0));return t(n==="speech"?UI(r):r)};return e.filter(({name:e})=>i(e)!=="").map(({name:e,price:t,blurb:a,url:o})=>{let s=Ry([i(t),i(a)],". ");return Ry([J$(i(e),s),cA(o,n)],r)})}function HQ({toolName:e,result:t},n,r,i){switch(e){case KN.StepCardDisplayV0:return Ox(t)?.steps.map(e=>iA(e,n,i)).map(UN).join(`
`);case KN.ItineraryDisplayV0:{let e=d8(t);return e?DV(e,n,r):void 0}case KN.ComparisonCardDisplayV0:{let e=Uq(t);return e?sP(e,n,r):void 0}case KN.PlacesListDisplayV0:return HG(t)?.places.map(e=>dM(n,e.name,e.description,e.tips)).join(`
`);case KN.FeaturedCardDisplayV0:{let e=VV(t);return e?Qm(e.products,n,i,`
`).join(`

`):void 0}case KN.ProductCarouselDisplayV0:{let e=VV(t);return e?Qm(e.products,n,i,`
  `).map(e=>`- ${e}`).join(`
`):void 0}case KN.FiguresCardDisplayV0:{let e=zL(t);if(!e)return;let r=[...e.figures.map(e=>dM(n,e.label,e.value)),...e.rows.map(e=>dM(n,e.label,e.value,[e.detail??""]))];return Ry([QZ(n(e.title)),r.join(`
`)],`

`)}default:return}}export{HQ as cardMarkdown};