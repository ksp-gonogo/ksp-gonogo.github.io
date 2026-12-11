import{j as s}from"./ext-react-jsx-runtime-Cf8x2fCZ.js";import{eM as fe,dH as mt,db as vt,eR as Te,gk as ne,c as bt,b8 as xt,g2 as yt,ge as St,gp as wt,go as kt,h8 as jt,ga as Ct,hc as Mt,c6 as Ft,eL as q,eK as Tt,e3 as he,e0 as tt,cB as Nt,dF as At,dC as Ce,ey as Et,eg as ge,g7 as Rt,dJ as It,hf as zt}from"./context-B7D28d51.js";import{r as h}from"./ext-react-C0MU9AHG.js";import{l as nt,D as le,s as Lt,L as Ut}from"./ksp-enum-names-FBCllTbp.js";import{m as Ot,u as $t}from"./wait-ends-Ds0WRgTR.js";import"./logger-2_QM1wvD.js";import"./use-command-BE_WjGQu.js";import{j as Pt,p as Me}from"./use-transmissions--SF3FNi3.js";import"./provider-patches-CSrGSECl.js";import{s as Dt,c as Vt}from"./websocket-transport-BZiizQx7.js";import{y as Z,I as Se,az as Bt,b8 as _t,E as Kt,w as Ne,$ as Ht,B as Gt}from"./Modal-D0FMj1P5.js";import{G as Yt,M as Ae,N as qt}from"./Notice-Ci35ctgN.js";import{N as Ee,H as we}from"./contributionsRead-DJRxnFMc.js";import"./processorPerfBudget-CFlieH_1.js";import{l as Re}from"./index-DqUIH49W.js";import{j as Wt,D as Jt}from"./highContrast-E2RQpW2u.js";import f from"./ext-styled-components-DAuodqsN.js";import{s as Xt}from"./types-DmqHi0GO.js";import{k as Ie}from"./orbital-B9jNE-Mn.js";import{e as Zt}from"./topic-fields-ERtCNcDh.js";const oe="replay",rt="flight",Qt="title",en=[.5,1,2,5,10,50],se=e=>({startUt:0,endUt:0,samples:[],noTimeline:e});function tn(e,t){let n=Number.POSITIVE_INFINITY,r=Number.NEGATIVE_INFINITY,o,i;for(const d of e){const p=JSON.parse(d);if(typeof p!="object"||p===null)continue;const v=p;if(v.type!=="stream-data"&&v.type!=="event")continue;const g=Number(v.meta?.validAt);if(Number.isFinite(g)){if(v.carried!==!0&&(n=Math.min(n,g),r=Math.max(r,g)),v.topic==="vessel.flight"&&v.carried!==!0&&i===void 0){const x=v.payload?.altitudeAsl;i=typeof x=="number"&&Number.isFinite(x)?x:void 0}if(v.topic==="vessel.identity"){const x=Number(v.payload?.launchUt);Number.isFinite(x)&&x>0&&(o=x)}}}if(!(r>n))return se("Nothing recorded");const a=o===void 0||o>n?n:o,l=t&&i!==void 0&&i<=nn?rn(t,a):[];return{startUt:n,endUt:r,samples:[],frames:e,rates:en,...o===void 0||o>n?{}:{launchUt:o},...l.length>0?{runs:l}:{}}}const nn=2e3;function rn(e,t){return e.runs.map(n=>({weight:n.weight,landed:n.landed,samples:n.track.map(r=>({topic:"vessel.flight",validAt:t+r.t,payload:{latitude:r.latitude,longitude:r.longitude,altitudeAsl:r.altitude}}))}))}function on(){return fe("missionHistory")}Ot(oe,{start:({inputs:e,publish:t})=>{const n=e[rt],r=on();let o=!1;return n?r?(Promise.all([r.exportFlight(n),r.getFlightPrediction(n).catch(()=>null)]).then(([i,a])=>{o||t(i.frames.length===0?se("Recording not found"):tn(i.frames,a))}).catch(()=>{o||t(se("Recording not found"))}),()=>{o=!0}):(t(se("No recordings on this screen")),()=>{}):(t(se("No recording chosen")),()=>{})}});const ot={recording:!1,vesselName:null,frameCount:0,saveFailure:null};let W=ot;const ie=new Set;function ze(){return W}function To(e){W={...e,saveFailure:W.saveFailure};for(const t of ie)t()}function No(e){if(W.saveFailure!==e){W={...W,saveFailure:e};for(const t of ie)t()}}function sn(e){return ie.add(e),()=>{ie.delete(e)}}function Ao(){W=ot,ie.clear()}function me(){return fe("missionHistory")}function Q(e){if(!Number.isFinite(e)||e<0)return"00:00";const t=Math.floor(e/1e3),n=Math.floor(t/3600),r=Math.floor(t%3600/60),o=t%60;return n>0?`${n}:${String(r).padStart(2,"0")}:${String(o).padStart(2,"0")}`:`${String(r).padStart(2,"0")}:${String(o).padStart(2,"0")}`}function ce(e){const t=e.trim();if(t==="")return null;if(!t.includes(":")){const a=Number(t);return Number.isFinite(a)&&a>=0?a*1e3:null}const n=t.split(":").map(a=>a.trim());if(n.some(a=>a===""||!/^\d+(\.\d+)?$/.test(a)))return null;const r=n.map(Number),i=r.length===2?r[0]*60+r[1]:r.length===3?r[0]*3600+r[1]*60+r[2]:null;return i===null?null:i*1e3}function an({flight:e,onChange:t}){const n=e.chapters??[],r=Math.max(0,e.lastSampleAt-e.launchedAt),[o,i]=h.useState(""),[a,l]=h.useState(""),[d,p]=h.useState(""),[v,g]=h.useState(null),[x,F]=h.useState(null),[S,C]=h.useState(""),[z,k]=h.useState(""),[L,D]=h.useState(""),[j,T]=h.useState(null);function V(m){F(m.id),C(m.label),k(Q(m.startMs)),D(Q(m.endMs)),T(null)}function N(){F(null),T(null)}async function R(){const m=me();if(!m)return;const w=ce(a),E=ce(d);if(o.trim()===""){g("Label required");return}if(w===null||E===null){g("Start and end must be mm:ss");return}if(E<=w){g("End must be after start");return}g(null),await m.addChapter(e.id,{label:o.trim(),startMs:w,endMs:E}),i(""),l(""),p(""),t()}async function Y(m){const w=me();if(!w)return;const E=ce(z),X=ce(L);if(S.trim()===""){T("Label required");return}if(E===null||X===null){T("Start and end must be mm:ss");return}if(X<=E){T("End must be after start");return}T(null),await w.updateChapter(e.id,m,{label:S.trim(),startMs:E,endMs:X}),F(null),t()}async function $(m){const w=me();w&&(await w.removeChapter(e.id,m),x===m&&N(),t())}return s.jsxs(ln,{children:[s.jsx(cn,{children:"Chapters"}),n.length===0?s.jsx(dn,{children:"No chapters yet. Add markers to slice the flight."}):s.jsx(un,{children:n.slice().sort((m,w)=>m.startMs-w.startMs).map(m=>{const w=x===m.id;return s.jsx(hn,{children:w?s.jsxs(s.Fragment,{children:[s.jsx(Z,{type:"text",value:S,onChange:E=>C(E.target.value),"aria-label":"Chapter label"}),s.jsx(Z,{type:"text",value:z,onChange:E=>k(E.target.value),"aria-label":"Chapter start (mm:ss)",placeholder:"mm:ss"}),s.jsx(Z,{type:"text",value:L,onChange:E=>D(E.target.value),"aria-label":"Chapter end (mm:ss)",placeholder:"mm:ss"}),s.jsxs(Le,{children:[s.jsx(vn,{type:"button",onClick:()=>void Y(m.id),children:"Save"}),s.jsx(bn,{type:"button",onClick:N,children:"Cancel"})]})]}):s.jsxs(s.Fragment,{children:[s.jsx(fn,{title:m.label,children:m.label}),s.jsxs(pn,{children:[Q(m.startMs)," – ",Q(m.endMs)]}),s.jsxs(gn,{children:["(",Q(m.endMs-m.startMs),")"]}),s.jsxs(Le,{children:[s.jsx(mn,{type:"button",onClick:()=>V(m),children:"edit"}),s.jsx(Se,{type:"button",onClick:()=>void $(m.id),"aria-label":`Remove chapter ${m.label}`,children:"×"})]})]})},m.id)})}),j&&s.jsx(Ue,{children:j}),s.jsxs(xn,{children:[s.jsx(Z,{type:"text",placeholder:"Chapter name",value:o,onChange:m=>i(m.target.value),"aria-label":"New chapter label"}),s.jsx(Z,{type:"text",placeholder:"0:00",value:a,onChange:m=>l(m.target.value),"aria-label":"New chapter start (mm:ss)"}),s.jsx(Z,{type:"text",placeholder:Q(r),value:d,onChange:m=>p(m.target.value),"aria-label":"New chapter end (mm:ss)"}),s.jsx(yn,{type:"button",onClick:()=>void R(),children:"+ add"})]}),v&&s.jsx(Ue,{children:v})]})}const ln=f.div`
  padding: var(--inset-chapters-band);
  background: var(--color-surface-app);
  border-bottom: var(--border-width-hairline) solid var(--color-border-subtle);
`,cn=f.div`
  font-size: var(--font-size-caption);
  font-weight: var(--font-weight-bold);
  letter-spacing: calc(0.1em * var(--tracking-scale));
  text-transform: uppercase;
  color: var(--color-text-faint);
  margin-bottom: var(--gap-heading-hint);
`,dn=f.div`
  font-size: var(--font-size-compact);
  color: var(--color-text-faint);
  margin-bottom: var(--gap-related-comfortable);
`,un=f.div`
  display: flex;
  flex-direction: column;
  gap: var(--gap-related);
  margin-bottom: var(--gap-related-comfortable);
`,hn=f(Bt).attrs({cols:"minmax(120px, 1fr) auto auto auto",gap:"related-comfortable"})`
  font-size: var(--font-size-compact);
`,fn=f.span`
  color: var(--color-text-primary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,pn=f.span`
  font-family: var(--font-family-mono);
  color: var(--color-text-muted);
  white-space: nowrap;
