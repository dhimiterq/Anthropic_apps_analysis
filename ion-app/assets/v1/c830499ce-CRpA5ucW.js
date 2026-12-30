import{P9}from"./c3526461d-BCmiB0y_.js";import{BM}from"./cc8498a90-CrQv9k30.js";import{lW}from"./ce5312527-Dp_x5w3X.js";import{Lc,M7,QD,QT,Ri,eT,m8,mm,vK,wt}from"./c7e72431d-BLZ3sS9q.js";import{o1}from"./c57d1f915-C4USzBdm.js";import{lm}from"./cb4105777-Dpp9NmqK.js";import{o as d2}from"./cc4b74920-CPgOE4t2.js";var OD=wt.packet,UX=class{constructor(){this.packet=[],this.setAccTitle=vK,this.getAccTitle=eT,this.setDiagramTitle=QD,this.getDiagramTitle=mm,this.getAccDescription=QT,this.setAccDescription=Ri}static{BM(this,"PacketDB")}getConfig(){let e=lm({...OD,...Lc().packet});return e.showBits&&(e.paddingY+=10),e}getPacket(){return this.packet}pushWord(e){e.length>0&&this.packet.push(e)}clear(){m8(),this.packet=[]}},S3=1e4,GT=BM((e,t)=>{o1(e,t);let n=-1,r=[],i=1,{bitsPerRow:a}=t.getConfig();for(let{start:o,end:s,bits:c,label:l}of e.blocks){if(o!==void 0&&s!==void 0&&s<o)throw Error(`Packet block ${o} - ${s} is invalid. End must be greater than start.`);if(o??=n+1,o!==n+1)throw Error(`Packet block ${o} - ${s??o} is not contiguous. It should start from ${n+1}.`);if(c===0)throw Error(`Packet block ${o} is invalid. Cannot have a zero bit field.`);for(s??=o+(c??1)-1,c??=s-o+1,n=s,lW.debug(`Packet block ${o} - ${n} with label ${l}`);r.length<=a+1&&t.getPacket().length<S3;){let[e,n]=Pf({start:o,end:s,bits:c,label:l},i,a);if(r.push(e),e.end+1===i*a&&(t.pushWord(r),r=[],i++),!n)break;({start:o,end:s,bits:c,label:l}=n)}}t.pushWord(r)},"populate"),Pf=BM((e,t,n)=>{if(e.start===void 0)throw Error("start should have been set during first phase");if(e.end===void 0)throw Error("end should have been set during first phase");if(e.start>e.end)throw Error(`Block start ${e.start} is greater than block end ${e.end}.`);if(e.end+1<=t*n)return[e,void 0];let r=t*n-1,i=t*n;return[{start:e.start,end:r,label:e.label,bits:r-e.start},{start:i,end:e.end,label:e.label,bits:e.end-i}]},"getNextFittingBlock"),Ok={parser:{yy:void 0},parse:BM(async e=>{let t=await P9("packet",e),n=Ok.parser?.yy;if(!(n instanceof UX))throw Error("parser.parser?.yy was not a PacketDB. This is due to a bug within Mermaid, please report this issue at https://github.com/mermaid-js/mermaid/issues.");lW.debug(t),GT(t,n)},"parse")},zn=BM((e,t,n,r)=>{let i=r.db,a=i.getConfig(),{rowHeight:o,paddingY:s,bitWidth:c,bitsPerRow:l}=a,u=i.getPacket(),d=i.getDiagramTitle(),f=o+s,p=f*(u.length+1)-(d?0:o),m=c*l+2,h=d2(t);h.attr("viewBox",`0 0 ${m} ${p}`),M7(h,p,m,a.useMaxWidth);for(let[e,t]of u.entries())rv(h,t,e,a);h.append("text").text(d).attr("x",m/2).attr("y",p-f/2).attr("dominant-baseline","middle").attr("text-anchor","middle").attr("class","packetTitle")},"draw"),rv=BM((e,t,n,{rowHeight:r,paddingX:i,paddingY:a,bitWidth:o,bitsPerRow:s,showBits:c,bitOrder:l})=>{let u=e.append("g"),d=n*(r+a)+a,f=l==="descending";for(let e of t){let t=e.end-e.start+1,n=e.start%s,a=(f?s-n-t:n)*o+1,l=t*o-i;if(u.append("rect").attr("x",a).attr("y",d).attr("width",l).attr("height",r).attr("class","packetBlock"),u.append("text").attr("x",a+l/2).attr("y",d+r/2).attr("class","packetLabel").attr("dominant-baseline","middle").attr("text-anchor","middle").text(e.label),!c)continue;let[p,m]=f?[e.end,e.start]:[e.start,e.end],h=t===1,g=d-2;u.append("text").attr("x",a+(h?l/2:0)).attr("y",g).attr("class","packetByte start").attr("dominant-baseline","auto").attr("text-anchor",h?"middle":"start").text(p),h||u.append("text").attr("x",a+l).attr("y",g).attr("class","packetByte end").attr("dominant-baseline","auto").attr("text-anchor","end").text(m)}},"drawWord"),HA={draw:zn},dA={byteFontSize:"10px",startByteColor:"black",endByteColor:"black",labelColor:"black",labelFontSize:"12px",titleColor:"black",titleFontSize:"14px",blockStrokeColor:"black",blockStrokeWidth:"1",blockFillColor:"#efefef"},SB={parser:Ok,get db(){return new UX},renderer:HA,styles:BM(({packet:e}={})=>{let t=lm(dA,e);return`
	.packetByte {
		font-size: ${t.byteFontSize};
	}
	.packetByte.start {
		fill: ${t.startByteColor};
	}
	.packetByte.end {
		fill: ${t.endByteColor};
	}
	.packetLabel {
		fill: ${t.labelColor};
		font-size: ${t.labelFontSize};
	}
	.packetTitle {
		fill: ${t.titleColor};
		font-size: ${t.titleFontSize};
	}
	.packetBlock {
		stroke: ${t.blockStrokeColor};
		stroke-width: ${t.blockStrokeWidth};
		fill: ${t.blockFillColor};
	}
	`},"styles"),...0};export{SB as diagram};