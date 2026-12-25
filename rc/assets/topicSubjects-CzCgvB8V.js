import{j as i}from"./ext-react-jsx-runtime-Cf8x2fCZ.js";import{eR as fe,d$ as mt,s as vt,eP as Ae,gm as ne,a0 as bt,bJ as xt,g4 as yt,gg as St,gr as wt,gq as kt,ha as jt,gc as Ct,he as Mt,cE as Ft,eQ as Y,eN as At,v as he,P as tt,d3 as Tt,u as Nt,dV as Ce,eB as Et,Q as ge,g9 as Rt,a as zt,hh as It}from"./provider-arc-D3QwSZNf.js";import{r as h}from"./ext-react-C0MU9AHG.js";import{l as nt,D as le,s as Lt,L as Ut}from"./ksp-enum-names-DP038EKo.js";import{m as Ot,u as $t}from"./wait-ends-Ds0WRgTR.js";import"./logger-2_QM1wvD.js";import"./use-command-djpRXmxn.js";import{j as Pt,p as Me}from"./use-transmissions-4QXgod-h.js";import"./provider-patches-DrwnWP4E.js";import{u as Dt,e as Vt}from"./websocket-transport-DCSOxg_w.js";import{y as Z,I as Se,ax as Bt,b6 as _t,E as Kt,w as Te,$ as Ht,B as Gt}from"./Modal-DJoTAbwP.js";import{G as qt,M as Ne,N as Yt}from"./Notice-FYk-WaOW.js";import{N as Ee,T as we}from"./contributionsRead-e0MBhjEa.js";import"./processorPerfBudget-Cu74cmPW.js";import{l as Re}from"./index-BlktaoCv.js";import{j as Wt,D as Jt}from"./highContrast-BGjSTpJC.js";import f from"./ext-styled-components-DeiMR9EC.js";import{s as Xt}from"./types-DmqHi0GO.js";import{k as ze}from"./orbital-D3HnUwke.js";import{e as Zt}from"./topic-fields-Cvc4Mg6a.js";const oe="replay",rt="flight",Qt="title",en=[.5,1,2,5,10,50],se=e=>({startUt:0,endUt:0,samples:[],noTimeline:e});function tn(e,t){let n=Number.POSITIVE_INFINITY,r=Number.NEGATIVE_INFINITY,o,s;for(const d of e){const p=JSON.parse(d);if(typeof p!="object"||p===null)continue;const x=p;if(x.type!=="stream-data"&&x.type!=="event")continue;const v=Number(x.meta?.validAt);if(Number.isFinite(v)){if(x.carried!==!0&&(n=Math.min(n,v),r=Math.max(r,v)),x.topic==="vessel.flight"&&x.carried!==!0&&s===void 0){const S=x.payload?.altitudeAsl;s=typeof S=="number"&&Number.isFinite(S)?S:void 0}if(x.topic==="vessel.identity"){const S=Number(x.payload?.launchUt);Number.isFinite(S)&&S>0&&(o=S)}}}if(!(r>n))return se("Nothing recorded");const a=o===void 0||o>n?n:o,l=t&&s!==void 0&&s<=nn?rn(t,a):[];return{startUt:n,endUt:r,samples:[],frames:e,rates:en,...o===void 0||o>n?{}:{launchUt:o},...l.length>0?{runs:l}:{}}}const nn=2e3;function rn(e,t){return e.runs.map(n=>({weight:n.weight,landed:n.landed,samples:n.track.map(r=>({topic:"vessel.flight",validAt:t+r.t,payload:{latitude:r.latitude,longitude:r.longitude,altitudeAsl:r.altitude}}))}))}function on(){return fe("missionHistory")}Ot(oe,{start:({inputs:e,publish:t})=>{const n=e[rt],r=on();let o=!1;return n?r?(Promise.all([r.exportFlight(n),r.getFlightPrediction(n).catch(()=>null)]).then(([s,a])=>{o||t(s.frames.length===0?se("Recording not found"):tn(s.frames,a))}).catch(()=>{o||t(se("Recording not found"))}),()=>{o=!0}):(t(se("No recordings on this screen")),()=>{}):(t(se("No recording chosen")),()=>{})}});const ot={recording:!1,vesselName:null,frameCount:0,saveFailure:null};let W=ot;const ie=new Set;function Ie(){return W}function No(e){W={...e,saveFailure:W.saveFailure};for(const t of ie)t()}function Eo(e){if(W.saveFailure!==e){W={...W,saveFailure:e};for(const t of ie)t()}}function sn(e){return ie.add(e),()=>{ie.delete(e)}}function Ro(){W=ot,ie.clear()}function me(){return fe("missionHistory")}function Q(e){if(!Number.isFinite(e)||e<0)return"00:00";const t=Math.floor(e/1e3),n=Math.floor(t/3600),r=Math.floor(t%3600/60),o=t%60;return n>0?`${n}:${String(r).padStart(2,"0")}:${String(o).padStart(2,"0")}`:`${String(r).padStart(2,"0")}:${String(o).padStart(2,"0")}`}function ce(e){const t=e.trim();if(t==="")return null;if(!t.includes(":")){const a=Number(t);return Number.isFinite(a)&&a>=0?a*1e3:null}const n=t.split(":").map(a=>a.trim());if(n.some(a=>a===""||!/^\d+(\.\d+)?$/.test(a)))return null;const r=n.map(Number),s=r.length===2?r[0]*60+r[1]:r.length===3?r[0]*3600+r[1]*60+r[2]:null;return s===null?null:s*1e3}function an({flight:e,onChange:t}){const n=e.chapters??[],r=Math.max(0,e.lastSampleAt-e.launchedAt),[o,s]=h.useState(""),[a,l]=h.useState(""),[d,p]=h.useState(""),[x,v]=h.useState(null),[S,A]=h.useState(null),[y,C]=h.useState(""),[I,k]=h.useState(""),[L,D]=h.useState(""),[j,T]=h.useState(null);function V(g){A(g.id),C(g.label),k(Q(g.startMs)),D(Q(g.endMs)),T(null)}function N(){A(null),T(null)}async function R(){const g=me();if(!g)return;const w=ce(a),E=ce(d);if(o.trim()===""){v("Label required");return}if(w===null||E===null){v("Start and end must be mm:ss");return}if(E<=w){v("End must be after start");return}v(null),await g.addChapter(e.id,{label:o.trim(),startMs:w,endMs:E}),s(""),l(""),p(""),t()}async function q(g){const w=me();if(!w)return;const E=ce(I),X=ce(L);if(y.trim()===""){T("Label required");return}if(E===null||X===null){T("Start and end must be mm:ss");return}if(X<=E){T("End must be after start");return}T(null),await w.updateChapter(e.id,g,{label:y.trim(),startMs:E,endMs:X}),A(null),t()}async function $(g){const w=me();w&&(await w.removeChapter(e.id,g),S===g&&N(),t())}return i.jsxs(ln,{children:[i.jsx(cn,{children:"Chapters"}),n.length===0?i.jsx(dn,{children:"No chapters yet. Add markers to slice the flight."}):i.jsx(un,{children:n.slice().sort((g,w)=>g.startMs-w.startMs).map(g=>{const w=S===g.id;return i.jsx(hn,{children:w?i.jsxs(i.Fragment,{children:[i.jsx(Z,{type:"text",value:y,onChange:E=>C(E.target.value),"aria-label":"Chapter label"}),i.jsx(Z,{type:"text",value:I,onChange:E=>k(E.target.value),"aria-label":"Chapter start (mm:ss)",placeholder:"mm:ss"}),i.jsx(Z,{type:"text",value:L,onChange:E=>D(E.target.value),"aria-label":"Chapter end (mm:ss)",placeholder:"mm:ss"}),i.jsxs(Le,{children:[i.jsx(vn,{type:"button",onClick:()=>void q(g.id),children:"Save"}),i.jsx(bn,{type:"button",onClick:N,children:"Cancel"})]})]}):i.jsxs(i.Fragment,{children:[i.jsx(fn,{title:g.label,children:g.label}),i.jsxs(pn,{children:[Q(g.startMs)," – ",Q(g.endMs)]}),i.jsxs(gn,{children:["(",Q(g.endMs-g.startMs),")"]}),i.jsxs(Le,{children:[i.jsx(mn,{type:"button",onClick:()=>V(g),children:"edit"}),i.jsx(Se,{type:"button",onClick:()=>void $(g.id),"aria-label":`Remove chapter ${g.label}`,children:"×"})]})]})},g.id)})}),j&&i.jsx(Ue,{children:j}),i.jsxs(xn,{children:[i.jsx(Z,{type:"text",placeholder:"Chapter name",value:o,onChange:g=>s(g.target.value),"aria-label":"New chapter label"}),i.jsx(Z,{type:"text",placeholder:"0:00",value:a,onChange:g=>l(g.target.value),"aria-label":"New chapter start (mm:ss)"}),i.jsx(Z,{type:"text",placeholder:Q(r),value:d,onChange:g=>p(g.target.value),"aria-label":"New chapter end (mm:ss)"}),i.jsx(yn,{type:"button",onClick:()=>void R(),children:"+ add"})]}),x&&i.jsx(Ue,{children:x})]})}const ln=f.div`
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
`,st=new WeakMap;function Sn(e,t){st.set(e,t)}function wn(e){return st.get(e)}const ke={t:[],v:[]};function kn(e){switch(e){case Ae.LastBeforeBlackout:return"last-before-blackout";case Ae.Recorded:return"recorded";default:return null}}function jn(e){const t=[];let n=null;for(let r=0;r<e.length;r++){const o=kn(e[r].meta.staleness);if(o===null){n=null;continue}if(n!==null&&n.status===o){n.to=r;continue}n={from:r,to:r,status:o},t.push(n)}return t}const ve=new WeakMap;function Cn(e){const t=ve.get(e);if(t)return t;const n=e.v.map(a=>{const l=J(a);return typeof l=="number"?l:Number.NaN}),r=e.swing;if(r){const a=J(r.lo),l=J(r.hi);if(typeof a=="number"&&typeof l=="number"){const d={t:e.t,v:n,basis:e.basis,swing:{lo:a,hi:l}};return ve.set(e,d),d}}const o=e.band,s=o&&o.length===n.length?{t:e.t,v:n,basis:e.basis,bandLo:n.map((a,l)=>a-o[l]),bandHi:n.map((a,l)=>a+o[l]),bandKind:"measured"}:{t:e.t,v:n,basis:e.basis};return ve.set(e,s),s}function Mn(e,t){return e.length===t.length&&e.every((n,r)=>n.to===t[r].to&&n.v===t[r].v)}function Fn(e,t){return e.length===t.length&&e.every((n,r)=>n.from===t[r].from&&n.to===t[r].to&&n.status===t[r].status)}function Oe(e,t){return e===void 0||t===void 0?e===t:e.length===t.length&&e.every((n,r)=>Object.is(n,t[r]))}function An(e,t){return e.length===t.length&&e.every((n,r)=>n.from===t[r].from&&n.to===t[r].to&&n.basis===t[r].basis&&n.bandKind===t[r].bandKind&&Oe(n.bandLo,t[r].bandLo)&&Oe(n.bandHi,t[r].bandHi))}function Tn(e,t){return e===void 0||t===void 0?e===t:e.lo.length===t.lo.length&&e.lo.every((n,r)=>Object.is(n,t.lo[r]))&&e.hi.every((n,r)=>Object.is(n,t.hi[r]))}function it(e,t){return[e?.toWire(),t?.toWire()]}function Nn(e,t,n,r,o){const s=new Map((t.sampleRange(n,r,o)??[]).map(d=>[d.validAt,JSON.stringify(d.payload)])),a=[];let l;for(const d of e){const p=s.get(d.validAt)??JSON.stringify(d.payload);p!==l&&(l=p,a.push(d))}return a}function En(e,t,n){const r=e[e.length-1];if(!r||r.validAt<t)return[];const o=Math.min(t,r.validAt-n);let s=0;for(;s+1<e.length&&e[s+1].validAt<=o;)s++;return e.slice(s)}function Rn(e,t,n){const r=e[0];if(!r||r.validAt<=t)return e;const o=n(Number.NEGATIVE_INFINITY,t)?.at(-1);return o?[o,...e]:e}function J(e){return e!==null&&typeof e=="object"&&"magnitude"in e?e.magnitude:e}function zo(e,t){return at(e,t,void 0)}function at(e,t,n,{leadIn:r=!1}={}){const o=h.useRef(ke),s=h.useRef(void 0),a=e,{client:l,store:d}=mt(a),p=h.useCallback(v=>{if(!l||!d)return()=>{};const S=vt(l,d,a),A=d.spanRunTopics(a).map(I=>l.subscribe(I,()=>{})),y=d.holdWindow(a,t),C=d.subscribeFrame(v);return()=>{C(),y();for(const I of A)I();S()}},[l,d,a,t]),x=h.useCallback(()=>{if(!d)return ke;const v=d.currentFrame(),S=n??v.viewUt,A=`${a}\0${r}\0${t}\0${S}\0${d.clock.getEpoch()}\0${d.sampleStatus(a,v)}\0${d.dataRevision()}`;if(s.current===A)return o.current;const y=zn(d,a,t,S,o.current,r);return s.current=A,o.current=y,y},[d,a,t,n,r]);return h.useSyncExternalStore(p,x)}function zn(e,t,n,r,o,s){const a=r-n,l=e.tagsOf(t),d=s&&l.kind!=="event",p=(m,M)=>e.isProcessorTopic(t)?e.sampleProcessorRange(t,m,M):e.sampleRange(t,m,M),x=p(d?a-n:a,r),v=d?En(Rn(x??[],a,p),a,n):x,S=e.sampleReckonedTail(t,a,r),A=l.kind==="event"?"none":l.kind==="discrete"?"step":"linear",y=l.kind==="event"?Nn(v??[],e,l.topic,a,r):v??[];if(y.length===0&&S.length===0)return ke;const C=y.map(m=>m.validAt),I=l.kind==="event"?void 0:Dt(e,t,a,r),k=y.map(m=>J(m.payload)),L=y.map(m=>m.payload),D=new Map,j=[],T=[];for(let m=0;m<y.length;m++){if(m===0)continue;if(A==="none")break;if(y[m].meta.gapSinceUt!=null){j.push(m);continue}if(Object.is(k[m],k[m-1]))continue;const M=e.gapModel(t,y[m-1],y[m]);if(M?.carried===!1){j.push(m);continue}M?.carried&&T.push({to:m,...Cn(M)})}const V=jn(y),N=[];for(const m of S){const M=C.length;C.push(m.atUt),k.push(J(m.value)),L.push(m.value);const{bandLo:P,bandHi:G}=m,[U,B]=it(P,G),_=U!==void 0&&B!==void 0?m.bandKind:void 0;D.set(M,{basis:m.basis,band:P!==void 0&&G!==void 0&&_!==void 0?{lo:P,hi:G,kind:_}:void 0});const u=N[N.length-1],c=u!==void 0&&u.basis===m.basis&&u.to===M-1&&u.bandKind===_;if(u!==void 0&&c){u.to=M,U!==void 0&&B!==void 0&&_!==void 0&&(u.bandLo?.push(U),u.bandHi?.push(B));continue}if(U!==void 0&&B!==void 0&&_!==void 0){N.push({from:M,to:M,basis:m.basis,bandLo:[U],bandHi:[B],bandKind:_});continue}N.push({from:M,to:M,basis:m.basis})}let R;if(I){const m=[],M=[];for(let P=0;P<C.length;P++){const G=P<y.length?I.get(C[P]):void 0,U=k[P],B=P<y.length&&typeof U=="number";m.push(B?Math.min(G?.lo??U,U):Number.NaN),M.push(B?Math.max(G?.hi??U,U):Number.NaN)}R={lo:m,hi:M}}const q=y.length>0?C[y.length-1]:-1,$=N.length===0&&y.length>0&&A!=="none"&&e.sampleStatus(t,e.currentFrame())==="live"&&Math.floor(r)>q,g=N.length>0?r:$?Math.floor(r):void 0,w=o,E=w.breaks??[];if(w.t.length===C.length&&w.t.every((m,M)=>m===C[M])&&w.v.every((m,M)=>Object.is(m,k[M]))&&E.length===j.length&&E.every((m,M)=>m===j[M])&&Mn(w.bridges??[],T)&&Fn(w.spans??[],V)&&An(w.reckoned??[],N)&&Tn(w.spread,R)&&w.windowEndAt===g&&(w.interpolation??"linear")===A)return w;const ae={t:C,v:k,basis:"ut-seconds",breaks:j,bridges:T,spans:V,reckoned:N,...R?{spread:R}:{},interpolation:A,windowEndAt:g};return Sn(ae,{payloads:L,modelled:D}),ae}const In=Object.freeze({ag:"AG",asl:"ASL",eva:"EVA",lan:"LAN",lat:"latitude",lon:"longitude",met:"MET",sas:"SAS",soi:"SOI",twr:"TWR",ut:"UT"});function te(e){const t=e.split(".").flatMap(s=>s.split(/(?=[A-Z])/)).map(s=>s.toLowerCase()).filter(s=>s.length>0).map(s=>In[s]??s);if(t.length===0)return e;const[n,...r]=t;return[n===n.toUpperCase()?n:n[0].toUpperCase()+n.slice(1),...r].join(" ")}function Ln(e,t){const n=t.split("."),r=[];let o=[],s=!1;for(let a=0;a<n.length;a++){const l=Ct(e,n.slice(0,a+1).join("."));if(l===void 0){o.push(n[a]);continue}o.length>0&&r.push(te(o.join("."))),o=[],r.push(l),s=!0}return s?(o.length>0&&r.push(te(o.join("."))),r.join(" › ")):te(t)}function Un(e,t,n){return n.has(e)?!0:jt(`${e}.${t}`)?.rawTopic===e}const On=Object.freeze({"vessel.target":"Target"});function $n(e,t){const n=Ln(e,t),r=On[e];if(r===void 0)return n;const o=n.split(" ")[0],s=o===o.toUpperCase()?n:n[0].toLowerCase()+n.slice(1);return`${r} ${s}`}function Pn(e,t){return{key:`${e}.${t.path}`,label:$n(e,t.path),group:e,unit:t.unit,kind:t.kind,topic:e,fieldPath:t.path,...t.enumEncoding===void 0?{}:{enumEncoding:t.enumEncoding}}}function Dn(e,t){const n=new Set(t),r=[...new Set([...St(),...e,...t])].filter(l=>!wt(l)).sort(),o=[],s=[],a=[];for(const l of r){if(kt(l)){a.push(l);continue}const d=Zt(l).filter(p=>Un(l,p.path,n));if(d.length===0){s.push(l);continue}for(const p of d)o.push(Pn(l,p))}return{keys:o,undescribed:s,collections:a}}function pe(){return[...bt.map(e=>e.topic),...xt().map(e=>e.topic)]}let be;function Fe(e,t){const n=`${e.join(",")}|${t.join(",")}|${yt()}`;if(be?.key===n)return be.built;const r=Dn(e,t);return be={key:n,built:r},r}function lt(e=ne(),t=pe()){return Fe(e,t).keys}function Vn(e){const t=e.kind;return t!==void 0?t==="quantity":e.unit!==void 0&&!Bn.has(e.unit)}const Bn=new Set(["bool","enum","flag","id","raw","text"]);function _n(e){return e.kind==="enum"?e.enumEncoding!==void 0:e.kind==="quantity"||e.kind==="text"||e.kind==="flag"}function Io(e,t){const n=e?.enumEncoding;return n?.by!=="ordinal"||typeof t!="number"?t:n.names[t]??t}function Lo(e=ne(),t=pe()){return Fe(e,t).undescribed}function Uo(e=ne(),t=pe()){return Fe(e,t).collections}function $e(){return pe().join(",")}function ct(){const e=h.useSyncExternalStore(Mt,ne,ne),t=h.useSyncExternalStore(Ft,$e,$e);return h.useMemo(()=>lt(e,t.split(",")),[e,t])}function Kn(){const e=ct();return h.useMemo(()=>e.filter(Vn),[e])}function Oo(){const e=ct();return h.useMemo(()=>e.filter(_n),[e])}const Pe=["var(--color-accent-fg)","var(--color-info-mark)","var(--color-warn-mark)","var(--color-tag-purple-fg)","var(--color-nogo-mark)","var(--color-info-mark)","var(--color-warn-mark)","var(--color-accent-fg)"];function De(){return fe("missionHistory")}function Hn({missionId:e,fromUt:t,toUt:n}){const r=Kn(),[o,s]=h.useState(new Set),[a,l]=h.useState([]),[d,p]=h.useState(!1),[x,v]=h.useState(null);h.useEffect(()=>()=>{De()?.evictFullHistoryStore(e)},[e]);const S=h.useMemo(()=>r.map(j=>({key:j.key,label:j.label??j.key,unit:j.unit,group:qn(j.key)})),[r]);h.useEffect(()=>{const j=De();if(!j||o.size===0){l([]),v(null);return}let T=!1;p(!0),v(null);const V=[...o];return Promise.all(V.map(N=>j.queryRange(N,t,n,e))).then(N=>{if(T)return;const R=new Map(r.map($=>[$.key,$])),q=V.map(($,g)=>{const w=Gn(N[g],t),E=R.get($);return{id:$,label:E?.label??$,axis:"primary",color:Pe[g%Pe.length],type:"line",data:w}});l(q)}).catch(N=>{T||v(N instanceof Error?N.message:String(N))}).finally(()=>{T||p(!1)}),()=>{T=!0}},[o,e,t,n,r]);const A=Math.max(0,(n-t)*1e3),y=A>0?[0,A]:[0,6e4],C=a.some(j=>j.data.x.length>0),I=[...o].map(j=>r.find(T=>T.key===j)),k=[...new Set(I.map((j,T)=>j?.label??[...o][T]))],L=[...new Set(I.map(j=>j?.unit))],D=Wt(k.length>0&&k.length<=2?k.join(" / "):void 0,L.length===1?L[0]:void 0);return i.jsxs(Yn,{children:[i.jsxs(Wn,{children:[i.jsx(Jn,{children:"Series"}),i.jsx(Jt,{keys:S,value:o,onChange:s,placeholder:"Add a data key...",emptyHint:S.length===0?"No numeric keys in the current schema":"No matches"})]}),x&&i.jsxs(Qn,{role:"alert",children:["Failed to load samples: ",x]}),o.size===0?i.jsx(Ve,{children:"Pick one or more numeric telemetry keys above to plot them."}):i.jsxs(Xn,{children:[d&&i.jsx(Zn,{children:"Loading..."}),!d&&!C&&i.jsx(Ve,{children:"No recorded samples for the selected keys."}),C&&i.jsx(qt,{chrome:"bare",series:a,xDomain:y,xAxisLabel:"Mission time",yAxisLabel:D,height:260})]})]})}function Gn(e,t){const n=[],r=[];for(let o=0;o<e.t.length;o++){const s=J(e.v[o]);typeof s!="number"||!Number.isFinite(s)||(n.push((e.t[o]-t)*1e3),r.push(s))}return{x:n,y:r}}function qn(e){switch(e.split(".")[0]){case"v":return"Vessel";case"o":return"Orbit";case"t":return"Time";case"r":return"Resources";case"dv":return"ΔV";case"n":return"Navigation";case"f":return"Flight controls";case"tar":return"Target";case"dock":return"Docking";case"comm":return"CommNet";case"therm":return"Thermal";case"land":return"Landing";case"b":return"Bodies";case"s":return"Sensors";case"a":return"API / meta";default:return"Other"}}const Yn=f.div`
  display: flex;
  flex-direction: column;
  gap: var(--gap-related);
  padding: var(--inset-surface);
  background: var(--color-surface-panel);
  border-top: var(--border-width-hairline) solid var(--color-surface-raised);
`,Wn=f.div`
  display: flex;
  flex-direction: column;
  gap: var(--gap-related);
`,Jn=f.span`
  font-size: var(--font-size-caption);
  letter-spacing: calc(0.12em * var(--tracking-scale));
  text-transform: uppercase;
  color: var(--color-text-dim);
`,Xn=f.div`
  position: relative;
  min-height: 260px;
`,Ve=f.div`
  font-size: var(--font-size-compact);
  color: var(--color-text-faint);
  padding: var(--inset-chart-empty);
  text-align: center;
`,Zn=f.div`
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
`,Qn=f.div`
  font-size: var(--font-size-compact);
  color: var(--color-nogo-text);
  background: var(--color-tag-dark-brown-bg);
  border: var(--border-width-hairline) solid var(--color-nogo-muted);
  padding: var(--inset-surface);
  border-radius: var(--radius-regular);
`;function er(e,t,n=[]){return t.filter(r=>dt(e,r.validAt)?r.recordedAt===void 0?!0:(tr(n,r.validAt,r.recordedAt)??e)===e:!1)}function dt(e,t){const{firstValidUt:n,lastValidUt:r}=e;return n===void 0||r===void 0?!1:t>=n&&t<=r}function tr(e,t,n){let r;for(const o of e)!dt(o,t)||o.launchedAt>n||(r===void 0||o.launchedAt>r.launchedAt)&&(r=o);return r}function Be(e,t){t.firstValidUt!==void 0&&(e.firstValidUt=Math.min(e.firstValidUt??t.firstValidUt,t.firstValidUt)),t.lastValidUt!==void 0&&(e.lastValidUt=Math.max(e.lastValidUt??t.lastValidUt,t.lastValidUt))}function nr(e,t){const n=[],r=new Map;for(const o of e){const s=o.lastSampleAt-o.launchedAt,a=o.endReason===void 0&&o.outcome===void 0&&t.has(o.vesselName),l=a?r.get(o.vesselName):void 0;if(l){l.ids.push(o.id),l.launchedAt=Math.min(l.launchedAt,o.launchedAt),l.durationMs+=s,l.sampleCount+=o.sampleCount,Be(l,o);continue}const d={flight:o,ids:[o.id],stillFlying:a,launchedAt:o.launchedAt,durationMs:s,sampleCount:o.sampleCount};Be(d,o),n.push(d),a&&r.set(o.vesselName,d)}return n}function rr(e){return new Date(e).toLocaleString()}function or(e,t){return we(he("s",(t-e)/1e3))}const sr={[Y.Recovered]:"Recovered",[Y.Crashed]:"Crashed",[Y.Reverted]:"Reverted",[Y.Destroyed]:"Destroyed",[Y.Terminated]:"Terminated",[Y.Docked]:"Docked"};function ir(e,t){if(e===void 0)return"Not known";const n=sr[e]??"Not known";return e===Y.Docked&&t?`${n} with ${t}`:n}function ar(e){const t=[e.fundsEarned===null?null:`+${we(he("funds",e.fundsEarned),{decimals:0})}`,e.scienceEarned===null?null:`+${we(he("science",e.scienceEarned),{decimals:1})}`].filter(n=>n!==null);return[`Recovered ${e.recoveryLocation}`,e.recoveryFactor,t.length>0?t.join(" · "):"no funds or science awarded"].filter(n=>n!=="").join(" · ")}function K(){return fe("missionHistory")}function _e(e){const t=(e.vesselName||"flight").replace(/[^a-z0-9._-]+/gi,"_").toLowerCase(),n=new Date(e.launchedAt).toISOString().replace(/[:.]/g,"-").replace(/Z$/,"");return`${t}-${n}.fixture.json`}function Ke(e,t){const n=new Blob([JSON.stringify(e,null,2)],{type:"application/json"}),r=URL.createObjectURL(n),o=document.createElement("a");o.href=r,o.download=t,document.body.appendChild(o),o.click(),o.remove(),URL.revokeObjectURL(r)}function $o({screen:e="main",missionHistoryEnabled:t=!0,recordAllTopics:n=!1}={}){const r=e==="main",o=Pt(),[s,a]=h.useState([]),[l,d]=h.useState([]),[p,x]=h.useState(null),[v,S]=h.useState(!1),[A,y]=h.useState(!1),[C,I]=h.useState(null),[k,L]=h.useState(()=>new Set),[D,j]=h.useState(()=>nt()),T=Me("trackingStation.catalog"),V=h.useMemo(()=>{const u=T.state==="observed"||T.state==="held"?T.value:void 0;return new Set((u?.entries??[]).filter(c=>c.contact!==At.Gone).map(c=>c.name))},[T]),N=h.useMemo(()=>nr(s,V),[s,V]),R=h.useCallback(async()=>{const u=K();if(!u)return;let c;try{c=await u.listFlights()}catch(b){console.warn("FlightsManager: failed to load flights",b);return}if(a(c.sort((b,z)=>z.launchedAt-b.launchedAt)),typeof u.listContractFinishes=="function"){try{d(await u.listContractFinishes())}catch(b){console.warn("FlightsManager: failed to load contract finishes",b)}L(b=>{const z=new Set;for(const F of c)b.has(F.id)&&z.add(F.id);return z.size===b.size?b:z})}},[]);h.useEffect(()=>{R()},[R]),h.useEffect(()=>{const u=K();if(typeof u?.onFlightListChange=="function")return u.onFlightListChange(()=>{R()})},[R]);const q=async u=>{const c=K();if(c){for(const b of u)await c.deleteFlight(b);x(null),await R()}},$=async u=>{const c=K();if(!c)return;const b=await c.exportFlight(u.id);Ke(b,_e(u))},g=_t[$t().find(u=>u.id===oe)?.tone??"info"],w=u=>{o.setInput(oe,rt,u.id),o.setInput(oe,Qt,u.vesselName||""),o.enter(oe)},E=async()=>{const u=K();u&&(await u.clearAllFlights(),S(!1),await R())},X=u=>{L(c=>{const b=new Set(c),z=u.every(F=>b.has(F));for(const F of u)z?b.delete(F):b.add(F);return b})},ae=()=>{L(u=>u.size===s.length?new Set:new Set(s.map(c=>c.id)))},m=async()=>{const u=K();if(!u)return;const c=Array.from(k);for(const b of c)await u.deleteFlight(b);y(!1),await R()},M=async u=>{const c=K();c&&(await c.setFlightStarred(u.id,!u.starred),await R())},P=async u=>{const c=K(),b=u?le:0;Lt(b),j(b),u&&c&&(await c.pruneFlightsKeepLatest({keepCount:b}),await R())},G=async()=>{const u=K();if(!u)return;const c=Array.from(k),b=new Map(s.map(z=>[z.id,z]));for(const z of c){const F=b.get(z);if(!F)continue;const gt=await u.exportFlight(z);Ke(gt,_e(F))}},U=s.length>0&&k.size===s.length,B=k.size>0&&k.size<s.length,_=(()=>{const u=[...s].sort((z,F)=>F.launchedAt-z.launchedAt);let c=0,b=0;for(const z of u)z.starred||(c+=1,c>le&&(b+=1));return b})();return i.jsxs(cr,{children:[r&&i.jsx(lr,{missionHistoryEnabled:t,recordAllTopics:n}),s.length===0?i.jsx(Kt,{children:"No flight history recorded yet"}):i.jsxs(i.Fragment,{children:[i.jsxs(gr,{children:[i.jsx("thead",{children:i.jsxs("tr",{children:[i.jsx(wr,{children:i.jsx(ye,{ref:u=>{u&&(u.indeterminate=B)},checked:U,onChange:ae,"aria-label":U?"Clear selection":"Select all flights"})}),i.jsxs(kr,{children:[i.jsx(Te,{size:12,fill:"currentColor","aria-hidden":"true"}),i.jsx(He,{children:"Kept (exempt from auto-delete)"})]}),i.jsx(ee,{children:"Vessel"}),i.jsx(ee,{children:"Launched"}),i.jsx(ee,{title:"Game time, not time at the desk",children:"Duration"}),i.jsx(ee,{children:"Samples"}),i.jsx(ee,{children:"Ended"}),i.jsx(ee,{children:i.jsx(He,{children:"Actions"})})]})}),i.jsx("tbody",{children:N.map(u=>{const c=u.flight,b=C===c.id,z=u.ids.every(F=>k.has(F));return i.jsxs(h.Fragment,{children:[i.jsxs(Ye,{$current:!1,children:[i.jsx(H,{children:i.jsx(ye,{checked:z,onChange:()=>X(u.ids),"aria-label":`Select flight ${c.vesselName||c.id}`})}),i.jsx(H,{children:i.jsx(Se,{type:"button",pressed:!!c.starred,onClick:()=>void M(c),"aria-label":c.starred?`Unstar ${c.vesselName||"flight"}`:`Star ${c.vesselName||"flight"} (keep from auto-delete)`,title:c.starred?"Kept from auto-delete":"Keep from auto-delete",children:i.jsx(Te,{size:"var(--icon-size-control)",fill:c.starred?"currentColor":"none"})})}),i.jsxs(H,{children:[c.vesselName||Ee,c.tags?.map(F=>i.jsx(Ht,{label:F.label,name:!0},F.id)),c.launchName&&i.jsxs(br,{children:["launched as ",c.launchName]}),c.evaKerbals&&c.evaKerbals.length>0&&i.jsxs(mr,{children:["EVA: ",c.evaKerbals.join(", ")]}),er(u,l,N).map(F=>i.jsxs(vr,{children:[i.jsx(Gt,{size:"sm",tone:F.outcome==="Completed"?"go":"nogo",children:F.outcome==="Completed"?"completed":"failed"}),i.jsx("span",{children:F.title??Ee}),i.jsx(We,{children:i.jsx(Ne,{value:F.validAt,context:{frame:"scet"}})}),i.jsx(We,{children:i.jsx(Ne,{value:F.deliveredAt,context:{frame:"received"}})})]},`${F.id}:${F.outcome}`)),c.outcome?.kind==="recovered"&&i.jsx(Je,{$tone:"go",title:ar(c.outcome),children:"recovered"}),c.outcome?.kind==="crashed"&&i.jsx(Je,{$tone:"nogo",title:`Crashed at ${c.outcome.body} (${c.outcome.situation}) · ${c.outcome.partsLostCount} part(s) lost${c.outcome.kerbalsKilled.length>0?` · KIA: ${c.outcome.kerbalsKilled.join(", ")}`:""}`,children:"crashed"})]}),i.jsx(H,{children:rr(u.launchedAt)}),i.jsx(H,{children:or(0,u.durationMs)}),i.jsx(H,{children:u.sampleCount.toLocaleString()}),i.jsx(H,{children:u.stillFlying?"Still flying":ir(c.endReason,c.joinedVesselName)}),i.jsx(H,{children:i.jsxs(dr,{children:[i.jsx(ur,{type:"button",$open:b,onClick:()=>I(b?null:c.id),"aria-label":b?"Close graph":"Graph this flight","aria-expanded":b,children:b?"− graph":"＋ graph"}),i.jsx(hr,{type:"button",$colour:g,onClick:()=>w(c),"aria-label":`Replay ${c.vesselName||"flight"}`,title:"Replay this mission in the dashboard",children:"▶ replay"}),i.jsx(Ge,{type:"button",onClick:()=>void $(c),"aria-label":`Download fixture for ${c.vesselName||"flight"}`,title:"Download as replay fixture (.json)",children:"↓ fixture"}),p===c.id?i.jsxs(xe,{children:[i.jsx(de,{onClick:()=>void q(u.ids),children:"Delete"}),i.jsx(ue,{onClick:()=>x(null),children:"Cancel"})]}):i.jsx(Se,{onClick:()=>x(c.id),children:"×"})]})})]}),b&&i.jsx(Ye,{$current:!1,children:i.jsxs(H,{colSpan:8,style:{padding:0},children:[i.jsx(an,{flight:c,onChange:()=>void R()}),i.jsx(Hn,{missionId:c.id,fromUt:c.firstValidUt??c.firstFrameUt??0,toUt:c.lastValidUt??c.lastFrameUt??0})]})})]},c.id)})})]}),i.jsxs(xr,{children:[i.jsx(yr,{children:k.size>0&&(A?i.jsxs(xe,{children:[i.jsxs("span",{style:{fontSize:"var(--font-size-compact)",color:"var(--color-text-muted)"},children:["Delete ",k.size," selected flight",k.size===1?"":"s","?"]}),i.jsx(de,{onClick:()=>void m(),children:"Delete"}),i.jsx(ue,{onClick:()=>y(!1),children:"Cancel"})]}):i.jsxs(i.Fragment,{children:[i.jsxs(Sr,{children:[k.size," selected"]}),i.jsx(Ge,{type:"button",onClick:()=>void G(),title:"Download fixtures for the selected flights",children:"↓ download"}),i.jsx(de,{onClick:()=>y(!0),children:"Delete"}),i.jsx(ue,{onClick:()=>L(new Set),children:"Clear"})]}))}),i.jsxs(jr,{children:[i.jsxs(Cr,{title:`Keep the ${le} most recently launched flights and silently delete the rest. Starred flights are exempt and don't count toward the cap. Runs at app startup and immediately when toggled on.`,children:[i.jsx(ye,{checked:D>0,onChange:u=>void P(u.target.checked)}),i.jsxs("span",{children:["Keep latest ",le,D===0&&_>0&&i.jsxs(Mr,{children:[" ","(",_," would be deleted)"]})]})]}),v?i.jsxs(xe,{children:[i.jsx("span",{style:{fontSize:"var(--font-size-compact)",color:"var(--color-text-muted)"},children:"Delete all flight history?"}),i.jsx(de,{onClick:()=>void E(),children:"Clear all"}),i.jsx(ue,{onClick:()=>S(!1),children:"Cancel"})]}):i.jsx(Fr,{onClick:()=>S(!0),children:"Clear all"})]})]})]})]})}function lr({missionHistoryEnabled:e,recordAllTopics:t}){const n=h.useSyncExternalStore(sn,Ie,Ie);return i.jsxs(fr,{children:[n.saveFailure&&i.jsxs(Yt,{tone:"nogo",title:"Flight not saved",children:[n.saveFailure.vesselName,": ",n.saveFailure.cause]}),e?n.recording?i.jsxs(pr,{children:["● recording ",n.vesselName??"flight"," (",n.frameCount.toLocaleString()," frames)",t?" · all topics":""]}):i.jsx(qe,{children:"Auto-record armed: capture starts the moment a flight begins."}):i.jsx(qe,{children:"Mission history is off, enable it in Settings to auto-record."})]})}const He=f.span`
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
`,cr=f.div`
  display: flex;
  flex-direction: column;
  min-width: min(500px, 100%);
  /* Graph panels expand in-place, so let the whole thing scroll rather than
     clipping the chart. Horizontal scroll catches narrow viewports where the
     row-action button cluster won't fit even in the wide flight modal. */
  max-height: 80vh;
  max-height: 80dvh;
  overflow: auto;
`,dr=f.div`
  display: inline-flex;
  align-items: center;
  gap: var(--gap-related);
`,ur=f.button`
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
`,hr=f.button`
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
`,fr=f.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: var(--gap-section);
  padding-bottom: var(--inset-toolbar-bottom);
  margin-bottom: var(--gap-toolbar);
  border-bottom: var(--border-width-hairline) solid var(--color-border-subtle);
