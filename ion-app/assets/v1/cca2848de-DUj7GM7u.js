import{cK}from"./shared-160-CCG7klEo.js";import{Iq,jS}from"./shared-0-Daxxal_x.js";import{FF,_s}from"./shared-1-ocX01mgy.js";function vz(e){return Xz(e.replace(/\r\n/g,`
`))}function Xz(e){return _s(e).replace(jS(),e=>e===`
`||e==="	"?e:FF(e)).replace(/\p{Zs}|\u2800/gu,e=>e===" "?e:FF(e))}var qz=cK(()=>RegExp(`^[	
\v\f\r -\u0085\u00A0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000]*`)),ts=256e3;function Cv(e){let t=+!!e.startsWith("\uFEFF"),n=t+qz().exec(e.slice(t))[0].length,r=e.lastIndexOf(`
`,n-1)+1||t;if(!e.startsWith("---",r))return null;let i=e.indexOf(`
---
`,r+3),a=i+5;if(i===-1&&(i=e.indexOf(`
---\r
`,r+3),a=i+6),i===-1)return null;let o=r+((e.codePointAt(r+3)??0)>65535?5:4);return{header:e.slice(o,Math.max(o,i)),tooLong:i-r>ts&&Iq(e.slice(r,i))>ts,headerStart:o,bodyStart:a}}function hN(e){let t=/^\uFEFF?---\s*\n/.exec(e)?.[0].length;if(t===void 0)return null;let n=e.indexOf("---",t);return n===-1?null:{header:e.slice(t,n).replace(/\n$/,""),tooLong:n>ts,headerStart:t,bodyStart:n+3}}var jg=cK(()=>RegExp(`^\\uFEFF?[	
\v\f\r -\u0085\u00A0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000]*---`));function Gd(e){let t=jg().exec(e)?.[0].length;if(t===void 0)return null;let n=/\n---[ \t]*(?:\r?\n|$)/.exec(e.slice(t));if(!n)return null;let r=t+n.index,i=t+((e.codePointAt(t)??0)>65535?2:1);return{header:e.slice(i,Math.max(i,r)),tooLong:r-t+3>ts&&Iq(e.slice(t-3,r))>ts,headerStart:i,bodyStart:r+n[0].length}}function y2(e){return/[\u0085\u2028\u2029\uFEFF]/.test(e)}function Q0(e){return/\r(?!\n|$)/.test(e)}function yh(e){return e.replace(/\r\n|[\r\u0085\u2028\u2029]/g,`
`)}function Jw(e,t,n){let r=t.headerStart,i=r+t.header.length;e[r-1]==="\r"&&e[r]===`
`&&(r+=1),e[i-1]==="\r"&&e[i]===`
`&&--i,i=Math.max(r,i);let a=e.slice(r,i).split(/(\r\n|[\n\r])/).map((e,t)=>t%2==0?n(e).replace(/^([ \t]*)-(?=--)/,"$1\\x2d"):e==="\r"?`${n(e)}\n`:n(e)).join("");return{start:r,text:a,end:i}}var zE=cK(()=>/(?:^|[^\p{L}\p{N}])&(?=([^ \t\r\n]))/gu),BE=cK(()=>/(?:^|[^\p{L}\p{N}])\*(?=([^ \t\r\n]))/gu);function eR(e){let t=new Set(Array.from(e.matchAll(zE()),e=>e[1]));return Array.from(e.matchAll(BE())).some(e=>t.has(e[1]))}function sh(e,t=vz,n=vz){let r=Cv(e)??Gd(e)??hN(e);if(!r)return t(e);let i=Jw(e,r,n),a=t(e.slice(0,i.start));return a+(a.endsWith(`
`)||i.text===""||i.text.startsWith(`
`)?"":`
`)+i.text+t(e.slice(i.end))}export{Cv,Gd,Jw,Q0,Xz,eR,hN,sh,vz,y2,yh};