`,gn=f.span`
  font-family: var(--font-family-mono);
  color: var(--color-text-faint);
  font-size: var(--font-size-compact);
  white-space: nowrap;
`,Le=f.span`
  display: inline-flex;
  gap: var(--gap-related);
  align-items: center;
  justify-self: end;
`,mn=f.button`
  background: none;
  border: var(--border-width-hairline) solid var(--color-border-strong);
  color: var(--color-text-muted);
  cursor: pointer;
  font-size: var(--font-size-compact);
  padding: var(--inset-control);
  border-radius: var(--radius-regular);
  &:hover { color: var(--color-text-primary); border-color: var(--color-text-dim); }
`,vn=f.button`
  background: var(--color-go-status);
  border: var(--border-width-hairline) solid var(--color-go-status);
  color: var(--color-go-on-status);
  cursor: pointer;
  font-size: var(--font-size-compact);
  padding: var(--inset-control);
  border-radius: var(--radius-regular);
`,bn=f.button`
  background: none;
  border: var(--border-width-hairline) solid var(--color-border-strong);
  color: var(--color-text-muted);
  cursor: pointer;
  font-size: var(--font-size-compact);
  padding: var(--inset-control);
  border-radius: var(--radius-regular);
  &:hover { color: var(--color-text-primary); }
`,xn=f.div`
  display: grid;
  grid-template-columns: minmax(120px, 1fr) 80px 80px auto;
  gap: var(--gap-related);
  align-items: center;
  margin-top: var(--gap-actions);
`,yn=f.button`
  background: none;
  border: var(--border-width-hairline) dashed var(--color-text-faint);
  color: var(--color-text-muted);
  cursor: pointer;
  font-size: var(--font-size-compact);
  padding: var(--inset-control);
  border-radius: var(--radius-regular);
  white-space: nowrap;
  &:hover { color: var(--color-text-primary); border-color: var(--color-text-dim); }
`,Ue=f.div`
  margin-top: var(--gap-sub-readout);
  font-size: var(--font-size-compact);
  color: var(--color-tag-red-fg);
