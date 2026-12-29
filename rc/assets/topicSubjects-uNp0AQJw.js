import{j as s}from"./ext-react-jsx-runtime-Cf8x2fCZ.js";import{eS as he,e0 as mt,s as vt,eQ as Ae,gn as te,a0 as bt,bJ as xt,g5 as yt,gh as St,gs as wt,gr as kt,hb as jt,gd as Ct,hf as Mt,cF as Ft,eR as q,eO as Tt,v as ue,P as nt,d4 as At,u as Nt,dW as je,eC as Et,Q as pe,ga as Rt,a as It,hi as zt}from"./provider-arc-CjX16rbd.js";import{r as f}from"./ext-react-C0MU9AHG.js";import{l as rt,D as ae,s as Lt,L as Ut}from"./ksp-enum-names-Cy1ohw2h.js";import{m as Ot,u as $t}from"./wait-ends-Ds0WRgTR.js";import"./logger-2_QM1wvD.js";import"./use-command-Cpl08gWU.js";import{j as Pt,p as Ce}from"./use-transmissions-BAuxy_wU.js";import"./provider-patches-DX-na62I.js";import{u as Dt,e as Vt}from"./websocket-transport-C9hefNB-.js";import{y as X,I as ye,ax as Bt,b6 as _t,E as Kt,w as Ne,$ as Ht,B as Gt}from"./Modal-DLbIN2NI.js";import{G as Yt,M as Ee,N as qt}from"./Notice-C0ge7nLY.js";import{N as Re,T as Se}from"./contributionsRead-CMtd9zgD.js";import"./processorPerfBudget-CP3BI1hQ.js";import{l as Ie}from"./index-BlktaoCv.js";import{j as Wt,D as Jt}from"./highContrast-C167ln27.js";import p from"./ext-styled-components-DeiMR9EC.js";import{s as Xt}from"./types-DmqHi0GO.js";import{k as ze}from"./orbital-BAwUzig4.js";import{e as Zt}from"./topic-fields-KVkrDgpI.js";const re="replay",ot="flight",Qt="title",en=[.5,1,2,5,10,50],oe=e=>({startUt:0,endUt:0,samples:[],noTimeline:e});function tn(e,t){let n=Number.POSITIVE_INFINITY,r=Number.NEGATIVE_INFINITY,o,i;for(const u of e){const h=JSON.parse(u);if(typeof h!="object"||h===null)continue;const x=h;if(x.type!=="stream-data"&&x.type!=="event")continue;const b=Number(x.meta?.validAt);if(Number.isFinite(b)){if(x.carried!==!0&&(n=Math.min(n,b),r=Math.max(r,b)),x.topic==="vessel.flight"&&x.carried!==!0&&i===void 0){const S=x.payload?.altitudeAsl;i=typeof S=="number"&&Number.isFinite(S)?S:void 0}if(x.topic==="vessel.identity"){const S=Number(x.payload?.launchUt);Number.isFinite(S)&&S>0&&(o=S)}}}if(!(r>n))return oe("Nothing recorded");const a=o===void 0||o>n?n:o,l=t&&i!==void 0&&i<=nn?rn(t,a):[];return{startUt:n,endUt:r,samples:[],frames:e,rates:en,...o===void 0||o>n?{}:{launchUt:o},...l.length>0?{runs:l}:{}}}const nn=2e3;function rn(e,t){return e.runs.map(n=>({weight:n.weight,landed:n.landed,samples:n.track.map(r=>({topic:"vessel.flight",validAt:t+r.t,payload:{latitude:r.latitude,longitude:r.longitude,altitudeAsl:r.altitude}}))}))}function on(){return he("missionHistory")}Ot(re,{start:({inputs:e,publish:t})=>{const n=e[ot],r=on();let o=!1;return n?r?(Promise.all([r.exportFlight(n),r.getFlightPrediction(n).catch(()=>null)]).then(([i,a])=>{o||t(i.frames.length===0?oe("Recording not found"):tn(i.frames,a))}).catch(()=>{o||t(oe("Recording not found"))}),()=>{o=!0}):(t(oe("No recordings on this screen")),()=>{}):(t(oe("No recording chosen")),()=>{})}});const st={recording:!1,vesselName:null,frameCount:0,saveFailure:null};let W=st;const se=new Set;function Le(){return W}function Eo(e){W={...e,saveFailure:W.saveFailure};for(const t of se)t()}function Ro(e){if(W.saveFailure!==e){W={...W,saveFailure:e};for(const t of se)t()}}function sn(e){return se.add(e),()=>{se.delete(e)}}function Io(){W=st,se.clear()}function ge(){return he("missionHistory")}function Z(e){if(!Number.isFinite(e)||e<0)return"00:00";const t=Math.floor(e/1e3),n=Math.floor(t/3600),r=Math.floor(t%3600/60),o=t%60;return n>0?`${n}:${String(r).padStart(2,"0")}:${String(o).padStart(2,"0")}`:`${String(r).padStart(2,"0")}:${String(o).padStart(2,"0")}`}function le(e){const t=e.trim();if(t==="")return null;if(!t.includes(":")){const a=Number(t);return Number.isFinite(a)&&a>=0?a*1e3:null}const n=t.split(":").map(a=>a.trim());if(n.some(a=>a===""||!/^\d+(\.\d+)?$/.test(a)))return null;const r=n.map(Number),i=r.length===2?r[0]*60+r[1]:r.length===3?r[0]*3600+r[1]*60+r[2]:null;return i===null?null:i*1e3}function an({flight:e,onChange:t}){const n=e.chapters??[],r=Math.max(0,e.lastSampleAt-e.launchedAt),[o,i]=f.useState(""),[a,l]=f.useState(""),[u,h]=f.useState(""),[x,b]=f.useState(null),[S,A]=f.useState(null),[N,y]=f.useState(""),[E,k]=f.useState(""),[I,B]=f.useState(""),[F,j]=f.useState(null);function D(m){A(m.id),y(m.label),k(Z(m.startMs)),B(Z(m.endMs)),j(null)}function L(){A(null),j(null)}async function T(){const m=ge();if(!m)return;const R=le(a),w=le(u);if(o.trim()===""){b("Label required");return}if(R===null||w===null){b("Start and end must be mm:ss");return}if(w<=R){b("End must be after start");return}b(null),await m.addChapter(e.id,{label:o.trim(),startMs:R,endMs:w}),i(""),l(""),h(""),t()}async function _(m){const R=ge();if(!R)return;const w=le(E),Y=le(I);if(N.trim()===""){j("Label required");return}if(w===null||Y===null){j("Start and end must be mm:ss");return}if(Y<=w){j("End must be after start");return}j(null),await R.updateChapter(e.id,m,{label:N.trim(),startMs:w,endMs:Y}),A(null),t()}async function $(m){const R=ge();R&&(await R.removeChapter(e.id,m),S===m&&L(),t())}return s.jsxs(ln,{children:[s.jsx(cn,{children:"Chapters"}),n.length===0?s.jsx(dn,{children:"No chapters yet. Add markers to slice the flight."}):s.jsx(un,{children:n.slice().sort((m,R)=>m.startMs-R.startMs).map(m=>{const R=S===m.id;return s.jsx(hn,{children:R?s.jsxs(s.Fragment,{children:[s.jsx(X,{type:"text",value:N,onChange:w=>y(w.target.value),"aria-label":"Chapter label"}),s.jsx(X,{type:"text",value:E,onChange:w=>k(w.target.value),"aria-label":"Chapter start (mm:ss)",placeholder:"mm:ss"}),s.jsx(X,{type:"text",value:I,onChange:w=>B(w.target.value),"aria-label":"Chapter end (mm:ss)",placeholder:"mm:ss"}),s.jsxs(Ue,{children:[s.jsx(vn,{type:"button",onClick:()=>void _(m.id),children:"Save"}),s.jsx(bn,{type:"button",onClick:L,children:"Cancel"})]})]}):s.jsxs(s.Fragment,{children:[s.jsx(fn,{title:m.label,children:m.label}),s.jsxs(pn,{children:[Z(m.startMs)," – ",Z(m.endMs)]}),s.jsxs(gn,{children:["(",Z(m.endMs-m.startMs),")"]}),s.jsxs(Ue,{children:[s.jsx(mn,{type:"button",onClick:()=>D(m),children:"edit"}),s.jsx(ye,{type:"button",onClick:()=>void $(m.id),"aria-label":`Remove chapter ${m.label}`,children:"×"})]})]})},m.id)})}),F&&s.jsx(Oe,{children:F}),s.jsxs(xn,{children:[s.jsx(X,{type:"text",placeholder:"Chapter name",value:o,onChange:m=>i(m.target.value),"aria-label":"New chapter label"}),s.jsx(X,{type:"text",placeholder:"0:00",value:a,onChange:m=>l(m.target.value),"aria-label":"New chapter start (mm:ss)"}),s.jsx(X,{type:"text",placeholder:Z(r),value:u,onChange:m=>h(m.target.value),"aria-label":"New chapter end (mm:ss)"}),s.jsx(yn,{type:"button",onClick:()=>void T(),children:"+ add"})]}),x&&s.jsx(Oe,{children:x})]})}const ln=p.div`
  padding: var(--inset-chapters-band);
  background: var(--color-surface-app);
  border-bottom: var(--border-width-hairline) solid var(--color-border-subtle);
`,cn=p.div`
  font-size: var(--font-size-caption);
  font-weight: var(--font-weight-bold);
  letter-spacing: calc(0.1em * var(--tracking-scale));
  text-transform: uppercase;
  color: var(--color-text-faint);
  margin-bottom: var(--gap-heading-hint);
`,dn=p.div`
  font-size: var(--font-size-compact);
  color: var(--color-text-faint);
  margin-bottom: var(--gap-related-comfortable);
`,un=p.div`
  display: flex;
  flex-direction: column;
  gap: var(--gap-related);
  margin-bottom: var(--gap-related-comfortable);
`,hn=p(Bt).attrs({cols:"minmax(120px, 1fr) auto auto auto",gap:"related-comfortable"})`
  font-size: var(--font-size-compact);
`,fn=p.span`
  color: var(--color-text-primary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,pn=p.span`
  font-family: var(--font-family-mono);
  color: var(--color-text-muted);
  white-space: nowrap;
