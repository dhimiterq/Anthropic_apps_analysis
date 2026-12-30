import"./c4d199b75-Fq9AM9af.js";var ie="[task ",Lj=`

`;function t$(e){return`${ie}${e}]`}var yA="[edit]",IQ=["ask","comment"],dr={ask:"[ask]",comment:"[comment]"},XO=["open","open above","answer","done not an answer"];function SM(e,t){return`[${t}] ${e}`}function iP(e){var t=e.trimEnd(),n=t.lastIndexOf(`

`),r=n===-1?t:t.slice(n+2);if(r.includes(`
`))return;var i=r.endsWith(` ${yA}`),a=i?void 0:IQ.find(e=>r.endsWith(` ${dr[e]}`)),o=i?yA:a===void 0?void 0:dr[a],s=o===void 0?r:r.slice(0,-o.length-1),c=s.lastIndexOf(ie);if(c===-1||!s.endsWith("]"))return;var l=s.slice(c+6,-1);if(!/^[A-Za-z0-9]{1,32}$/u.test(l))return;var u=t$(l),d=a==="ask"?XO.find(e=>s===SM(u,e)):void 0,f=d==="done not an answer";return{words:n===-1?"":t.slice(0,n).trimEnd(),line:d===void 0?s:u,taskId:l,edit:i||f,...a!==void 0&&!f&&{said:a},...d!==void 0&&{how:d}}}export{Lj,dr,iP,t$,yA};