`,st=new WeakMap;function Sn(e,t){st.set(e,t)}function wn(e){return st.get(e)}const ke={t:[],v:[]};function kn(e){switch(e){case Te.LastBeforeBlackout:return"last-before-blackout";case Te.Recorded:return"recorded";default:return null}}function jn(e){const t=[];let n=null;for(let r=0;r<e.length;r++){const o=kn(e[r].meta.staleness);if(o===null){n=null;continue}if(n!==null&&n.status===o){n.to=r;continue}n={from:r,to:r,status:o},t.push(n)}return t}const ve=new WeakMap;function Cn(e){const t=ve.get(e);if(t)return t;const n=e.v.map(a=>{const l=J(a);return typeof l=="number"?l:Number.NaN}),r=e.swing;if(r){const a=J(r.lo),l=J(r.hi);if(typeof a=="number"&&typeof l=="number"){const d={t:e.t,v:n,basis:e.basis,swing:{lo:a,hi:l}};return ve.set(e,d),d}}const o=e.band,i=o&&o.length===n.length?{t:e.t,v:n,basis:e.basis,bandLo:n.map((a,l)=>a-o[l]),bandHi:n.map((a,l)=>a+o[l]),bandKind:"measured"}:{t:e.t,v:n,basis:e.basis};return ve.set(e,i),i}function Mn(e,t){return e.length===t.length&&e.every((n,r)=>n.to===t[r].to&&n.v===t[r].v)}function Fn(e,t){return e.length===t.length&&e.every((n,r)=>n.from===t[r].from&&n.to===t[r].to&&n.status===t[r].status)}function Oe(e,t){return e===void 0||t===void 0?e===t:e.length===t.length&&e.every((n,r)=>Object.is(n,t[r]))}function Tn(e,t){return e.length===t.length&&e.every((n,r)=>n.from===t[r].from&&n.to===t[r].to&&n.basis===t[r].basis&&n.bandKind===t[r].bandKind&&Oe(n.bandLo,t[r].bandLo)&&Oe(n.bandHi,t[r].bandHi))}function Nn(e,t){return e===void 0||t===void 0?e===t:e.lo.length===t.lo.length&&e.lo.every((n,r)=>Object.is(n,t.lo[r]))&&e.hi.every((n,r)=>Object.is(n,t.hi[r]))}function it(e,t){return[e?.toWire(),t?.toWire()]}function An(e,t,n,r,o){const i=new Map((t.sampleRange(n,r,o)??[]).map(d=>[d.validAt,JSON.stringify(d.payload)])),a=[];let l;for(const d of e){const p=i.get(d.validAt)??JSON.stringify(d.payload);p!==l&&(l=p,a.push(d))}return a}function En(e,t,n){const r=e[e.length-1];if(!r||r.validAt<t)return[];const o=Math.min(t,r.validAt-n);let i=0;for(;i+1<e.length&&e[i+1].validAt<=o;)i++;return e.slice(i)}function J(e){return e!==null&&typeof e=="object"&&"magnitude"in e?e.magnitude:e}function Eo(e,t){return at(e,t,void 0)}function at(e,t,n,{leadIn:r=!1}={}){const o=h.useRef(ke),i=h.useRef(void 0),a=e,{client:l,store:d}=mt(a),p=h.useCallback(g=>{if(!l||!d)return()=>{};const x=vt(l,d,a),F=d.spanRunTopics(a).map(z=>l.subscribe(z,()=>{})),S=d.holdWindow(a,t),C=d.subscribeFrame(g);return()=>{C(),S();for(const z of F)z();x()}},[l,d,a,t]),v=h.useCallback(()=>{if(!d)return ke;const g=d.currentFrame(),x=n??g.viewUt,F=`${a}\0${r}\0${t}\0${x}\0${d.clock.getEpoch()}\0${d.sampleStatus(a,g)}\0${d.dataRevision()}`;if(i.current===F)return o.current;const S=Rn(d,a,t,x,o.current,r);return i.current=F,o.current=S,S},[d,a,t,n,r]);return h.useSyncExternalStore(p,v)}function Rn(e,t,n,r,o,i){const a=r-n,l=e.tagsOf(t),d=i&&l.kind!=="event",p=d?a-n:a,v=e.isProcessorTopic(t)?e.sampleProcessorRange(t,p,r):e.sampleRange(t,p,r),g=d?En(v??[],a,n):v,x=e.sampleReckonedTail(t,a,r),F=l.kind==="event"?"none":l.kind==="discrete"?"step":"linear",S=l.kind==="event"?An(g??[],e,l.topic,a,r):g??[];if(S.length===0&&x.length===0)return ke;const C=S.map(b=>b.validAt),z=l.kind==="event"?void 0:Dt(e,t,a,r),k=S.map(b=>J(b.payload)),L=S.map(b=>b.payload),D=new Map,j=[],T=[];for(let b=0;b<S.length;b++){if(b===0)continue;if(F==="none")break;if(S[b].meta.gapSinceUt!=null){j.push(b);continue}if(Object.is(k[b],k[b-1]))continue;const A=e.gapModel(t,S[b-1],S[b]);if(A?.carried===!1){j.push(b);continue}A?.carried&&T.push({to:b,...Cn(A)})}const V=jn(S),N=[];for(const b of x){const A=C.length;C.push(b.atUt),k.push(J(b.value)),L.push(b.value);const{bandLo:P,bandHi:G}=b,[U,B]=it(P,G),_=U!==void 0&&B!==void 0?b.bandKind:void 0;D.set(A,{basis:b.basis,band:P!==void 0&&G!==void 0&&_!==void 0?{lo:P,hi:G,kind:_}:void 0});const u=N[N.length-1],c=u!==void 0&&u.basis===b.basis&&u.to===A-1&&u.bandKind===_;if(u!==void 0&&c){u.to=A,U!==void 0&&B!==void 0&&_!==void 0&&(u.bandLo?.push(U),u.bandHi?.push(B));continue}if(U!==void 0&&B!==void 0&&_!==void 0){N.push({from:A,to:A,basis:b.basis,bandLo:[U],bandHi:[B],bandKind:_});continue}N.push({from:A,to:A,basis:b.basis})}let R;if(z){const b=[],A=[];for(let P=0;P<C.length;P++){const G=P<S.length?z.get(C[P]):void 0,U=k[P],B=P<S.length&&typeof U=="number";b.push(B?Math.min(G?.lo??U,U):Number.NaN),A.push(B?Math.max(G?.hi??U,U):Number.NaN)}R={lo:b,hi:A}}const Y=S.length>0?C[S.length-1]:-1,$=N.length===0&&S.length>0&&F!=="none"&&e.sampleStatus(t,e.currentFrame())==="live"&&Math.floor(r)>Y,m=N.length>0?r:$?Math.floor(r):void 0,w=o,E=w.breaks??[];if(w.t.length===C.length&&w.t.every((b,A)=>b===C[A])&&w.v.every((b,A)=>Object.is(b,k[A]))&&E.length===j.length&&E.every((b,A)=>b===j[A])&&Mn(w.bridges??[],T)&&Fn(w.spans??[],V)&&Tn(w.reckoned??[],N)&&Nn(w.spread,R)&&w.windowEndAt===m&&(w.interpolation??"linear")===F)return w;const ae={t:C,v:k,basis:"ut-seconds",breaks:j,bridges:T,spans:V,reckoned:N,...R?{spread:R}:{},interpolation:F,windowEndAt:m};return Sn(ae,{payloads:L,modelled:D}),ae}const In=Object.freeze({ag:"AG",asl:"ASL",eva:"EVA",lan:"LAN",lat:"latitude",lon:"longitude",met:"MET",sas:"SAS",soi:"SOI",twr:"TWR",ut:"UT"});function te(e){const t=e.split(".").flatMap(i=>i.split(/(?=[A-Z])/)).map(i=>i.toLowerCase()).filter(i=>i.length>0).map(i=>In[i]??i);if(t.length===0)return e;const[n,...r]=t;return[n===n.toUpperCase()?n:n[0].toUpperCase()+n.slice(1),...r].join(" ")}function zn(e,t){const n=t.split("."),r=[];let o=[],i=!1;for(let a=0;a<n.length;a++){const l=Ct(e,n.slice(0,a+1).join("."));if(l===void 0){o.push(n[a]);continue}o.length>0&&r.push(te(o.join("."))),o=[],r.push(l),i=!0}return i?(o.length>0&&r.push(te(o.join("."))),r.join(" › ")):te(t)}function Ln(e,t,n){return n.has(e)?!0:jt(`${e}.${t}`)?.rawTopic===e}const Un=Object.freeze({"vessel.target":"Target"});function On(e,t){const n=zn(e,t),r=Un[e];if(r===void 0)return n;const o=n.split(" ")[0],i=o===o.toUpperCase()?n:n[0].toLowerCase()+n.slice(1);return`${r} ${i}`}function $n(e,t){return{key:`${e}.${t.path}`,label:On(e,t.path),group:e,unit:t.unit,kind:t.kind,topic:e,fieldPath:t.path,...t.enumEncoding===void 0?{}:{enumEncoding:t.enumEncoding}}}function Pn(e,t){const n=new Set(t),r=[...new Set([...St(),...e,...t])].filter(l=>!wt(l)).sort(),o=[],i=[],a=[];for(const l of r){if(kt(l)){a.push(l);continue}const d=Zt(l).filter(p=>Ln(l,p.path,n));if(d.length===0){i.push(l);continue}for(const p of d)o.push($n(l,p))}return{keys:o,undescribed:i,collections:a}}function pe(){return[...bt.map(e=>e.topic),...xt().map(e=>e.topic)]}let be;function Fe(e,t){const n=`${e.join(",")}|${t.join(",")}|${yt()}`;if(be?.key===n)return be.built;const r=Pn(e,t);return be={key:n,built:r},r}function lt(e=ne(),t=pe()){return Fe(e,t).keys}function Dn(e){const t=e.kind;return t!==void 0?t==="quantity":e.unit!==void 0&&!Vn.has(e.unit)}const Vn=new Set(["bool","enum","flag","id","raw","text"]);function Bn(e){return e.kind==="enum"?e.enumEncoding!==void 0:e.kind==="quantity"||e.kind==="text"||e.kind==="flag"}function Ro(e,t){const n=e?.enumEncoding;return n?.by!=="ordinal"||typeof t!="number"?t:n.names[t]??t}function Io(e=ne(),t=pe()){return Fe(e,t).undescribed}function zo(e=ne(),t=pe()){return Fe(e,t).collections}function $e(){return pe().join(",")}function ct(){const e=h.useSyncExternalStore(Mt,ne,ne),t=h.useSyncExternalStore(Ft,$e,$e);return h.useMemo(()=>lt(e,t.split(",")),[e,t])}function _n(){const e=ct();return h.useMemo(()=>e.filter(Dn),[e])}function Lo(){const e=ct();return h.useMemo(()=>e.filter(Bn),[e])}const Pe=["var(--color-accent-fg)","var(--color-info-mark)","var(--color-warn-mark)","var(--color-tag-purple-fg)","var(--color-nogo-mark)","var(--color-info-mark)","var(--color-warn-mark)","var(--color-accent-fg)"];function De(){return fe("missionHistory")}function Kn({missionId:e,fromUt:t,toUt:n}){const r=_n(),[o,i]=h.useState(new Set),[a,l]=h.useState([]),[d,p]=h.useState(!1),[v,g]=h.useState(null);h.useEffect(()=>()=>{De()?.evictFullHistoryStore(e)},[e]);const x=h.useMemo(()=>r.map(j=>({key:j.key,label:j.label??j.key,unit:j.unit,group:Gn(j.key)})),[r]);h.useEffect(()=>{const j=De();if(!j||o.size===0){l([]),g(null);return}let T=!1;p(!0),g(null);const V=[...o];return Promise.all(V.map(N=>j.queryRange(N,t,n,e))).then(N=>{if(T)return;const R=new Map(r.map($=>[$.key,$])),Y=V.map(($,m)=>{const w=Hn(N[m],t),E=R.get($);return{id:$,label:E?.label??$,axis:"primary",color:Pe[m%Pe.length],type:"line",data:w}});l(Y)}).catch(N=>{T||g(N instanceof Error?N.message:String(N))}).finally(()=>{T||p(!1)}),()=>{T=!0}},[o,e,t,n,r]);const F=Math.max(0,(n-t)*1e3),S=F>0?[0,F]:[0,6e4],C=a.some(j=>j.data.x.length>0),z=[...o].map(j=>r.find(T=>T.key===j)),k=[...new Set(z.map((j,T)=>j?.label??[...o][T]))],L=[...new Set(z.map(j=>j?.unit))],D=Wt(k.length>0&&k.length<=2?k.join(" / "):void 0,L.length===1?L[0]:void 0);return s.jsxs(Yn,{children:[s.jsxs(qn,{children:[s.jsx(Wn,{children:"Series"}),s.jsx(Jt,{keys:x,value:o,onChange:i,placeholder:"Add a data key...",emptyHint:x.length===0?"No numeric keys in the current schema":"No matches"})]}),v&&s.jsxs(Zn,{role:"alert",children:["Failed to load samples: ",v]}),o.size===0?s.jsx(Ve,{children:"Pick one or more numeric telemetry keys above to plot them."}):s.jsxs(Jn,{children:[d&&s.jsx(Xn,{children:"Loading..."}),!d&&!C&&s.jsx(Ve,{children:"No recorded samples for the selected keys."}),C&&s.jsx(Yt,{chrome:"bare",series:a,xDomain:S,xAxisLabel:"Mission time",yAxisLabel:D,height:260})]})]})}function Hn(e,t){const n=[],r=[];for(let o=0;o<e.t.length;o++){const i=J(e.v[o]);typeof i!="number"||!Number.isFinite(i)||(n.push((e.t[o]-t)*1e3),r.push(i))}return{x:n,y:r}}function Gn(e){switch(e.split(".")[0]){case"v":return"Vessel";case"o":return"Orbit";case"t":return"Time";case"r":return"Resources";case"dv":return"ΔV";case"n":return"Navigation";case"f":return"Flight controls";case"tar":return"Target";case"dock":return"Docking";case"comm":return"CommNet";case"therm":return"Thermal";case"land":return"Landing";case"b":return"Bodies";case"s":return"Sensors";case"a":return"API / meta";default:return"Other"}}const Yn=f.div`
  display: flex;
  flex-direction: column;
  gap: var(--gap-related);
  padding: var(--inset-surface);
  background: var(--color-surface-panel);
  border-top: var(--border-width-hairline) solid var(--color-surface-raised);