`,gn=p.span`
  font-family: var(--font-family-mono);
  color: var(--color-text-faint);
  font-size: var(--font-size-compact);
  white-space: nowrap;
`,Ue=p.span`
  display: inline-flex;
  gap: var(--gap-related);
  align-items: center;
  justify-self: end;
`,mn=p.button`
  background: none;
  border: var(--border-width-hairline) solid var(--color-border-strong);
  color: var(--color-text-muted);
  cursor: pointer;
  font-size: var(--font-size-compact);
  padding: var(--inset-control);
  border-radius: var(--radius-regular);
  &:hover { color: var(--color-text-primary); border-color: var(--color-text-dim); }
`,vn=p.button`
  background: var(--color-go-status);
  border: var(--border-width-hairline) solid var(--color-go-status);
  color: var(--color-go-on-status);
  cursor: pointer;
  font-size: var(--font-size-compact);
  padding: var(--inset-control);
  border-radius: var(--radius-regular);
`,bn=p.button`
  background: none;
  border: var(--border-width-hairline) solid var(--color-border-strong);
  color: var(--color-text-muted);
  cursor: pointer;
  font-size: var(--font-size-compact);
  padding: var(--inset-control);
  border-radius: var(--radius-regular);
  &:hover { color: var(--color-text-primary); }
`,xn=p.div`
  display: grid;
  grid-template-columns: minmax(120px, 1fr) 80px 80px auto;
  gap: var(--gap-related);
  align-items: center;
  margin-top: var(--gap-actions);
`,yn=p.button`
  background: none;
  border: var(--border-width-hairline) dashed var(--color-text-faint);
  color: var(--color-text-muted);
  cursor: pointer;
  font-size: var(--font-size-compact);
  padding: var(--inset-control);
  border-radius: var(--radius-regular);
  white-space: nowrap;
  &:hover { color: var(--color-text-primary); border-color: var(--color-text-dim); }
`,Oe=p.div`
  margin-top: var(--gap-sub-readout);
  font-size: var(--font-size-compact);
  color: var(--color-tag-red-fg);