`,qe=f.span`
  font-size: var(--font-size-compact);
  color: var(--color-text-faint);
`,pr=f.span`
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
`,gr=f.table`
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
`,Ye=f.tr`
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
`,mr=f.span`
  display: block;
  font-size: var(--font-size-caption);
  color: var(--color-text-muted);
`,vr=f.span`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0 var(--gap-trailing-mark);
  font-size: var(--font-size-caption);
  color: var(--color-text-muted);
`,We=f.span`
  white-space: nowrap;
`,br=f.span`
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
`,xr=f.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--gap-section);
  padding: var(--inset-table-footer);
  border-top: var(--border-width-hairline) solid var(--color-border-subtle);
`,yr=f.div`
  display: flex;
  align-items: center;
  gap: var(--gap-related);
  min-height: 24px;
`,Sr=f.span`
  font-size: var(--font-size-caption);
  color: var(--color-text-muted);
  letter-spacing: calc(0.06em * var(--tracking-scale));
  text-transform: uppercase;
`,wr=f.th`
  width: 28px;
  padding: var(--inset-surface);
  border-bottom: var(--border-width-hairline) solid var(--color-border-subtle);
`,ye=f.input.attrs({type:"checkbox"})`
  cursor: pointer;
  margin: 0;
`,kr=f.th`
  width: 24px;
  /* The one cell that cannot take --inset-surface beside Th and ThCheckbox: a
     24px column carrying a star glyph needs more vertical than horizontal. At
     (6,8) the content box is 8px and the glyph clips. */
  padding: var(--inset-table-narrow-header);
  font-size: var(--font-size-compact);
  color: var(--color-text-faint);
  border-bottom: var(--border-width-hairline) solid var(--color-border-subtle);
  text-align: center;
`,jr=f.div`
  display: flex;
  align-items: center;
  gap: var(--gap-section);
`,Cr=f.label`
  display: inline-flex;
  align-items: center;
  gap: var(--gap-related);
  font-size: var(--font-size-compact);
  color: var(--color-text-muted);
  cursor: pointer;
  user-select: none;
`,Mr=f.span`
  color: var(--color-nogo-muted);
`,Fr=f.button`
  background: none;
  border: var(--border-width-hairline) solid var(--color-border-strong);
  color: var(--color-text-dim);
  cursor: pointer;
  font-size: var(--font-size-compact);
  padding: var(--inset-control);
  border-radius: var(--radius-regular);
  &:hover { color: var(--color-tag-red-fg); border-color: var(--color-nogo-muted); }
`;function Ar(){return typeof crypto<"u"&&crypto.randomUUID?crypto.randomUUID():`mission-${Date.now()}-${Math.random().toString(36).slice(2,8)}`}function Tr(e){const t={arrived:0};for(const n of e){const r=JSON.parse(n);if(typeof r!="object"||r===null){t.arrived+=1;continue}if(Reflect.get(r,"carried")===!0)continue;t.arrived+=1;const o=Reflect.get(r,"meta");if(typeof o!="object"||o===null)continue;const s=Reflect.get(o,"deliveredAt");if(typeof s!="number")continue;t.firstDeliveredAt=Math.min(t.firstDeliveredAt??s,s),t.lastDeliveredAt=Math.max(t.lastDeliveredAt??s,s);const a=Reflect.get(o,"validAt");typeof a=="number"&&(t.firstValidAt=Math.min(t.firstValidAt??a,a),t.lastValidAt=Math.max(t.lastValidAt??a,a))}return t}function Po(e){const{fixture:t}=e;if(t.frames.length===0)return null;const n=t.span??Tr(t.frames);if(n.arrived===0)return null;const r=n.firstDeliveredAt??0,o=Math.max(0,n.lastDeliveredAt??0),{firstValidAt:s,lastValidAt:a}=n;return{meta:{id:e.id??Ar(),...e.flightId===void 0?{}:{flightId:e.flightId},vesselName:e.vesselName||"Unnamed vessel",...e.launchName&&e.launchName!==e.vesselName?{launchName:e.launchName}:{},launchedAt:e.launchedAt,firstFrameUt:r,lastFrameUt:o,...s!==void 0&&a!==void 0?{firstValidUt:s,lastValidUt:a}:{},frameCount:t.frames.length,...e.endReason===void 0?{}:{endReason:e.endReason},...e.evaKerbals?.length?{evaKerbals:[...e.evaKerbals]}:{},...e.joinedVesselId===void 0?{}:{joinedVesselId:e.joinedVesselId},...e.joinedVesselName===void 0?{}:{joinedVesselName:e.joinedVesselName},...e.tags?.length?{tags:e.tags.map(d=>({...d}))}:{}},fixture:t}}const Do=16*1024*1024,Vo=60;function Nr(e,t){const n=[e.firstValidUt,t.firstValidUt].filter(o=>o!==void 0),r=[e.lastValidUt,t.lastValidUt].filter(o=>o!==void 0);return{...e,vesselName:t.vesselName,launchName:t.launchName,firstFrameUt:Math.min(e.firstFrameUt,t.firstFrameUt),lastFrameUt:Math.max(e.lastFrameUt,t.lastFrameUt),...n.length===0?{}:{firstValidUt:Math.min(...n)},...r.length===0?{}:{lastValidUt:Math.max(...r)},frameCount:e.frameCount+t.frameCount,...t.endReason===void 0?{}:{endReason:t.endReason},...t.evaKerbals===void 0?{}:{evaKerbals:t.evaKerbals},...t.joinedVesselId===void 0?{}:{joinedVesselId:t.joinedVesselId},...t.joinedVesselName===void 0?{}:{joinedVesselName:t.joinedVesselName},...t.tags===void 0?{}:{tags:t.tags}}}const Er=new tt({name:"MissionHistorySource full-history rebuilds/min",threshold:20,windowMs:6e4,unit:"rebuilds"});class Bo{constructor(t){this.missionStore=t}id="missionHistory";name="Mission History";status="connected";flightListSubscribers=new Ut;historyCache=new Map;changesInOrder=new Map;continuations=new Map;async settled(){this.changesInOrder.size!==0&&await Promise.all([...this.changesInOrder.values()])}async connect(){await this.pruneToKeepCount()}disconnect(){}schema(){return lt()}subscribe(t,n){return()=>{}}onStatusChange(t){return()=>{}}configSchema(){return[]}configure(t){}getConfig(){return{}}async queryRange(t,n,r,o){if(!o)return{t:[],v:[]};const s=Tt(t);if(!s)return{t:[],v:[]};const a=await this.getFullHistoryStore(o);if(!a)return{t:[],v:[]};const l=a.isProcessorTopic(s)?a.sampleProcessorRange(s,n,r):a.sampleRange(s,n,r);return l?{t:l.map(d=>d.validAt),v:l.map(d=>d.payload)}:{t:[],v:[]}}async listFlights(){return this.changesInOrder.size>0&&await this.settled(),(await this.missionStore.listMissions()).map(re)}async findMissionForFlight(t){return await this.settled(),(await this.missionStore.listMissions()).find(r=>r.flightId===t)??null}async getFlight(t){const n=await this.missionStore.getMissionMeta(t);return n?re(n):null}async saveMission(t){await this.missionStore.saveMission(t),this.flightListSubscribers.fire(),await this.pruneToKeepCount(t.meta.id)}async saveContractFinish(t){await this.missionStore.saveContractFinish(t),this.flightListSubscribers.fire()}listContractFinishes(){return this.missionStore.listContractFinishes()}async saveMissionPart(t,n,r){let o=t.id;await this.inOrder(t.id,async()=>{const s=await this.continuationOf(t);if(s){o=s.into.id,await this.missionStore.saveMissionPart(Nr(s.into,t),s.firstPart+n,r);return}await this.missionStore.saveMissionPart(t,n,r)}),this.historyCache.delete(o),this.flightListSubscribers.fire(),await this.pruneToKeepCount(o)}async continuationOf(t){if(this.continuations.has(t.id))return this.continuations.get(t.id)??null;const n=t.flightId===void 0?void 0:(await this.missionStore.listMissions()).find(o=>o.flightId===t.flightId&&o.id!==t.id),r=n?{into:n,firstPart:n.partCount??1}:null;return this.continuations.set(t.id,r),r}async pruneToKeepCount(t){const n=nt();if(!(n<=0))try{await this.pruneFlightsKeepLatest({keepCount:n,keepId:t})}catch(r){Re.warn("[MissionHistorySource] keep latest could not prune",{err:String(r)})}}async exportFlight(t){return(await this.missionStore.getMissionFixture(t))?.fixture??{frames:[]}}async saveFlightPrediction(t,n){await this.missionStore.saveMissionPrediction(t,n)}async getFlightPrediction(t){return this.missionStore.getMissionPrediction(t)}async deleteFlight(t){await this.missionStore.deleteMission(t),this.historyCache.delete(t),this.flightListSubscribers.fire()}async clearAllFlights(){await this.missionStore.clearAllMissions(),this.historyCache.clear(),this.flightListSubscribers.fire()}async setFlightStarred(t,n){const r=await this.missionStore.getMissionMeta(t);!r||!!r.starred===n||(await this.missionStore.updateMissionMeta(t,{starred:n}),this.flightListSubscribers.fire())}async setFlightEndReason(t,n,r,o){await this.inOrder(t,async()=>{const s=this.continuations.get(t)?.into.id??t,a=await this.missionStore.getMissionMeta(s);if(!a){Re.warn("[MissionHistorySource] end reason for a mission not stored",{id:t});return}a.endReason===void 0&&(await this.missionStore.updateMissionMeta(s,{endReason:n,...o===void 0?{}:{joinedVesselId:o},...r===void 0?{}:{joinedVesselName:r}}),this.flightListSubscribers.fire())})}inOrder(t,n){const r=this.changesInOrder.get(t),o=r?r.then(n,n):n(),s=o.catch(()=>{});return this.changesInOrder.set(t,s),s.then(()=>{this.changesInOrder.get(t)===s&&this.changesInOrder.delete(t)}),o}async reopenFlight(t){await this.missionStore.updateMissionMeta(this.continuations.get(t)?.into.id??t,{endReason:void 0,joinedVesselId:void 0,joinedVesselName:void 0}),this.flightListSubscribers.fire()}async addChapter(t,n){const r=await this.missionStore.getMissionMeta(t);if(!r)return null;const s={id:n.id??(typeof crypto<"u"&&crypto.randomUUID?crypto.randomUUID():`ch-${Date.now()}-${Math.random().toString(36).slice(2,8)}`),label:n.label,startMs:n.startMs,endMs:n.endMs},a=[...r.chapters??[],s];return await this.missionStore.updateMissionMeta(t,{chapters:a}),this.flightListSubscribers.fire(),re({...r,chapters:a})}async updateChapter(t,n,r){const o=await this.missionStore.getMissionMeta(t);if(!o)return null;const s=(o.chapters??[]).map(a=>a.id===n?{...a,...r}:a);return await this.missionStore.updateMissionMeta(t,{chapters:s}),this.flightListSubscribers.fire(),re({...o,chapters:s})}async removeChapter(t,n){const r=await this.missionStore.getMissionMeta(t);if(!r)return null;const o=(r.chapters??[]).filter(s=>s.id!==n);return await this.missionStore.updateMissionMeta(t,{chapters:o}),this.flightListSubscribers.fire(),re({...r,chapters:o})}async pruneFlightsKeepLatest(t){const n=await this.missionStore.pruneMissionsKeepLatest(t);for(const r of n)this.historyCache.delete(r);return n.length>0&&this.flightListSubscribers.fire(),n}onFlightListChange(t){return this.flightListSubscribers.add(t)}evictFullHistoryStore(t){t?this.historyCache.delete(t):this.historyCache.clear()}async getFullHistoryStore(t){const n=this.historyCache.get(t);if(n)return n;const r=(async()=>{const o=await this.missionStore.getMissionFixture(t);if(!o)throw new Error(`mission fixture not found: ${t}`);return Er.record(),Vt(o.fixture)})();this.historyCache.set(t,r);try{return await r}catch{this.historyCache.delete(t);return}}}function re(e){const t=Math.max(0,(e.lastFrameUt-e.firstFrameUt)*1e3);return{id:e.id,vesselName:e.vesselName,launchName:e.launchName,launchedAt:e.launchedAt,lastSampleAt:e.launchedAt+t,lastMissionTime:e.lastFrameUt-e.firstFrameUt,sampleCount:e.frameCount,starred:e.starred,chapters:e.chapters,outcome:void 0,endReason:e.endReason,evaKerbals:e.evaKerbals,joinedVesselId:e.joinedVesselId,joinedVesselName:e.joinedVesselName,tags:e.tags,firstFrameUt:e.firstFrameUt,lastFrameUt:e.lastFrameUt,firstValidUt:e.firstValidUt,lastValidUt:e.lastValidUt}}const Rr="bodies.texture.",zr=/^[A-Za-z0-9_-]$/;function Ir(e){let t="";for(const n of new TextEncoder().encode(e)){const r=String.fromCharCode(n);t+=zr.test(r)?r:`%${n.toString(16).toUpperCase().padStart(2,"0")}`}return Rr+t}const Lr=new tt({name:"Body maps received/sec",threshold:10,windowMs:1e3,unit:"maps"}),Xe=new Map;function Ur(e,t){const n=Xe.get(e);if(n?.png===t)return n.url;Lr.record(),n&&URL.revokeObjectURL(n.url);const r=t,o=URL.createObjectURL(new Blob([r],{type:"image/png"}));return Xe.set(e,{png:t,url:o}),o}function _o(e){const t=Nt(),n=e?Ir(e):void 0,[r,o]=h.useState(void 0);if(h.useEffect(()=>{if(!(!t||!n))return t.subscribe(n,s=>{const a=Array.isArray(s)?s[0]:void 0;o({topic:n,url:a instanceof Uint8Array&&a.byteLength>0?Ur(n,a):null})})},[t,n]),!(!n||!r||r.topic!==n))return r.url}function ut(e){const t=new Set(e.parts.map(o=>Number(o.id))),n=e.parts.map(Or),r=n.find(o=>o.parentFlightId==null)??n.find(o=>!t.has(o.parentFlightId));for(const o of n)o.parentFlightId!=null&&!t.has(o.parentFlightId)&&(o.parentFlightId=r&&r!==o?r.flightId:null);return{topologySeq:e.parts.length,rootFlightId:r?r.flightId:0,parts:n}}function je(e){return e?[e.x.magnitude,e.y.magnitude,e.z.magnitude]:void 0}function Or(e){return{flightId:Number(e.id),persistentId:Number(e.id),parentFlightId:e.parentId!=null?Number(e.parentId):null,fuelLineTarget:e.fuelLineTargetId!=null?Number(e.fuelLineTargetId):null,name:e.name,title:e.title,manufacturer:"",category:e.category,categoryOrdinal:e.categoryOrdinal??null,inverseStage:e.inverseStage??null,crewCapacity:0,maxTemp:e.maxTemp?.magnitude??null,crashTolerance:0,dryMass:e.dryMass?.magnitude??null,orgPos:[O(e.position.x),O(e.position.y),O(e.position.z)],up:je(e.up),forward:je(e.forward),bounds:{size:{x:O(e.bounds.size.x),y:O(e.bounds.size.y),z:O(e.bounds.size.z)},center:e.bounds.center?{x:O(e.bounds.center.x),y:O(e.bounds.center.y),z:O(e.bounds.center.z)}:void 0},shape:e.shape??void 0,shapePoses:$r(e.shapePoses),fairing:Pr(e.fairing),modules:e.modules,isPowerRelated:e.isPowerRelated}}function $r(e){if(!(!e||e.length===0))return e.map(({mesh:t,shown:n,transform:r})=>r&&r.length===12?{mesh:t,shown:n,transform:r.map(o=>o.magnitude)}:{mesh:t,shown:n})}function Pr(e){if(!e)return;const t=je(e.axis)??[0,0,0],n=e.rings.map(O),r=[];for(let o=0;o+1<n.length;o+=2)r.push({h:n[o],r:n[o+1]});return{pivot:{x:O(e.pivot.x),y:O(e.pivot.y),z:O(e.pivot.z)},axis:{x:t[0],y:t[1],z:t[2]},rings:r}}function Dr(e){return e.currentTemp==null?null:{temperature:ze(e.currentTemp.magnitude),maxTemperature:e.maxTemp==null?null:ze(e.maxTemp.magnitude),temperatureK:e.currentTemp.magnitude,maxTemperatureK:e.maxTemp?.magnitude??null}}function Vr(e){const t=new Map;if(!e)return t;for(const n of e.parts)t.set(Number(n.id),Dr(n));return t}function Br(e){const t={};for(const[n,r]of Object.entries(e.resources))t[n]={amount:r.amount?.magnitude??null,maxAmount:r.maxAmount?.magnitude??null,...r.flow!=null?{flow:r.flow.magnitude}:{},...r.nominalFlow!=null?{nominalFlow:r.nominalFlow.magnitude}:{},...r.unratedProcess===!0?{unratedProcess:!0}:{}};return t}function ht(e){const t=new Map;if(!e)return t;for(const n of e.parts)t.set(Number(n.id),Br(n));return t}function _r(e){return{type:e.type,state:e.state,...e.tracking!=null?{tracking:e.tracking}:{},...e.flameout!=null?{flameout:e.flameout}:{}}}function Kr(e){if(e.moduleStates!=null)return{seq:e.moduleStates.length,modules:e.moduleStates.map(_r)}}function Hr(e){const t=new Map;if(!e)return t;for(const n of e.parts){const r=Kr(n);r&&t.set(Number(n.id),r)}return t}function O(e){return e.magnitude}function ft(e){return Array.from(new TextEncoder().encode(e),t=>/[A-Za-z0-9_-]/.test(String.fromCharCode(t))?String.fromCharCode(t):`%${t.toString(16).toUpperCase().padStart(2,"0")}`).join("")}function Ko(e,t){return`spaceCenter.craft.${e}.${ft(t)}.parts`}function Ho(e,t){const n=ft(t),r=Ce(`spaceCenter.craft.${e}.${n}.parts`),o=r.state==="observed"||r.state==="held"?r.value:void 0;return h.useMemo(()=>{if(!o)return;const s=Et("CraftFileParts",structuredClone(o));return{topology:ut(s),resourcesByFlightId:ht(s)}},[o])}const Gr=[];function qr(e){const t=[ge(e.dvRadial,0),ge(e.dvNormal,0),ge(e.dvPrograde,0)];return{id:e.id,UT:e.ut.magnitude,deltaV:t,frame:e.frame??null,deltaVMagnitude:e.dvTotal?.magnitude??Math.hypot(t[0],t[1],t[2]),deltaVRemaining:e.dvRemaining??null,ignitionUt:e.ignitionUt?.magnitude??null,cutoffUt:e.cutoffUt?.magnitude??null,orbitPatches:e.patches??[]}}function Go(){const e=Ce("vessel.maneuver"),t=e.state==="observed"||e.state==="held"?e.value.nodes:void 0;return h.useMemo(()=>!Array.isArray(t)||t.length===0?Gr:t.map(qr),[t])}const Yr="parts.shape.";function Wr(e){return`${Yr}${e}`}function Jr(e){const t=atob(e),n=new Uint8Array(t.length);for(let r=0;r<t.length;r++)n[r]=t.charCodeAt(r);return n}function Ze(e){const t=Jr(e),n=new DataView(t.buffer,t.byteOffset,t.byteLength),r=new Uint16Array(t.byteLength>>1);for(let o=0;o<r.length;o++)r[o]=n.getUint16(o*2,!0);return r}function Xr(e){const t=[];for(const n of e.meshes){const r=Ze(n.positions),o=Ze(n.indices),s=[n.min.x,n.min.y,n.min.z],a=[n.max.x,n.max.y,n.max.z],l=new Float32Array(r.length-r.length%3);for(let p=0;p<l.length;p++){const x=p%3;l[p]=s[x]+r[p]/65535*(a[x]-s[x])}const d=l.length/3;o.length%3!==0||o.some(p=>p>=d)||t.push({key:n.key,shown:n.shown,positions:l,indices:o,sourceTriangles:n.sourceTriangles})}return{name:e.name,variant:e.variant??null,meshes:t}}const Qe=new Map;function Zr(e,t){const n=Qe.get(e);if(n&&n.wire===t)return n.shape;const r=Xr(t);return Qe.set(e,{wire:t,shape:r}),r}function qo(e){const t=Ce(Wr(e)),n=t.state==="observed"||t.state==="held"?t.value:void 0;return h.useMemo(()=>n?Zr(e,n):void 0,[e,n])}function Yo(e){const t=Me("vessel.parts"),n=t.state==="observed"||t.state==="held"?t.value:void 0,r=h.useMemo(()=>Vr(n),[n]),o=h.useMemo(()=>ht(n),[n]),s=h.useMemo(()=>Hr(n),[n]),a=[...e].sort((l,d)=>l-d).join(",");return h.useMemo(()=>{const l=a.length===0?[]:a.split(",").map(Number),d=new Map;for(const p of l)d.set(p,{thermal:r.get(p)??null,resources:o.get(p)??{},partState:s.get(p)});return d},[a,r,o,s])}const et=Object.freeze({status:"none"}),Qr={t:[],readings:[]};function pt(e){return e==="recorded"||e==="last-before-blackout"?e:void 0}function eo(e){return e!==null&&typeof e=="object"&&"magnitude"in e}function to(e,t){if(eo(e))return{value:e,...t};if(typeof e=="number")return{value:Rt(t.lo.unit,e),...t}}function no(e){const t=wn(e);if(t===void 0)return Qr;const n=new Map;for(const s of e.spans??[]){const a=pt(s.status);if(a!==void 0)for(let l=s.from;l<=s.to;l++)n.set(l,a)}let r;const o=e.t.map((s,a)=>{const l=he("ut",s),d=t.payloads[a],p=t.modelled.get(a);if(p!==void 0){const v={status:"available",modelled:d,atUt:l,beyondReceived:!0,basis:p.basis,band:p.band?to(d,p.band):void 0};return r===void 0?{state:"pending",reckoning:v}:{state:"held",value:r.payload,asOfUt:r.at,grade:"held",reckoning:v}}r={payload:d,at:l};const x=n.get(a);return x!==void 0?{state:"held",value:d,asOfUt:l,grade:x,reckoning:et}:{state:"observed",value:d,atUt:l,reckoning:et}});return{t:e.t,readings:o,basis:e.basis,breaks:e.breaks,bridges:e.bridges,windowEndAt:e.windowEndAt,interpolation:e.interpolation,...e.spread?{spread:e.spread}:{}}}function Wo(e,t,n,r){const o=at(Xt(e),t,n,r);return h.useMemo(()=>no(o),[o])}function ro(e,t,n,r){if(r===void 0)return null;if(t!==null&&t.status===r)return t.to=n,t;const o={from:n,to:n,status:r};return e.push(o),o}function oo(e,t,n,r,o){if(r===void 0)return null;if(t!==null&&t.basis===r&&t.bandKind===o?.kind)return t.to=n,o!==void 0&&(t.bandLo?.push(o.lo),t.bandHi?.push(o.hi)),t;const s=o!==void 0?{from:n,to:n,basis:r,bandLo:[o.lo],bandHi:[o.hi],bandKind:o.kind}:{from:n,to:n,basis:r};return e.push(s),s}function so(e){const t=J(e);return typeof t=="number"?t:Number.NaN}function io(e){const[t,n]=it(e?.lo,e?.hi);if(!(e===void 0||t===void 0||n===void 0))return{lo:t,hi:n,kind:e.kind}}function Jo(e){const t=[],n=[];let r;const o={t:[],v:[],basis:e.basis,breaks:[],spans:t,reckoned:n,bridges:[],windowEndAt:e.windowEndAt,interpolation:e.interpolation},s=new Set(e.breaks??[]),a=new Map((e.bridges??[]).map(v=>[v.to,v])),l=new Map;let d=null,p=null,x=!1;for(let v=0;v<e.t.length;v++){s.has(v)&&(x=!0);const S=e.readings[v],A=S.reckoning.status==="available"?S.reckoning:void 0,y=so(A?A.modelled:S.value);if(Number.isNaN(y))continue;const C=o.t.length,I=x&&C>0;I&&o.breaks.push(C),x=!1,l.set(v,C);const k=a.get(v);k!==void 0&&!I&&l.get(v-1)===C-1&&k.v.every(Number.isFinite)&&o.bridges.push({...k,to:C}),o.t.push(e.t[v]),o.v.push(y),e.spread&&(r??={lo:[],hi:[]},r.lo.push(e.spread.lo[v]),r.hi.push(e.spread.hi[v]));const L=A===void 0&&S.state==="held"?pt(S.grade):void 0;d=ro(t,d,C,L),p=oo(n,p,C,A?.basis,io(A?.band))}return r&&(o.spread=r),o}function Xo(){const e=zt(),t=h.useCallback(r=>e?e.subscribeFrame(r):()=>{},[e]),n=h.useCallback(()=>e?.clock.getEpoch(),[e]);return h.useSyncExternalStore(t,n,n)}function Zo(){const e=Me("vessel.parts"),t=e.state==="observed"||e.state==="held"?e.value:void 0;return h.useMemo(()=>t?ut(t):void 0,[t])}const ao=new Set(["vessel.flight","vessel.orbit","vessel.propulsion","vessel.resources"]);function lo(e){return te(e.split(".")[0])}function Qo(e,t=new Set(ne())){const n=It(e.topic);if(t.has(e.topic)){const o=e.topic.split(".").slice(1).join("."),s=n??(o===""?void 0:te(o)),a=s===void 0?e.label:`${s} › ${e.label}`,l=lo(e.topic);return{group:l,label:a,summary:`${l} › ${a}`,common:!1}}const r=n??te(e.topic);return{group:r,label:e.label,summary:`${r} › ${e.label}`,common:ao.has(e.topic)}}export{Qo as A,Rr as B,Eo as C,No as D,sn as E,$o as F,_o as G,Ho as H,zo as I,Kn as J,qo as K,Yo as L,Bo as M,Oo as N,Wo as O,Yr as P,at as Q,rt as R,Xo as S,ct as T,Zo as U,Io as V,Po as W,Nr as X,Do as Y,Vo as Z,oe as a,ht as b,Qt as c,ut as d,it as e,Ir as f,Hr as g,ft as h,Ko as i,Xr as j,Zr as k,Ie as l,Uo as m,pe as n,lt as o,Lo as p,te as q,Vn as r,_n as s,Wr as t,Go as u,Jo as v,J as w,so as x,tn as y,Ro as z};
