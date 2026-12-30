import"./shared-frame-DZwuy5f1.js";import{cK,pi}from"./shared-160-CCG7klEo.js";import"./shared-3-Cm9yW42Q.js";import{Pb}from"./shared-8-CUly25FG.js";import{CT}from"./vendor-all-0-BJH-1qz0.js";import{Pq,Ta}from"./shared-26-7U12XN3i.js";import"./c44986080-DT0PQ4Ap.js";import{np}from"./shared-0-Daxxal_x.js";function lQ(){return np()?.hostFileSave?.status==="supported"}var xd=0;function OC(e,t,n){var r=Pq(t),i=Ta.get(r)??{savers:new Set,last:0,running:0,ended:Promise.resolve()};Ta.set(r,i);var a=()=>void i.running--;i.savers.add(e),i.last=++xd,i.running++,i.ended=Promise.allSettled([i.ended,n.then(a,a)])}function PX(...e){var t=pi?.writeSessionFile?.(...e);if(t){let[n,r]=e;OC(n,r,t)}return t}var cx=cK(()=>/[^\P{C}\t\n]|[^\P{Z} ]|\p{Default_Ignorable_Code_Point}|\u2800/u),ha=cK(()=>/[\u00c0-\u00c5\u00c7-\u00cf\u00d1-\u00d6\u00d8-\u00dd\u00df-\u00e5\u00e7-\u00ef\u00f1-\u00f6\u00f8-\u00fd\u00ff]|\p{Emoji_Presentation}/gu);function rf(e,t){var n=e.replaceAll(`\r
`,`
`),r=n.replace(ha(),"x");return Pb(r)!==r||cx().test(r)||/[ \t]$/m.test(n)||zT(n,t??"")}function zT(e,t){var n=new Set(t.replaceAll(`\r
`,`
`).split(`
`));return e.split(`
`).some(e=>!n.has(e)&&[...e.replace(ha(),"x")].some(e=>e>"~"))}function ZY(e){return e.replaceAll(`\r
`,`
`).trimEnd()}function Gl(e){return e===""?[]:e.split(`
`)}function O4(e,t){var n=Math.min(e.length,t.length),r=0;for(;r<n&&e[r]===t[r];)r++;var i=0;for(;i<n-r&&e.at(-1-i)===t.at(-1-i);)i++;return{head:r,tail:i}}var Sf=CT(()=>({bySession:new Map})),QO=CT(()=>({bySession:new Map}));export{Gl,O4,PX,QO,Sf,ZY,lQ,rf};