`,it=new WeakMap;function Sn(e,t){it.set(e,t)}function wn(e){return it.get(e)}const we={t:[],v:[]};function kn(e){switch(e){case Ae.LastBeforeBlackout:return"last-before-blackout";case Ae.Recorded:return"recorded";default:return null}}function jn(e){const t=[];let n=null;for(let r=0;r<e.length;r++){const o=kn(e[r].meta.staleness);if(o===null){n=null;continue}if(n!==null&&n.status===o){n.to=r;continue}n={from:r,to:r,status:o},t.push(n)}return t}const me=new WeakMap;function Cn(e){const t=me.get(e);if(t)return t;const n=e.v.map(a=>{const l=J(a);return typeof l=="number"?l:Number.NaN}),r=e.swing;if(r){const a=J(r.lo),l=J(r.hi);if(typeof a=="number"&&typeof l=="number"){const u={t:e.t,v:n,basis:e.basis,swing:{lo:a,hi:l}};return me.set(e,u),u}}const o=e.band,i=o&&o.length===n.length?{t:e.t,v:n,basis:e.basis,bandLo:n.map((a,l)=>a-o[l]),bandHi:n.map((a,l)=>a+o[l]),bandKind:"measured"}:{t:e.t,v:n,basis:e.basis};return me.set(e,i),i}function Mn(e,t){return e.length===t.length&&e.every((n,r)=>n.to===t[r].to&&n.v===t[r].v)}function Fn(e,t){return e.length===t.length&&e.every((n,r)=>n.from===t[r].from&&n.to===t[r].to&&n.status===t[r].status)}function $e(e,t){return e===void 0||t===void 0?e===t:e.length===t.length&&e.every((n,r)=>Object.is(n,t[r]))}function Tn(e,t){return e.length===t.length&&e.every((n,r)=>n.from===t[r].from&&n.to===t[r].to&&n.basis===t[r].basis&&n.bandKind===t[r].bandKind&&$e(n.bandLo,t[r].bandLo)&&$e(n.bandHi,t[r].bandHi))}function An(e,t){return e===void 0||t===void 0?e===t:e.lo.length===t.lo.length&&e.lo.every((n,r)=>Object.is(n,t.lo[r]))&&e.hi.every((n,r)=>Object.is(n,t.hi[r]))}function at(e,t){return[e?.toWire(),t?.toWire()]}function Nn(e,t,n,r,o){const i=new Map((t.sampleRange(n,r,o)??[]).map(u=>[u.validAt,JSON.stringify(u.payload)])),a=[];let l;for(const u of e){const h=i.get(u.validAt)??JSON.stringify(u.payload);h!==l&&(l=h,a.push(u))}return a}function En(e,t,n,r){const o=e[e.length-1];if(!o)return[];if(o.validAt<t&&!r)return[];const i=Math.min(t,o.validAt-n);let a=0;for(;a+1<e.length&&e[a+1].validAt<=i;)a++;return e.slice(a)}function Rn(e,t,n){const r=e[0];if(!r||r.validAt<=t)return e;const o=n(Number.NEGATIVE_INFINITY,t)?.at(-1);return o?[o,...e]:e}function In(e,t,n){return e.length>=2?e:n(Number.NEGATIVE_INFINITY,t)?.slice(-2)??e}function J(e){return e!==null&&typeof e=="object"&&"magnitude"in e?e.magnitude:e}function zo(e,t){return Me(e,t,void 0)}function Lo(e,t){const{v:n}=Me(e,t,void 0,{leadIn:!0,keepLatest:!0});return f.useMemo(()=>n.filter(r=>typeof r=="number"&&Number.isFinite(r)),[n])}function Me(e,t,n,{leadIn:r=!1,keepLatest:o=!1}={}){const i=f.useRef(we),a=f.useRef(void 0),l=e,{client:u,store:h}=mt(l),x=f.useCallback(S=>{if(!u||!h)return()=>{};const A=vt(u,h,l),N=h.spanRunTopics(l).map(k=>u.subscribe(k,()=>{})),y=h.holdWindow(l,t),E=h.subscribeFrame(S);return()=>{E(),y();for(const k of N)k();A()}},[u,h,l,t]),b=f.useCallback(()=>{if(!h)return we;const S=h.currentFrame(),A=n??S.viewUt,N=`${l}\0${r}\0${o}\0${t}\0${A}\0${h.clock.getEpoch()}\0${h.sampleStatus(l,S)}\0${h.dataRevision()}`;if(a.current===N)return i.current;const y=zn(h,l,t,A,i.current,r,o);return a.current=N,i.current=y,y},[h,l,t,n,r,o]);return f.useSyncExternalStore(x,b)}function zn(e,t,n,r,o,i,a){const l=r-n,u=e.tagsOf(t),h=i&&u.kind!=="event",x=(g,C)=>e.isProcessorTopic(t)?e.sampleProcessorRange(t,g,C):e.sampleRange(t,g,C),b=x(h?l-n:l,r),S=h?En(Rn(a?In(b??[],r,x):b??[],l,x),l,n,a):b,A=e.sampleReckonedTail(t,l,r),N=u.kind==="event"?"none":u.kind==="discrete"?"step":"linear",y=u.kind==="event"?Nn(S??[],e,u.topic,l,r):S??[];if(y.length===0&&A.length===0)return we;const E=y.map(g=>g.validAt),k=u.kind==="event"?void 0:Dt(e,t,l,r),I=y.map(g=>J(g.payload)),B=y.map(g=>g.payload),F=new Map,j=[],D=[];for(let g=0;g<y.length;g++){if(g===0)continue;if(N==="none")break;if(y[g].meta.gapSinceUt!=null){j.push(g);continue}if(Object.is(I[g],I[g-1]))continue;const C=e.gapModel(t,y[g-1],y[g]);if(C?.carried===!1){j.push(g);continue}C?.carried&&D.push({to:g,...Cn(C)})}const L=jn(y),T=[];for(const g of A){const C=E.length;E.push(g.atUt),I.push(J(g.value)),B.push(g.value);const{bandLo:P,bandHi:K}=g,[U,V]=at(P,K),d=U!==void 0&&V!==void 0?g.bandKind:void 0;F.set(C,{basis:g.basis,band:P!==void 0&&K!==void 0&&d!==void 0?{lo:P,hi:K,kind:d}:void 0});const c=T[T.length-1],v=c!==void 0&&c.basis===g.basis&&c.to===C-1&&c.bandKind===d;if(c!==void 0&&v){c.to=C,U!==void 0&&V!==void 0&&d!==void 0&&(c.bandLo?.push(U),c.bandHi?.push(V));continue}if(U!==void 0&&V!==void 0&&d!==void 0){T.push({from:C,to:C,basis:g.basis,bandLo:[U],bandHi:[V],bandKind:d});continue}T.push({from:C,to:C,basis:g.basis})}let _;if(k){const g=[],C=[];for(let P=0;P<E.length;P++){const K=P<y.length?k.get(E[P]):void 0,U=I[P],V=P<y.length&&typeof U=="number";g.push(V?Math.min(K?.lo??U,U):Number.NaN),C.push(V?Math.max(K?.hi??U,U):Number.NaN)}_={lo:g,hi:C}}const $=y.length>0?E[y.length-1]:-1,m=T.length===0&&y.length>0&&N!=="none"&&e.sampleStatus(t,e.currentFrame())==="live"&&Math.floor(r)>$,R=T.length>0?r:m?Math.floor(r):void 0,w=o,Y=w.breaks??[];if(w.t.length===E.length&&w.t.every((g,C)=>g===E[C])&&w.v.every((g,C)=>Object.is(g,I[C]))&&Y.length===j.length&&Y.every((g,C)=>g===j[C])&&Mn(w.bridges??[],D)&&Fn(w.spans??[],L)&&Tn(w.reckoned??[],T)&&An(w.spread,_)&&w.windowEndAt===R&&(w.interpolation??"linear")===N)return w;const ie={t:E,v:I,basis:"ut-seconds",breaks:j,bridges:D,spans:L,reckoned:T,..._?{spread:_}:{},interpolation:N,windowEndAt:R};return Sn(ie,{payloads:B,modelled:F}),ie}const Ln=Object.freeze({ag:"AG",asl:"ASL",eva:"EVA",lan:"LAN",lat:"latitude",lon:"longitude",met:"MET",sas:"SAS",soi:"SOI",twr:"TWR",ut:"UT"});function ee(e){const t=e.split(".").flatMap(i=>i.split(/(?=[A-Z])/)).map(i=>i.toLowerCase()).filter(i=>i.length>0).map(i=>Ln[i]??i);if(t.length===0)return e;const[n,...r]=t;return[n===n.toUpperCase()?n:n[0].toUpperCase()+n.slice(1),...r].join(" ")}function Un(e,t){const n=t.split("."),r=[];let o=[],i=!1;for(let a=0;a<n.length;a++){const l=Ct(e,n.slice(0,a+1).join("."));if(l===void 0){o.push(n[a]);continue}o.length>0&&r.push(ee(o.join("."))),o=[],r.push(l),i=!0}return i?(o.length>0&&r.push(ee(o.join("."))),r.join(" › ")):ee(t)}function On(e,t,n){return n.has(e)?!0:jt(`${e}.${t}`)?.rawTopic===e}const $n=Object.freeze({"vessel.target":"Target"});function Pn(e,t){const n=Un(e,t),r=$n[e];if(r===void 0)return n;const o=n.split(" ")[0],i=o===o.toUpperCase()?n:n[0].toLowerCase()+n.slice(1);return`${r} ${i}`}function Dn(e,t){return{key:`${e}.${t.path}`,label:Pn(e,t.path),group:e,unit:t.unit,kind:t.kind,topic:e,fieldPath:t.path,...t.enumEncoding===void 0?{}:{enumEncoding:t.enumEncoding}}}function Vn(e,t){const n=new Set(t),r=[...new Set([...St(),...e,...t])].filter(l=>!wt(l)).sort(),o=[],i=[],a=[];for(const l of r){if(kt(l)){a.push(l);continue}const u=Zt(l).filter(h=>On(l,h.path,n));if(u.length===0){i.push(l);continue}for(const h of u)o.push(Dn(l,h))}return{keys:o,undescribed:i,collections:a}}function fe(){return[...bt.map(e=>e.topic),...xt().map(e=>e.topic)]}let ve;function Fe(e,t){const n=`${e.join(",")}|${t.join(",")}|${yt()}`;if(ve?.key===n)return ve.built;const r=Vn(e,t);return ve={key:n,built:r},r}function lt(e=te(),t=fe()){return Fe(e,t).keys}function Bn(e){const t=e.kind;return t!==void 0?t==="quantity":e.unit!==void 0&&!_n.has(e.unit)}const _n=new Set(["bool","enum","flag","id","raw","text"]);function Kn(e){return e.kind==="enum"?e.enumEncoding!==void 0:e.kind==="quantity"||e.kind==="text"||e.kind==="flag"}function Uo(e,t){const n=e?.enumEncoding;return n?.by!=="ordinal"||typeof t!="number"?t:n.names[t]??t}function Oo(e=te(),t=fe()){return Fe(e,t).undescribed}function $o(e=te(),t=fe()){return Fe(e,t).collections}function Pe(){return fe().join(",")}function ct(){const e=f.useSyncExternalStore(Mt,te,te),t=f.useSyncExternalStore(Ft,Pe,Pe);return f.useMemo(()=>lt(e,t.split(",")),[e,t])}function Hn(){const e=ct();return f.useMemo(()=>e.filter(Bn),[e])}function Po(){const e=ct();return f.useMemo(()=>e.filter(Kn),[e])}const De=["var(--color-accent-fg)","var(--color-info-mark)","var(--color-warn-mark)","var(--color-tag-purple-fg)","var(--color-nogo-mark)","var(--color-info-mark)","var(--color-warn-mark)","var(--color-accent-fg)"];function Ve(){return he("missionHistory")}function Gn({missionId:e,fromUt:t,toUt:n}){const r=Hn(),[o,i]=f.useState(new Set),[a,l]=f.useState([]),[u,h]=f.useState(!1),[x,b]=f.useState(null);f.useEffect(()=>()=>{Ve()?.evictFullHistoryStore(e)},[e]);const S=f.useMemo(()=>r.map(F=>({key:F.key,label:F.label??F.key,unit:F.unit,group:qn(F.key)})),[r]);f.useEffect(()=>{const F=Ve();if(!F||o.size===0){l([]),b(null);return}let j=!1;h(!0),b(null);const D=[...o];return Promise.all(D.map(L=>F.queryRange(L,t,n,e))).then(L=>{if(j)return;const T=new Map(r.map($=>[$.key,$])),_=D.map(($,m)=>{const R=Yn(L[m],t),w=T.get($);return{id:$,label:w?.label??$,axis:"primary",color:De[m%De.length],type:"line",data:R}});l(_)}).catch(L=>{j||b(L instanceof Error?L.message:String(L))}).finally(()=>{j||h(!1)}),()=>{j=!0}},[o,e,t,n,r]);const A=Math.max(0,(n-t)*1e3),N=A>0?[0,A]:[0,6e4],y=a.some(F=>F.data.x.length>0),E=[...o].map(F=>r.find(j=>j.key===F)),k=[...new Set(E.map((F,j)=>F?.label??[...o][j]))],I=[...new Set(E.map(F=>F?.unit))],B=Wt(k.length>0&&k.length<=2?k.join(" / "):void 0,I.length===1?I[0]:void 0);return s.jsxs(Wn,{children:[s.jsxs(Jn,{children:[s.jsx(Xn,{children:"Series"}),s.jsx(Jt,{keys:S,value:o,onChange:i,placeholder:"Add a data key...",emptyHint:S.length===0?"No numeric keys in the current schema":"No matches"})]}),x&&s.jsxs(er,{role:"alert",children:["Failed to load samples: ",x]}),o.size===0?s.jsx(Be,{children:"Pick one or more numeric telemetry keys above to plot them."}):s.jsxs(Zn,{children:[u&&s.jsx(Qn,{children:"Loading..."}),!u&&!y&&s.jsx(Be,{children:"No recorded samples for the selected keys."}),y&&s.jsx(Yt,{chrome:"bare",series:a,xDomain:N,xAxisLabel:"Mission time",yAxisLabel:B,height:260})]})]})}function Yn(e,t){const n=[],r=[];for(let o=0;o<e.t.length;o++){const i=J(e.v[o]);typeof i!="number"||!Number.isFinite(i)||(n.push((e.t[o]-t)*1e3),r.push(i))}return{x:n,y:r}}function qn(e){switch(e.split(".")[0]){case"v":return"Vessel";case"o":return"Orbit";case"t":return"Time";case"r":return"Resources";case"dv":return"ΔV";case"n":return"Navigation";case"f":return"Flight controls";case"tar":return"Target";case"dock":return"Docking";case"comm":return"CommNet";case"therm":return"Thermal";case"land":return"Landing";case"b":return"Bodies";case"s":return"Sensors";case"a":return"API / meta";default:return"Other"}}const Wn=p.div`
  display: flex;
  flex-direction: column;
  gap: var(--gap-related);
  padding: var(--inset-surface);
  background: var(--color-surface-panel);
  border-top: var(--border-width-hairline) solid var(--color-surface-raised);
`,Jn=p.div`
  display: flex;
  flex-direction: column;
  gap: var(--gap-related);
`,Xn=p.span`
  font-size: var(--font-size-caption);
  letter-spacing: calc(0.12em * var(--tracking-scale));
  text-transform: uppercase;
  color: var(--color-text-dim);
`,Zn=p.div`
  position: relative;
  min-height: 260px;
`,Be=p.div`
  font-size: var(--font-size-compact);
  color: var(--color-text-faint);
  padding: var(--inset-chart-empty);
  text-align: center;
