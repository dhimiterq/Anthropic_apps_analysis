import{P9}from"./c3526461d-BCmiB0y_.js";import{BM}from"./cc8498a90-CrQv9k30.js";import{lW}from"./ce5312527-Dp_x5w3X.js";import{Lc,M7,QD,QT,Ri,SB,eT,m8,mm,vK,wt}from"./c7e72431d-BLZ3sS9q.js";import{o1}from"./c57d1f915-C4USzBdm.js";import{lm}from"./cb4105777-Dpp9NmqK.js";import{o as d2}from"./cc4b74920-CPgOE4t2.js";var Rj={showLegend:!0,ticks:5,max:null,min:0,graticule:"circle"},Xz=32,QZ={axes:[],curves:[],options:Rj},pI=structuredClone(QZ),SZ=wt.radar,TX=BM(()=>lm({...SZ,...Lc().radar}),"getConfig"),w$=BM(()=>pI.axes,"getAxes"),GD=BM(()=>pI.curves,"getCurves"),G_=BM(()=>pI.options,"getOptions"),wZ=BM(e=>{pI.axes=e.map(e=>({name:e.name,label:e.label??e.name}))},"setAxes"),La=BM(e=>{pI.curves=e.map(e=>({name:e.name,label:e.label??e.name,entries:zR(e.entries)}))},"setCurves"),zR=BM(e=>{if(e[0].axis==null)return e.map(e=>e.value);let t=w$();if(t.length===0)throw Error("Axes must be populated before curves for reference entries");return t.map(t=>{let n=e.find(e=>e.axis?.$refText===t.name);if(n===void 0)throw Error("Missing entry for axis "+t.label);return n.value})},"computeCurveEntries"),tZ={getAxes:w$,getCurves:GD,getOptions:G_,setAxes:wZ,setCurves:La,setOptions:BM(e=>{let t=e.reduce((e,t)=>(e[t.name]=t,e),{});pI.options={showLegend:t.showLegend?.value??Rj.showLegend,ticks:t.ticks?.value??Rj.ticks,max:t.max?.value??Rj.max,min:t.min?.value??Rj.min,graticule:t.graticule?.value??Rj.graticule},pI.options.ticks>Xz&&(lW.warn(`Radar diagram ticks (${pI.options.ticks}) exceeds maximum allowed (${Xz}). Using ${Xz} instead.`),pI.options.ticks=Xz)},"setOptions"),getConfig:TX,clear:BM(()=>{m8(),pI=structuredClone(QZ)},"clear"),setAccTitle:vK,getAccTitle:eT,setDiagramTitle:QD,getDiagramTitle:mm,getAccDescription:QT,setAccDescription:Ri},GT=BM(e=>{o1(e,tZ);let{axes:t,curves:n,options:r}=e;tZ.setAxes(t),tZ.setCurves(n),tZ.setOptions(r)},"populate"),Ok={parse:BM(async e=>{let t=await P9("radar",e);lW.debug(t),GT(t)},"parse")},zn=BM((e,t,n,r)=>{let i=r.db,a=i.getAxes(),o=i.getCurves(),s=i.getOptions(),c=i.getConfig(),l=i.getDiagramTitle(),u=R5(d2(t),c),d=s.max??Math.max(...o.map(e=>Math.max(...e.entries))),f=s.min,p=Math.min(c.width,c.height)/2;D5(u,a,p,s.ticks,s.graticule),vi(u,a,p,c),qA(u,a,o,f,d,s.graticule,c),XM(u,o,s.showLegend,c),u.append("text").attr("class","radarTitle").text(l).attr("x",0).attr("y",-c.height/2-c.marginTop)},"draw"),R5=BM((e,t)=>{let n=t.width+t.marginLeft+t.marginRight,r=t.height+t.marginTop+t.marginBottom,i={x:t.marginLeft+t.width/2,y:t.marginTop+t.height/2};return M7(e,r,n,t.useMaxWidth??!0),e.attr("viewBox",`0 0 ${n} ${r}`).attr("overflow","visible"),e.append("g").attr("transform",`translate(${i.x}, ${i.y})`)},"drawFrame"),D5=BM((e,t,n,r,i)=>{if(i==="circle")for(let t=0;t<r;t++){let i=n*(t+1)/r;e.append("circle").attr("r",i).attr("class","radarGraticule")}else if(i==="polygon"){let i=t.length;for(let a=0;a<r;a++){let o=n*(a+1)/r,s=t.map((e,t)=>{let n=2*t*Math.PI/i-Math.PI/2;return`${o*Math.cos(n)},${o*Math.sin(n)}`}).join(" ");e.append("polygon").attr("points",s).attr("class","radarGraticule")}}},"drawGraticule"),vi=BM((e,t,n,r)=>{let i=t.length;for(let a=0;a<i;a++){let o=t[a].label,s=2*a*Math.PI/i-Math.PI/2,c=Math.cos(s),l=Math.sin(s);e.append("line").attr("x1",0).attr("y1",0).attr("x2",n*r.axisScaleFactor*c).attr("y2",n*r.axisScaleFactor*l).attr("class","radarAxisLine");let u=c>.01?"start":c<-.01?"end":"middle",d=l>.01?"hanging":l<-.01?"auto":"central";e.append("text").text(o).attr("x",n*r.axisLabelFactor*c+4*c).attr("y",n*r.axisLabelFactor*l+4*l).attr("text-anchor",u).attr("dominant-baseline",d).attr("class","radarAxisLabel")}},"drawAxes");function qA(e,t,n,r,i,a,o){let s=t.length,c=Math.min(o.width,o.height)/2;n.forEach((t,n)=>{if(t.entries.length!==s)return;let l=t.entries.map((e,t)=>{let n=2*Math.PI*t/s-Math.PI/2,a=Ty(e,r,i,c);return{x:a*Math.cos(n),y:a*Math.sin(n)}});a==="circle"?e.append("path").attr("d",g9(l,o.curveTension)).attr("class",`radarCurve-${n}`):a==="polygon"&&e.append("polygon").attr("points",l.map(e=>`${e.x},${e.y}`).join(" ")).attr("class",`radarCurve-${n}`)})}BM(qA,"drawCurves");function Ty(e,t,n,r){return r*(Math.min(Math.max(e,t),n)-t)/(n-t)}BM(Ty,"relativeRadius");function g9(e,t){let n=e.length,r=`M${e[0].x},${e[0].y}`;for(let i=0;i<n;i++){let a=e[(i-1+n)%n],o=e[i],s=e[(i+1)%n],c=e[(i+2)%n],l={x:o.x+(s.x-a.x)*t,y:o.y+(s.y-a.y)*t},u={x:s.x-(c.x-o.x)*t,y:s.y-(c.y-o.y)*t};r+=` C${l.x},${l.y} ${u.x},${u.y} ${s.x},${s.y}`}return`${r} Z`}BM(g9,"closedRoundCurve");function XM(e,t,n,r){if(!n)return;let i=(r.width/2+r.marginRight)*3/4,a=-(r.height/2+r.marginTop)*3/4;t.forEach((t,n)=>{let r=e.append("g").attr("transform",`translate(${i}, ${a+n*20})`);r.append("rect").attr("width",12).attr("height",12).attr("class",`radarLegendBox-${n}`),r.append("text").attr("x",16).attr("y",0).attr("class","radarLegendText").text(t.label)})}BM(XM,"drawLegend");var HA={draw:zn},tu=BM((e,t)=>{let n="";for(let r=0;r<e.THEME_COLOR_LIMIT;r++){let i=e[`cScale${r}`];n+=`
		.radarCurve-${r} {
			color: ${i};
			fill: ${i};
			fill-opacity: ${t.curveOpacity};
			stroke: ${i};
			stroke-width: ${t.curveStrokeWidth};
		}
		.radarLegendBox-${r} {
			fill: ${i};
			fill-opacity: ${t.curveOpacity};
			stroke: ${i};
		}
		`}return n},"genIndexStyles"),Ah=BM(e=>{let t=SB(),n=Lc(),r=lm(t,n.themeVariables);return{themeVariables:r,radarOptions:lm(r.radar,e)}},"buildRadarStyleOptions"),bN={parser:Ok,db:tZ,renderer:HA,styles:BM(({radar:e}={})=>{let{themeVariables:t,radarOptions:n}=Ah(e);return`
	.radarTitle {
		font-size: ${t.fontSize};
		color: ${t.titleColor};
		dominant-baseline: hanging;
		text-anchor: middle;
	}
	.radarAxisLine {
		stroke: ${n.axisColor};
		stroke-width: ${n.axisStrokeWidth};
	}
	.radarAxisLabel {
		font-size: ${n.axisLabelFontSize}px;
		color: ${n.axisColor};
	}
	.radarGraticule {
		fill: ${n.graticuleColor};
		fill-opacity: ${n.graticuleOpacity};
		stroke: ${n.graticuleColor};
		stroke-width: ${n.graticuleStrokeWidth};
	}
	.radarLegendText {
		text-anchor: start;
		font-size: ${n.legendFontSize}px;
		dominant-baseline: hanging;
	}
	${tu(t,n)}
	`},"styles"),...0};export{bN as diagram};