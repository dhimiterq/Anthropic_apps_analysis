import{P9}from"./c3526461d-BCmiB0y_.js";import{BM}from"./cc8498a90-CrQv9k30.js";import{lW}from"./ce5312527-Dp_x5w3X.js";import{M7,QD,QT,Ri,TX,eT,m8,mm,vK,wt}from"./c7e72431d-BLZ3sS9q.js";import{Ru}from"./cfa761c0c-B7LpyNZN.js";import{Ck,Uc}from"./c2a6d07ee-DfSuxVzF.js";import{o1}from"./c57d1f915-C4USzBdm.js";import{ce,lm}from"./cb4105777-Dpp9NmqK.js";import{o as d2}from"./cc4b74920-CPgOE4t2.js";var Or=wt.pie,iY={sections:new Map,showData:!1,config:Or},pJ=iY.sections,R7=iY.showData,hb=structuredClone(Or),tZ={getConfig:BM(()=>structuredClone(hb),"getConfig"),clear:BM(()=>{pJ=new Map,R7=iY.showData,m8()},"clear"),setDiagramTitle:QD,getDiagramTitle:mm,setAccTitle:vK,getAccTitle:eT,setAccDescription:Ri,getAccDescription:QT,addSection:BM(({label:e,value:t})=>{if(t<0)throw Error(`"${e}" has invalid value: ${t}. Negative values are not allowed in pie charts. All slice values must be >= 0.`);pJ.has(e)||(pJ.set(e,t),lW.debug(`added new section: ${e}, with value: ${t}`))},"addSection"),getSections:BM(()=>pJ,"getSections"),setShowData:BM(e=>{R7=e},"setShowData"),getShowData:BM(()=>R7,"getShowData")},Uh=BM((e,t)=>{o1(e,t),t.setShowData(e.showData),e.sections.map(t.addSection)},"populateDb"),Ok={parse:BM(async e=>{let t=await P9("pie",e);lW.debug(t),Uh(t,tZ)},"parse")},Fh=BM(e=>`
  .pieCircle{
    stroke: ${e.pieStrokeColor};
    stroke-width : ${e.pieStrokeWidth};
    opacity : ${e.pieOpacity};
  }
  .pieCircle.highlighted{
    scale: 1.05;
    opacity: 1;
  }
  .pieCircle.highlightedOnHover:hover{
    transition-duration: 250ms;
    scale: 1.05;
    opacity: 1;
  }
  .pieOuterCircle{
    stroke: ${e.pieOuterStrokeColor};
    stroke-width: ${e.pieOuterStrokeWidth};
    fill: none;
  }
  .pieTitleText {
    text-anchor: middle;
    font-size: ${e.pieTitleTextSize};
    fill: ${e.pieTitleTextColor};
    font-family: ${e.fontFamily};
  }
  .slice {
    font-family: ${e.fontFamily};
    fill: ${e.pieSectionTextColor};
    font-size:${e.pieSectionTextSize};
    // fill: white;
  }
  .legend text {
    fill: ${e.pieLegendTextColor};
    font-family: ${e.fontFamily};
    font-size: ${e.pieLegendTextSize};
  }
`,"getStyles"),JB=BM(e=>{let t=[...e.values()].reduce((e,t)=>e+t,0),n=[...e.entries()].map(([e,t])=>({label:e,value:t})).filter(e=>e.value/t*100>=1);return Ck().value(e=>e.value).sort(null)(n)},"createPieArcs"),SB={parser:Ok,db:tZ,renderer:{draw:BM((e,t,n,r)=>{lW.debug(`rendering pie chart
`+e);let i=r.db,a=TX(),o=lm(i.getConfig(),a.pie),s=d2(t),c=s.append("g");c.attr("transform","translate(225,225)");let{themeVariables:l}=a,[u]=ce(l.pieOuterStrokeWidth);u??=2;let d=o.legendPosition,f=o.textPosition,p=o.donutHole>0&&o.donutHole<=.9?o.donutHole:0,m=Uc().innerRadius(p*185).outerRadius(185),h=Uc().innerRadius(185*f).outerRadius(185*f),g=c.append("g");g.append("circle").attr("cx",0).attr("cy",0).attr("r",185+u/2).attr("class","pieOuterCircle");let _=i.getSections(),v=JB(_),y=[l.pie1,l.pie2,l.pie3,l.pie4,l.pie5,l.pie6,l.pie7,l.pie8,l.pie9,l.pie10,l.pie11,l.pie12],b=0;_.forEach(e=>{b+=e});let x=v.filter(e=>(e.data.value/b*100).toFixed(0)!=="0"),S=Ru(y).domain([..._.keys()]);g.selectAll("mySlices").data(x).enter().append("path").attr("d",m).attr("fill",e=>S(e.data.label)).attr("class",e=>{let t="pieCircle";return o.highlightSlice==="hover"?t+=" highlightedOnHover":o.highlightSlice===e.data.label&&(t+=" highlighted"),t}),g.selectAll("mySlices").data(x).enter().append("text").text(e=>(e.data.value/b*100).toFixed(0)+"%").attr("transform",e=>"translate("+h.centroid(e)+")").style("text-anchor","middle").attr("class","slice");let C=c.append("text").text(i.getDiagramTitle()).attr("x",0).attr("y",-200).attr("class","pieTitleText"),w=[..._.entries()].map(([e,t])=>({label:e,value:t})),T=c.selectAll(".legend").data(w).enter().append("g").attr("class","legend");T.append("rect").attr("width",18).attr("height",18).style("fill",e=>S(e.label)).style("stroke",e=>S(e.label)),T.append("text").attr("x",22).attr("y",14).text(e=>i.getShowData()?`${e.label} [${e.value}]`:e.label);let E=Math.max(...T.selectAll("text").nodes().map(e=>e?.getBoundingClientRect().width??0)),D=450,O=490,k=w.length*22;switch(d){case"center":T.attr("transform",(e,t)=>{let n=22*w.length/2,r=-E/2-22,i=t*22-n;return"translate("+r+","+i+")"});break;case"top":D+=k,T.attr("transform",(e,t)=>`translate(${-E/2-22}, ${t*22-185})`),g.attr("transform",()=>`translate(0, ${k+22})`);break;case"bottom":D+=k,T.attr("transform",(e,t)=>{let n=-E/2-22,r=t*22- -207;return"translate("+n+","+r+")"});break;case"left":O+=22+E,T.attr("transform",(e,t)=>{let n=22*w.length/2;return"translate(-207,"+(t*22-n)+")"}),g.attr("transform",()=>`translate(${E+18+4}, 0)`);break;default:O+=22+E,T.attr("transform",(e,t)=>{let n=22*w.length/2;return"translate(216,"+(t*22-n)+")"})}let A=C.node()?.getBoundingClientRect().width??0,j=225-A/2,M=225+A/2,N=Math.min(0,j),P=Math.max(O,M)-N;s.attr("viewBox",`${N} 0 ${P} ${D}`),M7(s,D,P,o.useMaxWidth)},"draw")},styles:Fh,...0};export{SB as diagram};