`,Qn=p.div`
  position: absolute;
  top: var(--offset-corner);
  right: var(--offset-corner);
  font-size: var(--font-size-compact);
  color: var(--color-text-muted);
  background: rgba(0, 0, 0, 0.6);
  padding: var(--inset-chip);
  border-radius: var(--radius-regular);
  /* Local sibling ordering inside ChartWrap only: this badge just has to sit
     over the chart canvas beside it. The absolute number is meaningless
     outside that context, so it stays off the app-global z ladder. */
  z-index: 2;
`,er=p.div`
  font-size: var(--font-size-compact);
  color: var(--color-nogo-text);
  background: var(--color-tag-dark-brown-bg);
  border: var(--border-width-hairline) solid var(--color-nogo-muted);
  padding: var(--inset-surface);
  border-radius: var(--radius-regular);
`;function tr(e,t,n=[]){return t.filter(r=>dt(e,r.validAt)?r.recordedAt===void 0?!0:(nr(n,r.validAt,r.recordedAt)??e)===e:!1)}function dt(e,t){const{firstValidUt:n,lastValidUt:r}=e;return n===void 0||r===void 0?!1:t>=n&&t<=r}function nr(e,t,n){let r;for(const o of e)!dt(o,t)||o.launchedAt>n||(r===void 0||o.launchedAt>r.launchedAt)&&(r=o);return r}function _e(e,t){t.firstValidUt!==void 0&&(e.firstValidUt=Math.min(e.firstValidUt??t.firstValidUt,t.firstValidUt)),t.lastValidUt!==void 0&&(e.lastValidUt=Math.max(e.lastValidUt??t.lastValidUt,t.lastValidUt))}function rr(e,t){const n=[],r=new Map;for(const o of e){const i=o.lastSampleAt-o.launchedAt,a=o.endReason===void 0&&o.outcome===void 0&&t.has(o.vesselName),l=a?r.get(o.vesselName):void 0;if(l){l.ids.push(o.id),l.launchedAt=Math.min(l.launchedAt,o.launchedAt),l.durationMs+=i,l.sampleCount+=o.sampleCount,_e(l,o);continue}const u={flight:o,ids:[o.id],stillFlying:a,launchedAt:o.launchedAt,durationMs:i,sampleCount:o.sampleCount};_e(u,o),n.push(u),a&&r.set(o.vesselName,u)}return n}function or(e){return new Date(e).toLocaleString()}function sr(e,t){return Se(ue("s",(t-e)/1e3))}const ir={[q.Recovered]:"Recovered",[q.Crashed]:"Crashed",[q.Reverted]:"Reverted",[q.Destroyed]:"Destroyed",[q.Terminated]:"Terminated",[q.Docked]:"Docked"};function ar(e,t){if(e===void 0)return"Not known";const n=ir[e]??"Not known";return e===q.Docked&&t?`${n} with ${t}`:n}function lr(e){const t=[e.fundsEarned===null?null:`+${Se(ue("funds",e.fundsEarned),{decimals:0})}`,e.scienceEarned===null?null:`+${Se(ue("science",e.scienceEarned),{decimals:1})}`].filter(n=>n!==null);return[`Recovered ${e.recoveryLocation}`,e.recoveryFactor,t.length>0?t.join(" · "):"no funds or science awarded"].filter(n=>n!=="").join(" · ")}function H(){return he("missionHistory")}function Ke(e){const t=(e.vesselName||"flight").replace(/[^a-z0-9._-]+/gi,"_").toLowerCase(),n=new Date(e.launchedAt).toISOString().replace(/[:.]/g,"-").replace(/Z$/,"");return`${t}-${n}.fixture.json`}function He(e,t){const n=new Blob([JSON.stringify(e,null,2)],{type:"application/json"}),r=URL.createObjectURL(n),o=document.createElement("a");o.href=r,o.download=t,document.body.appendChild(o),o.click(),o.remove(),URL.revokeObjectURL(r)}function Do({screen:e="main",missionHistoryEnabled:t=!0,recordAllTopics:n=!1}={}){const r=e==="main",o=Pt(),[i,a]=f.useState([]),[l,u]=f.useState([]),[h,x]=f.useState(null),[b,S]=f.useState(!1),[A,N]=f.useState(!1),[y,E]=f.useState(null),[k,I]=f.useState(()=>new Set),[B,F]=f.useState(()=>rt()),j=Ce("trackingStation.catalog"),D=f.useMemo(()=>{const d=j.state==="observed"||j.state==="held"?j.value:void 0;return new Set((d?.entries??[]).filter(c=>c.contact!==Tt.Gone).map(c=>c.name))},[j]),L=f.useMemo(()=>rr(i,D),[i,D]),T=f.useCallback(async()=>{const d=H();if(!d)return;let c;try{c=await d.listFlights()}catch(v){console.warn("FlightsManager: failed to load flights",v);return}if(a(c.sort((v,z)=>z.launchedAt-v.launchedAt)),typeof d.listContractFinishes=="function"){try{u(await d.listContractFinishes())}catch(v){console.warn("FlightsManager: failed to load contract finishes",v)}I(v=>{const z=new Set;for(const M of c)v.has(M.id)&&z.add(M.id);return z.size===v.size?v:z})}},[]);f.useEffect(()=>{T()},[T]),f.useEffect(()=>{const d=H();if(typeof d?.onFlightListChange=="function")return d.onFlightListChange(()=>{T()})},[T]);const _=async d=>{const c=H();if(c){for(const v of d)await c.deleteFlight(v);x(null),await T()}},$=async d=>{const c=H();if(!c)return;const v=await c.exportFlight(d.id);He(v,Ke(d))},m=_t[$t().find(d=>d.id===re)?.tone??"info"],R=d=>{o.setInput(re,ot,d.id),o.setInput(re,Qt,d.vesselName||""),o.enter(re)},w=async()=>{const d=H();d&&(await d.clearAllFlights(),S(!1),await T())},Y=d=>{I(c=>{const v=new Set(c),z=d.every(M=>v.has(M));for(const M of d)z?v.delete(M):v.add(M);return v})},Te=()=>{I(d=>d.size===i.length?new Set:new Set(i.map(c=>c.id)))},ie=async()=>{const d=H();if(!d)return;const c=Array.from(k);for(const v of c)await d.deleteFlight(v);N(!1),await T()},g=async d=>{const c=H();c&&(await c.setFlightStarred(d.id,!d.starred),await T())},C=async d=>{const c=H(),v=d?ae:0;Lt(v),F(v),d&&c&&(await c.pruneFlightsKeepLatest({keepCount:v}),await T())},P=async()=>{const d=H();if(!d)return;const c=Array.from(k),v=new Map(i.map(z=>[z.id,z]));for(const z of c){const M=v.get(z);if(!M)continue;const gt=await d.exportFlight(z);He(gt,Ke(M))}},K=i.length>0&&k.size===i.length,U=k.size>0&&k.size<i.length,V=(()=>{const d=[...i].sort((z,M)=>M.launchedAt-z.launchedAt);let c=0,v=0;for(const z of d)z.starred||(c+=1,c>ae&&(v+=1));return v})();return s.jsxs(dr,{children:[r&&s.jsx(cr,{missionHistoryEnabled:t,recordAllTopics:n}),i.length===0?s.jsx(Kt,{children:"No flight history recorded yet"}):s.jsxs(s.Fragment,{children:[s.jsxs(mr,{children:[s.jsx("thead",{children:s.jsxs("tr",{children:[s.jsx(kr,{children:s.jsx(xe,{ref:d=>{d&&(d.indeterminate=U)},checked:K,onChange:Te,"aria-label":K?"Clear selection":"Select all flights"})}),s.jsxs(jr,{children:[s.jsx(Ne,{size:12,fill:"currentColor","aria-hidden":"true"}),s.jsx(Ge,{children:"Kept (exempt from auto-delete)"})]}),s.jsx(Q,{children:"Vessel"}),s.jsx(Q,{children:"Launched"}),s.jsx(Q,{title:"Game time, not time at the desk",children:"Duration"}),s.jsx(Q,{children:"Samples"}),s.jsx(Q,{children:"Ended"}),s.jsx(Q,{children:s.jsx(Ge,{children:"Actions"})})]})}),s.jsx("tbody",{children:L.map(d=>{const c=d.flight,v=y===c.id,z=d.ids.every(M=>k.has(M));return s.jsxs(f.Fragment,{children:[s.jsxs(We,{$current:!1,children:[s.jsx(G,{children:s.jsx(xe,{checked:z,onChange:()=>Y(d.ids),"aria-label":`Select flight ${c.vesselName||c.id}`})}),s.jsx(G,{children:s.jsx(ye,{type:"button",pressed:!!c.starred,onClick:()=>void g(c),"aria-label":c.starred?`Unstar ${c.vesselName||"flight"}`:`Star ${c.vesselName||"flight"} (keep from auto-delete)`,title:c.starred?"Kept from auto-delete":"Keep from auto-delete",children:s.jsx(Ne,{size:"var(--icon-size-control)",fill:c.starred?"currentColor":"none"})})}),s.jsxs(G,{children:[c.vesselName||Re,c.tags?.map(M=>s.jsx(Ht,{label:M.label,name:!0},M.id)),c.launchName&&s.jsxs(xr,{children:["launched as ",c.launchName]}),c.evaKerbals&&c.evaKerbals.length>0&&s.jsxs(vr,{children:["EVA: ",c.evaKerbals.join(", ")]}),tr(d,l,L).map(M=>s.jsxs(br,{children:[s.jsx(Gt,{size:"sm",tone:M.outcome==="Completed"?"go":"nogo",children:M.outcome==="Completed"?"completed":"failed"}),s.jsx("span",{children:M.title??Re}),s.jsx(Je,{children:s.jsx(Ee,{value:M.validAt,context:{frame:"scet"}})}),s.jsx(Je,{children:s.jsx(Ee,{value:M.deliveredAt,context:{frame:"received"}})})]},`${M.id}:${M.outcome}`)),c.outcome?.kind==="recovered"&&s.jsx(Xe,{$tone:"go",title:lr(c.outcome),children:"recovered"}),c.outcome?.kind==="crashed"&&s.jsx(Xe,{$tone:"nogo",title:`Crashed at ${c.outcome.body} (${c.outcome.situation}) · ${c.outcome.partsLostCount} part(s) lost${c.outcome.kerbalsKilled.length>0?` · KIA: ${c.outcome.kerbalsKilled.join(", ")}`:""}`,children:"crashed"})]}),s.jsx(G,{children:or(d.launchedAt)}),s.jsx(G,{children:sr(0,d.durationMs)}),s.jsx(G,{children:d.sampleCount.toLocaleString()}),s.jsx(G,{children:d.stillFlying?"Still flying":ar(c.endReason,c.joinedVesselName)}),s.jsx(G,{children:s.jsxs(ur,{children:[s.jsx(hr,{type:"button",$open:v,onClick:()=>E(v?null:c.id),"aria-label":v?"Close graph":"Graph this flight","aria-expanded":v,children:v?"− graph":"＋ graph"}),s.jsx(fr,{type:"button",$colour:m,onClick:()=>R(c),"aria-label":`Replay ${c.vesselName||"flight"}`,title:"Replay this mission in the dashboard",children:"▶ replay"}),s.jsx(Ye,{type:"button",onClick:()=>void $(c),"aria-label":`Download fixture for ${c.vesselName||"flight"}`,title:"Download as replay fixture (.json)",children:"↓ fixture"}),h===c.id?s.jsxs(be,{children:[s.jsx(ce,{onClick:()=>void _(d.ids),children:"Delete"}),s.jsx(de,{onClick:()=>x(null),children:"Cancel"})]}):s.jsx(ye,{onClick:()=>x(c.id),children:"×"})]})})]}),v&&s.jsx(We,{$current:!1,children:s.jsxs(G,{colSpan:8,style:{padding:0},children:[s.jsx(an,{flight:c,onChange:()=>void T()}),s.jsx(Gn,{missionId:c.id,fromUt:c.firstValidUt??c.firstFrameUt??0,toUt:c.lastValidUt??c.lastFrameUt??0})]})})]},c.id)})})]}),s.jsxs(yr,{children:[s.jsx(Sr,{children:k.size>0&&(A?s.jsxs(be,{children:[s.jsxs("span",{style:{fontSize:"var(--font-size-compact)",color:"var(--color-text-muted)"},children:["Delete ",k.size," selected flight",k.size===1?"":"s","?"]}),s.jsx(ce,{onClick:()=>void ie(),children:"Delete"}),s.jsx(de,{onClick:()=>N(!1),children:"Cancel"})]}):s.jsxs(s.Fragment,{children:[s.jsxs(wr,{children:[k.size," selected"]}),s.jsx(Ye,{type:"button",onClick:()=>void P(),title:"Download fixtures for the selected flights",children:"↓ download"}),s.jsx(ce,{onClick:()=>N(!0),children:"Delete"}),s.jsx(de,{onClick:()=>I(new Set),children:"Clear"})]}))}),s.jsxs(Cr,{children:[s.jsxs(Mr,{title:`Keep the ${ae} most recently launched flights and silently delete the rest. Starred flights are exempt and don't count toward the cap. Runs at app startup and immediately when toggled on.`,children:[s.jsx(xe,{checked:B>0,onChange:d=>void C(d.target.checked)}),s.jsxs("span",{children:["Keep latest ",ae,B===0&&V>0&&s.jsxs(Fr,{children:[" ","(",V," would be deleted)"]})]})]}),b?s.jsxs(be,{children:[s.jsx("span",{style:{fontSize:"var(--font-size-compact)",color:"var(--color-text-muted)"},children:"Delete all flight history?"}),s.jsx(ce,{onClick:()=>void w(),children:"Clear all"}),s.jsx(de,{onClick:()=>S(!1),children:"Cancel"})]}):s.jsx(Tr,{onClick:()=>S(!0),children:"Clear all"})]})]})]})]})}function cr({missionHistoryEnabled:e,recordAllTopics:t}){const n=f.useSyncExternalStore(sn,Le,Le);return s.jsxs(pr,{children:[n.saveFailure&&s.jsxs(qt,{tone:"nogo",title:"Flight not saved",children:[n.saveFailure.vesselName,": ",n.saveFailure.cause]}),e?n.recording?s.jsxs(gr,{children:["● recording ",n.vesselName??"flight"," (",n.frameCount.toLocaleString()," frames)",t?" · all topics":""]}):s.jsx(qe,{children:"Auto-record armed: capture starts the moment a flight begins."}):s.jsx(qe,{children:"Mission history is off, enable it in Settings to auto-record."})]})}const Ge=p.span`
  position: absolute;
  /* The 1px box and its cancelling -1px margin are the visually-hidden
     clip-rect idiom, not spacing: the margin exists to pull the 1px box out
     of flow so the node cannot be scrolled to. They move together or not at
     all, so they stay off the spacing ladder. */
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
`,dr=p.div`
  display: flex;
  flex-direction: column;
  min-width: min(500px, 100%);
  /* Graph panels expand in-place, so let the whole thing scroll rather than
     clipping the chart. Horizontal scroll catches narrow viewports where the
     row-action button cluster won't fit even in the wide flight modal. */
  max-height: 80vh;
  max-height: 80dvh;
  overflow: auto;