`,qn=f.div`
  display: flex;
  flex-direction: column;
  gap: var(--gap-related);
`,Wn=f.span`
  font-size: var(--font-size-caption);
  letter-spacing: calc(0.12em * var(--tracking-scale));
  text-transform: uppercase;
  color: var(--color-text-dim);
`,Jn=f.div`
  position: relative;
  min-height: 260px;
`,Ve=f.div`
  font-size: var(--font-size-compact);
  color: var(--color-text-faint);
  padding: var(--inset-chart-empty);
  text-align: center;
`,Xn=f.div`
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
`,Zn=f.div`
  font-size: var(--font-size-compact);
  color: var(--color-nogo-text);
  background: var(--color-tag-dark-brown-bg);
  border: var(--border-width-hairline) solid var(--color-nogo-muted);
  padding: var(--inset-surface);
  border-radius: var(--radius-regular);
`;function Qn(e,t,n=[]){return t.filter(r=>dt(e,r.validAt)?r.recordedAt===void 0?!0:(er(n,r.validAt,r.recordedAt)??e)===e:!1)}function dt(e,t){const{firstValidUt:n,lastValidUt:r}=e;return n===void 0||r===void 0?!1:t>=n&&t<=r}function er(e,t,n){let r;for(const o of e)!dt(o,t)||o.launchedAt>n||(r===void 0||o.launchedAt>r.launchedAt)&&(r=o);return r}function Be(e,t){t.firstValidUt!==void 0&&(e.firstValidUt=Math.min(e.firstValidUt??t.firstValidUt,t.firstValidUt)),t.lastValidUt!==void 0&&(e.lastValidUt=Math.max(e.lastValidUt??t.lastValidUt,t.lastValidUt))}function tr(e,t){const n=[],r=new Map;for(const o of e){const i=o.lastSampleAt-o.launchedAt,a=o.endReason===void 0&&o.outcome===void 0&&t.has(o.vesselName),l=a?r.get(o.vesselName):void 0;if(l){l.ids.push(o.id),l.launchedAt=Math.min(l.launchedAt,o.launchedAt),l.durationMs+=i,l.sampleCount+=o.sampleCount,Be(l,o);continue}const d={flight:o,ids:[o.id],stillFlying:a,launchedAt:o.launchedAt,durationMs:i,sampleCount:o.sampleCount};Be(d,o),n.push(d),a&&r.set(o.vesselName,d)}return n}function nr(e){return new Date(e).toLocaleString()}function rr(e,t){return we(he("s",(t-e)/1e3))}const or={[q.Recovered]:"Recovered",[q.Crashed]:"Crashed",[q.Reverted]:"Reverted",[q.Destroyed]:"Destroyed",[q.Terminated]:"Terminated",[q.Docked]:"Docked"};function sr(e,t){if(e===void 0)return"Not known";const n=or[e]??"Not known";return e===q.Docked&&t?`${n} with ${t}`:n}function ir(e){const t=[e.fundsEarned===null?null:`+${we(he("funds",e.fundsEarned),{decimals:0})}`,e.scienceEarned===null?null:`+${we(he("science",e.scienceEarned),{decimals:1})}`].filter(n=>n!==null);return[`Recovered ${e.recoveryLocation}`,e.recoveryFactor,t.length>0?t.join(" · "):"no funds or science awarded"].filter(n=>n!=="").join(" · ")}function K(){return fe("missionHistory")}function _e(e){const t=(e.vesselName||"flight").replace(/[^a-z0-9._-]+/gi,"_").toLowerCase(),n=new Date(e.launchedAt).toISOString().replace(/[:.]/g,"-").replace(/Z$/,"");return`${t}-${n}.fixture.json`}function Ke(e,t){const n=new Blob([JSON.stringify(e,null,2)],{type:"application/json"}),r=URL.createObjectURL(n),o=document.createElement("a");o.href=r,o.download=t,document.body.appendChild(o),o.click(),o.remove(),URL.revokeObjectURL(r)}function Uo({screen:e="main",missionHistoryEnabled:t=!0,recordAllTopics:n=!1}={}){const r=e==="main",o=Pt(),[i,a]=h.useState([]),[l,d]=h.useState([]),[p,v]=h.useState(null),[g,x]=h.useState(!1),[F,S]=h.useState(!1),[C,z]=h.useState(null),[k,L]=h.useState(()=>new Set),[D,j]=h.useState(()=>nt()),T=Me("trackingStation.catalog"),V=h.useMemo(()=>{const u=T.state==="observed"||T.state==="held"?T.value:void 0;return new Set((u?.entries??[]).filter(c=>c.contact!==Tt.Gone).map(c=>c.name))},[T]),N=h.useMemo(()=>tr(i,V),[i,V]),R=h.useCallback(async()=>{const u=K();if(!u)return;let c;try{c=await u.listFlights()}catch(y){console.warn("FlightsManager: failed to load flights",y);return}if(a(c.sort((y,I)=>I.launchedAt-y.launchedAt)),typeof u.listContractFinishes=="function"){try{d(await u.listContractFinishes())}catch(y){console.warn("FlightsManager: failed to load contract finishes",y)}L(y=>{const I=new Set;for(const M of c)y.has(M.id)&&I.add(M.id);return I.size===y.size?y:I})}},[]);h.useEffect(()=>{R()},[R]),h.useEffect(()=>{const u=K();if(typeof u?.onFlightListChange=="function")return u.onFlightListChange(()=>{R()})},[R]);const Y=async u=>{const c=K();if(c){for(const y of u)await c.deleteFlight(y);v(null),await R()}},$=async u=>{const c=K();if(!c)return;const y=await c.exportFlight(u.id);Ke(y,_e(u))},m=_t[$t().find(u=>u.id===oe)?.tone??"info"],w=u=>{o.setInput(oe,rt,u.id),o.setInput(oe,Qt,u.vesselName||""),o.enter(oe)},E=async()=>{const u=K();u&&(await u.clearAllFlights(),x(!1),await R())},X=u=>{L(c=>{const y=new Set(c),I=u.every(M=>y.has(M));for(const M of u)I?y.delete(M):y.add(M);return y})},ae=()=>{L(u=>u.size===i.length?new Set:new Set(i.map(c=>c.id)))},b=async()=>{const u=K();if(!u)return;const c=Array.from(k);for(const y of c)await u.deleteFlight(y);S(!1),await R()},A=async u=>{const c=K();c&&(await c.setFlightStarred(u.id,!u.starred),await R())},P=async u=>{const c=K(),y=u?le:0;Lt(y),j(y),u&&c&&(await c.pruneFlightsKeepLatest({keepCount:y}),await R())},G=async()=>{const u=K();if(!u)return;const c=Array.from(k),y=new Map(i.map(I=>[I.id,I]));for(const I of c){const M=y.get(I);if(!M)continue;const gt=await u.exportFlight(I);Ke(gt,_e(M))}},U=i.length>0&&k.size===i.length,B=k.size>0&&k.size<i.length,_=(()=>{const u=[...i].sort((I,M)=>M.launchedAt-I.launchedAt);let c=0,y=0;for(const I of u)I.starred||(c+=1,c>le&&(y+=1));return y})();return s.jsxs(lr,{children:[r&&s.jsx(ar,{missionHistoryEnabled:t,recordAllTopics:n}),i.length===0?s.jsx(Kt,{children:"No flight history recorded yet"}):s.jsxs(s.Fragment,{children:[s.jsxs(pr,{children:[s.jsx("thead",{children:s.jsxs("tr",{children:[s.jsx(Sr,{children:s.jsx(ye,{ref:u=>{u&&(u.indeterminate=B)},checked:U,onChange:ae,"aria-label":U?"Clear selection":"Select all flights"})}),s.jsxs(wr,{children:[s.jsx(Ne,{size:12,fill:"currentColor","aria-hidden":"true"}),s.jsx(He,{children:"Kept (exempt from auto-delete)"})]}),s.jsx(ee,{children:"Vessel"}),s.jsx(ee,{children:"Launched"}),s.jsx(ee,{title:"Game time, not time at the desk",children:"Duration"}),s.jsx(ee,{children:"Samples"}),s.jsx(ee,{children:"Ended"}),s.jsx(ee,{children:s.jsx(He,{children:"Actions"})})]})}),s.jsx("tbody",{children:N.map(u=>{const c=u.flight,y=C===c.id,I=u.ids.every(M=>k.has(M));return s.jsxs(h.Fragment,{children:[s.jsxs(qe,{$current:!1,children:[s.jsx(H,{children:s.jsx(ye,{checked:I,onChange:()=>X(u.ids),"aria-label":`Select flight ${c.vesselName||c.id}`})}),s.jsx(H,{children:s.jsx(Se,{type:"button",pressed:!!c.starred,onClick:()=>void A(c),"aria-label":c.starred?`Unstar ${c.vesselName||"flight"}`:`Star ${c.vesselName||"flight"} (keep from auto-delete)`,title:c.starred?"Kept from auto-delete":"Keep from auto-delete",children:s.jsx(Ne,{size:"var(--icon-size-control)",fill:c.starred?"currentColor":"none"})})}),s.jsxs(H,{children:[c.vesselName||Ee,c.tags?.map(M=>s.jsx(Ht,{label:M.label,name:!0},M.id)),c.launchName&&s.jsxs(vr,{children:["launched as ",c.launchName]}),c.evaKerbals&&c.evaKerbals.length>0&&s.jsxs(gr,{children:["EVA: ",c.evaKerbals.join(", ")]}),Qn(u,l,N).map(M=>s.jsxs(mr,{children:[s.jsx(Gt,{size:"sm",tone:M.outcome==="Completed"?"go":"nogo",children:M.outcome==="Completed"?"completed":"failed"}),s.jsx("span",{children:M.title??Ee}),s.jsx(We,{children:s.jsx(Ae,{value:M.validAt,context:{frame:"scet"}})}),s.jsx(We,{children:s.jsx(Ae,{value:M.deliveredAt,context:{frame:"received"}})})]},`${M.id}:${M.outcome}`)),c.outcome?.kind==="recovered"&&s.jsx(Je,{$tone:"go",title:ir(c.outcome),children:"recovered"}),c.outcome?.kind==="crashed"&&s.jsx(Je,{$tone:"nogo",title:`Crashed at ${c.outcome.body} (${c.outcome.situation}) · ${c.outcome.partsLostCount} part(s) lost${c.outcome.kerbalsKilled.length>0?` · KIA: ${c.outcome.kerbalsKilled.join(", ")}`:""}`,children:"crashed"})]}),s.jsx(H,{children:nr(u.launchedAt)}),s.jsx(H,{children:rr(0,u.durationMs)}),s.jsx(H,{children:u.sampleCount.toLocaleString()}),s.jsx(H,{children:u.stillFlying?"Still flying":sr(c.endReason,c.joinedVesselName)}),s.jsx(H,{children:s.jsxs(cr,{children:[s.jsx(dr,{type:"button",$open:y,onClick:()=>z(y?null:c.id),"aria-label":y?"Close graph":"Graph this flight","aria-expanded":y,children:y?"− graph":"＋ graph"}),s.jsx(ur,{type:"button",$colour:m,onClick:()=>w(c),"aria-label":`Replay ${c.vesselName||"flight"}`,title:"Replay this mission in the dashboard",children:"▶ replay"}),s.jsx(Ge,{type:"button",onClick:()=>void $(c),"aria-label":`Download fixture for ${c.vesselName||"flight"}`,title:"Download as replay fixture (.json)",children:"↓ fixture"}),p===c.id?s.jsxs(xe,{children:[s.jsx(de,{onClick:()=>void Y(u.ids),children:"Delete"}),s.jsx(ue,{onClick:()=>v(null),children:"Cancel"})]}):s.jsx(Se,{onClick:()=>v(c.id),children:"×"})]})})]}),y&&s.jsx(qe,{$current:!1,children:s.jsxs(H,{colSpan:8,style:{padding:0},children:[s.jsx(an,{flight:c,onChange:()=>void R()}),s.jsx(Kn,{missionId:c.id,fromUt:c.firstValidUt??c.firstFrameUt??0,toUt:c.lastValidUt??c.lastFrameUt??0})]})})]},c.id)})})]}),s.jsxs(br,{children:[s.jsx(xr,{children:k.size>0&&(F?s.jsxs(xe,{children:[s.jsxs("span",{style:{fontSize:"var(--font-size-compact)",color:"var(--color-text-muted)"},children:["Delete ",k.size," selected flight",k.size===1?"":"s","?"]}),s.jsx(de,{onClick:()=>void b(),children:"Delete"}),s.jsx(ue,{onClick:()=>S(!1),children:"Cancel"})]}):s.jsxs(s.Fragment,{children:[s.jsxs(yr,{children:[k.size," selected"]}),s.jsx(Ge,{type:"button",onClick:()=>void G(),title:"Download fixtures for the selected flights",children:"↓ download"}),s.jsx(de,{onClick:()=>S(!0),children:"Delete"}),s.jsx(ue,{onClick:()=>L(new Set),children:"Clear"})]}))}),s.jsxs(kr,{children:[s.jsxs(jr,{title:`Keep the ${le} most recently launched flights and silently delete the rest. Starred flights are exempt and don't count toward the cap. Runs at app startup and immediately when toggled on.`,children:[s.jsx(ye,{checked:D>0,onChange:u=>void P(u.target.checked)}),s.jsxs("span",{children:["Keep latest ",le,D===0&&_>0&&s.jsxs(Cr,{children:[" ","(",_," would be deleted)"]})]})]}),g?s.jsxs(xe,{children:[s.jsx("span",{style:{fontSize:"var(--font-size-compact)",color:"var(--color-text-muted)"},children:"Delete all flight history?"}),s.jsx(de,{onClick:()=>void E(),children:"Clear all"}),s.jsx(ue,{onClick:()=>x(!1),children:"Cancel"})]}):s.jsx(Mr,{onClick:()=>x(!0),children:"Clear all"})]})]})]})]})}function ar({missionHistoryEnabled:e,recordAllTopics:t}){const n=h.useSyncExternalStore(sn,ze,ze);return s.jsxs(hr,{children:[n.saveFailure&&s.jsxs(qt,{tone:"nogo",title:"Flight not saved",children:[n.saveFailure.vesselName,": ",n.saveFailure.cause]}),e?n.recording?s.jsxs(fr,{children:["● recording ",n.vesselName??"flight"," (",n.frameCount.toLocaleString()," frames)",t?" · all topics":""]}):s.jsx(Ye,{children:"Auto-record armed: capture starts the moment a flight begins."}):s.jsx(Ye,{children:"Mission history is off, enable it in Settings to auto-record."})]})}const He=f.span`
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
`,lr=f.div`
  display: flex;
  flex-direction: column;
  min-width: min(500px, 100%);
  /* Graph panels expand in-place, so let the whole thing scroll rather than
     clipping the chart. Horizontal scroll catches narrow viewports where the
     row-action button cluster won't fit even in the wide flight modal. */
  max-height: 80vh;
  max-height: 80dvh;
  overflow: auto;
