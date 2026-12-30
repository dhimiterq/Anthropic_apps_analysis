import{YJ,xt}from"./rolldown-runtime-0aFxDb54.js";import{BM}from"./cc8498a90-CrQv9k30.js";import{Lf,Y0,lW,nA}from"./ce5312527-Dp_x5w3X.js";import{M7,QD,QT,Ri,TX,Wt,eT,m8,mm,vK}from"./c7e72431d-BLZ3sS9q.js";import{$r,B2,Cy,Hc,Jz,KU,MK,Op,Ra,Zh,b9,cB,h8,hP,nF,uR,yQ,zw}from"./cfa761c0c-B7LpyNZN.js";import{Ds}from"./c2a6d07ee-DfSuxVzF.js";import{Sk}from"./cb4105777-Dpp9NmqK.js";function s8(e){return e}var ib=1,zp=2,Pf=3,Wo=4,jG=1e-6;function dn(e){return"translate("+e+",0)"}function AT(e){return"translate(0,"+e+")"}function IE(e){return t=>+e(t)}function JA(e,t){return t=Math.max(0,e.bandwidth()-t*2)/2,e.round()&&(t=Math.round(t)),n=>+e(n)+t}function Vh(){return!this.__axis}function XZ(e,t){var n=[],r=null,i=null,a=6,o=6,s=3,c=window.devicePixelRatio>1?0:.5,l=e===ib||e===Wo?-1:1,u=e===Wo||e===zp?"x":"y",d=e===ib||e===Pf?dn:AT;function f(f){var p=r??(t.ticks?t.ticks.apply(t,n):t.domain()),m=i??(t.tickFormat?t.tickFormat.apply(t,n):s8),h=Math.max(a,0)+s,g=t.range(),_=+g[0]+c,v=+g[g.length-1]+c,y=(t.bandwidth?JA:IE)(t.copy(),c),b=f.selection?f.selection():f,x=b.selectAll(".domain").data([null]),S=b.selectAll(".tick").data(p,t).order(),C=S.exit(),w=S.enter().append("g").attr("class","tick"),T=S.select("line"),E=S.select("text");x=x.merge(x.enter().insert("path",".tick").attr("class","domain").attr("stroke","currentColor")),S=S.merge(w),T=T.merge(w.append("line").attr("stroke","currentColor").attr(u+"2",l*a)),E=E.merge(w.append("text").attr("fill","currentColor").attr(u,l*h).attr("dy",e===ib?"0em":e===Pf?"0.71em":"0.32em")),f!==b&&(x=x.transition(f),S=S.transition(f),T=T.transition(f),E=E.transition(f),C=C.transition(f).attr("opacity",jG).attr("transform",function(e){return isFinite(e=y(e))?d(e+c):this.getAttribute("transform")}),w.attr("opacity",jG).attr("transform",function(e){var t=this.parentNode.__axis;return d((t&&isFinite(t=t(e))?t:y(e))+c)})),C.remove(),x.attr("d",e===Wo||e===zp?o?"M"+l*o+","+_+"H"+c+"V"+v+"H"+l*o:"M"+c+","+_+"V"+v:o?"M"+_+","+l*o+"V"+c+"H"+v+"V"+l*o:"M"+_+","+c+"H"+v),S.attr("opacity",1).attr("transform",function(e){return d(y(e)+c)}),T.attr(u+"2",l*a),E.attr(u,l*h).text(m),b.filter(Vh).attr("fill","none").attr("font-size",10).attr("font-family","sans-serif").attr("text-anchor",e===zp?"start":e===Wo?"end":"middle"),b.each(function(){this.__axis=y})}return f.scale=function(e){return arguments.length?(t=e,f):t},f.ticks=function(){return n=Array.from(arguments),f},f.tickArguments=function(e){return arguments.length?(n=e==null?[]:Array.from(e),f):n.slice()},f.tickValues=function(e){return arguments.length?(r=e==null?null:Array.from(e),f):r&&r.slice()},f.tickFormat=function(e){return arguments.length?(i=e,f):i},f.tickSize=function(e){return arguments.length?(a=o=+e,f):a},f.tickSizeInner=function(e){return arguments.length?(a=+e,f):a},f.tickSizeOuter=function(e){return arguments.length?(o=+e,f):o},f.tickPadding=function(e){return arguments.length?(s=+e,f):s},f.offset=function(e){return arguments.length?(c=+e,f):c},f}function la(e){return XZ(ib,e)}function _a(e){return XZ(Pf,e)}var no=xt(((e,t)=>{(function(n,r){typeof e=="object"&&t!==void 0?t.exports=r():typeof define=="function"&&define.amd?define(r):(n=typeof globalThis<"u"?globalThis:n||self).dayjs_plugin_isoWeek=r()})(e,(function(){return function(e,t,n){var r=function(e){return e.add(4-e.isoWeekday(),"day")},i=t.prototype;i.isoWeekYear=function(){return r(this).year()},i.isoWeek=function(e){if(!this.$utils().u(e))return this.add(7*(e-this.isoWeek()),"day");var t,i,a,o,s=r(this),c=(t=this.isoWeekYear(),i=this.$u,a=(i?n.utc:n)().year(t).startOf("year"),o=4-a.isoWeekday(),a.isoWeekday()>4&&(o+=7),a.add(o,"day"));return s.diff(c,"week")+1},i.isoWeekday=function(e){return this.$utils().u(e)?this.day()||7:this.day(this.day()%7?e:e-7)};var a=i.startOf;i.startOf=function(e,t){var n=this.$utils(),r=!!n.u(t)||t;return n.p(e)==="isoweek"?r?this.date(this.date()-(this.isoWeekday()-1)).startOf("day"):this.date(this.date()-1-(this.isoWeekday()-1)+7).endOf("day"):a.bind(this)(e,t)}}}))})),b3=xt(((e,t)=>{(function(n,r){typeof e=="object"&&t!==void 0?t.exports=r():typeof define=="function"&&define.amd?define(r):(n=typeof globalThis<"u"?globalThis:n||self).dayjs_plugin_customParseFormat=r()})(e,(function(){var e={LTS:"h:mm:ss A",LT:"h:mm A",L:"MM/DD/YYYY",LL:"MMMM D, YYYY",LLL:"MMMM D, YYYY h:mm A",LLLL:"dddd, MMMM D, YYYY h:mm A"},t=/(\[[^[]*\])|([-_:/.,()\s]+)|(A|a|Q|YYYY|YY?|ww?|MM?M?M?|Do|DD?|hh?|HH?|mm?|ss?|S{1,3}|z|ZZ?)/g,n=/\d/,r=/\d\d/,i=/\d\d?/,a=/\d*[^-_:/,()\s\d]+/,o={},s=function(e){return(e=+e)+(e>68?1900:2e3)},c=function(e){return function(t){this[e]=+t}},l=[/[+-]\d\d:?(\d\d)?|Z/,function(e){(this.zone||={}).offset=function(e){if(!e||e==="Z")return 0;var t=e.match(/([+-]|\d\d)/g),n=60*t[1]+(+t[2]||0);return n===0?0:t[0]==="+"?-n:n}(e)}],u=function(e){var t=o[e];return t&&(t.indexOf?t:t.s.concat(t.f))},d=function(e,t){var n,r=o.meridiem;if(r){for(var i=1;i<=24;i+=1)if(e.indexOf(r(i,0,t))>-1){n=i>12;break}}else n=e===(t?"pm":"PM");return n},f={A:[a,function(e){this.afternoon=d(e,!1)}],a:[a,function(e){this.afternoon=d(e,!0)}],Q:[n,function(e){this.month=3*(e-1)+1}],S:[n,function(e){this.milliseconds=100*e}],SS:[r,function(e){this.milliseconds=10*e}],SSS:[/\d{3}/,function(e){this.milliseconds=+e}],s:[i,c("seconds")],ss:[i,c("seconds")],m:[i,c("minutes")],mm:[i,c("minutes")],H:[i,c("hours")],h:[i,c("hours")],HH:[i,c("hours")],hh:[i,c("hours")],D:[i,c("day")],DD:[r,c("day")],Do:[a,function(e){var t=o.ordinal,n=e.match(/\d+/);if(this.day=n[0],t)for(var r=1;r<=31;r+=1)t(r).replace(/\[|\]/g,"")===e&&(this.day=r)}],w:[i,c("week")],ww:[r,c("week")],M:[i,c("month")],MM:[r,c("month")],MMM:[a,function(e){var t=u("months"),n=(u("monthsShort")||t.map((function(e){return e.slice(0,3)}))).indexOf(e)+1;if(n<1)throw Error();this.month=n%12||n}],MMMM:[a,function(e){var t=u("months").indexOf(e)+1;if(t<1)throw Error();this.month=t%12||t}],Y:[/[+-]?\d+/,c("year")],YY:[r,function(e){this.year=s(e)}],YYYY:[/\d{4}/,c("year")],Z:l,ZZ:l};function p(n){for(var r=n,i=o&&o.formats,a=(n=r.replace(/(\[[^\]]+])|(LTS?|l{1,4}|L{1,4})/g,(function(t,n,r){var a=r&&r.toUpperCase();return n||i[r]||e[r]||i[a].replace(/(\[[^\]]+])|(MMMM|MM|DD|dddd)/g,(function(e,t,n){return t||n.slice(1)}))}))).match(t),s=a.length,c=0;c<s;c+=1){var l=a[c],u=f[l],d=u&&u[0],p=u&&u[1];a[c]=p?{regex:d,parser:p}:l.replace(/^\[|\]$/g,"")}return function(e){for(var t={},n=0,r=0;n<s;n+=1){var i=a[n];if(typeof i=="string")r+=i.length;else{var o=i.regex,c=i.parser,l=e.slice(r),u=o.exec(l)[0];c.call(t,u),e=e.replace(u,"")}}return function(e){var t=e.afternoon;if(t!==void 0){var n=e.hours;t?n<12&&(e.hours+=12):n===12&&(e.hours=0),delete e.afternoon}}(t),t}}return function(e,t,n){n.p.customParseFormat=!0,e&&e.parseTwoDigitYear&&(s=e.parseTwoDigitYear);var r=t.prototype,i=r.parse;r.parse=function(e){var t=e.date,r=e.utc,a=e.args;this.$u=r;var s=a[1];if(typeof s=="string"){var c=!0===a[2],l=!0===a[3],u=c||l,d=a[2];l&&(d=a[2]),o=this.$locale(),!c&&d&&(o=n.Ls[d]),this.$d=function(e,t,n,r){try{if(["x","X"].indexOf(t)>-1)return new Date((t==="X"?1e3:1)*e);var i=p(t)(e),a=i.year,o=i.month,s=i.day,c=i.hours,l=i.minutes,u=i.seconds,d=i.milliseconds,f=i.zone,m=i.week,h=new Date,g=s||(a||o?1:h.getDate()),_=a||h.getFullYear(),v=0;a&&!o||(v=o>0?o-1:h.getMonth());var y,b=c||0,x=l||0,S=u||0,C=d||0;return f?new Date(Date.UTC(_,v,g,b,x,S,C+60*f.offset*1e3)):n?new Date(Date.UTC(_,v,g,b,x,S,C)):(y=new Date(_,v,g,b,x,S,C),m&&(y=r(y).week(m).toDate()),y)}catch{return new Date("")}}(t,s,r,n),this.init(),d&&!0!==d&&(this.$L=this.locale(d).$L),u&&t!=this.format(s)&&(this.$d=new Date("")),o={}}else if(s instanceof Array)for(var f=s.length,m=1;m<=f;m+=1){a[1]=s[m-1];var h=n.apply(this,a);if(h.isValid()){this.$d=h.$d,this.$L=h.$L,this.init();break}m===f&&(this.$d=new Date(""))}else i.call(this,e)}}}))})),bA=xt(((e,t)=>{(function(n,r){typeof e=="object"&&t!==void 0?t.exports=r():typeof define=="function"&&define.amd?define(r):(n=typeof globalThis<"u"?globalThis:n||self).dayjs_plugin_advancedFormat=r()})(e,(function(){return function(e,t){var n=t.prototype,r=n.format;n.format=function(e){var t=this,n=this.$locale();if(!this.isValid())return r.bind(this)(e);var i=this.$utils(),a=(e||"YYYY-MM-DDTHH:mm:ssZ").replace(/\[([^\]]+)]|Q|wo|ww|w|WW|W|zzz|z|gggg|GGGG|Do|X|x|k{1,2}|S/g,(function(e){switch(e){case"Q":return Math.ceil((t.$M+1)/3);case"Do":return n.ordinal(t.$D);case"gggg":return t.weekYear();case"GGGG":return t.isoWeekYear();case"wo":return n.ordinal(t.week(),"W");case"w":case"ww":return i.s(t.week(),e==="w"?1:2,"0");case"W":case"WW":return i.s(t.isoWeek(),e==="W"?1:2,"0");case"k":case"kk":return i.s(String(t.$H===0?24:t.$H),e==="k"?1:2,"0");case"X":return Math.floor(t.$d.getTime()/1e3);case"x":return t.$d.getTime();case"z":return"["+t.offsetName()+"]";case"zzz":return"["+t.offsetName("long")+"]";default:return e}}));return r.bind(this)(a)}}}))})),hy=xt(((e,t)=>{(function(n,r){typeof e=="object"&&t!==void 0?t.exports=r():typeof define=="function"&&define.amd?define(r):(n=typeof globalThis<"u"?globalThis:n||self).dayjs_plugin_duration=r()})(e,(function(){var e,t,n=1e3,r=6e4,i=36e5,a=864e5,o=31536e6,s=2628e6,c=/^(-|\+)?P(?:([-+]?[0-9,.]*)Y)?(?:([-+]?[0-9,.]*)M)?(?:([-+]?[0-9,.]*)W)?(?:([-+]?[0-9,.]*)D)?(?:T(?:([-+]?[0-9,.]*)H)?(?:([-+]?[0-9,.]*)M)?(?:([-+]?[0-9,.]*)S)?)?$/,l=/\[([^\]]+)]|YYYY|YY|Y|M{1,2}|D{1,2}|H{1,2}|m{1,2}|s{1,2}|SSS/g,u={years:o,months:s,days:a,hours:i,minutes:r,seconds:n,milliseconds:1,weeks:6048e5},d=function(e){return e instanceof f},p=function(e,t,n){return new f(e,n,t.$l)},m=function(e){return t.p(e)+"s"},h=function(e){return e<0},$=function(e){return h(e)?Math.ceil(e):Math.floor(e)},g=function(e){return Math.abs(e)},_=function(e,t){return e?h(e)?{negative:!0,format:""+g(e)+t}:{negative:!1,format:""+e+t}:{negative:!1,format:""}},f=function(){function f(e,t,n){var r=this;if(this.$d={},this.$l=n,e===void 0&&(this.$ms=0,this.parseFromMilliseconds()),t)return p(e*u[m(t)],this);if(typeof e=="number")return this.$ms=e,this.parseFromMilliseconds(),this;if(typeof e=="object")return Object.keys(e).forEach((function(t){r.$d[m(t)]=e[t]})),this.calMilliseconds(),this;if(typeof e=="string"){var i=e.match(c);if(i){var a=i.slice(2).map((function(e){return e==null?0:Number(e)}));return this.$d.years=a[0],this.$d.months=a[1],this.$d.weeks=a[2],this.$d.days=a[3],this.$d.hours=a[4],this.$d.minutes=a[5],this.$d.seconds=a[6],this.calMilliseconds(),this}}return this}var h=f.prototype;return h.calMilliseconds=function(){var e=this;this.$ms=Object.keys(this.$d).reduce((function(t,n){return t+(e.$d[n]||0)*u[n]}),0)},h.parseFromMilliseconds=function(){var e=this.$ms;this.$d.years=$(e/o),e%=o,this.$d.months=$(e/s),e%=s,this.$d.days=$(e/a),e%=a,this.$d.hours=$(e/i),e%=i,this.$d.minutes=$(e/r),e%=r,this.$d.seconds=$(e/n),e%=n,this.$d.milliseconds=e},h.toISOString=function(){var e=_(this.$d.years,"Y"),t=_(this.$d.months,"M"),n=+this.$d.days||0;this.$d.weeks&&(n+=7*this.$d.weeks);var r=_(n,"D"),i=_(this.$d.hours,"H"),a=_(this.$d.minutes,"M"),o=this.$d.seconds||0;this.$d.milliseconds&&(o+=this.$d.milliseconds/1e3,o=Math.round(1e3*o)/1e3);var s=_(o,"S"),c=e.negative||t.negative||r.negative||i.negative||a.negative||s.negative,l=i.format||a.format||s.format?"T":"",u=(c?"-":"")+"P"+e.format+t.format+r.format+l+i.format+a.format+s.format;return u==="P"||u==="-P"?"P0D":u},h.toJSON=function(){return this.toISOString()},h.format=function(e){var n=e||"YYYY-MM-DDTHH:mm:ss",r={Y:this.$d.years,YY:t.s(this.$d.years,2,"0"),YYYY:t.s(this.$d.years,4,"0"),M:this.$d.months,MM:t.s(this.$d.months,2,"0"),D:this.$d.days,DD:t.s(this.$d.days,2,"0"),H:this.$d.hours,HH:t.s(this.$d.hours,2,"0"),m:this.$d.minutes,mm:t.s(this.$d.minutes,2,"0"),s:this.$d.seconds,ss:t.s(this.$d.seconds,2,"0"),SSS:t.s(this.$d.milliseconds,3,"0")};return n.replace(l,(function(e,t){return t||String(r[e])}))},h.as=function(e){return this.$ms/u[m(e)]},h.get=function(e){var t=this.$ms,n=m(e);return n==="milliseconds"?t%=1e3:t=n==="weeks"?$(t/u[n]):this.$d[n],t||0},h.add=function(e,t,n){var r=t?e*u[m(t)]:d(e)?e.$ms:p(e,this).$ms;return p(this.$ms+r*(n?-1:1),this)},h.subtract=function(e,t){return this.add(e,t,!0)},h.locale=function(e){var t=this.clone();return t.$l=e,t},h.clone=function(){return p(this.$ms,this)},h.humanize=function(t){return e().add(this.$ms,"ms").locale(this.$l).fromNow(!t)},h.valueOf=function(){return this.asMilliseconds()},h.milliseconds=function(){return this.get("milliseconds")},h.asMilliseconds=function(){return this.as("milliseconds")},h.seconds=function(){return this.get("seconds")},h.asSeconds=function(){return this.as("seconds")},h.minutes=function(){return this.get("minutes")},h.asMinutes=function(){return this.as("minutes")},h.hours=function(){return this.get("hours")},h.asHours=function(){return this.as("hours")},h.days=function(){return this.get("days")},h.asDays=function(){return this.as("days")},h.weeks=function(){return this.get("weeks")},h.asWeeks=function(){return this.as("weeks")},h.months=function(){return this.get("months")},h.asMonths=function(){return this.as("months")},h.years=function(){return this.get("years")},h.asYears=function(){return this.as("years")},f}(),v=function(e,t,n){return e.add(t.years()*n,"y").add(t.months()*n,"M").add(t.days()*n,"d").add(t.hours()*n,"h").add(t.minutes()*n,"m").add(t.seconds()*n,"s").add(t.milliseconds()*n,"ms")};return function(n,r,i){e=i,t=i().$utils(),i.duration=function(e,t){return p(e,{$l:i.locale()},t)},i.isDuration=d;var a=r.prototype.add,o=r.prototype.subtract;r.prototype.add=function(e,t){return d(e)?v(this,e,1):a.bind(this)(e,t)},r.prototype.subtract=function(e,t){return d(e)?v(this,e,-1):o.bind(this)(e,t)}}}))})),$o=Ds(),pI=YJ(Y0(),1),PA=YJ(no(),1),iT=YJ(b3(),1),cw=YJ(bA(),1),Uh=YJ(hy(),1),Ok=(function(){var e=BM(function(e,t,n,r){for(n||={},r=e.length;r--;n[e[r]]=t);return n},"o"),t=[6,8,10,12,13,14,15,16,17,18,20,21,22,23,24,25,26,27,28,29,30,31,33,35,36,38,40],n=[1,26],r=[1,27],i=[1,28],a=[1,29],o=[1,30],s=[1,31],c=[1,32],l=[1,33],u=[1,34],d=[1,9],f=[1,10],p=[1,11],m=[1,12],h=[1,13],g=[1,14],_=[1,15],v=[1,16],y=[1,19],b=[1,20],x=[1,21],S=[1,22],C=[1,23],w=[1,25],T=[1,35],E={trace:BM(function(){},"trace"),yy:{},symbols_:{error:2,start:3,gantt:4,document:5,EOF:6,line:7,SPACE:8,statement:9,NL:10,weekday:11,weekday_monday:12,weekday_tuesday:13,weekday_wednesday:14,weekday_thursday:15,weekday_friday:16,weekday_saturday:17,weekday_sunday:18,weekend:19,weekend_friday:20,weekend_saturday:21,dateFormat:22,inclusiveEndDates:23,topAxis:24,axisFormat:25,tickInterval:26,excludes:27,includes:28,todayMarker:29,title:30,acc_title:31,acc_title_value:32,acc_descr:33,acc_descr_value:34,acc_descr_multiline_value:35,section:36,clickStatement:37,taskTxt:38,taskData:39,click:40,callbackname:41,callbackargs:42,href:43,clickStatementDebug:44,$accept:0,$end:1},terminals_:{2:"error",4:"gantt",6:"EOF",8:"SPACE",10:"NL",12:"weekday_monday",13:"weekday_tuesday",14:"weekday_wednesday",15:"weekday_thursday",16:"weekday_friday",17:"weekday_saturday",18:"weekday_sunday",20:"weekend_friday",21:"weekend_saturday",22:"dateFormat",23:"inclusiveEndDates",24:"topAxis",25:"axisFormat",26:"tickInterval",27:"excludes",28:"includes",29:"todayMarker",30:"title",31:"acc_title",32:"acc_title_value",33:"acc_descr",34:"acc_descr_value",35:"acc_descr_multiline_value",36:"section",38:"taskTxt",39:"taskData",40:"click",41:"callbackname",42:"callbackargs",43:"href"},productions_:[0,[3,3],[5,0],[5,2],[7,2],[7,1],[7,1],[7,1],[11,1],[11,1],[11,1],[11,1],[11,1],[11,1],[11,1],[19,1],[19,1],[9,1],[9,1],[9,1],[9,1],[9,1],[9,1],[9,1],[9,1],[9,1],[9,1],[9,1],[9,2],[9,2],[9,1],[9,1],[9,1],[9,2],[37,2],[37,3],[37,3],[37,4],[37,3],[37,4],[37,2],[44,2],[44,3],[44,3],[44,4],[44,3],[44,4],[44,2]],performAction:BM(function(e,t,n,r,i,a,o){var s=a.length-1;switch(i){case 1:return a[s-1];case 2:this.$=[];break;case 3:a[s-1].push(a[s]),this.$=a[s-1];break;case 4:case 5:this.$=a[s];break;case 6:case 7:this.$=[];break;case 8:r.setWeekday("monday");break;case 9:r.setWeekday("tuesday");break;case 10:r.setWeekday("wednesday");break;case 11:r.setWeekday("thursday");break;case 12:r.setWeekday("friday");break;case 13:r.setWeekday("saturday");break;case 14:r.setWeekday("sunday");break;case 15:r.setWeekend("friday");break;case 16:r.setWeekend("saturday");break;case 17:r.setDateFormat(a[s].substr(11)),this.$=a[s].substr(11);break;case 18:r.enableInclusiveEndDates(),this.$=a[s].substr(18);break;case 19:r.TopAxis(),this.$=a[s].substr(8);break;case 20:r.setAxisFormat(a[s].substr(11)),this.$=a[s].substr(11);break;case 21:r.setTickInterval(a[s].substr(13)),this.$=a[s].substr(13);break;case 22:r.setExcludes(a[s].substr(9)),this.$=a[s].substr(9);break;case 23:r.setIncludes(a[s].substr(9)),this.$=a[s].substr(9);break;case 24:r.setTodayMarker(a[s].substr(12)),this.$=a[s].substr(12);break;case 27:r.setDiagramTitle(a[s].substr(6)),this.$=a[s].substr(6);break;case 28:this.$=a[s].trim(),r.setAccTitle(this.$);break;case 29:case 30:this.$=a[s].trim(),r.setAccDescription(this.$);break;case 31:r.addSection(a[s].substr(8)),this.$=a[s].substr(8);break;case 33:r.addTask(a[s-1],a[s]),this.$="task";break;case 34:this.$=a[s-1],r.setClickEvent(a[s-1],a[s],null);break;case 35:this.$=a[s-2],r.setClickEvent(a[s-2],a[s-1],a[s]);break;case 36:this.$=a[s-2],r.setClickEvent(a[s-2],a[s-1],null),r.setLink(a[s-2],a[s]);break;case 37:this.$=a[s-3],r.setClickEvent(a[s-3],a[s-2],a[s-1]),r.setLink(a[s-3],a[s]);break;case 38:this.$=a[s-2],r.setClickEvent(a[s-2],a[s],null),r.setLink(a[s-2],a[s-1]);break;case 39:this.$=a[s-3],r.setClickEvent(a[s-3],a[s-1],a[s]),r.setLink(a[s-3],a[s-2]);break;case 40:this.$=a[s-1],r.setLink(a[s-1],a[s]);break;case 41:case 47:this.$=a[s-1]+" "+a[s];break;case 42:case 43:case 45:this.$=a[s-2]+" "+a[s-1]+" "+a[s];break;case 44:case 46:this.$=a[s-3]+" "+a[s-2]+" "+a[s-1]+" "+a[s]}},"anonymous"),table:[{3:1,4:[1,2]},{1:[3]},e(t,[2,2],{5:3}),{6:[1,4],7:5,8:[1,6],9:7,10:[1,8],11:17,12:n,13:r,14:i,15:a,16:o,17:s,18:c,19:18,20:l,21:u,22:d,23:f,24:p,25:m,26:h,27:g,28:_,29:v,30:y,31:b,33:x,35:S,36:C,37:24,38:w,40:T},e(t,[2,7],{1:[2,1]}),e(t,[2,3]),{9:36,11:17,12:n,13:r,14:i,15:a,16:o,17:s,18:c,19:18,20:l,21:u,22:d,23:f,24:p,25:m,26:h,27:g,28:_,29:v,30:y,31:b,33:x,35:S,36:C,37:24,38:w,40:T},e(t,[2,5]),e(t,[2,6]),e(t,[2,17]),e(t,[2,18]),e(t,[2,19]),e(t,[2,20]),e(t,[2,21]),e(t,[2,22]),e(t,[2,23]),e(t,[2,24]),e(t,[2,25]),e(t,[2,26]),e(t,[2,27]),{32:[1,37]},{34:[1,38]},e(t,[2,30]),e(t,[2,31]),e(t,[2,32]),{39:[1,39]},e(t,[2,8]),e(t,[2,9]),e(t,[2,10]),e(t,[2,11]),e(t,[2,12]),e(t,[2,13]),e(t,[2,14]),e(t,[2,15]),e(t,[2,16]),{41:[1,40],43:[1,41]},e(t,[2,4]),e(t,[2,28]),e(t,[2,29]),e(t,[2,33]),e(t,[2,34],{42:[1,42],43:[1,43]}),e(t,[2,40],{41:[1,44]}),e(t,[2,35],{43:[1,45]}),e(t,[2,36]),e(t,[2,38],{42:[1,46]}),e(t,[2,37]),e(t,[2,39])],defaultActions:{},parseError:BM(function(e,t){if(t.recoverable)this.trace(e);else{var n=Error(e);throw n.hash=t,n}},"parseError"),parse:BM(function(e){var t=this,n=[0],r=[],i=[null],a=[],o=this.table,s="",c=0,l=0,u=0,d=2,f=1,p=a.slice.call(arguments,1),m=Object.create(this.lexer),h={yy:{}};for(var g in this.yy)Object.prototype.hasOwnProperty.call(this.yy,g)&&(h.yy[g]=this.yy[g]);m.setInput(e,h.yy),h.yy.lexer=m,h.yy.parser=this,m.yylloc===void 0&&(m.yylloc={});var _=m.yylloc;a.push(_);var v=m.options&&m.options.ranges;this.parseError=typeof h.yy.parseError=="function"?h.yy.parseError:Object.getPrototypeOf(this).parseError;function y(e){n.length-=2*e,i.length-=e,a.length-=e}BM(y,"popStack");function b(){var e=r.pop()||m.lex()||f;return typeof e!="number"&&(e instanceof Array&&(r=e,e=r.pop()),e=t.symbols_[e]||e),e}BM(b,"lex");for(var x,S,C,w,T,E={},D,O,k,A;;){if(C=n[n.length-1],this.defaultActions[C]?w=this.defaultActions[C]:(x??=b(),w=o[C]&&o[C][x]),w===void 0||!w.length||!w[0]){var j="";for(D in A=[],o[C])this.terminals_[D]&&D>d&&A.push("'"+this.terminals_[D]+"'");j=m.showPosition?"Parse error on line "+(c+1)+`:
`+m.showPosition()+`
Expecting `+A.join(", ")+", got '"+(this.terminals_[x]||x)+"'":"Parse error on line "+(c+1)+": Unexpected "+(x==f?"end of input":"'"+(this.terminals_[x]||x)+"'"),this.parseError(j,{text:m.match,token:this.terminals_[x]||x,line:m.yylineno,loc:_,expected:A})}if(w[0]instanceof Array&&w.length>1)throw Error("Parse Error: multiple actions possible at state: "+C+", token: "+x);switch(w[0]){case 1:n.push(x),i.push(m.yytext),a.push(m.yylloc),n.push(w[1]),x=null,S?(x=S,S=null):(l=m.yyleng,s=m.yytext,c=m.yylineno,_=m.yylloc,u>0&&u--);break;case 2:if(O=this.productions_[w[1]][1],E.$=i[i.length-O],E._$={first_line:a[a.length-(O||1)].first_line,last_line:a[a.length-1].last_line,first_column:a[a.length-(O||1)].first_column,last_column:a[a.length-1].last_column},v&&(E._$.range=[a[a.length-(O||1)].range[0],a[a.length-1].range[1]]),T=this.performAction.apply(E,[s,l,c,h.yy,w[1],i,a].concat(p)),T!==void 0)return T;O&&(n=n.slice(0,-1*O*2),i=i.slice(0,-1*O),a=a.slice(0,-1*O)),n.push(this.productions_[w[1]][0]),i.push(E.$),a.push(E._$),k=o[n[n.length-2]][n[n.length-1]],n.push(k);break;case 3:return!0}}return!0},"parse")};E.lexer=(function(){return{EOF:1,parseError:BM(function(e,t){if(this.yy.parser)this.yy.parser.parseError(e,t);else throw Error(e)},"parseError"),setInput:BM(function(e,t){return this.yy=t||this.yy||{},this._input=e,this._more=this._backtrack=this.done=!1,this.yylineno=this.yyleng=0,this.yytext=this.matched=this.match="",this.conditionStack=["INITIAL"],this.yylloc={first_line:1,first_column:0,last_line:1,last_column:0},this.options.ranges&&(this.yylloc.range=[0,0]),this.offset=0,this},"setInput"),input:BM(function(){var e=this._input[0];return this.yytext+=e,this.yyleng++,this.offset++,this.match+=e,this.matched+=e,e.match(/(?:\r\n?|\n).*/g)?(this.yylineno++,this.yylloc.last_line++):this.yylloc.last_column++,this.options.ranges&&this.yylloc.range[1]++,this._input=this._input.slice(1),e},"input"),unput:BM(function(e){var t=e.length,n=e.split(/(?:\r\n?|\n)/g);this._input=e+this._input,this.yytext=this.yytext.substr(0,this.yytext.length-t),this.offset-=t;var r=this.match.split(/(?:\r\n?|\n)/g);this.match=this.match.substr(0,this.match.length-1),this.matched=this.matched.substr(0,this.matched.length-1),n.length-1&&(this.yylineno-=n.length-1);var i=this.yylloc.range;return this.yylloc={first_line:this.yylloc.first_line,last_line:this.yylineno+1,first_column:this.yylloc.first_column,last_column:n?(n.length===r.length?this.yylloc.first_column:0)+r[r.length-n.length].length-n[0].length:this.yylloc.first_column-t},this.options.ranges&&(this.yylloc.range=[i[0],i[0]+this.yyleng-t]),this.yyleng=this.yytext.length,this},"unput"),more:BM(function(){return this._more=!0,this},"more"),reject:BM(function(){if(this.options.backtrack_lexer)this._backtrack=!0;else return this.parseError("Lexical error on line "+(this.yylineno+1)+`. You can only invoke reject() in the lexer when the lexer is of the backtracking persuasion (options.backtrack_lexer = true).
`+this.showPosition(),{text:"",token:null,line:this.yylineno});return this},"reject"),less:BM(function(e){this.unput(this.match.slice(e))},"less"),pastInput:BM(function(){var e=this.matched.substr(0,this.matched.length-this.match.length);return(e.length>20?"...":"")+e.substr(-20).replace(/\n/g,"")},"pastInput"),upcomingInput:BM(function(){var e=this.match;return e.length<20&&(e+=this._input.substr(0,20-e.length)),(e.substr(0,20)+(e.length>20?"...":"")).replace(/\n/g,"")},"upcomingInput"),showPosition:BM(function(){var e=this.pastInput(),t=Array(e.length+1).join("-");return e+this.upcomingInput()+`
`+t+"^"},"showPosition"),test_match:BM(function(e,t){var n,r,i;if(this.options.backtrack_lexer&&(i={yylineno:this.yylineno,yylloc:{first_line:this.yylloc.first_line,last_line:this.last_line,first_column:this.yylloc.first_column,last_column:this.yylloc.last_column},yytext:this.yytext,match:this.match,matches:this.matches,matched:this.matched,yyleng:this.yyleng,offset:this.offset,_more:this._more,_input:this._input,yy:this.yy,conditionStack:this.conditionStack.slice(0),done:this.done},this.options.ranges&&(i.yylloc.range=this.yylloc.range.slice(0))),r=e[0].match(/(?:\r\n?|\n).*/g),r&&(this.yylineno+=r.length),this.yylloc={first_line:this.yylloc.last_line,last_line:this.yylineno+1,first_column:this.yylloc.last_column,last_column:r?r[r.length-1].length-r[r.length-1].match(/\r?\n?/)[0].length:this.yylloc.last_column+e[0].length},this.yytext+=e[0],this.match+=e[0],this.matches=e,this.yyleng=this.yytext.length,this.options.ranges&&(this.yylloc.range=[this.offset,this.offset+=this.yyleng]),this._more=!1,this._backtrack=!1,this._input=this._input.slice(e[0].length),this.matched+=e[0],n=this.performAction.call(this,this.yy,this,t,this.conditionStack[this.conditionStack.length-1]),this.done&&this._input&&(this.done=!1),n)return n;if(this._backtrack){for(var a in i)this[a]=i[a];return!1}return!1},"test_match"),next:BM(function(){if(this.done)return this.EOF;this._input||(this.done=!0);var e,t,n,r;this._more||(this.yytext="",this.match="");for(var i=this._currentRules(),a=0;a<i.length;a++)if(n=this._input.match(this.rules[i[a]]),n&&(!t||n[0].length>t[0].length)){if(t=n,r=a,this.options.backtrack_lexer){if(e=this.test_match(n,i[a]),e!==!1)return e;if(this._backtrack){t=!1;continue}return!1}if(!this.options.flex)break}return t?(e=this.test_match(t,i[r]),e!==!1&&e):this._input===""?this.EOF:this.parseError("Lexical error on line "+(this.yylineno+1)+`. Unrecognized text.
`+this.showPosition(),{text:"",token:null,line:this.yylineno})},"next"),lex:BM(function(){return this.next()||this.lex()},"lex"),begin:BM(function(e){this.conditionStack.push(e)},"begin"),popState:BM(function(){return this.conditionStack.length-1>0?this.conditionStack.pop():this.conditionStack[0]},"popState"),_currentRules:BM(function(){return this.conditionStack.length&&this.conditionStack[this.conditionStack.length-1]?this.conditions[this.conditionStack[this.conditionStack.length-1]].rules:this.conditions.INITIAL.rules},"_currentRules"),topState:BM(function(e){return e=this.conditionStack.length-1-Math.abs(e||0),e>=0?this.conditionStack[e]:"INITIAL"},"topState"),pushState:BM(function(e){this.begin(e)},"pushState"),stateStackSize:BM(function(){return this.conditionStack.length},"stateStackSize"),options:{"case-insensitive":!0},performAction:BM(function(e,t,n,r){switch(n){case 0:return this.begin("open_directive"),"open_directive";case 1:return this.begin("acc_title"),31;case 2:return this.popState(),"acc_title_value";case 3:return this.begin("acc_descr"),33;case 4:return this.popState(),"acc_descr_value";case 5:this.begin("acc_descr_multiline");break;case 6:this.popState();break;case 7:return"acc_descr_multiline_value";case 8:case 9:case 10:break;case 11:return 10;case 12:case 13:break;case 14:this.begin("href");break;case 15:this.popState();break;case 16:return 43;case 17:this.begin("callbackname");break;case 18:this.popState();break;case 19:this.popState(),this.begin("callbackargs");break;case 20:return 41;case 21:this.popState();break;case 22:return 42;case 23:this.begin("click");break;case 24:this.popState();break;case 25:return 40;case 26:return 4;case 27:return 22;case 28:return 23;case 29:return 24;case 30:return 25;case 31:return 26;case 32:return 28;case 33:return 27;case 34:return 29;case 35:return 12;case 36:return 13;case 37:return 14;case 38:return 15;case 39:return 16;case 40:return 17;case 41:return 18;case 42:return 20;case 43:return 21;case 44:return"date";case 45:return 30;case 46:return"accDescription";case 47:return 36;case 48:return 38;case 49:return 39;case 50:return":";case 51:return 6;case 52:return"INVALID"}},"anonymous"),rules:[/^(?:%%\{)/i,/^(?:accTitle\s*:\s*)/i,/^(?:(?!\n||)*[^\n]*)/i,/^(?:accDescr\s*:\s*)/i,/^(?:(?!\n||)*[^\n]*)/i,/^(?:accDescr\s*\{\s*)/i,/^(?:[\}])/i,/^(?:[^\}]*)/i,/^(?:%%(?!\{)*[^\n]*)/i,/^(?:[^\}]%%*[^\n]*)/i,/^(?:%%*[^\n]*[\n]*)/i,/^(?:[\n]+)/i,/^(?:\s+)/i,/^(?:%[^\n]*)/i,/^(?:href[\s]+["])/i,/^(?:["])/i,/^(?:[^"]*)/i,/^(?:call[\s]+)/i,/^(?:\([\s]*\))/i,/^(?:\()/i,/^(?:[^(]*)/i,/^(?:\))/i,/^(?:[^)]*)/i,/^(?:click[\s]+)/i,/^(?:[\s\n])/i,/^(?:[^\s\n]*)/i,/^(?:gantt\b)/i,/^(?:dateFormat\s[^#\n;]+)/i,/^(?:inclusiveEndDates\b)/i,/^(?:topAxis\b)/i,/^(?:axisFormat\s[^#\n;]+)/i,/^(?:tickInterval\s[^#\n;]+)/i,/^(?:includes\s[^#\n;]+)/i,/^(?:excludes\s[^#\n;]+)/i,/^(?:todayMarker\s[^\n;]+)/i,/^(?:weekday\s+monday\b)/i,/^(?:weekday\s+tuesday\b)/i,/^(?:weekday\s+wednesday\b)/i,/^(?:weekday\s+thursday\b)/i,/^(?:weekday\s+friday\b)/i,/^(?:weekday\s+saturday\b)/i,/^(?:weekday\s+sunday\b)/i,/^(?:weekend\s+friday\b)/i,/^(?:weekend\s+saturday\b)/i,/^(?:\d\d\d\d-\d\d-\d\d\b)/i,/^(?:title\s[^\n]+)/i,/^(?:accDescription\s[^#\n;]+)/i,/^(?:section\s[^\n]+)/i,/^(?:[^:\n]+)/i,/^(?::[^#\n;]+)/i,/^(?::)/i,/^(?:$)/i,/^(?:.)/i],conditions:{acc_descr_multiline:{rules:[6,7],inclusive:!1},acc_descr:{rules:[4],inclusive:!1},acc_title:{rules:[2],inclusive:!1},callbackargs:{rules:[21,22],inclusive:!1},callbackname:{rules:[18,19,20],inclusive:!1},href:{rules:[15,16],inclusive:!1},click:{rules:[24,25],inclusive:!1},INITIAL:{rules:[0,1,3,5,8,9,10,11,12,13,14,17,23,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52],inclusive:!0}}}})();function D(){this.yy={}}return BM(D,"Parser"),D.prototype=E,E.Parser=D,new D})();Ok.parser=Ok;var _l=Ok;pI.default.extend(PA.default),pI.default.extend(iT.default),pI.default.extend(cw.default);var ok={friday:5,saturday:6},e_="",ZA="",xw=void 0,mt="",KL=[],w_=[],WZ=new Map,pJ=[],sT=[],_o="",g5="",iu=["active","done","crit","milestone","vert"],CM=[],k7="",pt=!1,qp=!1,ln="sunday",w9="saturday",so=0,n$=BM(function(){pJ=[],sT=[],_o="",CM=[],rS=0,nN=void 0,d1=void 0,kP=[],e_="",ZA="",g5="",xw=void 0,mt="",KL=[],w_=[],pt=!1,qp=!1,so=0,WZ=new Map,k7="",m8(),ln="sunday",w9="saturday"},"clear"),Nn=BM(function(e){k7=e},"setDiagramId"),Zj=BM(function(e){ZA=e},"setAxisFormat"),UY=BM(function(){return ZA},"getAxisFormat"),DA=BM(function(e){xw=e},"setTickInterval"),F2=BM(function(){return xw},"getTickInterval"),IF=BM(function(e){mt=e},"setTodayMarker"),il=BM(function(){return mt},"getTodayMarker"),Rs=BM(function(e){e_=e},"setDateFormat"),Qt=BM(function(){pt=!0},"enableInclusiveEndDates"),Uo=BM(function(){return pt},"endDatesAreInclusive"),oU=BM(function(){qp=!0},"enableTopAxis"),o2=BM(function(){return qp},"topAxisEnabled"),oY=BM(function(e){g5=e},"setDisplayMode"),XT=BM(function(){return g5},"getDisplayMode"),vq=BM(function(){return e_},"getDateFormat"),$6=BM((e,t)=>{let n=t.toLowerCase().split(/[\s,]+/).filter(e=>e!=="");return[...new Set([...e,...n])]},"mergeTokens"),mi=BM(function(e){KL=$6(KL,e)},"setIncludes"),ub=BM(function(){return KL},"getIncludes"),Rt=BM(function(e){w_=$6(w_,e)},"setExcludes"),R5=BM(function(){return w_},"getExcludes"),bm=BM(function(){return WZ},"getLinks"),Fc=BM(function(e){_o=e,pJ.push(e)},"addSection"),Fw=BM(function(){return pJ},"getSections"),xF=BM(function(){let e=H3(),t=0;for(;!e&&t<10;)e=H3(),t++;return sT=kP},"getTasks"),w4=BM(function(e,t,n,r){let i=e.format(t.trim()),a=e.format("YYYY-MM-DD");return r.includes(i)||r.includes(a)?!1:n.includes("weekends")&&(e.isoWeekday()===ok[w9]||e.isoWeekday()===ok[w9]+1)||n.includes(e.format("dddd").toLowerCase())?!0:n.includes(i)||n.includes(a)},"isInvalidDate"),lT=BM(function(e){ln=e},"setWeekday"),TF=BM(function(){return ln},"getWeekday"),vG=BM(function(e){w9=e},"setWeekend"),Dc=BM(function(e,t,n,r){if(!n.length||e.manualEndTime)return;let i;i=e.startTime instanceof Date?(0,pI.default)(e.startTime):(0,pI.default)(e.startTime,t,!0),i=i.add(1,"d");let a;a=e.endTime instanceof Date?(0,pI.default)(e.endTime):(0,pI.default)(e.endTime,t,!0);let[o,s]=bd(i,a,t,n,r);e.endTime=o.toDate(),e.renderEndTime=s},"checkTaskDates"),bd=BM(function(e,t,n,r,i){let a=!1,o=null,s=t.add(1e4,"d");for(;e<=t;){if(a||(o=t.toDate()),a=w4(e,n,r,i),a&&(t=t.add(1,"d"),t>s))throw Error("Failed to find a valid date that was not excluded by `excludes` after 10,000 iterations.");e=e.add(1,"d")}return[t,o]},"fixTaskDates"),tJ=BM(function(e,t){lW.warn(`Gantt: the "${e}" statement references unknown task id(s): ${t.join(", ")}. Make sure the referenced tasks exist and declare an id. Milestones need both an id and a duration, e.g. "Milestone :milestone, m1, 2023-01-01, 0d".`)},"warnAboutUnknownTaskIds"),j5=BM(function(e,t,n){if(n=n.trim(),BM(e=>{let t=e.trim();return t==="x"||t==="X"},"isTimestampFormat")(t)&&/^\d+$/.test(n))return new Date(Number(n));let r=/^after\s+(?<ids>[\d\w- ]+)/.exec(n);if(r!==null){let e=null,t=[],n=r.groups.ids.split(" ").filter(e=>e!=="");for(let r of n){let n=hM(r);n===void 0?t.push(r):(!e||n.endTime>e.endTime)&&(e=n)}if(t.length>0&&tJ("after",t),e)return e.endTime;let i=new Date;return i.setHours(0,0,0,0),i}let i=(0,pI.default)(n,t.trim(),!0);if(i.isValid())return i.toDate();{lW.debug("Invalid date:"+n),lW.debug("With date format:"+t.trim());let e=new Date(n);if(e===void 0||isNaN(e.getTime())||e.getFullYear()<-1e4||e.getFullYear()>1e4)throw Error("Invalid date:"+n);return e}},"getStartDate"),KN=BM(function(e){let t=/^(\d+(?:\.\d+)?)([Mdhmswy]|ms)$/.exec(e.trim());return t===null?[NaN,"ms"]:[Number.parseFloat(t[1]),t[2]]},"parseDuration"),uN=BM(function(e,t,n,r=!1){n=n.trim();let i=/^until\s+(?<ids>[\d\w- ]+)/.exec(n);if(i!==null){let e=null,t=[],n=i.groups.ids.split(" ").filter(e=>e!=="");for(let r of n){let n=hM(r);n===void 0?t.push(r):(!e||n.startTime<e.startTime)&&(e=n)}if(t.length>0&&tJ("until",t),e)return e.startTime;let r=new Date;return r.setHours(0,0,0,0),r}let a=(0,pI.default)(n,t.trim(),!0);if(a.isValid())return r&&(a=a.add(1,"d")),a.toDate();let o=(0,pI.default)(e),[s,c]=KN(n);if(Number.isNaN(s))lW.warn(`Gantt: "${n}" is neither a valid date for the "${t.trim()}" date format nor a valid duration (e.g. "3d"), so it is ignored and the task gets a zero duration. Milestones need a duration too, e.g. "Milestone :milestone, m1, 2023-01-01, 0d".`);else{let e=o.add(s,c);e.isValid()&&(o=e)}return o.toDate()},"getEndDate"),rS=0,U_=BM(function(e){return e===void 0?(rS+=1,"task"+rS):e},"parseId"),Rb=BM(function(e,t){let n;n=t.substr(0,1)===":"?t.substr(1,t.length):t;let r=n.split(","),i={};Va(r,i,iu);for(let e=0;e<r.length;e++)r[e]=r[e].trim();let a="";switch(r.length){case 1:i.id=U_(),i.startTime=e.endTime,a=r[0];break;case 2:i.id=U_(),i.startTime=j5(void 0,e_,r[0]),a=r[1];break;case 3:i.id=U_(r[0]),i.startTime=j5(void 0,e_,r[1]),a=r[2]}return a&&(i.endTime=uN(i.startTime,e_,a,pt),i.manualEndTime=(0,pI.default)(a,"YYYY-MM-DD",!0).isValid(),Dc(i,e_,w_,KL)),i},"compileData"),uj=BM(function(e,t){let n;n=t.substr(0,1)===":"?t.substr(1,t.length):t;let r=n.split(","),i={};Va(r,i,iu);for(let e=0;e<r.length;e++)r[e]=r[e].trim();switch(r.length){case 1:i.id=U_(),i.startTime={type:"prevTaskEnd",id:e},i.endTime={data:r[0]};break;case 2:i.id=U_(),i.startTime={type:"getStartDate",startData:r[0]},i.endTime={data:r[1]};break;case 3:i.id=U_(r[0]),i.startTime={type:"getStartDate",startData:r[1]},i.endTime={data:r[2]}}return i},"parseData"),nN,d1,kP=[],cl={},$H=BM(function(e,t){let n={section:_o,type:_o,processed:!1,manualEndTime:!1,renderEndTime:null,raw:{data:t},task:e,classes:[]},r=uj(d1,t);n.raw.startTime=r.startTime,n.raw.endTime=r.endTime,n.id=r.id,n.prevTaskId=d1,n.active=r.active,n.done=r.done,n.crit=r.crit,n.milestone=r.milestone,n.vert=r.vert,n.vert?n.order=-1:(n.order=so,so++);let i=kP.push(n);d1=n.id,cl[n.id]=i-1},"addTask"),hM=BM(function(e){let t=cl[e];return kP[t]},"findTaskById"),Vo=BM(function(e,t){let n={section:_o,type:_o,description:e,task:e,classes:[]},r=Rb(nN,t);n.startTime=r.startTime,n.endTime=r.endTime,n.id=r.id,n.active=r.active,n.done=r.done,n.crit=r.crit,n.milestone=r.milestone,n.vert=r.vert,nN=n,sT.push(n)},"addTaskOrg"),H3=BM(function(){let e=BM(function(e){let t=kP[e],n="";switch(kP[e].raw.startTime.type){case"prevTaskEnd":t.startTime=hM(t.prevTaskId).endTime;break;case"getStartDate":n=j5(void 0,e_,kP[e].raw.startTime.startData),n&&(kP[e].startTime=n)}return kP[e].startTime&&(kP[e].endTime=uN(kP[e].startTime,e_,kP[e].raw.endTime.data,pt),kP[e].endTime&&(kP[e].processed=!0,kP[e].manualEndTime=(0,pI.default)(kP[e].raw.endTime.data,"YYYY-MM-DD",!0).isValid(),Dc(kP[e],e_,w_,KL))),kP[e].processed},"compileTask"),t=!0;for(let[n,r]of kP.entries())e(n),t&&=r.processed;return t},"compileTasks"),_Y=BM(function(e,t){let n=t;TX().securityLevel!=="loose"&&(n=(0,$o.sanitizeUrl)(t)),e.split(",").forEach(function(e){hM(e)!==void 0&&(fL(e,()=>{window.open(n,"_self")}),WZ.set(e,n))}),aB(e,"clickable")},"setLink"),aB=BM(function(e,t){e.split(",").forEach(function(e){let n=hM(e);n!==void 0&&n.classes.push(t)})},"setClass"),cT=BM(function(e,t,n){if(TX().securityLevel!=="loose"||t===void 0)return;let r=[];if(typeof n=="string"){r=n.split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/);for(let e=0;e<r.length;e++){let t=r[e].trim();t.startsWith('"')&&t.endsWith('"')&&(t=t.substr(1,t.length-2)),r[e]=t}}r.length===0&&r.push(e),hM(e)!==void 0&&fL(e,()=>{Sk.runFunc(t,...r)})},"setClickFun"),fL=BM(function(e,t){CM.push(function(){let n=k7?`${k7}-${e}`:e,r=document.querySelector(`[id="${n}"]`);r!==null&&r.addEventListener("click",function(){t()})},function(){let n=k7?`${k7}-${e}`:e,r=document.querySelector(`[id="${n}-text"]`);r!==null&&r.addEventListener("click",function(){t()})})},"pushFun"),YR={getConfig:BM(()=>TX().gantt,"getConfig"),clear:n$,setDateFormat:Rs,getDateFormat:vq,enableInclusiveEndDates:Qt,endDatesAreInclusive:Uo,enableTopAxis:oU,topAxisEnabled:o2,setAxisFormat:Zj,getAxisFormat:UY,setTickInterval:DA,getTickInterval:F2,setTodayMarker:IF,getTodayMarker:il,setAccTitle:vK,getAccTitle:eT,setDiagramTitle:QD,getDiagramTitle:mm,setDiagramId:Nn,setDisplayMode:oY,getDisplayMode:XT,setAccDescription:Ri,getAccDescription:QT,addSection:Fc,getSections:Fw,getTasks:xF,addTask:$H,findTaskById:hM,addTaskOrg:Vo,setIncludes:mi,getIncludes:ub,setExcludes:Rt,getExcludes:R5,setClickEvent:BM(function(e,t,n){e.split(",").forEach(function(e){cT(e,t,n)}),aB(e,"clickable")},"setClickEvent"),setLink:_Y,getLinks:bm,bindFunctions:BM(function(e){CM.forEach(function(t){t(e)})},"bindFunctions"),parseDuration:KN,isInvalidDate:w4,setWeekday:lT,getWeekday:TF,setWeekend:vG};function Va(e,t,n){let r=!0;for(;r;)r=!1,n.forEach(function(n){let i="^\\s*"+n+"\\s*$",a=new RegExp(i);e[0].match(a)&&(t[n]=!0,e.shift(1),r=!0)})}BM(Va,"getTaskTags"),pI.default.extend(Uh.default);var C3=BM(function(){lW.debug("Something is calling, setConf, remove the call")},"setConf"),$2={monday:Ra,tuesday:h8,wednesday:B2,thursday:uR,friday:yQ,saturday:hP,sunday:cB},kl=BM((e,t)=>{let n=[...e].map(()=>-1/0),r=[...e].sort((e,t)=>e.startTime-t.startTime||e.order-t.order),i=0;for(let e of r)for(let r=0;r<n.length;r++)if(e.startTime>=n[r]){n[r]=e.endTime,e.order=r+t,r>i&&(i=r);break}return i},"getMaxIntersections"),nK,N_=1e4,SB={parser:_l,db:YR,renderer:{setConf:C3,draw:BM(function(e,t,n,r){let i=TX().gantt;r.db.setDiagramId(t);let a=TX().securityLevel,o;a==="sandbox"&&(o=Lf("#i"+t));let s=Lf(a==="sandbox"?o.nodes()[0].contentDocument.body:"body"),c=a==="sandbox"?o.nodes()[0].contentDocument:document,l=c.getElementById(t);nK=l.parentElement.offsetWidth,nK===void 0&&(nK=1200),i.useWidth!==void 0&&(nK=i.useWidth);let u=r.db.getTasks(),d=u.filter(e=>!e.vert),f=[];for(let e of d)f.push(e.type);f=p(f);let m={},h=2*i.topPadding;if(r.db.getDisplayMode()==="compact"||i.displayMode==="compact"){let e={};for(let t of d)e[t.section]===void 0?e[t.section]=[t]:e[t.section].push(t);let t=0;for(let n of Object.keys(e)){let r=kl(e[n],t)+1;t+=r,h+=r*(i.barHeight+i.barGap),m[n]=r}}else{h+=d.length*(i.barHeight+i.barGap);for(let e of f)m[e]=d.filter(t=>t.type===e).length}l.setAttribute("viewBox","0 0 "+nK+" "+h);let g=s.select(`[id="${t}"]`),_=nF().domain([$r(u,function(e){return e.startTime}),Cy(u,function(e){return e.endTime})]).rangeRound([0,nK-i.leftPadding-i.rightPadding]);function v(e,t){let n=e.startTime,r=t.startTime,i=0;return n>r?i=1:n<r&&(i=-1),i}BM(v,"taskCompare"),u.sort(v),y(u,nK,h),M7(g,h,nK,i.useMaxWidth),g.append("text").text(r.db.getDiagramTitle()).attr("x",nK/2).attr("y",i.titleTopMargin).attr("class","titleText");function y(e,t,n){let a=i.barHeight,o=a+i.barGap,s=i.topPadding,c=i.leftPadding,l=KU().domain([0,f.length]).range(["#00B9FA","#F95002"]).interpolate(nA);b(o,s,c,t,n,e,r.db.getExcludes(),r.db.getIncludes()),x(c,s,t,n),S(e,o,s,c,a,l,t,n),C(o,s,c,a,l),w(c,s,t,n)}BM(y,"makeGantt");function S(e,n,a,o,s,c,l){e.sort((e,t)=>e.vert===t.vert?0:e.vert?1:-1);let u=e.filter(e=>!e.vert),d=[...new Set(u.map(e=>e.order))].map(e=>u.find(t=>t.order===e));g.append("g").selectAll("rect").data(d).enter().append("rect").attr("x",0).attr("y",function(e,t){return t=e.order,t*n+a-2}).attr("width",function(){return l-i.rightPadding/2}).attr("height",n).attr("class",function(e){for(let[t,n]of f.entries())if(e.type===n)return"section section"+t%i.numberSectionStyles;return"section section0"}).enter();let p=g.append("g").selectAll("rect").data(e).enter(),m=r.db.getLinks();if(p.append("rect").attr("id",function(e){return t+"-"+e.id}).attr("rx",3).attr("ry",3).attr("x",function(e){return e.milestone?_(e.startTime)+o+.5*(_(e.endTime)-_(e.startTime))-.5*s:_(e.startTime)+o}).attr("y",function(e,t){return t=e.order,e.vert?i.gridLineStartPadding:t*n+a}).attr("width",function(e){return e.milestone?s:e.vert?.08*s:_(e.renderEndTime||e.endTime)-_(e.startTime)}).attr("height",function(e){return e.vert?u.length*(i.barHeight+i.barGap)+i.barHeight*2:s}).attr("transform-origin",function(e,t){return t=e.order,(_(e.startTime)+o+.5*(_(e.endTime)-_(e.startTime))).toString()+"px "+(t*n+a+.5*s).toString()+"px"}).attr("class",function(e){let t="";e.classes.length>0&&(t=e.classes.join(" "));let n=0;for(let[t,r]of f.entries())e.type===r&&(n=t%i.numberSectionStyles);let r="";return e.active?e.crit?r+=" activeCrit":r=" active":e.done?r=e.crit?" doneCrit":" done":e.crit&&(r+=" crit"),r.length===0&&(r=" task"),e.milestone&&(r=" milestone "+r),e.vert&&(r=" vert "+r),r+=n,r+=" "+t,"task"+r}),p.append("text").attr("id",function(e){return t+"-"+e.id+"-text"}).text(function(e){return e.task}).attr("font-size",i.fontSize).attr("x",function(e){let t=_(e.startTime),n=_(e.renderEndTime||e.endTime);if(e.milestone&&(t+=.5*(_(e.endTime)-_(e.startTime))-.5*s,n=t+s),e.vert)return _(e.startTime)+o;let r=this.getBBox().width;return r>n-t?n+r+1.5*i.leftPadding>l?t+o-5:n+o+5:(n-t)/2+t+o}).attr("y",function(e,t){return e.vert?i.gridLineStartPadding+u.length*(i.barHeight+i.barGap)+60:(t=e.order,t*n+i.barHeight/2+(i.fontSize/2-2)+a)}).attr("text-height",s).attr("class",function(e){let t=_(e.startTime),n=_(e.endTime);e.milestone&&(n=t+s);let r=this.getBBox().width,a="";e.classes.length>0&&(a=e.classes.join(" "));let o=0;for(let[t,n]of f.entries())e.type===n&&(o=t%i.numberSectionStyles);let c="";return e.active&&(c=e.crit?"activeCritText"+o:"activeText"+o),e.done?c=e.crit?c+" doneCritText"+o:c+" doneText"+o:e.crit&&(c=c+" critText"+o),e.milestone&&(c+=" milestoneText"),e.vert&&(c+=" vertText"),r>n-t?n+r+1.5*i.leftPadding>l?a+" taskTextOutsideLeft taskTextOutside"+o+" "+c:a+" taskTextOutsideRight taskTextOutside"+o+" "+c+" width-"+r:a+" taskText taskText"+o+" "+c+" width-"+r}),TX().securityLevel==="sandbox"){let e;e=Lf("#i"+t);let n=e.nodes()[0].contentDocument;p.filter(function(e){return m.has(e.id)}).each(function(e){var r=n.querySelector("#"+CSS.escape(t+"-"+e.id)),i=n.querySelector("#"+CSS.escape(t+"-"+e.id+"-text"));let a=r.parentNode;var o=n.createElement("a");o.setAttribute("xlink:href",m.get(e.id)),o.setAttribute("target","_top"),a.appendChild(o),o.appendChild(r),o.appendChild(i)})}}BM(S,"drawRects");function b(e,n,a,o,s,c,l,u){if(l.length===0&&u.length===0)return;let d,f;for(let{startTime:e,endTime:t}of c)(d===void 0||e<d)&&(d=e),(f===void 0||t>f)&&(f=t);if(!d||!f)return;if((0,pI.default)(f).diff((0,pI.default)(d),"year")>5){lW.warn("The difference between the min and max time is more than 5 years. This will cause performance issues. Skipping drawing exclude days.");return}let p=r.db.getDateFormat(),m=[],h=null,v=(0,pI.default)(d);for(;v.valueOf()<=f;)r.db.isInvalidDate(v,p,l,u)?h?h.end=v:h={start:v,end:v}:h&&=(m.push(h),null),v=v.add(1,"d");g.append("g").selectAll("rect").data(m).enter().append("rect").attr("id",e=>t+"-exclude-"+e.start.format("YYYY-MM-DD")).attr("x",e=>_(e.start.startOf("day"))+a).attr("y",i.gridLineStartPadding).attr("width",e=>_(e.end.endOf("day"))-_(e.start.startOf("day"))).attr("height",s-n-i.gridLineStartPadding).attr("transform-origin",function(t,n){return(_(t.start)+a+.5*(_(t.end)-_(t.start))).toString()+"px "+(n*e+.5*s).toString()+"px"}).attr("class","exclude-range")}BM(b,"drawExcludeDays");function T(e,t,n,r){if(n<=0||e>t)return 1/0;let i=t-e,a=pI.default.duration({[r??"day"]:n}).asMilliseconds();return a<=0?1/0:Math.ceil(i/a)}BM(T,"getEstimatedTickCount");function x(e,t,n,a){let o=r.db.getDateFormat(),s=r.db.getAxisFormat(),c;c=s||(o==="D"?"%d":i.axisFormat??"%Y-%m-%d");let l=_a(_).tickSize(-a+t+i.gridLineStartPadding).tickFormat(zw(c)),u=/^([1-9]\d*)(millisecond|second|minute|hour|day|week|month)$/.exec(r.db.getTickInterval()||i.tickInterval);if(u!==null){let e=parseInt(u[1],10);if(isNaN(e)||e<=0)lW.warn(`Invalid tick interval value: "${u[1]}". Skipping custom tick interval.`);else{let t=u[2],n=r.db.getWeekday()||i.weekday,a=_.domain(),o=T(a[0],a[1],e,t);if(o>N_)lW.warn(`The tick interval "${e}${t}" would generate ${o} ticks, which exceeds the maximum allowed (${N_}). This may indicate an invalid date or time range. Skipping custom tick interval.`);else switch(t){case"millisecond":l.ticks(Jz.every(e));break;case"second":l.ticks(Zh.every(e));break;case"minute":l.ticks(MK.every(e));break;case"hour":l.ticks(Hc.every(e));break;case"day":l.ticks(b9.every(e));break;case"week":l.ticks($2[n].every(e));break;case"month":l.ticks(Op.every(e))}}}if(g.append("g").attr("class","grid").attr("transform","translate("+e+", "+(a-50)+")").call(l).selectAll("text").style("text-anchor","middle").attr("fill","#000").attr("stroke","none").attr("font-size",10).attr("dy","1em"),r.db.topAxisEnabled()||i.topAxis){let n=la(_).tickSize(-a+t+i.gridLineStartPadding).tickFormat(zw(c));if(u!==null){let e=parseInt(u[1],10);if(isNaN(e)||e<=0)lW.warn(`Invalid tick interval value: "${u[1]}". Skipping custom tick interval.`);else{let t=u[2],a=r.db.getWeekday()||i.weekday,o=_.domain();if(T(o[0],o[1],e,t)<=N_)switch(t){case"millisecond":n.ticks(Jz.every(e));break;case"second":n.ticks(Zh.every(e));break;case"minute":n.ticks(MK.every(e));break;case"hour":n.ticks(Hc.every(e));break;case"day":n.ticks(b9.every(e));break;case"week":n.ticks($2[a].every(e));break;case"month":n.ticks(Op.every(e))}}}g.append("g").attr("class","grid").attr("transform","translate("+e+", "+t+")").call(n).selectAll("text").style("text-anchor","middle").attr("fill","#000").attr("stroke","none").attr("font-size",10)}}BM(x,"makeGrid");function C(e,t){let n=0,r=Object.keys(m).map(e=>[e,m[e]]);g.append("g").selectAll("text").data(r).enter().append(function(e){let t=e[0].split(Wt.lineBreakRegex),n=-(t.length-1)/2,r=c.createElementNS("http://www.w3.org/2000/svg","text");r.setAttribute("dy",n+"em");for(let[e,n]of t.entries()){let t=c.createElementNS("http://www.w3.org/2000/svg","tspan");t.setAttribute("alignment-baseline","central"),t.setAttribute("x","10"),e>0&&t.setAttribute("dy","1em"),t.textContent=n,r.appendChild(t)}return r}).attr("x",10).attr("y",function(i,a){if(a>0)for(let o=0;o<a;o++)return n+=r[a-1][1],i[1]*e/2+n*e+t;else return i[1]*e/2+t}).attr("font-size",i.sectionFontSize).attr("class",function(e){for(let[t,n]of f.entries())if(e[0]===n)return"sectionTitle sectionTitle"+t%i.numberSectionStyles;return"sectionTitle"})}BM(C,"vertLabels");function w(e,t,n,a){let o=r.db.getTodayMarker();if(o==="off")return;let s=g.append("g").attr("class","today"),c=new Date,l=s.append("line");l.attr("x1",_(c)+e).attr("x2",_(c)+e).attr("y1",i.titleTopMargin).attr("y2",a-i.titleTopMargin).attr("class","today"),o!==""&&l.attr("style",o.replace(/,/g,";"))}BM(w,"drawToday");function p(e){let t={},n=[];for(let r=0,i=e.length;r<i;++r)Object.prototype.hasOwnProperty.call(t,e[r])||(t[e[r]]=!0,n.push(e[r]));return n}BM(p,"checkUnique")},"draw")},styles:BM(e=>`
  .mermaid-main-font {
        font-family: ${e.fontFamily};
  }

  .exclude-range {
    fill: ${e.excludeBkgColor};
  }

  .section {
    stroke: none;
    opacity: 0.2;
  }

  .section0 {
    fill: ${e.sectionBkgColor};
  }

  .section2 {
    fill: ${e.sectionBkgColor2};
  }

  .section1,
  .section3 {
    fill: ${e.altSectionBkgColor};
    opacity: 0.2;
  }

  .sectionTitle0 {
    fill: ${e.titleColor};
  }

  .sectionTitle1 {
    fill: ${e.titleColor};
  }

  .sectionTitle2 {
    fill: ${e.titleColor};
  }

  .sectionTitle3 {
    fill: ${e.titleColor};
  }

  .sectionTitle {
    text-anchor: start;
    font-family: ${e.fontFamily};
  }


  /* Grid and axis */

  .grid .tick {
    stroke: ${e.gridColor};
    opacity: 0.8;
    shape-rendering: crispEdges;
  }

  .grid .tick text {
    font-family: ${e.fontFamily};
    fill: ${e.textColor};
  }

  .grid path {
    stroke-width: 0;
  }


  /* Today line */

  .today {
    fill: none;
    stroke: ${e.todayLineColor};
    stroke-width: 2px;
  }


  /* Task styling */

  /* Default task */

  .task {
    stroke-width: 2;
  }

  .taskText {
    text-anchor: middle;
    font-family: ${e.fontFamily};
  }

  .taskTextOutsideRight {
    fill: ${e.taskTextDarkColor};
    text-anchor: start;
    font-family: ${e.fontFamily};
  }

  .taskTextOutsideLeft {
    fill: ${e.taskTextDarkColor};
    text-anchor: end;
  }


  /* Special case clickable */

  .task.clickable {
    cursor: pointer;
  }

  .taskText.clickable {
    cursor: pointer;
    fill: ${e.taskTextClickableColor} !important;
    font-weight: bold;
  }

  .taskTextOutsideLeft.clickable {
    cursor: pointer;
    fill: ${e.taskTextClickableColor} !important;
    font-weight: bold;
  }

  .taskTextOutsideRight.clickable {
    cursor: pointer;
    fill: ${e.taskTextClickableColor} !important;
    font-weight: bold;
  }


  /* Specific task settings for the sections*/

  .taskText0,
  .taskText1,
  .taskText2,
  .taskText3 {
    fill: ${e.taskTextColor};
  }

  .task0,
  .task1,
  .task2,
  .task3 {
    fill: ${e.taskBkgColor};
    stroke: ${e.taskBorderColor};
  }

  .taskTextOutside0,
  .taskTextOutside2
  {
    fill: ${e.taskTextOutsideColor};
  }

  .taskTextOutside1,
  .taskTextOutside3 {
    fill: ${e.taskTextOutsideColor};
  }


  /* Active task */

  .active0,
  .active1,
  .active2,
  .active3 {
    fill: ${e.activeTaskBkgColor};
    stroke: ${e.activeTaskBorderColor};
  }

  .activeText0,
  .activeText1,
  .activeText2,
  .activeText3 {
    fill: ${e.taskTextDarkColor} !important;
  }


  /* Completed task */

  .done0,
  .done1,
  .done2,
  .done3 {
    stroke: ${e.doneTaskBorderColor};
    fill: ${e.doneTaskBkgColor};
    stroke-width: 2;
  }

  .doneText0,
  .doneText1,
  .doneText2,
  .doneText3 {
    fill: ${e.taskTextDarkColor} !important;
  }

  /* Done task text displayed outside the bar sits against the diagram background,
     not against the done-task bar, so it must use the outside/contrast color. */
  .doneText0.taskTextOutsideLeft,
  .doneText0.taskTextOutsideRight,
  .doneText1.taskTextOutsideLeft,
  .doneText1.taskTextOutsideRight,
  .doneText2.taskTextOutsideLeft,
  .doneText2.taskTextOutsideRight,
  .doneText3.taskTextOutsideLeft,
  .doneText3.taskTextOutsideRight {
    fill: ${e.taskTextOutsideColor} !important;
  }


  /* Tasks on the critical line */

  .crit0,
  .crit1,
  .crit2,
  .crit3 {
    stroke: ${e.critBorderColor};
    fill: ${e.critBkgColor};
    stroke-width: 2;
  }

  .activeCrit0,
  .activeCrit1,
  .activeCrit2,
  .activeCrit3 {
    stroke: ${e.critBorderColor};
    fill: ${e.activeTaskBkgColor};
    stroke-width: 2;
  }

  .doneCrit0,
  .doneCrit1,
  .doneCrit2,
  .doneCrit3 {
    stroke: ${e.critBorderColor};
    fill: ${e.doneTaskBkgColor};
    stroke-width: 2;
    cursor: pointer;
    shape-rendering: crispEdges;
  }

  .milestone {
    transform: rotate(45deg) scale(0.8,0.8);
  }

  .milestoneText {
    font-style: italic;
  }
  .doneCritText0,
  .doneCritText1,
  .doneCritText2,
  .doneCritText3 {
    fill: ${e.taskTextDarkColor} !important;
  }

  /* Done-crit task text outside the bar \u2014 same reasoning as doneText above. */
  .doneCritText0.taskTextOutsideLeft,
  .doneCritText0.taskTextOutsideRight,
  .doneCritText1.taskTextOutsideLeft,
  .doneCritText1.taskTextOutsideRight,
  .doneCritText2.taskTextOutsideLeft,
  .doneCritText2.taskTextOutsideRight,
  .doneCritText3.taskTextOutsideLeft,
  .doneCritText3.taskTextOutsideRight {
    fill: ${e.taskTextOutsideColor} !important;
  }

  .vert {
    stroke: ${e.vertLineColor};
  }

  .vertText {
    font-size: 15px;
    text-anchor: middle;
    fill: ${e.vertLineColor} !important;
  }

  .activeCritText0,
  .activeCritText1,
  .activeCritText2,
  .activeCritText3 {
    fill: ${e.taskTextDarkColor} !important;
  }

  .titleText {
    text-anchor: middle;
    font-size: 18px;
    fill: ${e.titleColor||e.textColor};
    font-family: ${e.fontFamily};
  }
`,"getStyles"),...0};export{SB as diagram};