`,ur=p.div`
  display: inline-flex;
  align-items: center;
  gap: var(--gap-related);
`,hr=p.button`
  background: ${({$open:e})=>e?"var(--color-go-status)":"none"};
  border: var(--border-width-hairline) solid ${({$open:e})=>e?"var(--color-go-status)":"var(--color-border-strong)"};
  color: ${({$open:e})=>e?"var(--color-go-text)":"var(--color-text-muted)"};
  cursor: pointer;
  font-size: var(--font-size-compact);
  padding: var(--inset-control);
  border-radius: var(--radius-regular);
  letter-spacing: calc(0.06em * var(--tracking-scale));

  @media (hover: hover) {
    &:hover {
      border-color: var(--color-go-status);
      color: var(--color-go-on-status);
    }
  }
`,Ye=p.button`
  background: none;
  border: var(--border-width-hairline) solid var(--color-border-strong);
  color: var(--color-text-muted);
  cursor: pointer;
  font-size: var(--font-size-compact);
  padding: var(--inset-control);
  border-radius: var(--radius-regular);
  letter-spacing: calc(0.06em * var(--tracking-scale));

  @media (hover: hover) {
    &:hover {
      border-color: var(--color-tag-blue-fg);
      color: var(--color-tag-blue-fg);
    }
  }
`,fr=p.button`
  background: none;
  border: var(--border-width-hairline) solid var(--color-border-strong);
  color: var(--color-text-muted);
  cursor: pointer;
  font-size: var(--font-size-compact);
  padding: var(--inset-control);
  border-radius: var(--radius-regular);
  letter-spacing: calc(0.06em * var(--tracking-scale));

  @media (hover: hover) {
    &:hover {
      border-color: ${({$colour:e})=>e};
      color: ${({$colour:e})=>e};
    }
  }