`,cr=f.div`
  display: inline-flex;
  align-items: center;
  gap: var(--gap-related);
`,dr=f.button`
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
`,Ge=f.button`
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
`,ur=f.button`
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
`,hr=f.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: var(--gap-section);
  padding-bottom: var(--inset-toolbar-bottom);
  margin-bottom: var(--gap-toolbar);
  border-bottom: var(--border-width-hairline) solid var(--color-border-subtle);
`,Ye=f.span`
  font-size: var(--font-size-compact);
  color: var(--color-text-faint);
`,fr=f.span`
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
`,pr=f.table`
  border-collapse: collapse;
  width: 100%;
  overflow-y: auto;
  font-size: var(--font-size-compact);
`,ee=f.th`
  text-align: left;
  padding: var(--inset-surface);
  font-size: var(--font-size-caption);
  font-weight: var(--font-weight-bold);
  letter-spacing: calc(0.1em * var(--tracking-scale));
  text-transform: uppercase;
  color: var(--color-text-faint);
  border-bottom: var(--border-width-hairline) solid var(--color-border-subtle);
`,qe=f.tr`
  background: ${({$current:e})=>e?"var(--color-go-status)":"transparent"};
  &:hover { background: var(--color-surface-raised); }
`,H=f.td`
  /* 7px is computed, not chosen: it is the 6px vertical half of the surface
     inset Th carries, plus the 1px that makes a body row taller than the
     header row. It tracks Th, not the spacing grid. */
  padding: 7px var(--gutter-table-cell);
  color: var(--color-text-primary);
  border-bottom: var(--border-width-hairline) solid var(--color-surface-raised);
  white-space: nowrap;
`,gr=f.span`
  display: block;
  font-size: var(--font-size-caption);
  color: var(--color-text-muted);
`,mr=f.span`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0 var(--gap-trailing-mark);
  font-size: var(--font-size-caption);
  color: var(--color-text-muted);
`,We=f.span`
  white-space: nowrap;
`,vr=f.span`
  display: block;
  font-size: var(--font-size-caption);
  color: var(--color-text-muted);
`,Je=f.span`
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
`,xe=f.div`
  display: flex;
  align-items: center;
  gap: var(--gap-related);
`,de=f.button`
  background: var(--color-tag-dark-brown-bg);
  border: var(--border-width-hairline) solid var(--color-nogo-muted);
  color: var(--color-tag-red-fg);
  cursor: pointer;
  font-size: var(--font-size-compact);
  padding: var(--inset-control);
  border-radius: var(--radius-regular);
  &:hover { background: var(--color-nogo-muted); }
`,ue=f.button`
  background: none;
  border: var(--border-width-hairline) solid var(--color-border-strong);
  color: var(--color-text-muted);
  cursor: pointer;
  font-size: var(--font-size-compact);
  padding: var(--inset-control);
  border-radius: var(--radius-regular);
  &:hover { color: var(--color-text-primary); }
`,br=f.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--gap-section);
  padding: var(--inset-table-footer);
  border-top: var(--border-width-hairline) solid var(--color-border-subtle);