`,pr=p.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: var(--gap-section);
  padding-bottom: var(--inset-toolbar-bottom);
  margin-bottom: var(--gap-toolbar);
  border-bottom: var(--border-width-hairline) solid var(--color-border-subtle);
`,qe=p.span`
  font-size: var(--font-size-compact);
  color: var(--color-text-faint);
`,gr=p.span`
  display: inline-flex;
  align-items: center;
  gap: var(--gap-related);
  background: var(--color-nogo-status);
  border: var(--border-width-hairline) solid var(--color-nogo-mark);
  color: var(--color-nogo-on-status);
  font-size: var(--font-size-compact);
  padding: var(--inset-chip);
  border-radius: var(--radius-regular);
  letter-spacing: calc(0.06em * var(--tracking-scale));
`,mr=p.table`
  border-collapse: collapse;
  width: 100%;
  overflow-y: auto;
  font-size: var(--font-size-compact);
`,Q=p.th`
  text-align: left;
  padding: var(--inset-surface);
  font-size: var(--font-size-caption);
  font-weight: var(--font-weight-bold);
  letter-spacing: calc(0.1em * var(--tracking-scale));
  text-transform: uppercase;
  color: var(--color-text-faint);
  border-bottom: var(--border-width-hairline) solid var(--color-border-subtle);
`,We=p.tr`
  background: ${({$current:e})=>e?"var(--color-go-status)":"transparent"};
  &:hover { background: var(--color-surface-raised); }
`,G=p.td`
  /* 7px is computed, not chosen: it is the 6px vertical half of the surface
     inset Th carries, plus the 1px that makes a body row taller than the
     header row. It tracks Th, not the spacing grid. */
  padding: 7px var(--gutter-table-cell);
  color: var(--color-text-primary);
  border-bottom: var(--border-width-hairline) solid var(--color-surface-raised);
  white-space: nowrap;
`,vr=p.span`
  display: block;
  font-size: var(--font-size-caption);
  color: var(--color-text-muted);
`,br=p.span`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0 var(--gap-trailing-mark);
  font-size: var(--font-size-caption);
  color: var(--color-text-muted);
`,Je=p.span`
  white-space: nowrap;
`,xr=p.span`
  display: block;
  font-size: var(--font-size-caption);
  color: var(--color-text-muted);
`,Xe=p.span`
  display: inline-block;
  margin-left: var(--gap-trailing-mark);
  font-size: var(--font-size-caption);
  padding: var(--inset-chip);
  /* A stadium, not a corner: the badge renders about 17px tall (11px x 1.2
     plus 1px padding and 1px border each side), so 8px was already at half
     the height. --radius-pill clamps to the same shape and keeps it there
     when the chip inset above widens the badge. The --radius-floating that 8px
     maps to by value would visibly square these GO/NO-GO pills. */
  border-radius: var(--radius-pill);
  text-transform: uppercase;
  letter-spacing: calc(0.05em * var(--tracking-scale));
  cursor: help;
  background: ${e=>e.$tone==="go"?"var(--color-go-status)":"var(--color-nogo-mark)"};
  border: var(--border-width-hairline) solid
    ${e=>e.$tone==="go"?"var(--color-go-status)":"var(--color-nogo-mark)"};
  color: ${e=>e.$tone==="go"?"var(--color-go-text)":"var(--color-nogo-text)"};
`,be=p.div`
  display: flex;
  align-items: center;
  gap: var(--gap-related);
`,ce=p.button`
  background: var(--color-tag-dark-brown-bg);
  border: var(--border-width-hairline) solid var(--color-nogo-muted);
  color: var(--color-tag-red-fg);
  cursor: pointer;
  font-size: var(--font-size-compact);
  padding: var(--inset-control);
  border-radius: var(--radius-regular);
  &:hover { background: var(--color-nogo-muted); }
`,de=p.button`
  background: none;
  border: var(--border-width-hairline) solid var(--color-border-strong);
  color: var(--color-text-muted);
  cursor: pointer;
  font-size: var(--font-size-compact);
  padding: var(--inset-control);
  border-radius: var(--radius-regular);
  &:hover { color: var(--color-text-primary); }
`,yr=p.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--gap-section);
  padding: var(--inset-table-footer);
  border-top: var(--border-width-hairline) solid var(--color-border-subtle);
`,Sr=p.div`
  display: flex;
  align-items: center;
  gap: var(--gap-related);
  min-height: 24px;
`,wr=p.span`
  font-size: var(--font-size-caption);
  color: var(--color-text-muted);
  letter-spacing: calc(0.06em * var(--tracking-scale));
  text-transform: uppercase;
`,kr=p.th`
  width: 28px;
  padding: var(--inset-surface);
  border-bottom: var(--border-width-hairline) solid var(--color-border-subtle);
`,xe=p.input.attrs({type:"checkbox"})`
  cursor: pointer;
  margin: 0;
`,jr=p.th`
  width: 24px;
  /* The one cell that cannot take --inset-surface beside Th and ThCheckbox: a
     24px column carrying a star glyph needs more vertical than horizontal. At
     (6,8) the content box is 8px and the glyph clips. */
  padding: var(--inset-table-narrow-header);
  font-size: var(--font-size-compact);
  color: var(--color-text-faint);
  border-bottom: var(--border-width-hairline) solid var(--color-border-subtle);
  text-align: center;
`,Cr=p.div`
  display: flex;
  align-items: center;
  gap: var(--gap-section);
`,Mr=p.label`
  display: inline-flex;
  align-items: center;
  gap: var(--gap-related);
  font-size: var(--font-size-compact);
  color: var(--color-text-muted);
  cursor: pointer;
  user-select: none;
`,Fr=p.span`
  color: var(--color-nogo-muted);
`,Tr=p.button`
  background: none;
  border: var(--border-width-hairline) solid var(--color-border-strong);
  color: var(--color-text-dim);
  cursor: pointer;
  font-size: var(--font-size-compact);
  padding: var(--inset-control);
  border-radius: var(--radius-regular);
  &:hover { color: var(--color-tag-red-fg); border-color: var(--color-nogo-muted); }
`;function Ar(){return typeof crypto<"u"&&crypto.randomUUID?crypto.randomUUID():`mission-${Date.now()}-${Math.random().toString(36).slice(2,8)}`}function Nr(e){const t={arrived:0};for(const n of e){const r=JSON.parse(n);if(typeof r!="object"||r===null){t.arrived+=1;continue}if(Reflect.get(r,"carried")===!0)continue;t.arrived+=1;const o=Reflect.get(r,"meta");if(typeof o!="object"||o===null)continue;const i=Reflect.get(o,"deliveredAt");if(typeof i!="number")continue;t.firstDeliveredAt=Math.min(t.firstDeliveredAt??i,i),t.lastDeliveredAt=Math.max(t.lastDeliveredAt??i,i);const a=Reflect.get(o,"validAt");typeof a=="number"&&(t.firstValidAt=Math.min(t.firstValidAt??a,a),t.lastValidAt=Math.max(t.lastValidAt??a,a))}return t}function Vo(e){const{fixture:t}=e;if(t.frames.length===0)return null;const n=t.span??Nr(t.frames);if(n.arrived===0)return null;const r=n.firstDeliveredAt??0,o=Math.max(0,n.lastDeliveredAt??0),{firstValidAt:i,lastValidAt:a}=n;return{meta:{id:e.id??Ar(),...e.flightId===void 0?{}:{flightId:e.flightId},vesselName:e.vesselName||"Unnamed vessel",...e.launchName&&e.launchName!==e.vesselName?{launchName:e.launchName}:{},launchedAt:e.launchedAt,firstFrameUt:r,lastFrameUt:o,...i!==void 0&&a!==void 0?{firstValidUt:i,lastValidUt:a}:{},frameCount:t.frames.length,...e.endReason===void 0?{}:{endReason:e.endReason},...e.evaKerbals?.length?{evaKerbals:[...e.evaKerbals]}:{},...e.joinedVesselId===void 0?{}:{joinedVesselId:e.joinedVesselId},...e.joinedVesselName===void 0?{}:{joinedVesselName:e.joinedVesselName},...e.tags?.length?{tags:e.tags.map(u=>({...u}))}:{}},fixture:t}}const Bo=16*1024*1024,_o=60;function Er(e,t){const n=[e.firstValidUt,t.firstValidUt].filter(o=>o!==void 0),r=[e.lastValidUt,t.lastValidUt].filter(o=>o!==void 0);return{...e,vesselName:t.vesselName,launchName:t.launchName,firstFrameUt:Math.min(e.firstFrameUt,t.firstFrameUt),lastFrameUt:Math.max(e.lastFrameUt,t.lastFrameUt),...n.length===0?{}:{firstValidUt:Math.min(...n)},...r.length===0?{}:{lastValidUt:Math.max(...r)},frameCount:e.frameCount+t.frameCount,...t.endReason===void 0?{}:{endReason:t.endReason},...t.evaKerbals===void 0?{}:{evaKerbals:t.evaKerbals},...t.joinedVesselId===void 0?{}:{joinedVesselId:t.joinedVesselId},...t.joinedVesselName===void 0?{}:{joinedVesselName:t.joinedVesselName},...t.tags===void 0?{}:{tags:t.tags}}}const Rr=new nt({name:"MissionHistorySource full-history rebuilds/min",threshold:20,windowMs:6e4,unit:"rebuilds"});class Ko{constructor(t){this.missionStore=t}id="missionHistory";name="Mission History";status="connected";flightListSubscribers=new Ut;historyCache=new Map;changesInOrder=new Map;continuations=new Map;async settled(){this.changesInOrder.size!==0&&await Promise.all([...this.changesInOrder.values()])}async connect(){await this.pruneToKeepCount()}disconnect(){}schema(){return lt()}subscribe(t,n){return()=>{}}onStatusChange(t){return()=>{}}configSchema(){return[]}configure(t){}getConfig(){return{}}async queryRange(t,n,r,o){if(!o)return{t:[],v:[]};const i=At(t);if(!i)return{t:[],v:[]};const a=await this.getFullHistoryStore(o);if(!a)return{t:[],v:[]};const l=a.isProcessorTopic(i)?a.sampleProcessorRange(i,n,r):a.sampleRange(i,n,r);return l?{t:l.map(u=>u.validAt),v:l.map(u=>u.payload)}:{t:[],v:[]}}async listFlights(){return this.changesInOrder.size>0&&await this.settled(),(await this.missionStore.listMissions()).map(ne)}async findMissionForFlight(t){return await this.settled(),(await this.missionStore.listMissions()).find(r=>r.flightId===t)??null}async getFlight(t){const n=await this.missionStore.getMissionMeta(t);return n?ne(n):null}async saveMission(t){await this.missionStore.saveMission(t),this.flightListSubscribers.fire(),await this.pruneToKeepCount(t.meta.id)}async saveContractFinish(t){await this.missionStore.saveContractFinish(t),this.flightListSubscribers.fire()}listContractFinishes(){return this.missionStore.listContractFinishes()}async saveMissionPart(t,n,r){let o=t.id;await this.inOrder(t.id,async()=>{const i=await this.continuationOf(t);if(i){o=i.into.id,await this.missionStore.saveMissionPart(Er(i.into,t),i.firstPart+n,r);return}await this.missionStore.saveMissionPart(t,n,r)}),this.historyCache.delete(o),this.flightListSubscribers.fire(),await this.pruneToKeepCount(o)}async continuationOf(t){if(this.continuations.has(t.id))return this.continuations.get(t.id)??null;const n=t.flightId===void 0?void 0:(await this.missionStore.listMissions()).find(o=>o.flightId===t.flightId&&o.id!==t.id),r=n?{into:n,firstPart:n.partCount??1}:null;return this.continuations.set(t.id,r),r}async pruneToKeepCount(t){const n=rt();if(!(n<=0))try{await this.pruneFlightsKeepLatest({keepCount:n,keepId:t})}catch(r){Ie.warn("[MissionHistorySource] keep latest could not prune",{err:String(r)})}}async exportFlight(t){return(await this.missionStore.getMissionFixture(t))?.fixture??{frames:[]}}async saveFlightPrediction(t,n){await this.missionStore.saveMissionPrediction(t,n)}async getFlightPrediction(t){return this.missionStore.getMissionPrediction(t)}async deleteFlight(t){await this.missionStore.deleteMission(t),this.historyCache.delete(t),this.flightListSubscribers.fire()}async clearAllFlights(){await this.missionStore.clearAllMissions(),this.historyCache.clear(),this.flightListSubscribers.fire()}async setFlightStarred(t,n){const r=await this.missionStore.getMissionMeta(t);!r||!!r.starred===n||(await this.missionStore.updateMissionMeta(t,{starred:n}),this.flightListSubscribers.fire())}async setFlightEndReason(t,n,r,o){await this.inOrder(t,async()=>{const i=this.continuations.get(t)?.into.id??t,a=await this.missionStore.getMissionMeta(i);if(!a){Ie.warn("[MissionHistorySource] end reason for a mission not stored",{id:t});return}a.endReason===void 0&&(await this.missionStore.updateMissionMeta(i,{endReason:n,...o===void 0?{}:{joinedVesselId:o},...r===void 0?{}:{joinedVesselName:r}}),this.flightListSubscribers.fire())})}inOrder(t,n){const r=this.changesInOrder.get(t),o=r?r.then(n,n):n(),i=o.catch(()=>{});return this.changesInOrder.set(t,i),i.then(()=>{this.changesInOrder.get(t)===i&&this.changesInOrder.delete(t)}),o}async reopenFlight(t){await this.missionStore.updateMissionMeta(this.continuations.get(t)?.into.id??t,{endReason:void 0,joinedVesselId:void 0,joinedVesselName:void 0}),this.flightListSubscribers.fire()}async addChapter(t,n){const r=await this.missionStore.getMissionMeta(t);if(!r)return null;const i={id:n.id??(typeof crypto<"u"&&crypto.randomUUID?crypto.randomUUID():`ch-${Date.now()}-${Math.random().toString(36).slice(2,8)}`),label:n.label,startMs:n.startMs,endMs:n.endMs},a=[...r.chapters??[],i];return await this.missionStore.updateMissionMeta(t,{chapters:a}),this.flightListSubscribers.fire(),ne({...r,chapters:a})}async updateChapter(t,n,r){const o=await this.missionStore.getMissionMeta(t);if(!o)return null;const i=(o.chapters??[]).map(a=>a.id===n?{...a,...r}:a);return await this.missionStore.updateMissionMeta(t,{chapters:i}),this.flightListSubscribers.fire(),ne({...o,chapters:i})}async removeChapter(t,n){const r=await this.missionStore.getMissionMeta(t);if(!r)return null;const o=(r.chapters??[]).filter(i=>i.id!==n);return await this.missionStore.updateMissionMeta(t,{chapters:o}),this.flightListSubscribers.fire(),ne({...r,chapters:o})}async pruneFlightsKeepLatest(t){const n=await this.missionStore.pruneMissionsKeepLatest(t);for(const r of n)this.historyCache.delete(r);return n.length>0&&this.flightListSubscribers.fire(),n}onFlightListChange(t){return this.flightListSubscribers.add(t)}evictFullHistoryStore(t){t?this.historyCache.delete(t):this.historyCache.clear()}async getFullHistoryStore(t){const n=this.historyCache.get(t);if(n)return n;const r=(async()=>{const o=await this.missionStore.getMissionFixture(t);if(!o)throw new Error(`mission fixture not found: ${t}`);return Rr.record(),Vt(o.fixture)})();this.historyCache.set(t,r);try{return await r}catch{this.historyCache.delete(t);return}}}function ne(e){const t=Math.max(0,(e.lastFrameUt-e.firstFrameUt)*1e3);return{id:e.id,vesselName:e.vesselName,launchName:e.launchName,launchedAt:e.launchedAt,lastSampleAt:e.launchedAt+t,lastMissionTime:e.lastFrameUt-e.firstFrameUt,sampleCount:e.frameCount,starred:e.starred,chapters:e.chapters,outcome:void 0,endReason:e.endReason,evaKerbals:e.evaKerbals,joinedVesselId:e.joinedVesselId,joinedVesselName:e.joinedVesselName,tags:e.tags,firstFrameUt:e.firstFrameUt,lastFrameUt:e.lastFrameUt,firstValidUt:e.firstValidUt,lastValidUt:e.lastValidUt}}const Ir="bodies.texture.",zr=/^[A-Za-z0-9_-]$/;function Lr(e){let t="";for(const n of new TextEncoder().encode(e)){const r=String.fromCharCode(n);t+=zr.test(r)?r:`%${n.toString(16).toUpperCase().padStart(2,"0")}`}return Ir+t}const Ur=new nt({name:"Body maps received/sec",threshold:10,windowMs:1e3,unit:"maps"}),Ze=new Map;function Or(e,t){const n=Ze.get(e);if(n?.png===t)return n.url;Ur.record(),n&&URL.revokeObjectURL(n.url);const r=t,o=URL.createObjectURL(new Blob([r],{type:"image/png"}));return Ze.set(e,{png:t,url:o}),o}function Ho(e){const t=Nt(),n=e?Lr(e):void 0,[r,o]=f.useState(void 0);if(f.useEffect(()=>{if(!(!t||!n))return t.subscribe(n,i=>{const a=Array.isArray(i)?i[0]:void 0;o({topic:n,url:a instanceof Uint8Array&&a.byteLength>0?Or(n,a):null})})},[t,n]),!(!n||!r||r.topic!==n))return r.url}function ut(e){const t=new Set(e.parts.map(o=>Number(o.id))),n=e.parts.map($r),r=n.find(o=>o.parentFlightId==null)??n.find(o=>!t.has(o.parentFlightId));for(const o of n)o.parentFlightId!=null&&!t.has(o.parentFlightId)&&(o.parentFlightId=r&&r!==o?r.flightId:null);return{topologySeq:e.parts.length,rootFlightId:r?r.flightId:0,parts:n}}function ke(e){return e?[e.x.magnitude,e.y.magnitude,e.z.magnitude]:void 0}function $r(e){return{flightId:Number(e.id),persistentId:Number(e.id),parentFlightId:e.parentId!=null?Number(e.parentId):null,fuelLineTarget:e.fuelLineTargetId!=null?Number(e.fuelLineTargetId):null,name:e.name,title:e.title,manufacturer:"",category:e.category,categoryOrdinal:e.categoryOrdinal??null,inverseStage:e.inverseStage??null,crewCapacity:0,maxTemp:e.maxTemp?.magnitude??null,crashTolerance:0,dryMass:e.dryMass?.magnitude??null,orgPos:[O(e.position.x),O(e.position.y),O(e.position.z)],up:ke(e.up),forward:ke(e.forward),bounds:{size:{x:O(e.bounds.size.x),y:O(e.bounds.size.y),z:O(e.bounds.size.z)},center:e.bounds.center?{x:O(e.bounds.center.x),y:O(e.bounds.center.y),z:O(e.bounds.center.z)}:void 0},shape:e.shape??void 0,shapePoses:Pr(e.shapePoses),fairing:Dr(e.fairing),modules:e.modules,isPowerRelated:e.isPowerRelated}}function Pr(e){if(!(!e||e.length===0))return e.map(({mesh:t,shown:n,transform:r})=>r&&r.length===12?{mesh:t,shown:n,transform:r.map(o=>o.magnitude)}:{mesh:t,shown:n})}function Dr(e){if(!e)return;const t=ke(e.axis)??[0,0,0],n=e.rings.map(O),r=[];for(let o=0;o+1<n.length;o+=2)r.push({h:n[o],r:n[o+1]});return{pivot:{x:O(e.pivot.x),y:O(e.pivot.y),z:O(e.pivot.z)},axis:{x:t[0],y:t[1],z:t[2]},rings:r}}function Vr(e){return e.currentTemp==null?null:{temperature:ze(e.currentTemp.magnitude),maxTemperature:e.maxTemp==null?null:ze(e.maxTemp.magnitude),temperatureK:e.currentTemp.magnitude,maxTemperatureK:e.maxTemp?.magnitude??null}}function Br(e){const t=new Map;if(!e)return t;for(const n of e.parts)t.set(Number(n.id),Vr(n));return t}function _r(e){const t={};for(const[n,r]of Object.entries(e.resources))t[n]={amount:r.amount?.magnitude??null,maxAmount:r.maxAmount?.magnitude??null,...r.flow!=null?{flow:r.flow.magnitude}:{},...r.nominalFlow!=null?{nominalFlow:r.nominalFlow.magnitude}:{},...r.unratedProcess===!0?{unratedProcess:!0}:{}};return t}function ht(e){const t=new Map;if(!e)return t;for(const n of e.parts)t.set(Number(n.id),_r(n));return t}function Kr(e){return{type:e.type,state:e.state,...e.tracking!=null?{tracking:e.tracking}:{},...e.flameout!=null?{flameout:e.flameout}:{}}}function Hr(e){if(e.moduleStates!=null)return{seq:e.moduleStates.length,modules:e.moduleStates.map(Kr)}}function Gr(e){const t=new Map;if(!e)return t;for(const n of e.parts){const r=Hr(n);r&&t.set(Number(n.id),r)}return t}function O(e){return e.magnitude}function ft(e){return Array.from(new TextEncoder().encode(e),t=>/[A-Za-z0-9_-]/.test(String.fromCharCode(t))?String.fromCharCode(t):`%${t.toString(16).toUpperCase().padStart(2,"0")}`).join("")}function Go(e,t){return`spaceCenter.craft.${e}.${ft(t)}.parts`}function Yo(e,t){const n=ft(t),r=je(`spaceCenter.craft.${e}.${n}.parts`),o=r.state==="observed"||r.state==="held"?r.value:void 0;return f.useMemo(()=>{if(!o)return;const i=Et("CraftFileParts",structuredClone(o));return{topology:ut(i),resourcesByFlightId:ht(i)}},[o])}const Yr=[];function qr(e){const t=[pe(e.dvRadial,0),pe(e.dvNormal,0),pe(e.dvPrograde,0)];return{id:e.id,UT:e.ut.magnitude,deltaV:t,frame:e.frame??null,deltaVMagnitude:e.dvTotal?.magnitude??Math.hypot(t[0],t[1],t[2]),deltaVRemaining:e.dvRemaining??null,ignitionUt:e.ignitionUt?.magnitude??null,cutoffUt:e.cutoffUt?.magnitude??null,orbitPatches:e.patches??[]}}function qo(){const e=je("vessel.maneuver"),t=e.state==="observed"||e.state==="held"?e.value.nodes:void 0;return f.useMemo(()=>!Array.isArray(t)||t.length===0?Yr:t.map(qr),[t])}const Wr="parts.shape.";function Jr(e){return`${Wr}${e}`}function Xr(e){const t=atob(e),n=new Uint8Array(t.length);for(let r=0;r<t.length;r++)n[r]=t.charCodeAt(r);return n}function Qe(e){const t=Xr(e),n=new DataView(t.buffer,t.byteOffset,t.byteLength),r=new Uint16Array(t.byteLength>>1);for(let o=0;o<r.length;o++)r[o]=n.getUint16(o*2,!0);return r}function Zr(e){const t=[];for(const n of e.meshes){const r=Qe(n.positions),o=Qe(n.indices),i=[n.min.x,n.min.y,n.min.z],a=[n.max.x,n.max.y,n.max.z],l=new Float32Array(r.length-r.length%3);for(let h=0;h<l.length;h++){const x=h%3;l[h]=i[x]+r[h]/65535*(a[x]-i[x])}const u=l.length/3;o.length%3!==0||o.some(h=>h>=u)||t.push({key:n.key,shown:n.shown,positions:l,indices:o,sourceTriangles:n.sourceTriangles})}return{name:e.name,variant:e.variant??null,meshes:t}}const et=new Map;function Qr(e,t){const n=et.get(e);if(n&&n.wire===t)return n.shape;const r=Zr(t);return et.set(e,{wire:t,shape:r}),r}function Wo(e){const t=je(Jr(e)),n=t.state==="observed"||t.state==="held"?t.value:void 0;return f.useMemo(()=>n?Qr(e,n):void 0,[e,n])}function Jo(e){const t=Ce("vessel.parts"),n=t.state==="observed"||t.state==="held"?t.value:void 0,r=f.useMemo(()=>Br(n),[n]),o=f.useMemo(()=>ht(n),[n]),i=f.useMemo(()=>Gr(n),[n]),a=[...e].sort((l,u)=>l-u).join(",");return f.useMemo(()=>{const l=a.length===0?[]:a.split(",").map(Number),u=new Map;for(const h of l)u.set(h,{thermal:r.get(h)??null,resources:o.get(h)??{},partState:i.get(h)});return u},[a,r,o,i])}const tt=Object.freeze({status:"none"}),eo={t:[],readings:[]};function pt(e){return e==="recorded"||e==="last-before-blackout"?e:void 0}function to(e){return e!==null&&typeof e=="object"&&"magnitude"in e}function no(e,t){if(to(e))return{value:e,...t};if(typeof e=="number")return{value:Rt(t.lo.unit,e),...t}}function ro(e){const t=wn(e);if(t===void 0)return eo;const n=new Map;for(const i of e.spans??[]){const a=pt(i.status);if(a!==void 0)for(let l=i.from;l<=i.to;l++)n.set(l,a)}let r;const o=e.t.map((i,a)=>{const l=ue("ut",i),u=t.payloads[a],h=t.modelled.get(a);if(h!==void 0){const b={status:"available",modelled:u,atUt:l,beyondReceived:!0,basis:h.basis,band:h.band?no(u,h.band):void 0};return r===void 0?{state:"pending",reckoning:b}:{state:"held",value:r.payload,asOfUt:r.at,grade:"held",reckoning:b}}r={payload:u,at:l};const x=n.get(a);return x!==void 0?{state:"held",value:u,asOfUt:l,grade:x,reckoning:tt}:{state:"observed",value:u,atUt:l,reckoning:tt}});return{t:e.t,readings:o,basis:e.basis,breaks:e.breaks,bridges:e.bridges,windowEndAt:e.windowEndAt,interpolation:e.interpolation,...e.spread?{spread:e.spread}:{}}}function Xo(e,t,n,r){const o=Me(Xt(e),t,n,r);return f.useMemo(()=>ro(o),[o])}function oo(e,t,n,r){if(r===void 0)return null;if(t!==null&&t.status===r)return t.to=n,t;const o={from:n,to:n,status:r};return e.push(o),o}function so(e,t,n,r,o){if(r===void 0)return null;if(t!==null&&t.basis===r&&t.bandKind===o?.kind)return t.to=n,o!==void 0&&(t.bandLo?.push(o.lo),t.bandHi?.push(o.hi)),t;const i=o!==void 0?{from:n,to:n,basis:r,bandLo:[o.lo],bandHi:[o.hi],bandKind:o.kind}:{from:n,to:n,basis:r};return e.push(i),i}function io(e){const t=J(e);return typeof t=="number"?t:Number.NaN}function ao(e){const[t,n]=at(e?.lo,e?.hi);if(!(e===void 0||t===void 0||n===void 0))return{lo:t,hi:n,kind:e.kind}}function Zo(e){const t=[],n=[];let r;const o={t:[],v:[],basis:e.basis,breaks:[],spans:t,reckoned:n,bridges:[],windowEndAt:e.windowEndAt,interpolation:e.interpolation},i=new Set(e.breaks??[]),a=new Map((e.bridges??[]).map(b=>[b.to,b])),l=new Map;let u=null,h=null,x=!1;for(let b=0;b<e.t.length;b++){i.has(b)&&(x=!0);const S=e.readings[b],A=S.reckoning.status==="available"?S.reckoning:void 0,N=io(A?A.modelled:S.value);if(Number.isNaN(N))continue;const y=o.t.length,E=x&&y>0;E&&o.breaks.push(y),x=!1,l.set(b,y);const k=a.get(b);k!==void 0&&!E&&l.get(b-1)===y-1&&k.v.every(Number.isFinite)&&o.bridges.push({...k,to:y}),o.t.push(e.t[b]),o.v.push(N),e.spread&&(r??={lo:[],hi:[]},r.lo.push(e.spread.lo[b]),r.hi.push(e.spread.hi[b]));const I=A===void 0&&S.state==="held"?pt(S.grade):void 0;u=oo(t,u,y,I),h=so(n,h,y,A?.basis,ao(A?.band))}return r&&(o.spread=r),o}function Qo(){const e=It(),t=f.useCallback(r=>e?e.subscribeFrame(r):()=>{},[e]),n=f.useCallback(()=>e?.clock.getEpoch(),[e]);return f.useSyncExternalStore(t,n,n)}function es(){const e=Ce("vessel.parts"),t=e.state==="observed"||e.state==="held"?e.value:void 0;return f.useMemo(()=>t?ut(t):void 0,[t])}const lo=new Set(["vessel.flight","vessel.orbit","vessel.propulsion","vessel.resources"]);function co(e){return ee(e.split(".")[0])}function ts(e,t=new Set(te())){const n=zt(e.topic);if(t.has(e.topic)){const o=e.topic.split(".").slice(1).join("."),i=n??(o===""?void 0:ee(o)),a=i===void 0?e.label:`${i} › ${e.label}`,l=co(e.topic);return{group:l,label:a,summary:`${l} › ${a}`,common:!1}}const r=n??ee(e.topic);return{group:r,label:e.label,summary:`${r} › ${e.label}`,common:lo.has(e.topic)}}export{ts as A,Ir as B,Ro as C,Eo as D,sn as E,Do as F,Ho as G,Yo as H,zo as I,Hn as J,Wo as K,Jo as L,Ko as M,Po as N,Xo as O,Wr as P,Me as Q,ot as R,Qo as S,ct as T,es as U,Lo as V,Uo as W,Vo as X,Er as Y,Bo as Z,_o as _,re as a,ht as b,Qt as c,ut as d,at as e,Lr as f,Gr as g,ft as h,Go as i,Zr as j,Qr as k,Le as l,$o as m,fe as n,lt as o,Oo as p,ee as q,Bn as r,Kn as s,Jr as t,qo as u,Zo as v,J as w,io as x,tn as y,Io as z};