`,xr=f.div`
  display: flex;
  align-items: center;
  gap: var(--gap-related);
  min-height: 24px;
`,yr=f.span`
  font-size: var(--font-size-caption);
  color: var(--color-text-muted);
  letter-spacing: calc(0.06em * var(--tracking-scale));
  text-transform: uppercase;
`,Sr=f.th`
  width: 28px;
  padding: var(--inset-surface);
  border-bottom: var(--border-width-hairline) solid var(--color-border-subtle);
`,ye=f.input.attrs({type:"checkbox"})`
  cursor: pointer;
  margin: 0;
`,wr=f.th`
  width: 24px;
  /* The one cell that cannot take --inset-surface beside Th and ThCheckbox: a
     24px column carrying a star glyph needs more vertical than horizontal. At
     (6,8) the content box is 8px and the glyph clips. */
  padding: var(--inset-table-narrow-header);
  font-size: var(--font-size-compact);
  color: var(--color-text-faint);
  border-bottom: var(--border-width-hairline) solid var(--color-border-subtle);
  text-align: center;
`,kr=f.div`
  display: flex;
  align-items: center;
  gap: var(--gap-section);
`,jr=f.label`
  display: inline-flex;
  align-items: center;
  gap: var(--gap-related);
  font-size: var(--font-size-compact);
  color: var(--color-text-muted);
  cursor: pointer;
  user-select: none;
`,Cr=f.span`
  color: var(--color-nogo-muted);
`,Mr=f.button`
  background: none;
  border: var(--border-width-hairline) solid var(--color-border-strong);
  color: var(--color-text-dim);
  cursor: pointer;
  font-size: var(--font-size-compact);
  padding: var(--inset-control);
  border-radius: var(--radius-regular);
  &:hover { color: var(--color-tag-red-fg); border-color: var(--color-nogo-muted); }
`;function Fr(){return typeof crypto<"u"&&crypto.randomUUID?crypto.randomUUID():`mission-${Date.now()}-${Math.random().toString(36).slice(2,8)}`}function Oo(e){const{fixture:t}=e;if(t.frames.length===0)return null;let n=0,r=Number.POSITIVE_INFINITY,o=0,i=Number.POSITIVE_INFINITY,a=Number.NEGATIVE_INFINITY;for(const d of t.frames){const p=JSON.parse(d),v=typeof p=="object"&&p!==null?Reflect.get(p,"meta"):void 0;if(typeof p=="object"&&p!==null&&Reflect.get(p,"carried")===!0||(n+=1,typeof v!="object"||v===null))continue;const g=Reflect.get(v,"deliveredAt");if(typeof g!="number")continue;g<r&&(r=g),g>o&&(o=g);const x=Reflect.get(v,"validAt");typeof x=="number"&&(x<i&&(i=x),x>a&&(a=x))}return n===0?null:(Number.isFinite(r)||(r=0),{meta:{id:e.id??Fr(),...e.flightId===void 0?{}:{flightId:e.flightId},vesselName:e.vesselName||"Unnamed vessel",...e.launchName&&e.launchName!==e.vesselName?{launchName:e.launchName}:{},launchedAt:e.launchedAt,firstFrameUt:r,lastFrameUt:o,...Number.isFinite(i)?{firstValidUt:i,lastValidUt:a}:{},frameCount:t.frames.length,...e.endReason===void 0?{}:{endReason:e.endReason},...e.evaKerbals?.length?{evaKerbals:[...e.evaKerbals]}:{},...e.joinedVesselId===void 0?{}:{joinedVesselId:e.joinedVesselId},...e.joinedVesselName===void 0?{}:{joinedVesselName:e.joinedVesselName},...e.tags?.length?{tags:e.tags.map(d=>({...d}))}:{}},fixture:t})}const $o=16*1024*1024,Po=60;function Tr(e,t){const n=[e.firstValidUt,t.firstValidUt].filter(o=>o!==void 0),r=[e.lastValidUt,t.lastValidUt].filter(o=>o!==void 0);return{...e,vesselName:t.vesselName,launchName:t.launchName,firstFrameUt:Math.min(e.firstFrameUt,t.firstFrameUt),lastFrameUt:Math.max(e.lastFrameUt,t.lastFrameUt),...n.length===0?{}:{firstValidUt:Math.min(...n)},...r.length===0?{}:{lastValidUt:Math.max(...r)},frameCount:e.frameCount+t.frameCount,...t.endReason===void 0?{}:{endReason:t.endReason},...t.evaKerbals===void 0?{}:{evaKerbals:t.evaKerbals},...t.joinedVesselId===void 0?{}:{joinedVesselId:t.joinedVesselId},...t.joinedVesselName===void 0?{}:{joinedVesselName:t.joinedVesselName},...t.tags===void 0?{}:{tags:t.tags}}}const Nr=new tt({name:"MissionHistorySource full-history rebuilds/min",threshold:20,windowMs:6e4,unit:"rebuilds"});class Do{constructor(t){this.missionStore=t}id="missionHistory";name="Mission History";status="connected";flightListSubscribers=new Ut;historyCache=new Map;changesInOrder=new Map;continuations=new Map;async settled(){this.changesInOrder.size!==0&&await Promise.all([...this.changesInOrder.values()])}async connect(){await this.pruneToKeepCount()}disconnect(){}schema(){return lt()}subscribe(t,n){return()=>{}}onStatusChange(t){return()=>{}}configSchema(){return[]}configure(t){}getConfig(){return{}}async queryRange(t,n,r,o){if(!o)return{t:[],v:[]};const i=Nt(t);if(!i)return{t:[],v:[]};const a=await this.getFullHistoryStore(o);if(!a)return{t:[],v:[]};const l=a.isProcessorTopic(i)?a.sampleProcessorRange(i,n,r):a.sampleRange(i,n,r);return l?{t:l.map(d=>d.validAt),v:l.map(d=>d.payload)}:{t:[],v:[]}}async listFlights(){return this.changesInOrder.size>0&&await this.settled(),(await this.missionStore.listMissions()).map(re)}async findMissionForFlight(t){return await this.settled(),(await this.missionStore.listMissions()).find(r=>r.flightId===t)??null}async getFlight(t){const n=await this.missionStore.getMissionMeta(t);return n?re(n):null}async saveMission(t){await this.missionStore.saveMission(t),this.flightListSubscribers.fire(),await this.pruneToKeepCount(t.meta.id)}async saveContractFinish(t){await this.missionStore.saveContractFinish(t),this.flightListSubscribers.fire()}listContractFinishes(){return this.missionStore.listContractFinishes()}async saveMissionPart(t,n,r){let o=t.id;await this.inOrder(t.id,async()=>{const i=await this.continuationOf(t);if(i){o=i.into.id,await this.missionStore.saveMissionPart(Tr(i.into,t),i.firstPart+n,r);return}await this.missionStore.saveMissionPart(t,n,r)}),this.historyCache.delete(o),this.flightListSubscribers.fire(),await this.pruneToKeepCount(o)}async continuationOf(t){if(this.continuations.has(t.id))return this.continuations.get(t.id)??null;const n=t.flightId===void 0?void 0:(await this.missionStore.listMissions()).find(o=>o.flightId===t.flightId&&o.id!==t.id),r=n?{into:n,firstPart:n.partCount??1}:null;return this.continuations.set(t.id,r),r}async pruneToKeepCount(t){const n=nt();if(!(n<=0))try{await this.pruneFlightsKeepLatest({keepCount:n,keepId:t})}catch(r){Re.warn("[MissionHistorySource] keep latest could not prune",{err:String(r)})}}async exportFlight(t){return(await this.missionStore.getMissionFixture(t))?.fixture??{frames:[]}}async saveFlightPrediction(t,n){await this.missionStore.saveMissionPrediction(t,n)}async getFlightPrediction(t){return this.missionStore.getMissionPrediction(t)}async deleteFlight(t){await this.missionStore.deleteMission(t),this.historyCache.delete(t),this.flightListSubscribers.fire()}async clearAllFlights(){await this.missionStore.clearAllMissions(),this.historyCache.clear(),this.flightListSubscribers.fire()}async setFlightStarred(t,n){const r=await this.missionStore.getMissionMeta(t);!r||!!r.starred===n||(await this.missionStore.updateMissionMeta(t,{starred:n}),this.flightListSubscribers.fire())}async setFlightEndReason(t,n,r,o){await this.inOrder(t,async()=>{const i=this.continuations.get(t)?.into.id??t,a=await this.missionStore.getMissionMeta(i);if(!a){Re.warn("[MissionHistorySource] end reason for a mission not stored",{id:t});return}a.endReason===void 0&&(await this.missionStore.updateMissionMeta(i,{endReason:n,...o===void 0?{}:{joinedVesselId:o},...r===void 0?{}:{joinedVesselName:r}}),this.flightListSubscribers.fire())})}inOrder(t,n){const r=this.changesInOrder.get(t),o=r?r.then(n,n):n(),i=o.catch(()=>{});return this.changesInOrder.set(t,i),i.then(()=>{this.changesInOrder.get(t)===i&&this.changesInOrder.delete(t)}),o}async reopenFlight(t){await this.missionStore.updateMissionMeta(this.continuations.get(t)?.into.id??t,{endReason:void 0,joinedVesselId:void 0,joinedVesselName:void 0}),this.flightListSubscribers.fire()}async addChapter(t,n){const r=await this.missionStore.getMissionMeta(t);if(!r)return null;const i={id:n.id??(typeof crypto<"u"&&crypto.randomUUID?crypto.randomUUID():`ch-${Date.now()}-${Math.random().toString(36).slice(2,8)}`),label:n.label,startMs:n.startMs,endMs:n.endMs},a=[...r.chapters??[],i];return await this.missionStore.updateMissionMeta(t,{chapters:a}),this.flightListSubscribers.fire(),re({...r,chapters:a})}async updateChapter(t,n,r){const o=await this.missionStore.getMissionMeta(t);if(!o)return null;const i=(o.chapters??[]).map(a=>a.id===n?{...a,...r}:a);return await this.missionStore.updateMissionMeta(t,{chapters:i}),this.flightListSubscribers.fire(),re({...o,chapters:i})}async removeChapter(t,n){const r=await this.missionStore.getMissionMeta(t);if(!r)return null;const o=(r.chapters??[]).filter(i=>i.id!==n);return await this.missionStore.updateMissionMeta(t,{chapters:o}),this.flightListSubscribers.fire(),re({...r,chapters:o})}async pruneFlightsKeepLatest(t){const n=await this.missionStore.pruneMissionsKeepLatest(t);for(const r of n)this.historyCache.delete(r);return n.length>0&&this.flightListSubscribers.fire(),n}onFlightListChange(t){return this.flightListSubscribers.add(t)}evictFullHistoryStore(t){t?this.historyCache.delete(t):this.historyCache.clear()}async getFullHistoryStore(t){const n=this.historyCache.get(t);if(n)return n;const r=(async()=>{const o=await this.missionStore.getMissionFixture(t);if(!o)throw new Error(`mission fixture not found: ${t}`);return Nr.record(),Vt(o.fixture)})();this.historyCache.set(t,r);try{return await r}catch{this.historyCache.delete(t);return}}}function re(e){const t=Math.max(0,(e.lastFrameUt-e.firstFrameUt)*1e3);return{id:e.id,vesselName:e.vesselName,launchName:e.launchName,launchedAt:e.launchedAt,lastSampleAt:e.launchedAt+t,lastMissionTime:e.lastFrameUt-e.firstFrameUt,sampleCount:e.frameCount,starred:e.starred,chapters:e.chapters,outcome:void 0,endReason:e.endReason,evaKerbals:e.evaKerbals,joinedVesselId:e.joinedVesselId,joinedVesselName:e.joinedVesselName,tags:e.tags,firstFrameUt:e.firstFrameUt,lastFrameUt:e.lastFrameUt,firstValidUt:e.firstValidUt,lastValidUt:e.lastValidUt}}const Ar="bodies.texture.",Er=/^[A-Za-z0-9_-]$/;function Rr(e){let t="";for(const n of new TextEncoder().encode(e)){const r=String.fromCharCode(n);t+=Er.test(r)?r:`%${n.toString(16).toUpperCase().padStart(2,"0")}`}return Ar+t}const Ir=new tt({name:"Body maps received/sec",threshold:10,windowMs:1e3,unit:"maps"}),Xe=new Map;function zr(e,t){const n=Xe.get(e);if(n?.png===t)return n.url;Ir.record(),n&&URL.revokeObjectURL(n.url);const r=t,o=URL.createObjectURL(new Blob([r],{type:"image/png"}));return Xe.set(e,{png:t,url:o}),o}function Vo(e){const t=At(),n=e?Rr(e):void 0,[r,o]=h.useState(void 0);if(h.useEffect(()=>{if(!(!t||!n))return t.subscribe(n,i=>{const a=Array.isArray(i)?i[0]:void 0;o({topic:n,url:a instanceof Uint8Array&&a.byteLength>0?zr(n,a):null})})},[t,n]),!(!n||!r||r.topic!==n))return r.url}function ut(e){const t=new Set(e.parts.map(o=>Number(o.id))),n=e.parts.map(Lr),r=n.find(o=>o.parentFlightId==null)??n.find(o=>!t.has(o.parentFlightId));for(const o of n)o.parentFlightId!=null&&!t.has(o.parentFlightId)&&(o.parentFlightId=r&&r!==o?r.flightId:null);return{topologySeq:e.parts.length,rootFlightId:r?r.flightId:0,parts:n}}function je(e){return e?[e.x.magnitude,e.y.magnitude,e.z.magnitude]:void 0}function Lr(e){return{flightId:Number(e.id),persistentId:Number(e.id),parentFlightId:e.parentId!=null?Number(e.parentId):null,fuelLineTarget:e.fuelLineTargetId!=null?Number(e.fuelLineTargetId):null,name:e.name,title:e.title,manufacturer:"",category:e.category,categoryOrdinal:e.categoryOrdinal??null,inverseStage:e.inverseStage??null,crewCapacity:0,maxTemp:e.maxTemp?.magnitude??null,crashTolerance:0,dryMass:e.dryMass?.magnitude??null,orgPos:[O(e.position.x),O(e.position.y),O(e.position.z)],up:je(e.up),forward:je(e.forward),bounds:{size:{x:O(e.bounds.size.x),y:O(e.bounds.size.y),z:O(e.bounds.size.z)},center:e.bounds.center?{x:O(e.bounds.center.x),y:O(e.bounds.center.y),z:O(e.bounds.center.z)}:void 0},shape:e.shape??void 0,shapePoses:Ur(e.shapePoses),fairing:Or(e.fairing),modules:e.modules}}function Ur(e){if(!(!e||e.length===0))return e.map(({mesh:t,shown:n,transform:r})=>r&&r.length===12?{mesh:t,shown:n,transform:r.map(o=>o.magnitude)}:{mesh:t,shown:n})}function Or(e){if(!e)return;const t=je(e.axis)??[0,0,0],n=e.rings.map(O),r=[];for(let o=0;o+1<n.length;o+=2)r.push({h:n[o],r:n[o+1]});return{pivot:{x:O(e.pivot.x),y:O(e.pivot.y),z:O(e.pivot.z)},axis:{x:t[0],y:t[1],z:t[2]},rings:r}}function $r(e){return e.currentTemp==null?null:{temperature:Ie(e.currentTemp.magnitude),maxTemperature:e.maxTemp==null?null:Ie(e.maxTemp.magnitude),temperatureK:e.currentTemp.magnitude,maxTemperatureK:e.maxTemp?.magnitude??null}}function Pr(e){const t=new Map;if(!e)return t;for(const n of e.parts)t.set(Number(n.id),$r(n));return t}function Dr(e){const t={};for(const[n,r]of Object.entries(e.resources))t[n]={amount:r.amount?.magnitude??null,maxAmount:r.maxAmount?.magnitude??null,...r.flow!=null?{flow:r.flow.magnitude}:{},...r.nominalFlow!=null?{nominalFlow:r.nominalFlow.magnitude}:{},...r.unratedProcess===!0?{unratedProcess:!0}:{}};return t}function ht(e){const t=new Map;if(!e)return t;for(const n of e.parts)t.set(Number(n.id),Dr(n));return t}function Vr(e){return{type:e.type,state:e.state,...e.tracking!=null?{tracking:e.tracking}:{},...e.flameout!=null?{flameout:e.flameout}:{}}}function Br(e){if(e.moduleStates!=null)return{seq:e.moduleStates.length,modules:e.moduleStates.map(Vr)}}function _r(e){const t=new Map;if(!e)return t;for(const n of e.parts){const r=Br(n);r&&t.set(Number(n.id),r)}return t}function O(e){return e.magnitude}function ft(e){return Array.from(new TextEncoder().encode(e),t=>/[A-Za-z0-9_-]/.test(String.fromCharCode(t))?String.fromCharCode(t):`%${t.toString(16).toUpperCase().padStart(2,"0")}`).join("")}function Bo(e,t){return`spaceCenter.craft.${e}.${ft(t)}.parts`}function _o(e,t){const n=ft(t),r=Ce(`spaceCenter.craft.${e}.${n}.parts`),o=r.state==="observed"||r.state==="held"?r.value:void 0;return h.useMemo(()=>{if(!o)return;const i=Et("CraftFileParts",structuredClone(o));return{topology:ut(i),resourcesByFlightId:ht(i)}},[o])}const Kr=[];function Hr(e){const t=[ge(e.dvRadial,0),ge(e.dvNormal,0),ge(e.dvPrograde,0)];return{id:e.id,UT:e.ut.magnitude,deltaV:t,frame:e.frame??null,deltaVMagnitude:e.dvTotal?.magnitude??Math.hypot(t[0],t[1],t[2]),deltaVRemaining:e.dvRemaining??null,ignitionUt:e.ignitionUt?.magnitude??null,cutoffUt:e.cutoffUt?.magnitude??null,orbitPatches:e.patches??[]}}function Ko(){const e=Ce("vessel.maneuver"),t=e.state==="observed"||e.state==="held"?e.value.nodes:void 0;return h.useMemo(()=>!Array.isArray(t)||t.length===0?Kr:t.map(Hr),[t])}const Gr="parts.shape.";function Yr(e){return`${Gr}${e}`}function qr(e){const t=atob(e),n=new Uint8Array(t.length);for(let r=0;r<t.length;r++)n[r]=t.charCodeAt(r);return n}function Ze(e){const t=qr(e),n=new DataView(t.buffer,t.byteOffset,t.byteLength),r=new Uint16Array(t.byteLength>>1);for(let o=0;o<r.length;o++)r[o]=n.getUint16(o*2,!0);return r}function Wr(e){const t=[];for(const n of e.meshes){const r=Ze(n.positions),o=Ze(n.indices),i=[n.min.x,n.min.y,n.min.z],a=[n.max.x,n.max.y,n.max.z],l=new Float32Array(r.length-r.length%3);for(let p=0;p<l.length;p++){const v=p%3;l[p]=i[v]+r[p]/65535*(a[v]-i[v])}const d=l.length/3;o.length%3!==0||o.some(p=>p>=d)||t.push({key:n.key,shown:n.shown,positions:l,indices:o,sourceTriangles:n.sourceTriangles})}return{name:e.name,variant:e.variant??null,meshes:t}}const Qe=new Map;function Jr(e,t){const n=Qe.get(e);if(n&&n.wire===t)return n.shape;const r=Wr(t);return Qe.set(e,{wire:t,shape:r}),r}function Ho(e){const t=Ce(Yr(e)),n=t.state==="observed"||t.state==="held"?t.value:void 0;return h.useMemo(()=>n?Jr(e,n):void 0,[e,n])}function Go(e){const t=Me("vessel.parts"),n=t.state==="observed"||t.state==="held"?t.value:void 0,r=h.useMemo(()=>Pr(n),[n]),o=h.useMemo(()=>ht(n),[n]),i=h.useMemo(()=>_r(n),[n]),a=[...e].sort((l,d)=>l-d).join(",");return h.useMemo(()=>{const l=a.length===0?[]:a.split(",").map(Number),d=new Map;for(const p of l)d.set(p,{thermal:r.get(p)??null,resources:o.get(p)??{},partState:i.get(p)});return d},[a,r,o,i])}const et=Object.freeze({status:"none"}),Xr={t:[],readings:[]};function pt(e){return e==="recorded"||e==="last-before-blackout"?e:void 0}function Zr(e){return e!==null&&typeof e=="object"&&"magnitude"in e}function Qr(e,t){if(Zr(e))return{value:e,...t};if(typeof e=="number")return{value:Rt(t.lo.unit,e),...t}}function eo(e){const t=wn(e);if(t===void 0)return Xr;const n=new Map;for(const i of e.spans??[]){const a=pt(i.status);if(a!==void 0)for(let l=i.from;l<=i.to;l++)n.set(l,a)}let r;const o=e.t.map((i,a)=>{const l=he("ut",i),d=t.payloads[a],p=t.modelled.get(a);if(p!==void 0){const g={status:"available",modelled:d,atUt:l,beyondReceived:!0,basis:p.basis,band:p.band?Qr(d,p.band):void 0};return r===void 0?{state:"pending",reckoning:g}:{state:"held",value:r.payload,asOfUt:r.at,grade:"held",reckoning:g}}r={payload:d,at:l};const v=n.get(a);return v!==void 0?{state:"held",value:d,asOfUt:l,grade:v,reckoning:et}:{state:"observed",value:d,atUt:l,reckoning:et}});return{t:e.t,readings:o,basis:e.basis,breaks:e.breaks,bridges:e.bridges,windowEndAt:e.windowEndAt,interpolation:e.interpolation,...e.spread?{spread:e.spread}:{}}}function Yo(e,t,n,r){const o=at(Xt(e),t,n,r);return h.useMemo(()=>eo(o),[o])}function to(e,t,n,r){if(r===void 0)return null;if(t!==null&&t.status===r)return t.to=n,t;const o={from:n,to:n,status:r};return e.push(o),o}function no(e,t,n,r,o){if(r===void 0)return null;if(t!==null&&t.basis===r&&t.bandKind===o?.kind)return t.to=n,o!==void 0&&(t.bandLo?.push(o.lo),t.bandHi?.push(o.hi)),t;const i=o!==void 0?{from:n,to:n,basis:r,bandLo:[o.lo],bandHi:[o.hi],bandKind:o.kind}:{from:n,to:n,basis:r};return e.push(i),i}function ro(e){const t=J(e);return typeof t=="number"?t:Number.NaN}function oo(e){const[t,n]=it(e?.lo,e?.hi);if(!(e===void 0||t===void 0||n===void 0))return{lo:t,hi:n,kind:e.kind}}function qo(e){const t=[],n=[];let r;const o={t:[],v:[],basis:e.basis,breaks:[],spans:t,reckoned:n,bridges:[],windowEndAt:e.windowEndAt,interpolation:e.interpolation},i=new Set(e.breaks??[]),a=new Map((e.bridges??[]).map(g=>[g.to,g])),l=new Map;let d=null,p=null,v=!1;for(let g=0;g<e.t.length;g++){i.has(g)&&(v=!0);const x=e.readings[g],F=x.reckoning.status==="available"?x.reckoning:void 0,S=ro(F?F.modelled:x.value);if(Number.isNaN(S))continue;const C=o.t.length,z=v&&C>0;z&&o.breaks.push(C),v=!1,l.set(g,C);const k=a.get(g);k!==void 0&&!z&&l.get(g-1)===C-1&&k.v.every(Number.isFinite)&&o.bridges.push({...k,to:C}),o.t.push(e.t[g]),o.v.push(S),e.spread&&(r??={lo:[],hi:[]},r.lo.push(e.spread.lo[g]),r.hi.push(e.spread.hi[g]));const L=F===void 0&&x.state==="held"?pt(x.grade):void 0;d=to(t,d,C,L),p=no(n,p,C,F?.basis,oo(F?.band))}return r&&(o.spread=r),o}function Wo(){const e=It(),t=h.useCallback(r=>e?e.subscribeFrame(r):()=>{},[e]),n=h.useCallback(()=>e?.clock.getEpoch(),[e]);return h.useSyncExternalStore(t,n,n)}function Jo(){const e=Me("vessel.parts"),t=e.state==="observed"||e.state==="held"?e.value:void 0;return h.useMemo(()=>t?ut(t):void 0,[t])}const so=new Set(["vessel.flight","vessel.orbit","vessel.propulsion","vessel.resources"]);function io(e){return te(e.split(".")[0])}function Xo(e,t=new Set(ne())){const n=zt(e.topic);if(t.has(e.topic)){const o=e.topic.split(".").slice(1).join("."),i=n??(o===""?void 0:te(o)),a=i===void 0?e.label:`${i} › ${e.label}`,l=io(e.topic);return{group:l,label:a,summary:`${l} › ${a}`,common:!1}}const r=n??te(e.topic);return{group:r,label:e.label,summary:`${r} › ${e.label}`,common:so.has(e.topic)}}export{Xo as A,Ar as B,No as C,To as D,sn as E,Uo as F,Vo as G,_o as H,Eo as I,_n as J,Ho as K,Go as L,Do as M,Lo as N,Yo as O,Gr as P,at as Q,rt as R,Wo as S,ct as T,Jo as U,Ro as V,Oo as W,Tr as X,$o as Y,Po as Z,oe as a,ht as b,Qt as c,ut as d,it as e,Rr as f,_r as g,ft as h,Bo as i,Wr as j,Jr as k,ze as l,zo as m,pe as n,lt as o,Io as p,te as q,Dn as r,Bn as s,Yr as t,Ko as u,qo as v,J as w,ro as x,tn as y,Ao as z};
