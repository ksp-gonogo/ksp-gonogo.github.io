import{j as i}from"./ext-react-jsx-runtime-Cf8x2fCZ.js";import k,{css as O,createGlobalStyle as Oc,keyframes as fr}from"./ext-styled-components-DeiMR9EC.js";import{r as p,R as Pn}from"./ext-react-C0MU9AHG.js";import{h as Ws,l as Fc}from"./logger-2_QM1wvD.js";import{v as De,gc as Ct,eu as Rt,gg as Us,f7 as ma,e9 as Nc,eA as Xs,aY as Dc}from"./same-curve-CWnipM9P.js";import"./ksp-enum-names-Df95i9pv.js";import{R as zc,d as Wn,H as Bc,e as Gs,af as Hc,a7 as Wc}from"./use-command-C_BV-0c0.js";import{$ as Uc,a0 as Xc,T as Me,v as Gc,_ as va,r as ho,N as Vo,e as Ys,a1 as Yc,a2 as qc,c as qs,M as pr,t as gr,a3 as mr,a4 as Vc,a5 as Kc,a6 as Zc,a7 as Vs,a8 as Qc,a9 as Jc,aa as Ks,B as ed,E as xa,ab as td,ac as nd,ad as od,ae as rd,af as ad,V as Ht,H as sd,j as Zs,X as id,I as Qs,ag as ld,S as Js,ah as ei,O as ba,f as ya,s as To,A as an,ai as wa,aj as cd,ak as dd,x as ud}from"./contributionsRead-BLUnO3e9.js";import{r as ti}from"./ext-react-dom-DVisZhm3.js";import"./use-transmissions-Bc0EWPJl.js";import"./provider-patches-CQNDFi84.js";import{J as hd}from"./index-CjgcmA3Z.js";import{gridToPixels as fd}from"./ext-ui-kit-grid-CYQFMmYG.js";const sy={colors:{text:{primary:"var(--color-text-primary)",muted:"var(--color-text-muted)",dim:"var(--color-text-dim)",faint:"var(--color-text-faint)",inverse:"var(--color-text-inverse)"},surface:{app:"var(--color-surface-app)",panel:"var(--color-surface-panel)",raised:"var(--color-surface-raised)",sunken:"var(--color-surface-sunken)"},border:{subtle:"var(--color-border-subtle)",strong:"var(--color-border-strong)"},accent:{fg:"var(--color-accent-fg)",bg:"var(--color-accent-bg)"},focus:"var(--color-focus)",palette:{go1:"var(--status-go-1)",go2:"var(--status-go-2)",go3:"var(--status-go-3)",go4:"var(--status-go-4)",nogo1:"var(--status-nogo-1)",nogo2:"var(--status-nogo-2)",nogo3:"var(--status-nogo-3)",warn1:"var(--status-warn-1)",warn2:"var(--status-warn-2)",warn3:"var(--status-warn-3)",warn4:"var(--status-warn-4)",info1:"var(--status-info-1)",onFill:"var(--status-on-fill)"},tag:{blueFg:"var(--color-tag-blue-fg)",blueBg:"var(--color-tag-blue-bg)",blueBorder:"var(--color-tag-blue-border)",purpleFg:"var(--color-tag-purple-fg)",purpleBg:"var(--color-tag-purple-bg)",purpleBorder:"var(--color-tag-purple-border)",yellowFg:"var(--color-tag-yellow-fg)",yellowBg:"var(--color-tag-yellow-bg)",yellowBorder:"var(--color-tag-yellow-border)",darkBrownBg:"var(--color-tag-dark-brown-bg)",darkBrownBorder:"var(--color-tag-dark-brown-border)",cyanFg:"var(--color-tag-cyan-fg)",orangeFg:"var(--color-tag-orange-fg)",redFg:"var(--color-tag-red-fg)"},marker:{prograde:"var(--color-marker-prograde)",normal:"var(--color-marker-normal)",radial:"var(--color-marker-radial)",maneuver:"var(--color-marker-maneuver)",target:"var(--color-marker-target)"},shadow:"var(--color-shadow)",scrim:"var(--color-scrim)",imagery:{ksc:"var(--color-imagery-ksc)",launchSite:"var(--color-imagery-launch-site)",contract:"var(--color-imagery-contract)",anomaly:"var(--color-imagery-anomaly)",other:"var(--color-imagery-other)"},highlight:"var(--color-highlight)",alarm:{set:"var(--color-alarm-set)",arm:"var(--color-alarm-arm)",fire:"var(--color-alarm-fire)",notice:"var(--color-alarm-notice)",offline:"var(--color-alarm-offline)",overlay:"var(--color-alarm-overlay)"},poll:{go:"var(--color-poll-go)",noGo:"var(--color-poll-no-go)",abort:"var(--color-poll-abort)",none:"var(--color-poll-none)"},diagram:{orbitBurn:"var(--color-diagram-orbit-burn)",orbitRetro:"var(--color-diagram-orbit-retro)",atmosphereOxygen:"var(--color-diagram-atmosphere-oxygen)",atmosphereInert:"var(--color-diagram-atmosphere-inert)",encounter:"var(--color-diagram-encounter)",flyby:"var(--color-diagram-flyby)",impact:"var(--color-diagram-impact)",depthAbove:"var(--color-diagram-depth-above)",depthLevel:"var(--color-diagram-depth-level)",depthBelow:"var(--color-diagram-depth-below)",dockingMisaligned:"var(--color-diagram-docking-misaligned)",signalLive:"var(--color-diagram-signal-live)",danger:"var(--color-diagram-danger)",power:"var(--color-diagram-power)"},data:["var(--color-data-1)","var(--color-data-2)","var(--color-data-3)","var(--color-data-4)","var(--color-data-5)","var(--color-data-6)","var(--color-data-7)","var(--color-data-8)","var(--color-data-9)","var(--color-data-10)","var(--color-data-11)","var(--color-data-12)","var(--color-data-13)","var(--color-data-14)","var(--color-data-15)","var(--color-data-16)","var(--color-data-17)","var(--color-data-18)","var(--color-data-19)","var(--color-data-20)","var(--color-data-21)","var(--color-data-22)","var(--color-data-23)","var(--color-data-24)"]},typography:{family:{mono:"var(--font-family-mono)"},size:{xs:"var(--font-size-xs)",sm:"var(--font-size-sm)",base:"var(--font-size-base)",lg:"var(--font-size-lg)"},microSize:"var(--font-size-2xs)",lineHeight:{flush:"var(--line-height-flush)",tight:"var(--line-height-tight)",body:"var(--line-height-body)",prose:"var(--line-height-prose)"},weight:{semibold:"var(--font-weight-semibold)",bold:"var(--font-weight-bold)"},iconSize:{control:"var(--icon-size-control)",standalone:"var(--icon-size-standalone)"}},radius:{regular:"var(--radius-regular)",floating:"var(--radius-floating)",displayFrame:"var(--radius-display-frame)",displayFrameAside:"var(--radius-display-frame-aside)",pill:"var(--radius-pill)",banner:"var(--radius-banner)"},space:{hair:"var(--space-hair)",2:"var(--space-2)",4:"var(--space-4)",6:"var(--space-6)",8:"var(--space-8)",10:"var(--space-10)",12:"var(--space-12)",16:"var(--space-16)",24:"var(--space-24)"},sizes:{controlHeight:"var(--control-height)",fab:"var(--fab-size)"},density:{related:{comfortable:"var(--gap-related-comfortable)",compact:"var(--gap-related-compact)",dense:"var(--gap-related-dense)",packed:"var(--gap-related-packed)"},section:{comfortable:"var(--gap-section-comfortable)",compact:"var(--gap-section-compact)"},panelGutter:"var(--gutter-panel)",screenGutter:"var(--gutter-screen)"},floating:{padding:"var(--inset-floating)"},borderWidth:{hairline:"var(--border-width-hairline)",strong:"var(--border-width-strong)"},motion:{standard:"var(--ease-standard)",emphasis:"var(--ease-emphasis)"}};function iy({children:e,layout:t="inline",...n}){return i.jsx(gd,{$layout:t,...n,children:e})}const pd={inline:O``,fill:O`
    width: 100%;
    height: 100%;
    flex: 1;
    min-height: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: var(--inset-empty-state);
  `},gd=k.div`
  color: var(--color-text-muted);
  font-size: var(--font-size-compact);
  letter-spacing: calc(0.04em * var(--tracking-scale));

  ${({$layout:e})=>pd[e]}
`,Fe={neutral:"var(--color-neutral-text)",info:"var(--color-info-text)",go:"var(--color-go-text)",caution:"var(--color-caution-text)",warn:"var(--color-warn-text)",nogo:"var(--color-nogo-text)",offline:"var(--color-offline-text)"},fe={neutral:"var(--color-neutral-mark)",info:"var(--color-info-mark)",go:"var(--color-go-mark)",caution:"var(--color-caution-mark)",warn:"var(--color-warn-mark)",nogo:"var(--color-nogo-mark)",offline:"var(--color-offline-mark)"},Vn={neutral:"var(--color-neutral-status)",info:"var(--color-info-status)",go:"var(--color-go-status)",caution:"var(--color-caution-status)",warn:"var(--color-warn-status)",nogo:"var(--color-nogo-status)",offline:"var(--color-offline-status)"},vr={neutral:"var(--color-neutral-on-status)",info:"var(--color-info-on-status)",go:"var(--color-go-on-status)",caution:"var(--color-caution-on-status)",warn:"var(--color-warn-on-status)",nogo:"var(--color-nogo-on-status)",offline:"var(--color-offline-on-status)"},xn={neutral:"neutral",info:"info",go:"nominal",caution:"caution",warn:"warning",nogo:"critical",offline:"offline"};function ly(e){return e==="neutral"?"var(--color-border-subtle)":fe[e]}function cy(e){const t=vr[e];return`
  background: ${Vn[e]};
  color: ${t};
  --color-neutral-text: ${t};
  --color-text-primary: ${t};
  --color-text-muted: ${t};
  --color-text-dim: ${t};
  --color-text-faint: ${t};
`}function md(){const e=Xc();return{register:e.register,update:e.update,subscribe:e.subscribe,getActiveHandles:e.getSnapshot}}const fo=Uc(md),dy=fo.Context;function vd({children:e}){return i.jsx(fo.Provider,{children:i.jsx(xd,{children:e})})}function xd({children:e}){const t=fo.useStore();return i.jsx(zc.Provider,{value:t,children:e})}const xr=fo.useStore,bd=()=>()=>{},yd=[],ka=()=>yd;function wd(){const e=xr();return p.useSyncExternalStore(e?e.subscribe:bd,e?e.getActiveHandles:ka,e?e.getActiveHandles:ka)}const hn=new WeakMap,Ko=new WeakMap;function $a(e){for(const t of Ko.get(e)??[])t()}function kd(e){return hn.set(e,(hn.get(e)??0)+1),$a(e),()=>{hn.set(e,(hn.get(e)??1)-1),$a(e)}}function ni(){const e=xr();return p.useSyncExternalStore(t=>{if(!e)return()=>{};const n=Ko.get(e)??new Set;return Ko.set(e,n),n.add(t),()=>n.delete(t)},()=>e!==null&&(hn.get(e)??0)>0,()=>!1)}const zt={muted:"var(--color-text-muted)",faint:"var(--color-text-faint)"},$d={color:zt.faint,"--color-neutral-text":zt.faint,"--color-text-primary":zt.faint,"--color-text-muted":zt.faint,"--color-text-dim":zt.faint};function uy(){return Object.entries($d).map(([e,t])=>`${e}: ${t};`).join(`
`)}const _d={regular:O`
    font-weight: 400;
  `,semibold:O`
    font-weight: var(--font-weight-semibold);
  `},Md={xs:O`
    font-size: var(--font-size-compact);
  `,sm:O`
    font-size: var(--font-size-value);
  `,base:O`
    font-size: var(--font-size-prose);
  `,lg:O`
    font-size: var(--font-size-figure);
  `};function Sd({tone:e="neutral",level:t,spaced:n=!1,size:o,weight:r,children:a,...s}){return i.jsx(jd,{$color:e==="neutral"&&t!==void 0?zt[t]:Fe[e],$spaced:n,$size:o,$weight:r,...s,children:a})}const jd=k.span`
  font-variant-numeric: tabular-nums;
  color: ${({$color:e})=>e};
  ${({$size:e})=>e&&Md[e]}
  ${({$weight:e})=>e&&_d[e]}
  ${({$spaced:e})=>e&&"margin-left: var(--gap-lead-figure);"}
`,_a=e=>Me(e),Ed=e=>e.isFinite()&&e.greaterThan(De("s",1))?Me(De("s",Math.round(e.in("s").valueOf())),{decimals:0}):Me(e),pt={contact:{"in-contact":()=>"In contact","loss-in":e=>`LOS in ${_a(e)}`,"back-in":e=>`No contact, back in ${_a(e)}`,none:e=>e==="unpowered"?"No contact, no electric charge aboard":"No contact"},delay:{held:e=>`${Ed(e)} signal delay`,absent:()=>"no signal path"},arrival:{expected:"Expected to arrive","likely-lost":"Likely lost"},sends:{now:()=>"Sends now",held:(e,t)=>t===void 0?`Held until ${Me(e)}`:`Held until ${Me(e)}, arrives ${Me(t)}`}};function oi(e){const{contact:t}=e,n=t.kind==="loss-in"||t.kind==="back-in"?pt.contact[t.kind](t.seconds):t.kind==="none"?pt.contact.none(t.reason):pt.contact[t.kind](),o=e.signalDelay===void 0?pt.delay.absent():pt.delay.held(e.signalDelay),r=e.sends==="now"&&e.arrival==="expected"?pt.sends.now():e.sends==="held"&&e.heldUntilUt!==void 0?pt.sends.held(e.heldUntilUt,e.arrivesUt):pt.arrival[e.arrival];return`${n} · ${o}
${r}`}function ri(e){if(e!==void 0)return e.arrival==="likely-lost"?"at-risk":e.sends==="held"?"held":void 0}function gt(e,t){return Me({magnitude:e,unit:t})}function Ad(e,t){const{limit:n,actual:o,unit:r}=t;if(n==null||o==null)return null;switch(e){case Rt.LimitReached:{const a=Rd(t.quantity),s=`${gt(o,r)} of ${gt(n,r)}`;return t.facilityName?`the ${t.facilityName} holds ${s} ${a}`:`it holds ${s} ${a}`}case Rt.AlreadyAtMaximum:return`it is already at ${t.quantity||"level"} ${gt(o,r)} of ${gt(n,r)}`;case Rt.InsufficientFunds:return`it costs ${gt(Math.trunc(o),r)} and funds are ${gt(Math.trunc(n),r)}`;case Rt.InsufficientScience:return`it costs ${gt(o,r)} and science is ${gt(n,r)}`;default:return null}}function Rd(e){return e.replace(/([a-z0-9])([A-Z])/g,"$1 $2").toLowerCase()}function Ma(e){return e&&Us(e)?.sentence||null}function Td(e){const t=e?.trim().replace(/\.$/,"");return t||null}function Tt(e){return po(e,"refused")}function Co(e){return po(e,"unavailable")}function Sa(e){return po(e,"likely to be refused")}function Cd(e){return po(e,null)}function po(e,t){const n=Ct(e),o=(e.breach?Ad(e.errorCode,e.breach):null)??Td(e.detail)??Ma(e.reason)??Ma(e.errorCode)??e.reason??e.errorCode;return t===null?n?`${n}: ${o}.`:`${o.charAt(0).toUpperCase()}${o.slice(1)}.`:n?`${n} ${t}: ${o}.`:`${t.charAt(0).toUpperCase()}${t.slice(1)}: ${o}.`}function br(e){const n=Ct(e)||"The command";if(e.outcome==="refused"){const o=e.errorCode===void 0?"":Ld(Tt({errorCode:e.errorCode,reason:e.reason,command:e.command,args:e.args,label:e.label,breach:e.breach,detail:e.detail}));return o?`${n} was refused: ${o}`:`${n} was refused.`}if(e.outcome==="errored"){const o=e.error?.message?.trim().replace(/\.$/,"");return o?`${n} failed: ${o}.`:`${n} failed.`}return`${n} ran.`}function Ld(e){const t=e.indexOf(": ");return t===-1?e:e.slice(t+2)}function yr(e){return`${Ct(e)||"The command"}: no reply. May have run.`}function Id(e){const t=e.inFlight.filter(n=>n.predictedPhase==="overdue"||n.predictedPhase==="lost");return{unconfirmed:t,hasUnconfirmed:t.length>0||(e.losses?.length??0)>0,hasFailure:(e.undelivered?.length??0)>0||(e.failures?.length??0)>0,dismiss:e.dismiss??(()=>{})}}function Pd(e,t){const n=e===void 0||e.phase==="in-flight"||e.phase==="idle"?null:e.requestId,o=r=>(r.dispatchedAt??0)+(r.oneWaySeconds??0);return t.filter(r=>r.id!==n&&(r.predictedPhase==="awaiting-reply"||r.predictedPhase==="due")).sort((r,a)=>o(r)-o(a))}function ai(e,t,n,o){let r=e,a=!1;for(const s of Pd(t,n)){if(s.args===void 0){if(typeof s.commandedValue=="number"){r=s.commandedValue!==0,a=!0;continue}typeof r=="boolean"&&(r=!r,a=!0);continue}const l=Zo(s.args),c=l!==void 0?l:o?.(r,s.args);c!==void 0&&(a=!0,r=c)}return a?r:void 0}function Od(e,t,n,o=void 0,r){return e?"sent":n.some(a=>a.held===!0)?"held":ai(o,t,n,r)===void 0?null:"modelled"}function Fd(e,t,n,o=[],r){return t!=="modelled"?e:ai(e,n,o,r)??e}function Nd(e,t){return e===void 0||e.phase==="idle"?!1:e.phase==="in-flight"?!0:e.phase!=="confirmed"&&e.phase!=="found"?!1:t.some(n=>n.id===e.requestId)}function Zo(e){if(e===null||typeof e!="object")return;const t="state"in e?e.state:"enabled"in e?e.enabled:void 0;return typeof t=="boolean"?t:void 0}function si(e,t){switch(t){case"held":return`${e} held until contact returns`;case"sent":return`${e} sent, not yet received`;case"modelled":return`${e} shown as predicted: the command should have reached the craft, and its reply is on its way back`;default:return null}}function Dd(e,t,n){if(t!=="held"&&t!=="modelled")return n;const o=si(e,t)??"";return{kind:t,caption:n===null?o:`${n.caption}. ${o}`}}const zd=5e3;function Lo(e){try{return JSON.stringify(e)??""}catch{return null}}const wr="Not connected to the mod. Nothing can be sent",Bd=4e3,Hd=8e3,Wd=500,Ud="its state has not been read yet",Wt="SENT",ii="Refused",li="No reply",ci="Found";function di(e,t){return e.gateFor?e.gateFor(t):e.gate}function go({command:e,toggle:t,unavailable:n,advise:o}){const r=e.handle,a=e.members?void 0:Wn(e),s=e.options.label,[l,c]=p.useState("idle"),[d,u]=p.useState(null),[h,g]=p.useState(null),[m,v]=p.useState(!1),[x,y]=p.useState(0),[M,b]=p.useState(!1),S=p.useRef(null),A=r.streamDown===!0,C=di(r,a),R=r.gateStopsPress===!0,T=t?.unavailable??n??(R&&o?Co({errorCode:Rt.ModeUnavailable,detail:o,label:s,args:a}):null)??null,w=T===null&&t!==void 0&&(t.state===null||t.state===void 0)&&t.args(t.state)===void 0,P=T??(w?Co({errorCode:Rt.ModeUnavailable,detail:Ud,label:s,args:a}):null),D=C?.blocked===!0&&R||T!==null,E=(C?.blocked===!0&&!R||C?.advisory===!0)&&P===null,L=p.useRef(!0),F=p.useRef(0);p.useEffect(()=>(L.current=!0,()=>{L.current=!1}),[]);const Y=r.founds,te=p.useRef(null),pe=p.useRef(Y?.length??0);p.useEffect(()=>{const G=Y?.length??0,ke=G>pe.current;pe.current=G;const me=Y?.[G-1],Be=te.current;if(!ke||!me||Be===null)return;const nt=me.label!==void 0&&me.label!==""&&Be.label!==void 0&&me.label!==Be.label,ot=me.args!==void 0&&Be.args!==void 0&&JSON.stringify(me.args)!==JSON.stringify(Be.args);nt||ot||(te.current=null,g(me),u(null),c("found"))},[Y]),p.useEffect(()=>{if(l!=="armed")return;const G=setTimeout(()=>c("idle"),Bd);return()=>clearTimeout(G)},[l]),p.useEffect(()=>{if(l!=="refused"&&l!=="lost"&&l!=="found")return;const G=setTimeout(()=>{c("idle"),u(null),te.current=null,g(null)},Hd);return()=>clearTimeout(G)},[l]);const Z=p.useRef(null);p.useEffect(()=>{if(x===0)return;const G=setTimeout(()=>v(!1),Wd);return()=>clearTimeout(G)},[x]);const he=p.useCallback((G=e)=>{const ke=G.members?void 0:Wn(G),me=G.options.label,Be=F.current+1;F.current=Be,te.current=null,S.current=null,c("idle"),u(null),v(!0),y(ye=>ye+1),b(!0);const nt=(ye,ve)=>{Z.current?.seq===Be&&(Z.current=null),!(!L.current||F.current!==Be)&&(u(ve),c(ye),b(!1),ye!=="idle"&&v(!1))},ot=ye=>({errorCode:ye.errorCode,reason:ye.reason,command:ye.command,args:ye.args,label:ye.label??me,breach:ye.breach,detail:ye.detail}),rt=G.options;let ht;if(G.members){const ye=G.members.map(ve=>({...ve,options:{...ve.options,onRejected:K=>{ve.options.onRejected?.(K);const Q=ma(K);Q.kind==="refused"&&ve.options.onRefused?.(Tt({...ot(Q),label:Q.label??ve.options.label}))}}}));ht=Bc(ye,G.set??{}).then(ve=>ve.failed>0?Promise.reject(ve.firstError):void 0)}else rt.before?.(ke),ht=G.handle.dangerouslySendWithoutInput(ke,me||rt.topic?{label:me,topic:rt.topic}:void 0);ht.then(ye=>{nt("idle",null),rt.onConfirmed?.(ye)},ye=>{const ve=ma(ye);if(G.members||(rt.onRejected?.(ye),ve.kind==="refused"&&rt.onRefused?.(Tt(ot(ve)))),ve.kind==="lost"){te.current={args:ke,label:me},nt("lost",null);return}if(ve.kind!=="refused"){nt("idle",null);return}nt("refused",ot(ve))})},[e]),{hasUnconfirmed:re,hasFailure:we}=Id(r),q=r.status,le=M&&q?.phase==="in-flight"&&q.accepted!==!0&&(S.current===null||S.current===q.requestId),_e=m||le;p.useEffect(()=>{M&&S.current===null&&q?.phase==="in-flight"&&(S.current=q.requestId),Z.current!==null&&q?.phase==="in-flight"&&q.accepted===!0&&S.current===q.requestId&&(Z.current=null)},[M,q]);const be=t?r.inFlight.filter(t.rows??(()=>!0)):[],_=t?Od(_e,q,be,t.state,t.modelled):null,X=t?Fd(t.state,_,q,be,t.modelled):void 0,ee=Nc(),ge=p.useRef(void 0),ae=p.useRef(void 0),[Ve,ze]=p.useState(null),je=q?.phase==="confirmed"?q.requestId:null;p.useEffect(()=>{if(je===null)return;const G=setTimeout(()=>ze(je),zd);return()=>clearTimeout(G)},[je]);const He=p.useRef(null);t!==void 0&&_==="modelled"&&q!==void 0&&q.phase!=="idle"&&ge.current!==void 0&&X===ge.current&&(He.current=q.requestId);const Pe=p.useRef(null);q?.phase==="in-flight"&&be.some(G=>G.id===q.requestId&&G.held===!0)&&(Pe.current=q.requestId);const V=(q?.phase==="confirmed"||q?.phase==="found"&&q.outcome==="ran")&&Pe.current===q.requestId&&be.some(G=>G.id===q.requestId&&G.predictedPhase!=="overdue"&&G.predictedPhase!=="lost");t!==void 0&&ge.current!==void 0&&t.state===ge.current&&t.state!==ae.current&&(ge.current=void 0,ae.current=void 0);const ce=t!==void 0&&_!=="modelled"&&ge.current!==void 0&&t.state===ae.current&&(V||je!==null&&je!==Ve&&He.current===je)?ge.current:X,Ze=(Nd(q,r.inFlight)||q?.phase==="confirmed"&&ge.current!==void 0&&t?.state===ae.current)&&ge.current!==void 0?ge.current:ce,Ee=p.useRef(Ze);Ee.current=Ze;const Zt=p.useCallback(G=>{if(A||D)return;if(t){const me=t.args(Ee.current);if(me===void 0)return;ge.current=Zo(me),ae.current=t.state,ge.current!==void 0&&(Ee.current=ge.current),he({...e,args:me});return}if(l==="refused"||l==="lost"||l==="found"){u(null),g(null),te.current=null,c("idle");return}if(G){if(_e)return;if(l!=="armed"){$t.current=Lo(a),tt.current=ee,c("armed");return}}const ke=Lo(a);ke!==null&&Z.current?.key===ke||(he(),Z.current=ke===null?null:{key:ke,seq:F.current})},[l,_e,A,D,he,a,t,e,ee]),$t=p.useRef(null),tt=p.useRef(ee);p.useEffect(()=>{l==="armed"&&(Lo(a)!==$t.current||ee!==tt.current)&&c("idle")},[l,a,ee]);const Ae=l==="refused"||l==="lost"||l==="found"?l:_e?"sent":D?"blocked":l,Qe=Ae==="blocked"||P!==null?null:E&&C?(C.advisory?Cd:Sa)({...C,label:C.label??s,args:C.args??a}):o?Sa({errorCode:Rt.ModeUnavailable,detail:o,label:s,args:a}):null;return{phase:Ae,isSent:Ae==="sent",isArmed:Ae==="armed",isRefused:Ae==="refused",isLost:Ae==="lost",isFound:Ae==="found",isBlocked:Ae==="blocked",isOffline:A&&Ae!=="sent",isUnavailable:P!==null,isAdvised:Qe!==null,adviceText:Qe,command:e,refusalText:d?Tt(d):P!==null?P:Ae==="blocked"&&C?Co({...C,label:C.label??s,args:C.args??a}):null,foundText:h?br(h):null,lossText:Ae==="lost"?yr({args:a,label:s}):null,pressWith:G=>{if(A)return;const ke=Wn(G),me=G.handle===r?t?.modelled?.(t.state,ke):void 0;ge.current=Zo(ke)??(typeof me=="boolean"?me:void 0),ae.current=t?.state,he(G)},toggleAsked:t?ge.current??null:null,toggleView:t?{shown:ce,on:typeof ce=="number"?ce>0:ce===!0,word:_==="sent"?t.sentWord??Wt:t.word(ce),reserve:[...t.words,t.sentWord??Wt],confirmation:_,unavailable:P,marking:Dd(t.name,_,t.marking??null),sentence:si(t.name,_)}:null,hasUnconfirmed:re,hasFailure:we,press:Zt}}function Xd({command:e,unavailable:t,advise:n}){const o=go({command:{kind:"bound",handle:e.handle,args:void 0,options:e.options},unavailable:t,advise:n}),r=hi(o),a=o.isBlocked||o.isUnavailable||o.isOffline||t!=null;return ui(o,a,r,s=>{if(a)return;const l=e.toArgs(s);l!==void 0&&o.pressWith(Gs(e.handle,l,e.options))},t??null)}function Gd({command:e,unavailable:t,advise:n}){const o=go({command:e,unavailable:t,advise:n}),r=hi(o),a=o.isBlocked||o.isUnavailable||o.isOffline||t!=null;return ui(o,a,r,()=>{a||o.press(!1)},t??null)}function ui(e,t,n,o,r){const a=e.command.handle,s=e.isBlocked&&!e.isUnavailable,l=e.isSent?Wt:e.isRefused?ii:e.isLost?li:e.isFound?ci:null,c=a.sendStatus,d=c===void 0?void 0:oi(c),u=e.foundText??e.refusalText??(e.isLost?e.lossText:null),h=u??(e.isSent?"Sent, not yet received":e.isOffline?wr:r??([e.adviceText,d].filter(Boolean).join(`
`)||void 0));return{control:e,send:o,word:l,tip:h??void 0,inert:t,edge:{"data-command-edge":s?"blocked":e.isLost||e.isRefused||e.hasUnconfirmed||e.hasFailure?"warn":void 0,"data-command-phase":e.phase,"data-stream":e.isOffline?"down":void 0,"data-predicted":s?void 0:ri(c)??(e.isAdvised?"at-risk":void 0),"aria-disabled":t?!0:void 0},announce:n?null:u??(e.isSent?"Sent, not yet received":null)}}function hi(e){return ni()&&e.command.handle.railed===!0}const fi=O`
  &[data-command-edge="warn"] {
    border-color: var(--color-warn-mark);
  }
  &[data-command-edge="blocked"] {
    border-style: dashed;
    border-color: var(--color-warn-mark);
    opacity: 0.5;
  }
  &[data-stream="down"] {
    opacity: 0.5;
    border-style: dotted;
  }
  &[data-predicted="held"] {
    border-style: dashed;
    border-color: var(--color-go-mark);
  }
  &[data-predicted="at-risk"] {
    border-style: dashed;
    border-color: color-mix(
      in srgb,
      var(--color-warn-mark) 65%,
      var(--color-surface-raised)
    );
  }
  &[aria-disabled="true"] {
    cursor: not-allowed;
  }
`,Yd=O`
  &[data-command-edge="warn"] {
    outline-width: 1px;
    outline-style: solid;
    outline-color: var(--color-warn-mark);
    outline-offset: -1px;
  }
  &[data-command-edge="blocked"] {
    outline-width: 1px;
    outline-style: dashed;
    outline-color: var(--color-warn-mark);
    outline-offset: -1px;
    opacity: 0.5;
  }
  &[data-stream="down"] {
    opacity: 0.5;
    outline-width: 1px;
    outline-style: dotted;
    outline-color: currentColor;
    outline-offset: -1px;
  }
  &[data-predicted="held"] {
    outline-width: 1px;
    outline-style: dashed;
    outline-color: var(--color-go-mark);
    outline-offset: -1px;
  }
  &[data-predicted="at-risk"] {
    outline-width: 1px;
    outline-style: dashed;
    outline-color: color-mix(
      in srgb,
      var(--color-warn-mark) 65%,
      var(--color-surface-raised)
    );
    outline-offset: -1px;
  }
  &[aria-disabled="true"] {
    cursor: not-allowed;
  }
`,Kt=O`
  &:focus-visible {
    outline: 2px solid var(--color-focus);
    outline-offset: 2px;
  }
`,En=O`
  &:focus-visible {
    outline: 2px solid var(--color-focus);
    outline-offset: -2px;
  }
`,qd=O`
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
`,ut=k.span`
  ${qd}
`;function kt({children:e,"aria-label":t,visuallyHidden:n=!1,additionsOnly:o=!1,assertive:r=!1,as:a="span",className:s}){const c={role:n?void 0:r?"alert":"status","aria-live":r?"assertive":"polite","aria-atomic":o?"false":"true","aria-label":t,className:s,"data-live-region":""};return n?i.jsx(ut,{as:a,...c,children:e}):p.createElement(a,c,e)}const Qo="data-restoring-focus",Vd=120,Kd=48,Zd=600,Qd=120,Io=new Set,ja=e=>e.toLowerCase().replace(/[^a-z0-9]+/g," ").trim();function An(e){return pi(e,"below")}function pi(e,t){const[n,o]=p.useState(null),[r,a]=p.useState(!1),[s,l]=p.useState(!1),[c,d]=p.useState(!1),[u,h]=p.useState(!1),[g,m]=p.useState(!1),v=p.useRef(null),x=p.useRef(null),y=p.useRef(!1),M=p.useRef(!1),b=p.useRef(!1),S=p.useRef(null),A=p.useRef(null),C=e!=null&&e!==""?e:null,R=n!==null&&(r||s||c||u||g),T=p.useCallback(()=>{S.current!==null&&clearTimeout(S.current),S.current=null,A.current!==null&&clearTimeout(A.current),A.current=null},[]),w=p.useCallback(()=>{T(),o(null),a(!1),l(!1),d(!1),h(!1),m(!1),y.current=!1},[T]);p.useEffect(()=>{const E=v.current;if(!R||E===null)return;const L={anchor:E,close:w};for(const F of Io)if(F.anchor!==E&&(F.anchor.contains(E)&&F.close(),E.contains(F.anchor))){w();return}return Io.add(L),()=>{Io.delete(L)}},[R,w]),p.useEffect(()=>{if(!u)return;const E=()=>{const F=document.getSelection(),Y=F!==null&&!F.isCollapsed&&x.current?.contains(F.anchorNode)===!0;!y.current&&!Y&&h(!1)},L=()=>{y.current=!1,E()};return document.addEventListener("pointerup",L),document.addEventListener("selectionchange",E),()=>{document.removeEventListener("pointerup",L),document.removeEventListener("selectionchange",E)}},[u]),p.useEffect(()=>{if(!R)return;const E=L=>{const F=L.target;F instanceof Node&&(v.current?.contains(F)||x.current?.contains(F)||w())};return document.addEventListener("pointerdown",E,!0),()=>document.removeEventListener("pointerdown",E,!0)},[R,w]);const P=p.useCallback(()=>{T(),S.current=setTimeout(()=>{S.current=null,a(!1),d(!1)},Qd)},[T]);if(p.useEffect(()=>T,[T]),p.useEffect(()=>{C===null&&(M.current=!1,w())},[C,w]),p.useEffect(()=>{if(n!==null)return window.addEventListener("scroll",w,!0),window.addEventListener("resize",w),()=>{window.removeEventListener("scroll",w,!0),window.removeEventListener("resize",w)}},[n,w]),p.useEffect(()=>{if(!R||C===null)return;const E=L=>{L.key==="Escape"&&(L.stopPropagation(),w())};return document.addEventListener("keydown",E,!0),()=>document.removeEventListener("keydown",E,!0)},[R,C,w]),C===null)return{anchor:{},tip:null};const D=E=>{v.current=E;const L=E.getBoundingClientRect();o({top:L.bottom,left:L.left,above:t==="above"?L.top>=Kd:window.innerHeight-L.bottom<Vd,anchorTop:L.top})};return{anchor:{"data-tooltip":C,onPointerEnter:E=>{E.pointerType!=="touch"&&(T(),b.current=!0)},onPointerMove:E=>{if(E.pointerType==="touch"||!b.current)return;b.current=!1;const L=E.currentTarget;A.current=setTimeout(()=>{A.current=null,D(L),a(!0)},Zd)},onPointerLeave:()=>{b.current=!1,P()},onPointerDown:E=>{b.current=!1,M.current=!0,E.pointerType!=="touch"&&w()},onPointerUp:E=>{if(M.current=!1,E.pointerType==="touch"){if(g){w();return}D(E.currentTarget),m(!0)}},onFocus:E=>{M.current||document.documentElement.hasAttribute(Qo)||(D(E.currentTarget),l(!0))},onBlur:()=>{l(!1),!r&&!c&&!g&&o(null)}},tip:R?ti.createPortal(i.jsx(Jd,{ref:x,at:n,text:C,onPress:()=>{y.current=!0,h(!0)},onPointerEnter:()=>{T(),d(!0)},onPointerLeave:P}),document.body):null}}const Jd=p.forwardRef(function({at:t,text:n,onPress:o,onPointerEnter:r,onPointerLeave:a},s){const l=t.above?{bottom:window.innerHeight-t.anchorTop}:{top:t.top};return i.jsx(tu,{ref:s,"aria-hidden":"true","data-tooltip-tip":"","data-above":t.above?"":void 0,onPointerEnter:r,onPointerLeave:a,onPointerDown:c=>{c.stopPropagation(),o()},onPointerUp:c=>c.stopPropagation(),onClick:c=>c.stopPropagation(),style:{...l,left:t.left,"--tip-left":`${t.left}px`},children:n})});function jt(e,t){return(...n)=>{typeof e=="function"&&e(...n),t?.(...n)}}function Se({text:e,children:t,focusable:n=!1,announce:o=!0,placement:r="below"}){const{anchor:a,tip:s}=pi(e,r);if(e==null||e==="")return i.jsx(i.Fragment,{children:t});const l=t.props,c=l["aria-label"],d=!o||typeof c=="string"&&ja(c).includes(ja(e));return i.jsxs(i.Fragment,{children:[p.cloneElement(t,{"data-tooltip":e,onPointerEnter:jt(l.onPointerEnter,a.onPointerEnter),onPointerMove:jt(l.onPointerMove,a.onPointerMove),onPointerLeave:jt(l.onPointerLeave,a.onPointerLeave),onPointerDown:jt(l.onPointerDown,a.onPointerDown),onPointerUp:jt(l.onPointerUp,a.onPointerUp),onFocus:jt(l.onFocus,a.onFocus),onBlur:jt(l.onBlur,a.onBlur),"aria-description":d?l["aria-description"]:e,tabIndex:n?l.tabIndex??0:l.tabIndex}),s,n&&i.jsx(eu,{})]})}const eu=Oc`
  [data-tooltip][tabindex]:not(button, a, input, select, textarea, summary):focus-visible {
    outline: 2px solid var(--color-focus);
    outline-offset: 2px;
  }
`,tu=k.div`
  position: fixed;
  z-index: var(--z-toast);
  margin-top: var(--offset-popover);
  max-width: min(18rem, calc(100vw - 2 * var(--offset-popover)));
  /* Pulled back inside the viewport when the anchor sits near its right edge. */
  translate: min(0px, calc(100vw - 100% - var(--offset-popover) - var(--tip-left, 0px)));
  padding: var(--inset-tooltip);
  background: var(--color-surface-raised);
  border: var(--border-width-hairline) solid var(--color-border-subtle);
  border-radius: var(--radius-floating);
  box-shadow: var(--shadow-popover);
  color: var(--color-text-primary);
  font-size: var(--font-size-caption);
  line-height: var(--line-height-body);
  letter-spacing: calc(0.02em * var(--tracking-scale));
  white-space: pre-line;
  user-select: text;
  cursor: text;

  &[data-above] {
    margin-top: 0;
    margin-bottom: var(--offset-popover);
  }
`;function nu(e){return e==="neutral"?"go":e}const Kn=e=>O`
  background: ${Vn[e]};
  border-color: ${Vn[e]};
  color: ${vr[e]};
`,ou=e=>O`
  border-color: ${fe[e]};
  color: ${Fe[e]};
`,Ea={default:O`
    background: var(--color-surface-raised);
    border-color: var(--color-border-strong);
    color: var(--color-text-primary);
  `,ghost:O`
    background: none;
    border-color: var(--color-border-strong);
    /* Clears 4.5:1 on the app background. */
    color: var(--color-text-muted);
  `},ru=O`
  background: none;
  border: none;
  padding: 0;
  min-height: 0;
  font: inherit;
  color: inherit;
  text-align: inherit;
  justify-content: flex-start;

  /* No box to brighten, so the words underline under the pointer. */
  @media (hover: hover) {
    &:hover:not(:disabled) {
      text-decoration: underline;
    }
  }
`,au=O`
  @media (pointer: coarse) {
    padding: 0;
  }
`;function su(e,t){return e==="text"?ru:e==="primary"?Kn(t):t==="neutral"?Ea[e]:O`
    ${Ea[e]}
    ${ou(t)}
  `}const iu=O`
  @media (hover: hover) {
    &:hover:not(:disabled):not([aria-disabled="true"]) {
      border-color: var(--color-text-faint);
      color: var(--color-text-primary);
    }
  }
`,lu={sm:O`
    font-size: var(--font-size-caption);
    padding: var(--inset-control-small);
  `,md:O`
    font-size: var(--font-size-compact);
    padding: var(--inset-control);
  `},cu=O`
  /* A command that was refused, got no reply or never left edges in the warning colour and leaves the state's own fill alone. */
  &[data-command-edge="warn"] {
    border-color: var(--color-warn-mark);
  }
  /* The game said it will refuse the press: dimmed, with a dashed warning edge. */
  &[data-command-edge="blocked"] {
    border-style: dashed;
    border-color: var(--color-warn-mark);
    opacity: 0.5;
  }
  /* The stream to the mod is down: nothing can be sent. Dimmed, with a dotted edge. */
  &[data-stream="down"] {
    opacity: 0.5;
    border-style: dotted;
  }
  &:disabled,
  &[aria-disabled="true"] {
    opacity: 0.4;
    cursor: not-allowed;
  }

  /* A predicted result changes the edge's line style and colour only, never its width, so the box stays the same size; both dashed because they are predictions, apart by colour and the tooltip. */
  &[data-predicted="held"]:not(:disabled) {
    border-style: dashed;
    border-color: var(--color-go-mark);
  }
  &[data-predicted="at-risk"]:not(:disabled) {
    border-style: dashed;
    /* Eased toward the ground so the amber is no louder than the go green beside it. */
    border-color: color-mix(
      in srgb,
      var(--color-warn-mark) 65%,
      var(--color-surface-raised)
    );
  }
`,gi=k.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--gap-glyph-control);
  border: var(--border-width-hairline) solid;
  border-radius: var(--radius-regular);
  font-family: inherit;
  font-weight: var(--font-weight-semibold);
  /* The kit's one control height, with a flush line height so type size cannot change the box height. */
  min-height: var(--control-height);
  line-height: var(--line-height-flush);
  cursor: pointer;
  transition: background var(--duration-fast) var(--ease-standard), border-color var(--duration-fast) var(--ease-standard), color var(--duration-fast) var(--ease-standard);

  ${({$size:e})=>lu[e]}
  ${({$variant:e,$tone:t})=>su(e,t)}
  ${({$pressed:e,$tone:t})=>e?Kn(nu(t)):""}

  ${({$variant:e,$pressed:t})=>e==="primary"||e==="text"||t?"":iu}
  ${Kt}
  &[data-held-button] {
    position: relative;
  }

  ${cu}

  /* An unconfirmed command may still run and a failed one never left; both read in the warning tone. */
  &[data-unconfirmed="true"],
  &[data-failed="true"] {
    border-color: var(--color-warn-mark);
    color: var(--color-warn-text);
    background: color-mix(
      in srgb,
      var(--color-warn-mark) 18%,
      var(--color-surface-raised)
    );
  }

  @media (pointer: coarse) {
    min-height: var(--touch-target);
    /* Wider on both axes: min-height only covers the vertical target. */
    padding: ${({$size:e})=>e==="sm"?"var(--inset-control-small-touch)":"var(--inset-control-touch)"};
  }

  ${({$variant:e})=>e==="text"?au:""}
`,kr=k.button`
  position: relative;
  background: none;
  border: none;
  cursor: pointer;
  color: var(--color-text-faint);
  font-size: var(--font-size-base);
  line-height: var(--line-height-flush);
  padding: var(--inset-glyph-button);
  border-radius: var(--radius-regular);
  transition: background var(--duration-fast) var(--ease-standard), box-shadow var(--duration-fast) var(--ease-standard), color var(--duration-fast) var(--ease-standard);

  /* A target of at least 24 by 24 on a fine pointer, whatever size the caller draws the glyph at; a coarse pointer already gets the touch target. */
  @media (pointer: fine) {
    min-width: 24px;
    min-height: 24px;
  }

  @media (hover: hover) {
    &:hover:not(:disabled):not([aria-disabled="true"]):not([aria-pressed="true"]) {
      background: var(--color-surface-raised);
      box-shadow: inset 0 0 0 1px var(--color-border-strong);
      color: var(--color-text-primary);
    }
  }
  &:active:not(:disabled):not([aria-disabled="true"]) {
    ${Kn("go")}
  }
  /* A command that was refused, got no reply or never left tints the glyph in the warning colour. */
  &[data-command-edge="warn"] {
    color: var(--color-warn-text);
  }
  /* A pressed glyph has its fill, so the warning is an edge on the box, as on a box toggle. */
  &[aria-pressed="true"][data-command-edge="warn"] {
    outline-width: 2px;
    outline-style: solid;
    outline-color: var(--color-warn-mark);
    outline-offset: -2px;
  }
  /* The game said it will refuse the press: the glyph is dimmed in the warning colour, with a dashed outline. */
  &[data-command-edge="blocked"] {
    color: var(--color-warn-mark);
    opacity: 0.5;
    outline-width: 1px;
    outline-style: dashed;
    outline-color: var(--color-warn-mark);
  }
  /* The stream to the mod is down: dimmed, with a dotted outline. */
  &[data-stream="down"] {
    opacity: 0.5;
    outline-width: 1px;
    outline-style: dotted;
    outline-color: currentColor;
  }
  &[aria-pressed="true"] {
    ${Kn("go")}
  }
  ${Kt}
  &:disabled,
  &[aria-disabled="true"] {
    opacity: 0.4;
    cursor: not-allowed;
  }
  @media (pointer: coarse) {
    min-width: var(--touch-target);
    min-height: var(--touch-target);
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
`;function mi(e){let t="";return p.Children.forEach(e,n=>{if(typeof n=="string"||typeof n=="number"){t+=String(n);return}p.isValidElement(n)&&(t+=mi(n.props.children))}),t.replace(/\s+/g," ").trim()}function vi({label:e,children:t,disabledReason:n}){return du({label:e,children:t,disabledReason:n})}function du({label:e,children:t,disabledReason:n}){const o=e!==void 0&&e!==""&&e!==mi(t)?e:null;return n!==void 0&&n!==""?o===null?n:`${o}: ${n}`:o}function xi(e,t){return e===!0&&t!==void 0&&t!==""}function bi(e){e.preventDefault(),e.stopPropagation()}function yi(e,t,n){return t===null||e.props["data-tooltip"]!==void 0?e:i.jsx(Se,{text:t,announce:n,children:e})}const hy=p.forwardRef(function(t,n){if(t.command)return i.jsx(uu,{...t,command:t.command,ref:n});const{command:o,unavailable:r,...a}=t;return i.jsx(wi,{...a,ref:n})}),uu=p.forwardRef(function({command:t,unavailable:n,onClick:o,...r},a){const s=Gd({command:t,unavailable:n});return i.jsxs(i.Fragment,{children:[i.jsx(Se,{text:s.tip,children:i.jsx(wi,{...r,...s.edge,ref:a,word:s.word,onClick:l=>{s.inert||(s.send(),o?.(l))}})}),i.jsx(kt,{visuallyHidden:!0,children:s.announce})]})}),wi=p.forwardRef(function({label:t,icon:n,type:o,word:r,...a},s){return i.jsx(hu,{ref:s,type:o??"button","aria-label":t,...a,children:i.jsx(ki,{label:t,icon:n,word:r})})}),hu=k.button`
  ${Yd}
`;function ki({label:e,icon:t,word:n}){const o=p.useRef(null),r=p.useRef(null),[a,s]=p.useState(!0);return p.useLayoutEffect(()=>{const l=o.current,c=r.current;if(!l||!c)return;const d=()=>{s(c.scrollWidth<=l.clientWidth)};if(d(),typeof ResizeObserver>"u")return;const u=new ResizeObserver(d);return u.observe(l),u.observe(c),()=>u.disconnect()},[]),i.jsxs(fu,{ref:o,children:[i.jsx(pu,{ref:r,"aria-hidden":"true",children:e}),a?i.jsx(gu,{"aria-hidden":"true",$hidden:!!n,children:e}):i.jsx(vu,{"aria-hidden":"true","data-fit-label-icon":"",children:t}),a&&n?i.jsx(mu,{"aria-hidden":"true",children:n}):null]})}const fu=k.span`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  /* Shrinks to what the parent allows, so an overlong label is detected rather than overflowing its cell. */
  min-width: 0;
  width: 100%;
`,pu=k.span`
  position: absolute;
  left: 0;
  top: 0;
  visibility: hidden;
  pointer-events: none;
  white-space: nowrap;
`,gu=k.span`
  /* nowrap, so a label that does not fit overflows and the measurement stays honest. */
  white-space: nowrap;
  ${({$hidden:e})=>e?"visibility: hidden;":""}
`,mu=k.span`
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  white-space: nowrap;
  pointer-events: none;
  font-size: var(--font-size-caption);
  letter-spacing: calc(0.08em * var(--tracking-scale));
`,vu=k.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
`;/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $i=(...e)=>e.filter((t,n,o)=>!!t&&t.trim()!==""&&o.indexOf(t)===n).join(" ").trim();/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xu=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bu=e=>e.replace(/^([A-Z])|[\s-_]+(\w)/g,(t,n,o)=>o?o.toUpperCase():n.toLowerCase());/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Aa=e=>{const t=bu(e);return t.charAt(0).toUpperCase()+t.slice(1)};/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Po={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yu=e=>{for(const t in e)if(t.startsWith("aria-")||t==="role"||t==="title")return!0;return!1},wu=p.createContext({}),ku=()=>p.useContext(wu),$u=p.forwardRef(({color:e,size:t,strokeWidth:n,absoluteStrokeWidth:o,className:r="",children:a,iconNode:s,...l},c)=>{const{size:d=24,strokeWidth:u=2,absoluteStrokeWidth:h=!1,color:g="currentColor",className:m=""}=ku()??{},v=o??h?Number(n??u)*24/Number(t??d):n??u;return p.createElement("svg",{ref:c,...Po,width:t??d??Po.width,height:t??d??Po.height,stroke:e??g,strokeWidth:v,className:$i("lucide",m,r),...!a&&!yu(l)&&{"aria-hidden":"true"},...l},[...s.map(([x,y])=>p.createElement(x,y)),...Array.isArray(a)?a:[a]])});/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const H=(e,t)=>{const n=p.forwardRef(({className:o,...r},a)=>p.createElement($u,{ref:a,iconNode:t,className:$i(`lucide-${xu(Aa(e))}`,`lucide-${e}`,o),...r}));return n.displayName=Aa(e),n};/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _u=[["path",{d:"M12 17V3",key:"1cwfxf"}],["path",{d:"m6 11 6 6 6-6",key:"12ii2o"}],["path",{d:"M19 21H5",key:"150jfl"}]],Mu=H("arrow-down-to-line",_u);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Su=[["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"m19 12-7 7-7-7",key:"1idqje"}]],ju=H("arrow-down",Su);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Eu=[["path",{d:"M8 3 4 7l4 4",key:"9rb6wj"}],["path",{d:"M4 7h16",key:"6tx8e3"}],["path",{d:"m16 21 4-4-4-4",key:"siv7j2"}],["path",{d:"M20 17H4",key:"h6l3hr"}]],Au=H("arrow-left-right",Eu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ru=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],Tu=H("arrow-left",Ru);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cu=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],Lu=H("arrow-right",Cu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Iu=[["path",{d:"M5 3h14",key:"7usisc"}],["path",{d:"m18 13-6-6-6 6",key:"1kf1n9"}],["path",{d:"M12 7v14",key:"1akyts"}]],Pu=H("arrow-up-to-line",Iu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ou=[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]],Fu=H("arrow-up",Ou);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nu=[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0",key:"vwvbt9"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",key:"11g9vi"}]],Du=H("bell",Nu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zu=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],Bu=H("check",zu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hu=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],Wu=H("chevron-down",Hu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uu=[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]],Xu=H("chevron-left",Uu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gu=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],Yu=H("chevron-right",Gu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qu=[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]],Vu=H("chevron-up",qu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ku=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M12 3v18",key:"108xh3"}]],Zu=H("columns-2",Ku);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qu=[["rect",{width:"14",height:"8",x:"5",y:"2",rx:"2",key:"wc9tft"}],["rect",{width:"20",height:"8",x:"2",y:"14",rx:"2",key:"w68u3i"}],["path",{d:"M6 18h2",key:"rwmk9e"}],["path",{d:"M12 18h6",key:"aqd8w3"}]],Ju=H("computer",Qu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eh=[["path",{d:"M20 4v7a4 4 0 0 1-4 4H4",key:"6o5b7l"}],["path",{d:"m9 10-5 5 5 5",key:"1kshq7"}]],th=H("corner-down-left",eh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nh=[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5V19A9 3 0 0 0 21 19V5",key:"1wlel7"}],["path",{d:"M3 12A9 3 0 0 0 21 12",key:"mv7ke4"}]],oh=H("database",nh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rh=[["circle",{cx:"12",cy:"12",r:"1",key:"41hilf"}],["circle",{cx:"19",cy:"12",r:"1",key:"1wjl8i"}],["circle",{cx:"5",cy:"12",r:"1",key:"1pcz8c"}]],ah=H("ellipsis",rh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sh=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]],ih=H("file-text",sh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lh=[["circle",{cx:"12",cy:"5",r:"1",key:"gxeob9"}],["circle",{cx:"19",cy:"5",r:"1",key:"w8mnmm"}],["circle",{cx:"5",cy:"5",r:"1",key:"lttvr7"}],["circle",{cx:"12",cy:"12",r:"1",key:"41hilf"}],["circle",{cx:"19",cy:"12",r:"1",key:"1wjl8i"}],["circle",{cx:"5",cy:"12",r:"1",key:"1pcz8c"}],["circle",{cx:"12",cy:"19",r:"1",key:"lyex9k"}],["circle",{cx:"19",cy:"19",r:"1",key:"shf9b7"}],["circle",{cx:"5",cy:"19",r:"1",key:"bfqh0e"}]],ch=H("grip",lh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dh=[["path",{d:"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5",key:"mvr1a0"}]],uh=H("heart",dh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hh=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}],["path",{d:"M12 7v5l4 2",key:"1fdv2h"}]],fh=H("history",hh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ph=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"r6nss1"}]],gh=H("house",ph);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mh=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]],vh=H("info",mh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xh=[["path",{d:"M21 17a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-2Z",key:"jg2n2t"}],["path",{d:"M6 15v-2",key:"gd6mvg"}],["path",{d:"M12 15V9",key:"8c7uyn"}],["circle",{cx:"12",cy:"6",r:"3",key:"1gm2ql"}]],bh=H("joystick",xh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yh=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],wh=H("layers",yh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kh=[["path",{d:"M16.8 11.2c.8-.9 1.2-2 1.2-3.2a6 6 0 0 0-9.3-5",key:"1fkcox"}],["path",{d:"m2 2 20 20",key:"1ooewy"}],["path",{d:"M6.3 6.3a4.67 4.67 0 0 0 1.2 5.2c.7.7 1.3 1.5 1.5 2.5",key:"10m8kw"}],["path",{d:"M9 18h6",key:"x1upvd"}],["path",{d:"M10 22h4",key:"ceow96"}]],$h=H("lightbulb-off",kh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _h=[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",key:"1gvzjb"}],["path",{d:"M9 18h6",key:"x1upvd"}],["path",{d:"M10 22h4",key:"ceow96"}]],Mh=H("lightbulb",_h);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sh=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]],jh=H("lock",Sh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Eh=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3",key:"1dcmit"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3",key:"1e4gt3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3",key:"wsl5sc"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3",key:"18trek"}]],Ah=H("maximize",Eh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rh=[["path",{d:"M4 5h16",key:"1tepv9"}],["path",{d:"M4 12h16",key:"1lakjw"}],["path",{d:"M4 19h16",key:"1djgab"}]],Th=H("menu",Rh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ch=[["path",{d:"M6 18h8",key:"1borvv"}],["path",{d:"M3 22h18",key:"8prr45"}],["path",{d:"M14 22a7 7 0 1 0 0-14h-1",key:"1jwaiy"}],["path",{d:"M9 14h2",key:"197e7h"}],["path",{d:"M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z",key:"1bmzmy"}],["path",{d:"M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3",key:"1drr47"}]],Lh=H("microscope",Ch);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ih=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3",key:"hohbtr"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3",key:"5jw1f3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3",key:"198tvr"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3",key:"ph8mxp"}]],Ph=H("minimize",Ih);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Oh=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1",key:"kaeet6"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1",key:"1wsw3u"}]],Fh=H("pause",Oh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nh=[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",key:"1a8usu"}],["path",{d:"m15 5 4 4",key:"1mk7zo"}]],Dh=H("pencil",Nh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zh=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]],Bh=H("play",zh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hh=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],Wh=H("plus",Hh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uh=[["path",{d:"M16.247 7.761a6 6 0 0 1 0 8.478",key:"1fwjs5"}],["path",{d:"M19.075 4.933a10 10 0 0 1 0 14.134",key:"ehdyv1"}],["path",{d:"M4.925 19.067a10 10 0 0 1 0-14.134",key:"1q22gi"}],["path",{d:"M7.753 16.239a6 6 0 0 1 0-8.478",key:"r2q7qm"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]],Xh=H("radio",Uh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gh=[["rect",{width:"20",height:"12",x:"2",y:"6",rx:"2",key:"9lu3g6"}]],Yh=H("rectangle-horizontal",Gh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qh=[["rect",{width:"12",height:"20",x:"6",y:"2",rx:"2",key:"1oxtiu"}]],Vh=H("rectangle-vertical",qh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kh=[["path",{d:"M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5",key:"qeys4"}],["path",{d:"M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09",key:"u4xsad"}],["path",{d:"M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z",key:"676m9"}],["path",{d:"M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05",key:"92ym6u"}]],Zh=H("rocket",Kh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qh=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],Jh=H("rotate-ccw",Qh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ef=[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8",key:"1p45f6"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}]],tf=H("rotate-cw",ef);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nf=[["circle",{cx:"6",cy:"19",r:"3",key:"1kj8tv"}],["path",{d:"M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15",key:"1d8sl"}],["circle",{cx:"18",cy:"5",r:"3",key:"gq8acd"}]],of=H("route",nf);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rf=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M3 12h18",key:"1i2n21"}]],af=H("rows-2",rf);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sf=[["path",{d:"M4 10a7.31 7.31 0 0 0 10 10Z",key:"1fzpp3"}],["path",{d:"m9 15 3-3",key:"88sc13"}],["path",{d:"M17 13a6 6 0 0 0-6-6",key:"15cc6u"}],["path",{d:"M21 13A10 10 0 0 0 11 3",key:"11nf8s"}]],lf=H("satellite-dish",sf);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cf=[["path",{d:"m13.5 6.5-3.148-3.148a1.205 1.205 0 0 0-1.704 0L6.352 5.648a1.205 1.205 0 0 0 0 1.704L9.5 10.5",key:"dzhfyz"}],["path",{d:"M16.5 7.5 19 5",key:"1ltcjm"}],["path",{d:"m17.5 10.5 3.148 3.148a1.205 1.205 0 0 1 0 1.704l-2.296 2.296a1.205 1.205 0 0 1-1.704 0L13.5 14.5",key:"nfoymv"}],["path",{d:"M9 21a6 6 0 0 0-6-6",key:"1iajcf"}],["path",{d:"M9.352 10.648a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l4.296-4.296a1.205 1.205 0 0 0 0-1.704l-2.296-2.296a1.205 1.205 0 0 0-1.704 0z",key:"nv9zqy"}]],df=H("satellite",cf);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uf=[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",key:"1c8476"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",key:"1ydtos"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7",key:"t51u73"}]],hf=H("save",uf);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ff=[["path",{d:"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915",key:"1i5ecw"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],pf=H("settings",ff);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gf=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}]],mf=H("square",gf);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vf=[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]],xf=H("star",vf);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bf=[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]],yf=H("trash-2",bf);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wf=[["path",{d:"M9 14 4 9l5-5",key:"102s5s"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11",key:"f3b9sd"}]],kf=H("undo-2",wf);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $f=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]],_f=H("volume-2",$f);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mf=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15",key:"1ewh16"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15",key:"5ykzw1"}]],Sf=H("volume-x",Mf);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jf=[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z",key:"1ngwbx"}]],Ef=H("wrench",jf);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Af=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],Rf=H("x",Af),Tf="var(--icon-size-control)",Cf={strokeWidth:1.8,"aria-hidden":!0};function W(e,t){const n=p.forwardRef(({label:o,size:r=Tf,style:a,...s},l)=>{const c=typeof r=="number"?{size:r,style:a}:{style:{width:r,height:r,...a}},d=o?{role:"img","aria-label":o,"aria-hidden":!1}:{};return i.jsx(e,{...Cf,...t,...d,...s,...c,ref:l})});return n.displayName=e.displayName??e.name,n}const fy=W(ch),py=W(of),gy=W(Zh),my=W(ah),vy=W(bh),xy=W(fh),by=W(gh),yy=W(vh),wy=W(jh),ky=W(Xh),$y=W(_f),_y=W(Sf),My=W(Du),Sy=W(wh),jy=W(pf),Ey=W(df),Ay=W(lf),Ry=W(Ah),Ty=W(Ph),Cy=W(oh),Ly=W(Ju),Iy=W(ih),Py=W(Wh,{strokeWidth:2.4}),_i=W(Rf),Oy=W(Dh),Fy=W(hf),Ny=W(yf),Dy=W(Bu),Lf=W(xf),zy=W(uh),By=W(Th),If=W(Lh),Hy=W(Bh),Wy=W(Fh),Uy=W(mf),Xy=W(Vu),Gy=W(Wu),Yy=W(Xu),qy=W(Yu),Vy=W(Tu),Ky=W(Au),Zy=W(Fu),Qy=W(Lu),Jy=W(ju),ew=W(Pu),tw=W(Mu),nw=W(kf),ow=W(tf),rw=W(Jh),aw=W(Zu),sw=W(Yh),iw=W(af),lw=W(Vh),Mi=W(th),Pf=H("space-helmet",[["path",{d:"M4 11a8 8 0 0 1 16 0v3a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z",key:"shell"}],["path",{d:"M10.5 8h3a3.5 3.5 0 0 1 0 7h-3a3.5 3.5 0 0 1 0-7z",key:"visor"}],["path",{d:"M8 19v2h8v-2",key:"neck"}]]),Of=H("space-helmet-visor-up",[["path",{d:"M4 11a8 8 0 0 1 16 0v3a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z",key:"shell"}],["path",{d:"M8 7.5C9.5 5 14.5 5 16 7.5",key:"visor"}],["circle",{cx:"12",cy:"12.5",r:"2",fill:"currentColor",key:"face"}],["path",{d:"M8 19v2h8v-2",key:"neck"}]]),cw=W(Pf),dw=W(Of),uw=W(Ef),hw=W(Mh),fw=W($h),bn="@container (width < 8rem)",$r="max(0.075em, 1.25px)",ue={current:{shape:"ring",glyph:"○",color:"var(--color-elsewhere-mark)",cssVar:"--color-elsewhere-mark",fallback:"rgb(170 156 255)",hollowDomSize:"max(calc(0.3em + 2px), 6px)",canvasRadius:5},held:{shape:"square",glyph:"■",color:"var(--color-warn-mark)",cssVar:"--color-warn-mark",fallback:"rgb(217 161 59)",domSize:"max(0.3em, 4px)",hollowDomSize:"max(calc(0.3em + 2px), 6px)",canvasRadius:4},modelled:{shape:"triangle",glyph:"▲",color:"var(--color-modelled-mark)",cssVar:"--color-modelled-mark",fallback:"rgb(138 180 248)",domSize:"max(calc(0.3em + 1px), 5px)",hollowDomSize:"max(calc(0.3em + 3px), 7px)",canvasRadius:5}},Jo=ue.held.domSize,Zn=ue.modelled.domSize,_r="0.14em",pw=Zn,gw=ue.modelled.hollowDomSize,Ff=O`
  &::after {
    content: "";
    display: inline-block;
    width: calc(${Jo} + ${_r});
  }
`,Nf=O`
  &::after {
    content: "";
    display: inline-block;
    width: calc(${Zn} + ${_r});
  }
`;function Df(e){return O`
    &::after {
      content: "";
      display: inline-block;
      width: calc(${ue[e].hollowDomSize} + ${_r});
    }
  `}function Si(e,t=!1){return t?Df(e):e==="current"?null:e==="modelled"?Nf:Ff}const zf=k.span`
  position: absolute;
  right: 0;
  top: 0;
  width: ${Jo};
  height: ${Jo};
  background: ${ue.held.color};
`,Bf=k.span`
  position: absolute;
  right: 0;
  top: 0;
  width: ${Zn};
  height: ${Zn};
  clip-path: polygon(50% 0, 100% 100%, 0 100%);
  background: ${ue.modelled.color};
`,Mr=e=>O`
  position: absolute;
  right: 0;
  top: 0;
  width: ${ue[e].hollowDomSize};
  height: ${ue[e].hollowDomSize};
`,Hf=k.span`
  ${Mr("current")}
  border: ${$r} solid ${ue.current.color};
  border-radius: var(--radius-circle);
`,Wf=k.span`
  ${Mr("held")}
  border: ${$r} solid ${ue.held.color};
`,Uf=k.span`
  ${Mr("modelled")}
  --stroke: ${$r};
  background: ${ue.modelled.color};
  clip-path: polygon(
    50% 0,
    100% 100%,
    0 100%,
    50% 0,
    50% calc(var(--stroke) * 2.4),
    calc(var(--stroke) * 1.9) calc(100% - var(--stroke)),
    calc(100% - var(--stroke) * 1.9) calc(100% - var(--stroke)),
    50% calc(var(--stroke) * 2.4)
  );
`,Xf={current:Hf,held:Wf,modelled:Uf};function ji({kind:e,elsewhere:t=!1}){if(e==="current"&&!t)return null;const n=t?Xf[e]:e==="modelled"?Bf:zf;return i.jsx(n,{"aria-hidden":"true","data-held-mark":"","data-reckoning-mark":e,"data-elsewhere":t?"":void 0})}const Gf=k.span`
  position: relative;
  white-space: nowrap;
  ${({$kind:e,$elsewhere:t})=>Si(e??"held",t)}
`;function er({caption:e,kind:t="held",elsewhere:n=!1,children:o,...r}){const{anchor:a,tip:s}=An(e);return i.jsxs(Gf,{$kind:t,$elsewhere:n,...r,...a,children:[o,i.jsx(ji,{kind:t,elsewhere:n}),e!==null&&i.jsxs(ut,{"data-unit-currency":"",children:[", ",e]}),s]})}const Yf=k(er)`
  position: static;

  &::after {
    content: none;
  }

  & > [data-held-mark] {
    top: 3px;
    right: 3px;
  }
`,Ei=p.forwardRef(function({variant:t="default",tone:n,size:o="md",pressed:r,predictedOutcome:a,disabledReason:s,marked:l,type:c="button",...d},u){const h=xi(d.disabled,s),g=vi({label:d["aria-label"],children:d.children,disabledReason:h?s:void 0}),{disabled:m,onClick:v,children:x,...y}=d;return yi(i.jsx(gi,{ref:u,$variant:t,$tone:n??(t==="primary"?"go":"neutral"),$size:o,$pressed:r===!0,"aria-pressed":r,"data-predicted":a,"data-held-button":l?"":void 0,...y,disabled:h?void 0:m,...h?{"aria-disabled":!0}:{},onClick:h?bi:v,type:c,children:l?i.jsx(Yf,{kind:l.kind,caption:l.caption,children:x}):x}),g,h)}),qf=k.span`
  display: inline-grid;
  justify-items: center;
`,Vf=k.span`
  grid-area: 1 / 1;
`,Kf=k.span`
  grid-area: 1 / 1;
  visibility: hidden;

  &::before {
    content: attr(data-word);
  }
`;function Zf({shown:e,reserve:t}){return i.jsxs(qf,{children:[[...new Set(t)].map(n=>i.jsx(Kf,{"data-word":n,"aria-hidden":"true"},n)),i.jsx(Vf,{children:e})]})}function Rn(e){return"press"in e&&typeof e.press=="function"}function Qf(e){return"kind"in e?e:Gs(e,void 0)}function Jf(e){const{command:t,unavailable:n,advise:o,...r}=e;return Rn(t)?i.jsx(Sr,{...r,control:t}):i.jsx(Ai,{...r,command:t,unavailable:n,advise:o})}function ep(e){const{command:t,unavailable:n,advise:o,...r}=e;return Rn(t)?i.jsx(Sr,{...r,glyph:!0,control:t}):i.jsx(Ai,{...r,glyph:!0,command:t,unavailable:n,advise:o})}function Ai({command:e,unavailable:t,advise:n,...o}){const r=go({command:Qf(e),unavailable:t,advise:n});return i.jsx(Sr,{...o,control:r})}function Sr({control:e,glyph:t=!1,children:n,confirmLabel:o,refusedLabel:r=ii,lostLabel:a=li,foundLabel:s=ci,confirmAriaLabel:l,sentAriaLabel:c,blockedAriaLabel:d,pressed:u,variant:h="default",tone:g="neutral",icon:m,confirmIcon:v,onPressReady:x,size:y="md",confirmTone:M="go",tip:b,"aria-label":S,...A}){const{phase:C,isSent:R,isArmed:T,isRefused:w,isLost:P,isFound:D,isBlocked:E,isUnavailable:L,isAdvised:F,adviceText:Y,isOffline:te,refusalText:pe,foundText:Z,lossText:he,hasUnconfirmed:re,hasFailure:we,press:q,command:le}=e,_e=le.handle,be=le.members?void 0:Wn(le),_=le.options.label,X=o!==void 0,ee=_?`${_} sent, not yet received`:"Sent, not yet received";p.useEffect(()=>{if(x)return x(()=>q(X)),()=>x(null)},[x,q,X]);const ae=t?R?i.jsx(Mi,{"aria-hidden":"true"}):T?v??m??n:n:R?Wt:w?r:P?a:D?s:T?o:n,Ve=m!==void 0&&typeof ae=="string",je=Ve?i.jsx(ki,{label:ae,icon:T?v??m:m}):!t&&!Ve&&typeof ae=="string"&&ae!==n?i.jsx(rp,{children:ae}):ae,He=[o,Wt,r,a,s],Pe=!t&&m===void 0&&typeof n=="string"&&He.every(G=>G===void 0||typeof G=="string"),V=He.filter(G=>G!==void 0).reduce((G,ke)=>ke.length>G.length?ke:G,Wt),ce=ni()&&_e.railed===!0?null:w?pe:P?he:D?Z:R?ee:null,Ke=u===!0||T||w,Ze=op({restTone:h==="primary"?g:"neutral",filled:Ke,isRefused:w,isFound:D,isArmed:T,confirmTone:M,tone:g}),Ee=E&&!L,Zt=Ee?t?"blocked":void 0:P||t&&(w||re||we)?"warn":void 0,$t=t?ip:sp,tt=_e.sendStatus,Ae=[b,Y,tt===void 0?null:oi(tt)].filter(Boolean).join(`
`),Qe=te?[b,wr].filter(Boolean).join(`
`):Ae||void 0;return i.jsxs(i.Fragment,{children:[i.jsx(Se,{text:Z??pe??he??(R?ee:Qe),children:i.jsx($t,{type:"button","data-command-edge":Zt,$tone:Ze,$variant:h,$fit:Ve,$size:y,$pressed:Ke,$armed:T,$blocked:Ee,"aria-pressed":u,"aria-disabled":E||te||void 0,"data-unconfirmed":re?"true":void 0,"data-failed":we?"true":void 0,"data-command-phase":C,"data-stream":te?"down":void 0,"data-predicted":Ee?void 0:ri(tt)??(F?"at-risk":void 0),"data-gate":Ee?"blocked":F?"advised":di(_e,be)?.undetermined?"undetermined":void 0,"aria-label":(w?pe??void 0:P?he??void 0:D?Z??S:E?d??S:R?c??ee:T?l:S)??(Ve?ae:void 0),onClick:()=>q(o!==void 0),"data-rest-label":Pe?n:void 0,"data-armed-label":Pe?V:void 0,...A,children:Pe?i.jsx(ap,{children:je}):je})}),i.jsx(kt,{visuallyHidden:!0,children:ce})]})}function mw(e){const{command:t,...n}=e;return Rn(t)?i.jsx(jr,{...n,control:t}):i.jsx(Ri,{...n,command:t})}function tp(e){const{command:t,...n}=e;return Rn(t)?i.jsx(jr,{...n,glyph:!0,control:t}):i.jsx(Ri,{...n,glyph:!0,command:t})}function Ri({command:e,state:t,name:n,unavailable:o,advise:r,children:a,sentWord:s,rows:l,modelled:c,marking:d,glyph:u,...h}){const g=v=>typeof a=="function"?a(v):typeof a=="string"?a:"",m=go({command:{kind:"bound",handle:e.handle,args:void 0,options:e.options},toggle:{state:t,name:n??"",word:g,words:[...new Set([g(!0),g(!1)])],sentWord:s,rows:l,modelled:c,marking:d,unavailable:o,args:v=>v==null?void 0:e.toArgs(!(typeof v=="number"?v>0:v))},advise:r});return i.jsx(jr,{...h,glyph:u,control:m})}function np(e,t){const{isOffline:n,isRefused:o,isLost:r,isBlocked:a,isUnavailable:s,isAdvised:l,adviceText:c,refusalText:d,lossText:u,toggleView:h,hasUnconfirmed:g,hasFailure:m}=e,v=h?.sentence??null,x=h?.confirmation==="held"||h?.confirmation==="modelled",y=n?wr:a&&!s||o?d:r?u:((x?null:v)??[t,c].filter(Boolean).join(`
`))||void 0,S=a&&!s?"blocked":o||r||g||m?"warn":void 0,A=(h?.unavailable??null)!==null||a,C=h?.unavailable??(a?d:null);return{markCarriesIt:x,toggleTip:y,edge:S,predicted:l?"at-risk":void 0,stream:n?"down":void 0,cannotPress:A,cannotPressReason:C}}function jr({control:e,glyph:t=!1,tone:n="go",size:o="md",icon:r,tip:a,"aria-label":s,...l}){const{phase:c,isOffline:d,isAdvised:u,toggleView:h,press:g}=e;if(!h)return null;const{marking:m,sentence:v}=h,{markCarriesIt:x,toggleTip:y,edge:M,cannotPress:b,cannotPressReason:S}=np(e,a);return i.jsxs(i.Fragment,{children:[i.jsx(Se,{text:y,children:t?i.jsx(kr,{type:"button","aria-pressed":h.on,"aria-disabled":b||void 0,"aria-label":s,"data-command-phase":c,"data-stream":d?"down":void 0,"data-command-edge":M,"data-predicted":u?"at-risk":void 0,onClick:()=>g(!1),...l,children:h.confirmation==="sent"?i.jsx(Mi,{"aria-hidden":"true"}):r}):i.jsx(Ei,{type:"button",size:o,tone:h.on?n:void 0,pressed:h.on,"aria-pressed":h.on,disabled:b||void 0,disabledReason:S??void 0,marked:m,"aria-label":s,"data-command-phase":c,"data-stream":d?"down":void 0,"data-command-edge":M,"data-predicted":u?"at-risk":void 0,onClick:()=>g(!1),...l,children:r!==void 0&&h.confirmation!=="sent"?r:i.jsx(Zf,{shown:h.word,reserve:h.reserve})})}),i.jsx(kt,{visuallyHidden:!0,children:x?"":v??""})]})}function op(e){return e.filled?e.isRefused?"warn":e.isFound?"neutral":e.isArmed?e.confirmTone:e.tone:e.restTone}const Ti=fr`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.65; }
`,rp=k.span`
  display: block;
  min-width: 0;
  max-width: 100%;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;

  ${bn} {
    white-space: normal;
  }
`,ap=k.span`
  grid-area: 1 / 1;
  /* A face never grows past the button, so a word wider than the button is clipped inside it instead of spilling out. */
  min-width: 0;
  max-width: 100%;
  /* First in the cell's order, so the button's baseline is the face's and not an invisible sizer's. */
  order: -1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--gap-glyph);
`,sp=k(gi)`
  letter-spacing: calc(0.04em * var(--tracking-scale));

  /* Shrinks below its word so the word can be measured and give way to the icon. */
  ${({$fit:e})=>e?"min-width: 0;":""}

  ${({$armed:e})=>e&&O`
      @media (prefers-reduced-motion: no-preference) {
        animation: ${Ti} 1s var(--ease-emphasis) infinite;
      }
    `}

  &:disabled {
    opacity: 0.5;
  }

  /* Dimmed toward the muted text token rather than faded, so the refusal reason stays readable; the warn border says the game refused. */
  ${({$blocked:e})=>e&&O`
      background: transparent;
      border-style: dashed;
      border-color: var(--color-warn-mark);
      color: var(--color-text-muted);
      cursor: help;

      @media (hover: hover) {
        &:hover:not(:disabled) {
          border-color: var(--color-warn-mark);
          color: var(--color-warn-text);
        }
      }
    `}

  /* Both labels sit invisibly in the one grid cell with the face, so the box is as wide as the wider of them. */
  &[data-rest-label] {
    display: inline-grid;
    justify-items: center;
  }
  &[data-rest-label]::before,
  &[data-rest-label]::after {
    grid-area: 1 / 1;
    visibility: hidden;
    height: 0;
  }
  &[data-rest-label]::before {
    content: attr(data-rest-label);
  }
  &[data-rest-label]::after {
    content: attr(data-armed-label);
  }
`,ip=k(kr)`
  ${({$armed:e})=>e&&O`
      @media (prefers-reduced-motion: no-preference) {
        animation: ${Ti} 1s var(--ease-emphasis) infinite;
      }
    `}
  ${({$blocked:e})=>e&&O`
      opacity: 0.5;
      cursor: help;
    `}
`,tr=p.forwardRef(function(t,n){return t.command!==void 0?i.jsx(Jf,{...t}):i.jsx(Ei,{ref:n,...t})}),vw=k.button`
  background: none;
  border: none;
  color: var(--color-text-muted);
  font-size: var(--font-size-compact);
  font-family: inherit;
  cursor: pointer;
  padding: 0;
  text-decoration: underline;
  transition: color var(--duration-fast) var(--ease-standard);

  @media (hover: hover) {
    &:hover {
      color: var(--color-text-primary);
    }
  }
  ${Kt}
  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`,Ci=p.forwardRef(function(t,n){const o=p.useId();if(t.command!==void 0){const{command:b}=t;if("kind"in b&&b.kind==="value"?!0:Rn(b)&&b.toggleView!==null){const{children:A,...C}=t;return i.jsx(tp,{...C,icon:A})}return i.jsx(ep,{...t})}const{pressed:r,disabledReason:a,mark:s,shortcut:l,command:c,...d}=t,u=xi(d.disabled,a),h=vi({label:d["aria-label"],children:d.children,disabledReason:u?a:void 0}),g=h!==null&&l!==void 0&&!u?`${h} (${l})`:h,m=g!==null&&s&&!u?`${g}: ${s.label}`:g,{disabled:v,onClick:x,children:y,...M}=d;return yi(i.jsxs(kr,{ref:n,"aria-pressed":r,...M,disabled:u?void 0:v,...u?{"aria-disabled":!0}:{},...s?{"aria-describedby":o}:{},onClick:u?bi:x,children:[y,s?i.jsxs(i.Fragment,{children:[i.jsx(lp,{"data-kind":s.kind,"aria-hidden":"true"}),i.jsx(cp,{id:o,children:s.label})]}):null]}),m,u)}),Er=p.forwardRef(function(t,n){return i.jsx(Ci,{ref:n,...t})}),xw=Ci,lp=k.span`
  position: absolute;
  top: 1px;
  right: 1px;
  width: 8px;
  height: 8px;
  border-radius: var(--radius-pill);
  pointer-events: none;
  background: ${fe.info};
  &[data-kind="ring"] {
    background: transparent;
    border: 1.5px solid ${fe.info};
  }
`,cp=k.span`
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
`,bw=k.div`
  display: flex;
  flex-direction: column;
  gap: ${({$boxed:e})=>e?"var(--gap-form-field-boxed)":"var(--gap-form-field)"};
  ${({$boxed:e})=>e?`
  background: var(--color-surface-panel);
  border: var(--border-width-hairline) solid var(--color-border-subtle);
  border-radius: var(--radius-regular);
  padding: var(--inset-form-box);
`:""}
`,dp=k.div`
  display: flex;
  flex-direction: column;
  gap: var(--gap-field-label);
`,yw=k.div`
  display: flex;
  align-items: center;
  gap: var(--gap-field-label-inline);
`,up=k.label`
  font-size: var(--font-size-caption);
  font-weight: var(--font-weight-bold);
  letter-spacing: calc(0.1em * var(--tracking-scale));
  text-transform: uppercase;
  color: var(--color-text-dim);
`,ww=k.span`
  font-size: var(--font-size-compact);
  color: var(--color-text-faint);
`,kw=k.div`
  display: flex;
  gap: var(--gap-control-row);
  align-items: center;
`,Ar=O`
  background: var(--color-surface-raised);
  border: var(--border-width-hairline) solid var(--color-border-strong);
  border-radius: var(--radius-regular);
  color: var(--color-text-primary);
  font-size: var(--font-size-compact);
  padding: var(--inset-field);
  /* The kit's one control height, so a field beside a button stands as tall as it. */
  min-height: var(--control-height);

  &:focus {
    /* The accent border on the raised surface clears WCAG 1.4.11's 3:1. */
    border-color: var(--color-accent-fg);
    outline: none;
  }

  ${Kt}

  /* The browser's own clear control ignores the theme; SearchBox draws the kit's. */
  &::-webkit-search-cancel-button {
    appearance: none;
  }

  @media (pointer: coarse) {
    min-height: var(--touch-target);
    padding: var(--inset-field-touch);
    /* 16px stops iOS Safari zooming on focus; a literal, because the threshold is absolute. */
    font-size: 16px;
  }
`,hp=k.input`
  ${Ar}
  width: 100%;
  ${fi}
  &[data-command-phase] {
    /* Room for the word of a command inside the field, at its end. */
    padding-inline-end: 8ch;
  }
`,$w=p.forwardRef(function(t,n){if(t.command)return i.jsx(gp,{...t,command:t.command,forwardedRef:n});const{fit:o,...r}=t;return i.jsx(Li,{ref:n,$fit:o===!0,...r})}),Li=k.select`
  ${Ar}
  width: ${({$fit:e})=>e?"auto":"100%"};
  justify-self: ${({$fit:e})=>e?"start":"stretch"};
  appearance: none;
  /* The native arrow hugs the field's edge and cannot be inset, so the chevron is two gradient strokes drawn clear of it. */
  background-image:
    linear-gradient(45deg, transparent 50%, var(--color-text-muted) 50%),
    linear-gradient(135deg, var(--color-text-muted) 50%, transparent 50%);
  background-position:
    calc(100% - var(--offset-select-arrow-far)) 50%,
    calc(100% - var(--offset-select-arrow-near)) 50%;
  background-size:
    var(--size-select-arrow) var(--size-select-arrow),
    var(--size-select-arrow) var(--size-select-arrow);
  background-repeat: no-repeat;
  padding-inline-end: var(--inset-field-select-end);
  ${fi}
  &[data-command-phase] {
    /* Room for the word inside the field, past the chevron. */
    padding-inline-end: calc(var(--inset-field-select-end) + 8ch);
  }

  @media (pointer: coarse) {
    padding-inline-end: var(--inset-field-select-end);
  }
`,fp=k.span`
  position: absolute;
  inset-block: 0;
  inset-inline-end: var(--inset-field-select-end);
  display: flex;
  align-items: center;
  pointer-events: none;
  font-size: var(--font-size-caption);
  color: var(--color-text-muted);
  letter-spacing: calc(0.08em * var(--tracking-scale));
`,pp=k.div`
  position: relative;
  width: 100%;
`;function gp({command:e,value:t,unavailable:n,forwardedRef:o,children:r,...a}){const s=Xd({command:e,unavailable:n}),[l,c]=p.useState(null),d=s.control.isSent;return p.useEffect(()=>{d||c(null)},[d]),i.jsx(Se,{text:s.tip,children:i.jsxs(pp,{children:[i.jsx(Li,{...a,ref:o,value:l??t,...s.edge,onChange:u=>{s.inert||(c(u.target.value),s.send(u.target.value))},children:r}),i.jsx(fp,{"aria-hidden":"true",children:s.word}),i.jsx(kt,{visuallyHidden:!0,children:s.announce})]})})}const _w=k.textarea`
  ${Ar}
  width: 100%;
  resize: vertical;
`;function Ii(e){return/^(?:T[+−-]|[−-])/.exec(e)?.[0]??""}function Pi({words:e,children:t}){return i.jsxs(i.Fragment,{children:[i.jsx("span",{"aria-hidden":"true",children:t}),i.jsx(ut,{"data-unit-word":"",children:e})]})}function Rr(e){return{readsAsOne:(t,n)=>e(t)===e(n)}}function Mw(e={}){return Rr(t=>Me(t,e))}const mp=.01;function Sw({wraps:e=!1}={}){const t=n=>e?n-Math.floor(n):Math.min(1,Math.max(0,n));return{readsAsOne(n,o){const r=Math.abs(t(n)-t(o));return(e?Math.min(r,1-r):r)<=mp}}}function Oi(e,t,n){const o=Array.isArray(t)?t:[t];return e==null?o.length>0:o.some(r=>!n.readsAsOne(e,r))}const vp=5e3;function Fi(e){const[t,n]=p.useState(e===!0),o=e===void 0?!1:e||t;o!==t&&n(o);const r=o&&e===!1;return p.useEffect(()=>{if(!r)return;const a=setTimeout(()=>n(!1),vp);return()=>clearTimeout(a)},[r]),o}function Tr({value:e,clock:t=!1,precise:n=!1}){const o=typeof e=="number"?void 0:e,r=b=>typeof b=="number"?b:b.magnitude,a=b=>qc(r(b),{ms:n,sign:t}),s=o!=null&&"state"in o?o:void 0,l=s?.value,c=Gc(s),d=Fi(l===void 0||c==null?void 0:Oi(l,c,Rr(a)));if(l!==void 0&&c!=null){const b=l===null?null:a(l);return b!==null&&!d?i.jsx(i.Fragment,{children:b}):i.jsx(er,{"data-held":"",kind:"modelled",caption:b===null?va:`${va}, last received ${b}`,children:a(c)})}const u=ho(o,{drawsReckoning:!0}),{shown:h,held:g,mark:m,caption:v}=u,x=typeof e=="number"?e:h;if(x==null)return Vo;const y=a(x),M=Ys({...u,shown:x});if(!g){const b=Yc(r(x)),S=i.jsx("span",{"data-figure":M["data-figure"],children:y});return b===void 0?S:i.jsx(Se,{text:b,announce:!1,children:i.jsx("span",{children:i.jsx(Pi,{words:`${Ii(y)}${b}`,children:S})})})}return i.jsx(er,{...M,kind:m??"held",caption:v,children:y})}const Ra={left:!1,right:!1};function xp(e){const[t,n]=p.useState(Ra),o=p.useRef(Ra);return p.useEffect(()=>{if(!e)return;const r=()=>{const l=e.scrollLeft>1,c=e.scrollLeft+e.clientWidth<e.scrollWidth-1;o.current.left===l&&o.current.right===c||(o.current={left:l,right:c},n(o.current))};r(),e.addEventListener("scroll",r,{passive:!0});const a=typeof ResizeObserver>"u"?null:new ResizeObserver(r);a?.observe(e);for(const l of Array.from(e.children))a?.observe(l);const s=new MutationObserver(()=>{for(const l of Array.from(e.children))a?.observe(l);r()});return s.observe(e,{childList:!0}),()=>{e.removeEventListener("scroll",r),a?.disconnect(),s.disconnect()}},[e]),t}const Ta=k.div`
  position: absolute;
  top: 0;
  bottom: 0;
  ${({$position:e})=>e==="left"?"left: 0;":"right: 0;"}
  width: max(28px, var(--bleed-inline));
  pointer-events: none;
  opacity: ${({$visible:e})=>e?1:0};
  transition: opacity var(--duration-base) var(--ease-standard);
  background: linear-gradient(
    to ${({$position:e})=>e==="left"?"right":"left"},
    color-mix(in srgb, var(--color-highlight) 12%, transparent),
    color-mix(in srgb, var(--color-highlight) 0%, transparent) 100%
  );

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;function mo(e){const t=p.useRef(null),[n,o]=p.useState(e),[r,a]=p.useState(null);return p.useEffect(()=>{t.current!==r&&a(t.current)}),p.useEffect(()=>{if(!r||typeof ResizeObserver>"u")return;const s=new ResizeObserver(l=>{for(const c of l)c.contentRect.width>0&&c.contentRect.height>0&&o({w:Math.floor(c.contentRect.width),h:Math.floor(c.contentRect.height)})});return s.observe(r),()=>s.disconnect()},[r]),{ref:t,size:n}}const bp='button:not(:disabled), [href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])';function Ni(e){const t=e.closest("[data-panel-rail-frame], [data-command-list]");if(!t)return;const n=[...t.querySelectorAll("[data-dismiss]")],o=n.indexOf(e),r=n[o+1]??n[o-1];if(r&&r!==e){r.focus();return}const a=t.closest("[data-panel-rail-frame]"),s=a?a.parentElement?.querySelector("[data-panel-body]"):t.closest("[data-panel-body]");if(!s)return;const l=[...s.querySelectorAll(bp)].find(c=>c!==e);if(l){l.focus();return}s.hasAttribute("tabindex")||s.setAttribute("tabindex","-1"),s.focus()}const yn=700;function Cr(e){const t=e.trim().split(/\s+/).filter(Boolean);return((t.length>1?t[t.length-1]:t[0]??"").replace(/[^a-zA-Z0-9]/g,"")||e).slice(0,4).toUpperCase()}const vo={"in-transit":1/6,"awaiting-reply":1/2,due:2/3,overdue:2/3,lost:2/3};function Di(e){const t=e.reachEtaSeconds;if(e.hold&&t!==null&&t>0)return yp(e.hold);const n=zi(e);if(t===null||n===null)return vo[e.predictedPhase];const o=n-t,r=e.replyEtaSeconds===null?1/3:2/3;return Math.max(0,Math.min(r,o/(3*n)))}function Ca(e){const t=zi(e);return t===null?0:Math.max(0,(1-Di(e))*3*t)}function yp(e){return Math.max(0,Math.min(1,e.outbound))/3}function zi(e){const t=e.reachEtaSeconds,n=e.replyEtaSeconds;return t!==null&&n!==null&&n>t?n-t:n===null&&e.oneWaySeconds!=null&&e.oneWaySeconds>0?e.oneWaySeconds:null}function Bi(e){return wp(e).map(t=>({id:t.id,label:t.label||t.command,etaSeconds:t.predictedPhase==="in-transit"?t.reachEtaSeconds:t.replyEtaSeconds,phase:t.predictedPhase,progress:t.settling==="confirmed"?1:Di(t),glyph:t.glyph??Cr(t.label||t.command),...t.held?{held:!0}:{},...t.settling?{settling:t.settling,settleSeconds:t.settleSeconds??0}:{},...t.direction==="telemetry"?{flow:"inbound"}:{}}))}function wp(e){return e.some(t=>t.dispatchedAt!==void 0)?e.map((t,n)=>({item:t,index:n})).sort((t,n)=>(t.item.dispatchedAt??Number.NEGATIVE_INFINITY)-(n.item.dispatchedAt??Number.NEGATIVE_INFINITY)||t.index-n.index).map(({item:t})=>t):e}function jw({oneWaySeconds:e,canQueue:t,alwaysBadge:n=!1}){return e===null||Hc(e)!=="shown"?"none":n||Wc({oneWaySeconds:De("s",e)})==="live"?"badge":t?"strip":"none"}const kp={"in-transit":"↑","awaiting-reply":"↓",due:"↓",overdue:"!",lost:"?"},$p={"in-transit":"in transit","awaiting-reply":"awaiting reply",due:"due",overdue:"overdue",lost:"unconfirmed"};function wn(e){return e.waiting?"waiting for a path":$p[e.phase]}function _p(e){return e.flow==="inbound"&&e.phase==="in-transit"?"↓":kp[e.phase]}const xo=new Set(["overdue","lost"]),Mp=180,Sp=96;function Hi(e){return Me(De("s",Math.max(0,e)))}function jp(e){let t=null;for(const n of e)n.etaSeconds!==null&&(t===null||n.etaSeconds<t)&&(t=n.etaSeconds);return t}const Ep=1;function Lr(e){const t=hd(),n=p.useRef(t);n.current=t;const[o,r]=p.useState(e),a=p.useRef({eta:e,ut:Oo(t)}),s=p.useRef(e);return p.useEffect(()=>{const l=a.current.eta;(l===null!=(e===null)||l!==null&&e!==null&&Math.abs(e-l)>=Ep)&&(a.current={eta:e,ut:Oo(n.current)},s.current=e,r(e))},[e]),p.useEffect(()=>{const l=setInterval(()=>{const{eta:c,ut:d}=a.current;if(c===null)return;const u=Oo(n.current);if(u===void 0)return;if(d===void 0){a.current={eta:c,ut:u};return}if(u<d){const g=s.current??c;a.current={eta:g,ut:u};return}const h=Math.max(0,c-(u-d));s.current=h,r(h)},1e3);return()=>clearInterval(l)},[]),o}function Oo(e){const t=e?.utNowEstimate();return t!==void 0&&Number.isFinite(t)?t:void 0}function Ap({items:e,mode:t,density:n="auto",orientation:o="column","aria-label":r="In-flight commands",variant:a="inline",onDismiss:s}){const{ref:l,size:c}=mo({w:320,h:0}),d=a==="rail"||a==="expanded"?e:e.filter(h=>!h.settling);if(a==="rail")return d.length===0?null:i.jsx(Rp,{items:d,"aria-label":r});if(a==="expanded")return d.length===0?null:i.jsx(Bp,{items:d,"aria-label":r,onDismiss:s});const u=n!=="auto"?n:c.w>=Mp?"full":c.w>=Sp?"compact":"badge";return d.length===0?null:u==="badge"?i.jsx(Tp,{ref:l,items:d,mode:t,"aria-label":r}):i.jsx(Gi,{ref:l,role:"list","aria-label":r,"data-mode":t,"data-density":u,$row:o==="row",children:d.map(h=>i.jsx(Cp,{item:h,$compact:u==="compact"},h.id))})}const yt=8,Wi=1/3;function Rp({items:e,"aria-label":t}){const n=e.filter(o=>!o.settling);return i.jsx(Lp,{role:"img","aria-label":`${t}: ${n.length} in flight`,children:e.map(o=>{const r=Math.max(0,Math.min(1,o.progress??vo[o.phase]));return i.jsx(Xi,{...o.settling?{"data-role":"settling","data-settling":o.settling}:{"data-role":"glow","data-phase":o.phase,...o.held?{"data-held":""}:{}},$settling:o.settling,style:{"--dot-colour":Ui(o),"--dot-progress":r,"--settle-seconds":o.settleSeconds??0}},o.id)})})}const Tp=function({ref:t,items:n,mode:o,"aria-label":r}){const a=Lr(jp(n)),s=n.some(c=>xo.has(c.phase)),l=a===null?`${n.length} in flight`:`${n.length} in flight, next in ${Hi(a)}`;return i.jsx(Se,{text:n.map(c=>c.label).join(`
`),focusable:!0,children:i.jsx(Gi,{ref:t,role:"group","aria-label":`${r}: ${l}`,"data-mode":o,"data-density":"badge",$row:!1,children:i.jsxs(Yi,{$phase:s?"overdue":"in-transit",children:[i.jsx(qi,{"aria-hidden":"true",$pulse:!s,children:"↑"}),i.jsxs(Vi,{children:[n.length,a!==null&&i.jsxs(i.Fragment,{children:[" · ",i.jsx(Tr,{value:Math.max(0,a)})]})]})]})})})};function Cp({item:e,$compact:t}){const n=Lr(e.etaSeconds),o=xo.has(e.phase),r=n===null?`${e.label}, ${wn(e)}`:`${e.label}, ${Hi(n)}`;return i.jsxs(Yi,{$phase:e.phase,role:"listitem",...t?{"aria-label":r,title:r}:{},children:[i.jsx(qi,{"aria-hidden":"true",$pulse:!o,$inherit:o,children:_p(e)}),!t&&i.jsx(Vp,{children:e.label}),i.jsx(Vi,{children:n===null?wn(e):i.jsx(Tr,{value:Math.max(0,n)})})]})}const Qn=fr`
  from { opacity: 1; }
  to { opacity: 0; }
`,Lp=k.div`
  position: relative;
  display: block;
  width: 100%;
  height: 16px;
  /* Clips the part of each dot above the strip, whatever box holds it. */
  overflow: hidden;
`,Ip=14;function Pp(e,t,n){const o=Math.min(Ip,(n-yt)/Math.max(1,t)),r=Math.ceil(e/2)*(e%2===1?1:-1),a=n/2+r*o;return Math.max(0,Math.min(n-yt,a-yt/2))}function La({items:e,height:t}){return i.jsx(Np,{role:"group","aria-label":"Commands on the rail",style:{height:t},children:e.map((n,o)=>{const r=Math.max(0,Math.min(1,n.progress??vo[n.phase]));return i.jsx(Se,{text:n.settling?null:`${n.label}, ${wn(n)}`,announce:!1,focusable:!n.settling,children:i.jsx(Xi,{...n.settling?{"data-role":"settling","data-settling":n.settling,"aria-hidden":!0}:{role:"img","aria-label":`${n.label}, ${wn(n)}`,"data-role":"glow","data-phase":n.phase,...n.held?{"data-held":""}:{}},"data-lane":o,$settling:n.settling,$lane:!0,style:{"--dot-colour":Ui(n),"--dot-progress":r,"--settle-seconds":n.settleSeconds??0,"--lane-top":`${Pp(o,e.length,t)}px`}})},n.id)})})}function Ui(e){return e.settling==="confirmed"?"var(--color-accent-fg)":e.held||e.settling==="failed"||xo.has(e.phase)?fe.warn:"var(--color-accent-fg)"}const Op=e=>e==="confirmed"?O`
        transition: left var(--settle-time) var(--ease-linear);
        animation: ${Qn} ${yn}ms var(--ease-standard) var(--settle-time) forwards;
      `:e==="failed"?O`
          animation: ${Qn} ${yn}ms var(--ease-standard) forwards;
        `:null,Fp=fr`
  from { top: ${-yt*(1-Wi)}px; }
  to { top: var(--lane-top); }
`,Np=k.div`
  position: relative;
  width: 100%;
  overflow: hidden;
`,Xi=k.span`
  position: absolute;
  /* The settle time arrives as a bare count of seconds. */
  --settle-time: calc(var(--settle-seconds, 0) * 1000ms);
  top: ${-yt*(1-Wi)}px;
  /* The dot's own width is kept inside the strip, so it is whole at both ends. */
  left: calc((100% - ${yt}px) * var(--dot-progress));
  width: ${yt}px;
  height: ${yt}px;
  border-radius: var(--radius-circle);
  background: var(--dot-colour);
  box-shadow:
    0 0 6px 2px color-mix(in srgb, var(--dot-colour) 60%, transparent),
    0 0 14px 4px color-mix(in srgb, var(--dot-colour) 25%, transparent);

  ${({$lane:e,$settling:t})=>e&&O`
      top: var(--lane-top);
      /* A hover target a little larger than the dot, so its name is easy to find. */
      pointer-events: ${t?"none":"auto"};
      &::before {
        content: "";
        position: absolute;
        inset: -4px;
      }
    `}

  @media (prefers-reduced-motion: no-preference) {
    transition: left var(--duration-slow) var(--ease-linear);
    ${({$settling:e})=>Op(e)}
    ${({$lane:e,$settling:t})=>e&&!t&&O`
        animation: ${Fp} var(--duration-base) var(--ease-entrance);
      `}
  }
`,Dp=54,gn=5,zp=3,Ir=Dp-8-gn,Jn=60,Ia={"in-transit":"var(--color-accent-fg)","awaiting-reply":"var(--color-accent-fg)",due:"var(--color-accent-fg)",overdue:fe.warn,lost:fe.warn};function Bp({items:e,"aria-label":t,onDismiss:n}){const[o,r]=p.useState(null),a=xp(o),s=a.left||a.right;return i.jsxs(Wp,{"data-command-list":"",children:[i.jsx(Up,{ref:r,role:"list","aria-label":t,...s?{tabIndex:0,"data-scrolls":""}:{},children:e.map(l=>i.jsx(Hp,{item:l,onDismiss:n},l.id))}),i.jsx(Ta,{$position:"left",$visible:a.left}),i.jsx(Ta,{$position:"right",$visible:a.right})]})}function Hp({item:e,onDismiss:t}){const n=e.glyph??Cr(e.label),o=e.settling==="confirmed"?Ia["awaiting-reply"]:e.held||e.settling==="failed"?fe.warn:Ia[e.phase],r=Math.max(0,Math.min(1,(e.progress??vo[e.phase])*1.5)),a=xo.has(e.phase)&&!!t&&!e.settling,s=`${e.label}, ${wn(e)}`;return i.jsxs(Xp,{role:"listitem","aria-label":s,...e.settling?{"data-settling":e.settling,"aria-hidden":!0}:{"data-phase":e.phase,...e.held?{"data-held":""}:{}},$settling:e.settling,style:{color:o,"--settle-seconds":e.settleSeconds??0},children:[i.jsx(Se,{text:a?`Dismiss ${e.label}`:s,announce:!1,children:i.jsxs(Gp,{as:a?"button":"div",...a?{type:"button","data-dismiss":"",onClick:l=>{Ni(l.currentTarget),t?.(e.id)},"aria-label":`Dismiss ${e.label}`}:{"aria-hidden":!0},children:[i.jsx("span",{className:"glyph","aria-hidden":"true",children:n}),a&&i.jsx("span",{className:"dismiss","aria-hidden":"true",children:"✕"})]})}),i.jsx(Yp,{children:i.jsx("span",{className:"fill",style:{"--fill-ratio":r}})})]})}const Wp=k.div.attrs({role:"group"})`
  container-type: inline-size;
  /* Never shrinks in the rail's flex column, so a combined pinned rail shows the whole tile row. */
  flex: 0 0 auto;
  /* The row container the tiles sit in; its horizontal inset matches the standard content margin. */
  margin: var(--outset-command-strip);
  /* The inset equals (panel radius - tile radius), so the first tile's corner nests concentrically in the panel's. */
  --queue-panel-radius: calc(var(--radius-floating) * 2);
  --queue-tile-inset: calc(var(--queue-panel-radius) - var(--radius-regular));
  padding: var(--queue-tile-inset);
  height: calc(
    ${Ir}px + ${gn}px + (var(--queue-tile-inset) * 2)
  );
  border-radius: var(--queue-panel-radius);
  background: color-mix(in srgb, var(--color-surface-raised) 68%, transparent);
  backdrop-filter: blur(6px);
  overflow: hidden;
  /* Holds the overflow glows over the row's edges. */
  position: relative;
`,Up=k.div`
  display: flex;
  flex-direction: row;
  /* Centred on the cross axis so both margins match; the main axis fills from the start, so a short queue reads as started. */
  align-items: center;
  justify-content: flex-start;
  gap: ${zp}px;
  width: 100%;
  height: 100%;
  overflow-x: auto;
  overflow-y: hidden;
  /* Native scrollbar hidden: the edge glows show scroll state. */
  scrollbar-width: none;
  &::-webkit-scrollbar {
    display: none;
  }

  ${En}
`,Xp=k.div`
  /* The settle time arrives as a bare count of seconds. */
  --settle-time: calc(var(--settle-seconds, 0) * 1000ms);
  display: flex;
  flex: 0 0 auto;
  flex-direction: row;
  min-width: 0;
  min-height: 0;

  @media (prefers-reduced-motion: no-preference) {
    ${({$settling:e})=>e==="confirmed"?O`
            animation: ${Qn} ${yn}ms var(--ease-standard)
              var(--settle-time) forwards;
            .fill {
              transition:
                height var(--settle-time) var(--ease-linear),
                width var(--settle-time) var(--ease-linear);
            }
          `:e==="failed"?O`
              animation: ${Qn} ${yn}ms var(--ease-standard) forwards;
            `:null}
  }

  @container (min-width: ${Jn}px) {
    flex-direction: column;
  }
`,Gp=k.div`
  --s: ${Ir}px;
  flex: 0 0 var(--s);
  width: var(--s);
  height: var(--s);
  align-self: center;
  position: relative;
  display: grid;
  place-items: center;
  margin: 0;
  padding: 0;
  appearance: none;
  font: inherit;
  font-size: var(--font-size-compact);
  font-weight: var(--font-weight-bold);
  color: currentColor;
  background: color-mix(in srgb, currentColor 10%, var(--color-surface-raised));
  border: var(--border-width-hairline) solid currentColor;
  border-right: 0;
  border-radius: var(--radius-regular) 0 0 var(--radius-regular);
  overflow: hidden;

  @container (min-width: ${Jn}px) {
    border-right: var(--border-width-hairline) solid currentColor;
    border-bottom: 0;
    border-radius: var(--radius-regular) var(--radius-regular) 0 0;
  }

  .glyph {
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    color: var(--color-text-primary);
  }
  .dismiss {
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    opacity: 0;
    background: color-mix(in srgb, currentColor 22%, var(--color-surface-sunken));
  }

  &:is(button) {
    cursor: pointer;
  }
  &:is(button):hover .dismiss,
  &:is(button):focus-visible .dismiss {
    opacity: 1;
  }
  &:is(button):hover .glyph,
  &:is(button):focus-visible .glyph {
    opacity: 0;
  }
  /* Not the kit's shared ring: every other part of the tile follows the phase colour through currentColor. */
  &:focus-visible {
    outline: 2px solid currentColor;
    outline-offset: 1px;
  }
`,Yp=k.div`
  --s: ${Ir}px;
  position: relative;
  flex: 0 0 ${gn}px;
  width: ${gn}px;
  height: var(--s);
  overflow: hidden;
  background: var(--color-surface-panel);
  border: var(--border-width-hairline) solid currentColor;
  border-radius: 0 var(--radius-regular) var(--radius-regular) 0;

  @container (min-width: ${Jn}px) {
    width: var(--s);
    height: ${gn}px;
    border-radius: 0 0 var(--radius-regular) var(--radius-regular);
  }

  .fill {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: calc(var(--fill-ratio, 0) * 100%);
    background: currentColor;
  }
  @container (min-width: ${Jn}px) {
    .fill {
      top: 0;
      bottom: 0;
      left: 0;
      right: auto;
      width: calc(var(--fill-ratio, 0) * 100%);
      height: auto;
    }
  }
`,Gi=k.div`
  flex: 0 0 auto;
  display: flex;
  flex-direction: ${({$row:e})=>e?"row":"column"};
  flex-wrap: ${({$row:e})=>e?"wrap":"nowrap"};
  column-gap: var(--gap-command-list-column);
  gap: var(--gap-command-list-row);
  padding: var(--inset-command-list);
  font-family: var(--font-family-mono);
  font-size: var(--font-size-compact);
  background: var(--color-surface-panel);
  border: var(--border-width-hairline) solid var(--color-border-subtle);
  border-radius: var(--radius-regular);
`,qp={"in-transit":O`
    color: var(--color-text-primary);
  `,"awaiting-reply":O`
    color: var(--color-text-muted);
  `,due:O`
    color: var(--color-text-muted);
  `,overdue:O`
    color: ${Fe.warn};
  `,lost:O`
    color: ${Fe.warn};
  `},Yi=k.div`
  display: flex;
  align-items: baseline;
  gap: var(--gap-command-row);

  ${({$phase:e})=>qp[e]}
`,qi=k.span`
  flex: 0 0 auto;
  color: ${({$inherit:e})=>e?"inherit":"var(--color-accent-fg)"};

  ${({$pulse:e})=>e&&O`
      @media (prefers-reduced-motion: no-preference) {
        animation: in-flight-list-pulse 1.6s var(--ease-emphasis) infinite;
      }
    `}

  @keyframes in-flight-list-pulse {
    50% {
      opacity: 0.35;
    }
  }
`,Vp=k.span`
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,Vi=k.span`
  flex: 0 0 auto;
`,Kp="Awaiting first signal";function Ew({expectedIn:e}){const t=e??0,n=Number.isFinite(t)&&t>0;return i.jsxs(i.Fragment,{children:[Kp,n&&Ws()&&i.jsx(Zp,{total:t})]})}function Zp({total:e}){return i.jsx(Qp,{seconds:Lr(e)??0})}function Qp({seconds:e}){return e>0?i.jsxs(i.Fragment,{children:[" ",i.jsx(Sd,{level:"muted",children:i.jsx(Tr,{value:Math.ceil(e)})})]}):null}const Pr=e=>O`
  --fit-box: ${e};
`,Jp=e=>O`
  --fit-mask: ${e};
`;function Ki(e){return e==="go"||e==="info"?"caution":e}function eo({tone:e,size:t="md",live:n=!1,report:o,held:r,children:a,...s}){const l=qs(r),c=l===void 0?e:Ki(e),d=c===void 0||c==="neutral"?void 0:c,u=o?.label??(typeof a=="string"?a:"");pr(o?{id:o.id,severity:d??"go",label:u}:null);const h=n?{role:"status","aria-live":"polite"}:{},g=l===void 0?null:gr(l),m=Reflect.get(s,"data-tooltip")!==void 0,{anchor:v,tip:x}=An(m?null:g);return i.jsxs(i.Fragment,{children:[i.jsxs(og,{$severity:d,$size:t,...h,...v,...s,children:[a,g!==null&&i.jsxs(i.Fragment,{children:[i.jsx(rg,{"aria-hidden":"true","data-held-mark":""}),i.jsxs(ut,{"data-unit-currency":"",children:[", ",g]})]})]}),x]})}const eg=O`
  background: var(--color-surface-raised);
  border-color: var(--color-border-subtle);
  color: var(--color-text-muted);
`,tg={go:O`
    background: transparent;
    border-color: ${fe.go};
    color: ${Fe.go};
  `,info:O`
    background: transparent;
    border-color: ${fe.info};
    color: ${Fe.info};
    box-shadow: 0 0 4px 0 color-mix(in srgb, ${fe.info} 40%, transparent);
  `,caution:O`
    background: transparent;
    border-color: ${fe.caution};
    color: ${Fe.caution};
    box-shadow: 0 0 5px 0 color-mix(in srgb, ${fe.caution} 45%, transparent);
  `,warn:O`
    background: transparent;
    border-color: ${fe.warn};
    color: ${Fe.warn};
    box-shadow: 0 0 6px 1px color-mix(in srgb, ${fe.warn} 55%, transparent);
  `,nogo:O`
    background: transparent;
    border-color: ${fe.nogo};
    color: ${Fe.nogo};
    box-shadow: 0 0 8px 2px color-mix(in srgb, ${fe.nogo} 65%, transparent);
  `,offline:O`
    background: transparent;
    border-color: ${fe.offline};
    color: ${Fe.offline};
  `},ng={sm:O`
    font-size: var(--font-size-caption);
    padding: var(--inset-chip);
  `,md:O`
    font-size: var(--font-size-compact);
    padding: var(--inset-chip-roomy);
  `},og=k.span`
  display: inline-block;
  position: relative;
  /* Sized by its own text, never stretched to a taller flex sibling. */
  align-self: center;
  ${Pr("badge")}
  border: var(--border-width-hairline) solid;
  font-weight: var(--font-weight-semibold);
  letter-spacing: calc(0.08em * var(--tracking-scale));
  text-transform: uppercase;
  white-space: nowrap;

  border-radius: var(--radius-pill);

  ${({$size:e})=>ng[e]}
  ${({$severity:e})=>e===void 0?eg:tg[e]}

  /*
   * A badge longer than its container ends in an ellipsis instead of running
   * off the edge, at any width. The header folds its own badges, and the held
   * mark hangs outside the box, so the clip leaves it room.
   */
  max-width: 100%;
  overflow: clip;
  overflow-clip-margin: ${ue.held.domSize};
  text-overflow: ellipsis;
  [data-panel-header] & {
    max-width: none;
    overflow: visible;
    text-overflow: clip;
  }
`,rg=k.span`
  position: absolute;
  top: 0;
  right: 0;
  width: ${ue.held.domSize};
  height: ${ue.held.domSize};
  transform: translate(45%, -45%);
  background: ${ue.held.color};
  box-shadow: 0 0 0 1px var(--color-surface-panel);
  pointer-events: none;
`,ag={},sg={byKey:new Map,unaddressed:void 0,separate:!1};function Pa(e,t){return e===void 0||t===void 0?e===t:e.format===t.format&&e.as===t.as&&e.decimals===t.decimals}function ig(e,t){if(e.separate!==t.separate||!Pa(e.unaddressed,t.unaddressed)||e.byKey.size!==t.byKey.size)return!1;for(const[n,o]of e.byKey)if(!Pa(o,t.byKey.get(n)))return!1;return!0}function lg(e,t,n,o){const r=new Map;e!==void 0&&r.set(mr(e),n);for(const[a,s]of Object.entries(t??{}))s!==void 0&&r.set(Zc(a),s);return{byKey:r,unaddressed:e===void 0&&t===void 0?n:void 0,separate:o}}function cg(e,t){return e===void 0||t===void 0?e===t:e.format===t.format&&e.as===t.as&&e.decimals===t.decimals&&e.durationUnits===t.durationUnits}function dg(e,t){return e!==void 0&&e.reading===t.reading&&e.unit===t.unit&&e.position?.base===t.position?.base&&e.position?.rung===t.position?.rung}function ug(){const e=new Set,t=new Set;return{family:e,subscribe(n){return t.add(n),()=>{t.delete(n)}},sweep(n){const o=[...e].sort((a,s)=>a.depth-s.depth);let r=!1;for(const a of o)a.resettle(n)&&(r=!0);if(r)for(const a of t)a()}}}function hg(e){const t=new Map,n=new Map,o=new Set,r=e?.root??ug();let a=sg;const s=c=>{let d;for(const u of c){const h=u.position;h!==void 0&&(d===void 0||h.base>d.base)&&(d=h)}return d?.rung},l={root:r,depth:e===void 0?0:e.depth+1,hold(c,d,u){const h=t.get(c);if(u===void 0)h!==void 0&&(h.delete(d),h.size===0&&t.delete(c));else{if(dg(h?.get(d),u))return;h===void 0?t.set(c,new Map([[d,u]])):h.set(d,u)}e===void 0?r.sweep(c):e.hold(c,d,u)},settled:c=>n.get(c),readsAsOneFigure:c=>o.has(c),setPolicy(c){if(!ig(a,c)){a=c;for(const d of t.keys())r.sweep(d)}},resettle(c){const d=[...t.get(c)?.values()??[]],u=e?.settled(c),h=a.byKey.get(c)??a.unaddressed??ag,g=h.format??u?.format??s(d),m=h.as??u?.as,v=a.separate?Jc(d,{format:g,as:m}):void 0,x=h.decimals??(a.separate?v:u?.decimals),y=h.decimals!==void 0?void 0:a.separate?v===void 0?void 0:Qc(v):u?.durationUnits,M=g===void 0&&m===void 0&&x===void 0&&y===void 0?void 0:{...g!==void 0&&{format:g},...m!==void 0&&{as:m},...x!==void 0&&{decimals:x},...y!==void 0&&{durationUnits:y}},b=a.separate&&Vs(d,{format:g,as:m,decimals:x,durationUnits:y}),S=b!==o.has(c);return b?o.add(c):o.delete(c),cg(n.get(c),M)?S:(M===void 0?n.delete(c):n.set(c,M),!0)},attach(){r.family.add(l);for(const c of t.keys())r.sweep(c)},detach(){r.family.delete(l)}};return r.family.add(l),l}const Or={root:{family:new Set,subscribe:()=>()=>{},sweep:()=>{}},depth:0,hold:()=>{},settled:()=>{},readsAsOneFigure:()=>!1,setPolicy:()=>{},resettle:()=>!1,attach:()=>{},detach:()=>{}},kn=p.createContext(Or);function fg(){return p.useContext(kn)!==Or}function Aw({children:e,of:t,pins:n,format:o,as:r,decimals:a,separate:s=!1}){const l=p.useContext(kn),[c]=p.useState(()=>hg(l===Or?void 0:l));return p.useLayoutEffect(()=>(c.attach(),()=>c.detach()),[c]),p.useLayoutEffect(()=>{c.setPolicy(lg(t,n,{format:o,as:r,decimals:a},s))},[c,t,n,o,r,a,s]),i.jsx(kn.Provider,{value:c,children:e})}function pg(e,t={}){const n=p.useContext(kn),o=p.useId(),r=Xs(e),a=e?.unit,l=t.format!==void 0||t.as!==void 0||t.scale!==void 0&&t.scale!=="auto"||r===null?void 0:mr(a),c=l===void 0||r===null||a===void 0||Vc(a)===void 0?void 0:Kc(r,a),d=c?.base,u=c?.rung;return p.useLayoutEffect(()=>{if(!(l===void 0||r===null||a===void 0))return n.hold(l,o,{reading:r,unit:a,...d!==void 0&&u!==void 0&&{position:{base:d,rung:u}}}),()=>n.hold(l,o,void 0)},[n,o,l,r,a,d,u]),p.useSyncExternalStore(n.root.subscribe,()=>l===void 0?void 0:n.settled(l),()=>{})}function Rw(e,t={}){const n=p.useContext(kn),r=t.format!==void 0||t.as!==void 0||t.scale!==void 0&&t.scale!=="auto"||Xs(e)===null||e===null||e===void 0?void 0:mr(e.unit);return p.useSyncExternalStore(n.root.subscribe,()=>r===void 0?!1:n.readsAsOneFigure(r),()=>!1)}const gg=ad,mg={sci:If,rep:Lf},Zi=k.span`
  /* Relative to the parent's font size with a floor; attached symbols keep full size, and icons take 0.9em so a thin stroke stays legible. */
  font-size: ${({$attached:e,$icon:t})=>e?"1em":t?"0.9em":"max(0.72em, 10px)"};
  /* No margin: the number-unit gap is a thin space character in the markup, so it survives copying. */
  /* "m/s" and "kg/m³" must never wrap mid-symbol. */
  white-space: nowrap;
  /* A unit must survive an uppercasing parent: m and M are metre and mega. */
  text-transform: none;
  /* A glyph centres on the digits beside it rather than sitting on their baseline; the offset is in em so it holds at every size. */
  ${({$icon:e})=>e?"display: inline-flex; align-items: center; vertical-align: -0.12em;":""}
`,vg=k.span`
  white-space: nowrap;
  ${({$mark:e,$elsewhere:t})=>e!==null?O`
          position: relative;
          ${Si(e,t)}
        `:""}
`,xg=k.span`
  color: var(--color-text-muted);
  white-space: nowrap;
`,bg=k(ut)`
  user-select: none;
`,Qi=k(ut)`
  user-select: none;
`,yg=" ";function wg(e,t,n,o){if(t===void 0)return null;const r=m=>Ks(m.magnitude,m.unit,{...n,format:o}).value,a=(m,v)=>r(v.minus(m)),s=Vs([t.lo,t.hi],{...n,format:o}),l=a(t.lo,t.value),c=a(t.value,t.hi),d=m=>/^[-+\u2212]?[0.,\s]*$/.test(m),u=d(l)&&d(c),h=r(t.value)===r(e),g={...n,format:o};return{apart:(s||!u)&&Oi(e,[t.lo,t.hi],Rr(r)),oneFigure:s,plusMinus:!s&&!u&&h&&l===c?c:null,lo:r(t.lo),hi:r(t.hi),loSaid:xa(t.lo,g),hiSaid:xa(t.hi,g),kind:t.kind}}function kg(e,t){const n=t===null?null:`with bands at ${t.loSaid} and ${t.hiSaid}`;return e===null?n:n===null?e:`${e}, ${n}`}function Fo({token:e,className:t,spaced:n}){const o=td(e,nd(e));if(o==="")return null;const r=od(o),a=rd(o),s=mg[a?.head??o],l=gg.has(o),c=r!==void 0;return i.jsxs(i.Fragment,{children:[n&&!l?yg:null,i.jsx(Se,{text:r,announce:!1,children:i.jsxs(Zi,{$attached:l,$icon:s!==void 0,className:t,"data-unit":e,children:[s?i.jsxs(i.Fragment,{children:[i.jsx(s,{size:"1em"}),a&&i.jsxs("span",{"aria-hidden":"true",children:["/",a.rest]})]}):c?i.jsx("span",{"aria-hidden":"true",children:o}):o,c&&i.jsxs(Qi,{"data-unit-word":"",children:[" ",r]})]})})]})}function Oa({value:e,children:t,className:n,hideUnitInGroup:o,reckoned:r,marked:a,elsewhere:s,...l}){const c=ho(e,{drawsReckoning:r}),d=a!=null&&!c.held&&c.shown!=null?{...c,held:!0,mark:a.kind,caption:a.caption}:c,{shown:u,held:h,mark:g,band:m}=d,v=s!=null&&s!==""&&u!=null,x=g??(v?"current":null),y=v?[d.caption,s].filter(Boolean).join("; "):d.caption,M=pg(u,l),b=fg(),S=o===!0&&b,A=M===void 0?l:{...M,...l},C=Ks(u?.magnitude,u?.unit,A),R=u==null||m===null||!h?null:wg(u,Dc(m,u.unit),A,C.rung),T=Fi(R?.apart)?R:null,w=u==null?void 0:ed(u),P=kg(y,T),{anchor:D,tip:E}=An(w===void 0?P:P===null?w:`${w}, ${P}`);if(e!==void 0||t===void 0){const L=i.jsxs(i.Fragment,{children:[C.value,!S&&i.jsx(Fo,{token:C.symbol,spaced:!0})]});return i.jsxs(vg,{className:n,$mark:x,$elsewhere:v,...Ys(d),...D,children:[w===void 0?L:i.jsx(Pi,{words:`${Ii(C.value)}${w}`,children:L}),T!==null&&i.jsxs(xg,{"data-unit-band":"",children:[T.oneFigure?i.jsxs(i.Fragment,{children:[" (",i.jsx("span",{"aria-hidden":"true",children:"~"}),i.jsx(Qi,{"data-unit-word":"",children:"approximately "}),T.lo]}):T.plusMinus===null?` (${T.lo} to ${T.hi}`:` ± ${T.plusMinus}`,!S&&i.jsx(Fo,{token:C.symbol,spaced:!0}),T.plusMinus===null?")":null]}),x!==null&&i.jsx(ji,{kind:x,elsewhere:v}),y!==null&&i.jsxs(bg,{"data-unit-currency":"",children:[", ",y]}),E]})}return typeof t!="string"?i.jsx(Zi,{$attached:!1,$icon:!1,className:n,children:t}):i.jsx(Fo,{token:t,className:n,spaced:!1})}const $g={between:"space-between",start:"flex-start",center:"center",end:"flex-end"},_g={center:"center",start:"flex-start",baseline:"baseline"},Mg=p.forwardRef(function({justify:t="between",align:n="center",gap:o,wrap:r=!1,children:a,...s},l){return i.jsx(Sg,{ref:l,$justify:t,$align:n,$gap:o,$wrap:r,...s,children:a})}),Sg=k.div`
  display: flex;
  align-items: ${({$align:e})=>_g[e]};
  justify-content: ${({$justify:e})=>$g[e]};
  gap: ${({$gap:e})=>e?Ht[e]:"var(--gap-related)"};
  ${({$wrap:e})=>e?"flex-wrap: wrap;":""}
  min-width: 0;
`;function to(e){const t=qs(e.held);return t===void 0?{label:e.label,tone:e.tone,title:e.title}:{label:e.label,tone:Ki(e.tone),title:e.title??`${e.label}: ${gr(t)}`,held:t}}const jg=.72,Eg=.76;function nr({size:e,kind:t="held",figureSize:n}){return i.jsx("tspan",{dy:n===void 0?-e*.55:-(n*jg-e*Eg),fontSize:e,fill:ue[t].color,"data-held-mark":"","data-reckoning-mark":t,children:ue[t].glyph})}function Tw({end:e,x1:t,y1:n,x2:o,y2:r}){return i.jsx("line",{"data-bound":e,x1:t,y1:n,x2:o,y2:r,stroke:"var(--color-text-primary)",strokeWidth:2,opacity:.62,pointerEvents:"none"})}function Ji(e,t){return t===null?e:`${e}, ${t}`}function Ag(e){return e===null?{}:{"data-currency-in-name":""}}function Cw({x:e,y:t,size:n,children:o}){return i.jsx("text",{x:e,y:t,textAnchor:"middle",fontSize:n,fill:"var(--color-text-muted)",children:o})}function Fa(e,t){return t?.state!=="held"?e:{...t,value:e}}function bt(e){return e.kind==="continuous"?"ribbon":"dot"}function Rg(e){return e.delivery==="acked"}function Tg(e){return e.direction==="command"?"outbound":"inbound"}function el(e){return e.direction==="command"?"--color-accent-fg":"--color-info-mark"}function bo(e){return`${e.direction}/${e.kind}/${e.delivery}`}const Cg={"command/event/acked":"in-flight-row","command/discrete/acked":"in-flight-row","command/continuous/acked":"continuous-strip","telemetry/continuous/fire-and-forget":"continuous-strip","telemetry/event/fire-and-forget":"in-flight-row","telemetry/discrete/fire-and-forget":"in-flight-row"};function Fr(e){return Cg[bo(e)]??null}const Na=new Set;function tl(e,t){const n=bo(e);if(Na.has(n))return;Na.add(n);const o=`Delay rail entry "${t}" is tagged ${n}, and no renderer draws that combination, so it will not appear on the rail. Declare a renderer for it in ui-kit's railTags.ts, or correct the entry's tags.`;Ws()?Fc.error(o):console.error(o)}const nl=16,Gt=nl/2,or=5.5,Lg=2,Ig=e=>Number.isFinite(e)?e<0?0:e>1?1:e:0;function Nr(e,t,n){return t>0?Math.min(e.length-1,t)/t*n:0}function Pg(e,t,n){const o=Math.min(e.length,t);return Math.min(Math.max(1,Math.ceil(n/Lg)),Math.max(2,Math.round(o)))}function Og(e,t,n){if(e.length===0)return"";const o=Nr(e,t,n);if(!(o>0))return`M0.00,${Gt.toFixed(2)}`;const r=Pg(e,t,o),a=o/n*(t/r),s=e.length-1,l=[];for(let c=0;c<=r;c++){const d=Math.min(c/r*o,o),u=Math.max(0,Math.round((c-.5)*a)),h=Math.min(s,Math.round((c+.5)*a));let g=0;for(let v=u;v<=Math.max(u,h);v++)g=Math.max(g,Ig(e[s-Math.min(v,s)]));const m=(c%2===0?-1:1)*g*or;l.push(`${d.toFixed(2)},${(Gt+m).toFixed(2)}`)}return`M${l.join(" L")}`}const Fg=.25;function Ng(e,t,n){const o=Nr(e,t,n);if(!(o>0))return"";const r=e.length-1,a=Math.max(1,Math.min(Math.round(Math.min(e.length,t)),Math.ceil(o/Fg))),s=o/n*(t/a),l=[],c=[];for(let d=0;d<a;d++){const u=Math.max(0,Math.round(d*s)),h=Math.min(r,Math.max(u,Math.round((d+1)*s)-1));let g=0,m=0;for(let b=u;b<=h;b++){const S=e[r-b];S&&(Number.isFinite(S.lo)&&(g=Math.min(g,Math.max(-1,S.lo))),Number.isFinite(S.hi)&&(m=Math.max(m,Math.min(1,S.hi))))}const v=d/a*o,x=(d+1)/a*o,y=(Gt-m*or).toFixed(2),M=(Gt-g*or).toFixed(2);l.push(`${v.toFixed(2)},${y}`,`${x.toFixed(2)},${y}`),c.unshift(`${x.toFixed(2)},${M}`,`${v.toFixed(2)},${M}`)}return`M${l.join(" L")} L${c.join(" L")} Z`}const Dr=.05;function $n(e){return typeof e=="number"&&Number.isFinite(e)&&e>0}const Da=.02,za=1.5,Dg=.25,no=["--color-data-1","--color-data-2","--color-data-3","--color-data-4"],yo=100,fn=30,zg=1.5,Ie=2,Bg=4,ct=fn-Ie-Bg,Je=(e,t,n)=>n+(t<=0?0:Math.min(1,e/t))*(yo-n*2),sn=e=>Ie+(1-Math.max(0,Math.min(1,e)))*ct,ol=e=>e==="inline"?zg:0;function Lw(e="inline"){const t=ol(e);return(yo-t*2)/3}function rl({tags:e,who:t}){return tl(e,t),i.jsx("g",{"data-rail-unrepresented":bo(e),"data-rail-entry":t})}function Et(e){return e.map((t,n)=>`${n===0?"M":"L"}${t.x.toFixed(2)},${t.y.toFixed(2)}`).join(" ")}function Ba(e,t){if(e.length===0||e[0].age>=t)return e;const n=e.findIndex(c=>c.age>=t);if(n===-1)return[];const o=e[n-1],r=e[n],a=r.age-o.age||1,s=(t-o.age)/a,l=o.value+s*(r.value-o.value);return[{age:t,value:l},...e.slice(n)]}function Ha(e,t){if(e.length===0||e[e.length-1].age<=t)return e;const o=e.findIndex(d=>d.age>t),r=e.slice(0,o),a=e[o],s=r[r.length-1];if(!s)return[{age:t,value:a.value}];const l=a.age-s.age||1,c=(t-s.age)/l;return[...r,{age:t,value:s.value+c*(a.value-s.value)}]}const Hg=.25;function mn(e,t){if(e.length===0)return null;const n=e[0],o=e[e.length-1];if(t<=n.age)return n.value;if(t>o.age)return null;if(t===o.age)return o.value;for(let r=1;r<e.length;r++){const a=e[r];if(t<=a.age){const s=e[r-1],l=(t-s.age)/(a.age-s.age||1);return s.value+l*(a.value-s.value)}}return o.value}function Wg(e,t,n){const o=t.length>0&&t[t.length-1].age>=n-Dg,r=e.map(l=>{if(mn(t,l.age)===null)return!1;let c=Number.POSITIVE_INFINITY,d=Number.NEGATIVE_INFINITY;const u=v=>{v!==null&&(c=Math.min(c,v),d=Math.max(d,v))},h=l.age-za,g=l.age+za;let m=mn(t,g);if(m===null){if(!o)return!1;m=t[t.length-1].value}u(mn(t,h)),u(m);for(const v of t)v.age>h&&v.age<g&&u(v.value);return l.value<c-Da||l.value>d+Da}),a=[];let s=0;for(let l=1;l<=r.length;l++)l<r.length&&r[l]===r[s]||(a.push({from:s,to:Math.min(l,r.length-1),off:r[s]}),s=l);return a}function Ug({stream:e,span:t,index:n,padX:o,oneT:r,twoT:a}){const l=`var(${no[n%no.length]})`,c=p.useId(),d=`cds-ramp-${c}-${n}`,u=`cds-fill-${c}-${n}`,h=`cds-tail-${c}-${n}`,g=Fr(e.tags);if(g!=="continuous-strip")return g===null?i.jsx(rl,{tags:e.tags,who:e.id}):null;const m=Rg(e.tags),v=m?e.inTransit:Ha(e.inTransit,r),x=v.map(F=>({x:Je(F.age,t,o),y:sn(F.value)}));if(x.length===0)return null;const M=(m?[]:Ha(Ba(e.inTransit,r),r*(1+Hg))).map(F=>({x:Je(F.age,t,o),y:sn(F.value)})),b=M.length>1&&M[M.length-1].x>M[0].x,S=`${Et(x)} L${x[x.length-1].x.toFixed(2)},${(Ie+ct).toFixed(2)} L${x[0].x.toFixed(2)},${(Ie+ct).toFixed(2)} Z`,A=m?Ba(e.echo,a):[],C=A.map(F=>({x:Je(F.age,t,o),y:sn(F.value)})),R=A.map(F=>({x:Je(F.age,t,o),y:sn(mn(e.inTransit,F.age)??F.value)})),T=Wg(A,e.inTransit,t),w=v[v.length-1].age,P=mn(A,w),D=A.filter(F=>F.age>w),E=(P===null||D.length===0?D:[{age:w,value:P},...D]).map(F=>({x:Je(F.age,t,o),y:sn(F.value)})),L=E.length>1?`${Et(E)} L${E[E.length-1].x.toFixed(2)},${(Ie+ct).toFixed(2)} L${E[0].x.toFixed(2)},${(Ie+ct).toFixed(2)} Z`:null;return i.jsxs("g",{"data-stream-group":e.id,"data-return-leg":m,children:[i.jsxs("defs",{children:[i.jsxs("linearGradient",{id:d,gradientUnits:"userSpaceOnUse",x1:x[0].x,y1:"0",x2:Math.max(x[x.length-1].x,x[0].x+1),y2:"0",children:[i.jsx("stop",{offset:"0",stopColor:l,stopOpacity:"0.10"}),i.jsx("stop",{offset:"1",stopColor:l,stopOpacity:"0.40"})]}),i.jsxs("linearGradient",{id:u,x1:"0",y1:"0",x2:"0",y2:"1",children:[i.jsx("stop",{offset:"0",stopColor:l,stopOpacity:"0.22"}),i.jsx("stop",{offset:"1",stopColor:l,stopOpacity:"0"})]}),b&&i.jsxs("linearGradient",{id:h,gradientUnits:"userSpaceOnUse",x1:M[0].x,y1:"0",x2:M[M.length-1].x,y2:"0",children:[i.jsx("stop",{offset:"0",stopColor:l,stopOpacity:"0.40"}),i.jsx("stop",{offset:"1",stopColor:l,stopOpacity:"0"})]})]}),i.jsx("path",{"data-role":"area",d:S,fill:`url(#${u})`,stroke:"none"}),L&&i.jsx("path",{"data-role":"echo-area",d:L,fill:`url(#${u})`,stroke:"none"}),i.jsx("path",{"data-role":"commanded","data-stream":e.id,d:Et(x),fill:"none",stroke:`url(#${d})`,strokeWidth:"0.8",strokeLinejoin:"round",strokeLinecap:"round"}),b&&i.jsx("path",{"data-role":"commanded-tail","data-stream":e.id,d:Et(M),fill:"none",stroke:`url(#${h})`,strokeWidth:"0.8",strokeLinejoin:"round",strokeLinecap:"round"}),T.map(F=>F.off?i.jsxs(p.Fragment,{children:[i.jsx("path",{"data-role":"deviation-actual","data-stream":e.id,"data-deviation":"true",d:Et(C.slice(F.from,F.to+1)),fill:"none",stroke:"var(--color-warn-mark)",strokeWidth:"1",strokeLinecap:"round"}),i.jsx("path",{"data-role":"deviation-expected","data-stream":e.id,d:Et(R.slice(F.from,F.to+1)),fill:"none",stroke:l,strokeWidth:"0.8",strokeDasharray:"2 1.5"})]},F.from):F.to>F.from&&i.jsx("path",{"data-role":"echo","data-stream":e.id,d:Et(C.slice(F.from,F.to+1)),fill:"none",stroke:l,strokeWidth:"0.8",strokeLinecap:"round"},F.from))]})}function Xg({ribbon:e,padX:t}){const n=`cds-ribbon-fade-${p.useId()}`,o=e.tags,r=Fr(o);if(r!=="continuous-strip")return r===null?i.jsx(rl,{tags:o,who:e.id}):null;const a=(yo-t*2)/3,s=e.wave,l=s??e.amplitudes,c=e.spanSamples??l.length,d=s!==void 0?Ng(s,c,a):"",u=s!==void 0?d:Og(e.amplitudes,c,a);if(u===""&&!(s!==void 0&&s.length>0))return null;const h=Math.max(Nr(s??e.amplitudes,c,a),1),g=`var(${el(o)})`,m=Tg(o)==="outbound",v=m?0:2*a;return i.jsxs("g",{"data-ribbon-group":e.id,"data-ribbon-zone":v===0?"outgoing":"confirmed",transform:`translate(${t+v} ${Ie}) scale(1 ${ct/nl})`,children:[i.jsx("defs",{children:i.jsxs("linearGradient",{id:n,gradientUnits:"userSpaceOnUse",x1:m?0:h,y1:"0",x2:m?h:0,y2:"0",children:[i.jsx("stop",{offset:"0",stopColor:g,stopOpacity:"0.9"}),i.jsx("stop",{offset:"1",stopColor:g,stopOpacity:"0.1"})]})}),s!==void 0?i.jsxs(i.Fragment,{children:[i.jsx("line",{"data-role":"ribbon-axis",x1:"0",x2:h,y1:Gt,y2:Gt,stroke:`url(#${n})`,strokeWidth:"1",vectorEffect:"non-scaling-stroke"}),d!==""&&i.jsx("path",{"data-role":"ribbon","data-ribbon":e.id,d,fill:`url(#${n})`,stroke:"none"})]}):i.jsx("path",{"data-role":"ribbon","data-ribbon":e.id,d:u,fill:"none",stroke:`url(#${n})`,strokeWidth:"1",strokeLinecap:"round",strokeLinejoin:"round",vectorEffect:"non-scaling-stroke"})]})}function Gg({streams:e,ribbons:t=[],"aria-label":n="Controls in flight",variant:o="inline",delayReading:r}){const a=[...e,...t].find(l=>l.oneWaySeconds!==null),s=a?.oneWaySeconds??null;return!a||!$n(s)?null:i.jsx(al,{oneWay:s,streams:e,ribbons:t,ariaLabel:n,variant:o,delayReading:r})}function al({oneWay:e,streams:t=[],ribbons:n=[],ariaLabel:o="Controls in flight",variant:r,delayReading:a}){const s=`cds-divfade-${p.useId()}`,l=a?.state==="held",c=l?ho(a??null).caption:null,{anchor:d,tip:u}=An(c),h=e>=Dr;if(!h&&n.length===0)return null;const g=3*e,m=e,v=2*e,x=ol(r),y=Je(m,g,x),M=Je(v,g,x),b=t.every(S=>S.inTransit.length===0&&S.echo.length===0)&&n.every(S=>S.amplitudes.length===0);return i.jsxs(Yg,{"data-oneway":e,"data-variant":r,$variant:r,...d,children:[i.jsxs(qg,{$variant:r,$quiet:b,role:"img","aria-label":Ji(o,c),...Ag(c),viewBox:`0 0 ${yo} ${fn}`,preserveAspectRatio:"none",children:[i.jsx("defs",{children:i.jsxs("linearGradient",{id:s,gradientUnits:"userSpaceOnUse",x1:"0",y1:Ie,x2:"0",y2:Ie+ct,children:[i.jsx("stop",{offset:"0",stopColor:"var(--color-border-subtle)",stopOpacity:"0.9"}),i.jsx("stop",{offset:"1",stopColor:"var(--color-border-subtle)",stopOpacity:"0"})]})}),(h?t:[]).map((S,A)=>i.jsx(Ug,{stream:S,span:g,index:A,padX:x,oneT:m,twoT:v},S.id)),n.map(S=>i.jsx(Xg,{ribbon:S,padX:x},S.id)),i.jsx("line",{"data-divider":"t",x1:y,x2:y,y1:Ie,y2:Ie+ct,stroke:`url(#${s})`,strokeWidth:"0.4"}),i.jsx("line",{"data-divider":"2t",x1:M,x2:M,y1:Ie,y2:Ie+ct,stroke:`url(#${s})`,strokeWidth:"0.4"}),r==="inline"&&i.jsxs("g",{"data-role":"hover-labels",children:[i.jsxs("text",{x:y,y:Ie-.4,textAnchor:"middle",fontSize:"2",children:[Me(De("s",e),{decimals:1}),l&&i.jsx(nr,{size:1.2})]}),i.jsxs("text",{x:M,y:Ie-.4,textAnchor:"middle",fontSize:"2",children:[Me(De("s",2*e),{decimals:1}),l&&i.jsx(nr,{size:1.2})]}),i.jsx("text",{x:Je(e/2,g,x),y:fn-.6,textAnchor:"middle",fontSize:"2",children:"outgoing"}),i.jsx("text",{x:Je(1.5*e,g,x),y:fn-.6,textAnchor:"middle",fontSize:"2",children:"echo"}),i.jsx("text",{x:Je(2.5*e,g,x),y:fn-.6,textAnchor:"middle",fontSize:"2",children:"confirmed"})]})]}),r==="expanded"&&i.jsxs(i.Fragment,{children:[i.jsxs(Vg,{"aria-hidden":"true",children:[i.jsxs("span",{children:["outgoing ",i.jsx("b",{children:"0"})]}),i.jsxs("span",{children:["echo"," ",i.jsx("b",{children:i.jsx(Oa,{value:Fa(De("s",e),a),decimals:1})})]}),i.jsxs("span",{children:["confirmed"," ",i.jsx("b",{children:i.jsx(Oa,{value:Fa(De("s",2*e),a),decimals:1})})]})]}),i.jsxs(Kg,{"aria-hidden":"true",children:[(h?t:[]).map((S,A)=>i.jsxs("span",{children:[i.jsx("i",{style:{background:`var(${no[A%no.length]})`}}),S.label]},S.id)),n.map(S=>i.jsxs("span",{"data-role":"legend-ribbon",children:[i.jsx("i",{style:{background:`var(${el(S.tags)})`}}),S.label]},S.id)),h&&t.length>0&&i.jsxs("span",{"data-role":"legend-deviation",children:[i.jsx("i",{style:{background:"var(--color-warn-mark)"}}),"off-command"]})]})]}),u]})}const Yg=k.div`
  flex: 0 0 auto;
  width: 100%;
  ${({$variant:e})=>e==="expanded"&&"display: flex; flex-direction: column; gap: var(--gap-delay-stream);"}
`,qg=k.svg`
  display: block;
  width: 100%;
  /* The rail height is the band the Panel reserves, not a size the graph chose. */
  height: ${({$variant:e})=>e==="rail"?"var(--panel-rail-band)":e==="expanded"?"86px":"40px"};

  /* Strokes are scaled by 30/16 against the stretched 30-unit viewBox, so the trace is a real pixel wide in the band. */
  ${({$variant:e})=>e==="rail"?`[data-role="commanded"],
         [data-role="echo"],
         [data-role="deviation-expected"] { stroke-width: 1.5; }
         [data-role="deviation-actual"] { stroke-width: 1.88; }`:""}


  /* The closed strip is too thin to carry the marks; they stay in the drawing so the lines still change appearance at them. */
  ${({$variant:e})=>e==="rail"?"[data-divider] { display: none; }":""}

  [data-role="hover-labels"] {
    opacity: ${({$quiet:e})=>e?1:0};
    fill: var(--color-text-muted);
    font-family: var(--font-family-mono);
  }
  &:hover [data-role="hover-labels"] {
    opacity: 1;
  }
`,Vg=k.div`
  display: flex;
  justify-content: space-between;
  /* The graph stays full-bleed; the zone labels inset to the standard content margin. */
  margin: 0 var(--gutter-panel);
  font-size: var(--font-size-caption);
  color: var(--color-text-muted);
  letter-spacing: calc(0.06em * var(--tracking-scale));

  b {
    color: var(--color-text-dim);
    font-weight: var(--font-weight-semibold);
    font-variant-numeric: tabular-nums;
  }
`,Kg=k.div`
  display: flex;
  flex-wrap: wrap;
  gap: var(--gap-legend);
  /* The legend sits at the standard content margin, with bottom room since the pinned rail has no padding. */
  margin: var(--outset-delay-legend);
  font-size: var(--font-size-caption);
  color: var(--color-text-muted);
  letter-spacing: calc(0.06em * var(--tracking-scale));

  span {
    display: inline-flex;
    align-items: center;
    gap: var(--gap-glyph);
  }
  i {
    display: inline-block;
    width: 10px;
    height: 2px;
  }
`;function Wa({handle:e,handles:t,"aria-label":n,mode:o,density:r,orientation:a,variant:s="inline"}){const l=t??(e?[e]:[]),c=l.length===1?l[0]:null,d=c?Fr(c.tags):null;if(c&&d===null)return i.jsx(Zg,{tags:c.tags,who:c["aria-label"]});if(c&&d!=="in-flight-row"){const m=c,v=m.effectiveDelaySeconds;return $n(v)?i.jsx(Gg,{streams:m.streams??[],ribbons:m.ribbons??[],delayReading:m.delayReading,"aria-label":n??m["aria-label"],variant:s}):null}const u=Bi(l.flatMap(m=>m.inFlight)),g=l.some(m=>m.dismiss)?m=>l.find(v=>v.inFlight.some(x=>x.id===m))?.dismiss?.(m):void 0;return i.jsx(Ap,{items:u,"aria-label":n,mode:o,density:r,orientation:a,variant:s,onDismiss:g})}function Zg({tags:e,who:t}){return tl(e,t??"unnamed handle"),i.jsx("span",{hidden:!0,"data-rail-unrepresented":bo(e)})}function rr(e){const n=Ct(e)||"The command",o=e.code===void 0?void 0:Us(e.code);return o?.kind==="fault"?`${n}: failed, ${o.sentence}.`:`${n}: failed, with no verdict from the game.`}function ar(e){return`${Ct(e)||"The command"}: never sent. Safe to re-send.`}function sl(e){return`${Ct(e)||"The command"}: ${e.warning}`}const Qg={refused:"Refused commands",lost:"Commands with no reply",undelivered:"Commands that were never sent",found:"Unconfirmed commands that answered",failed:"Commands that failed",warned:"Commands likely to be lost"},Jg={refused:"refusal",lost:"unconfirmed command",undelivered:"unsent command",found:"found command",failed:"failed command",warned:"warned command"};function e0(e,t){return e.kind==="refused"?Tt(e.entries[t]):e.kind==="found"?br(e.entries[t]):e.kind==="failed"?rr(e.entries[t]):e.kind==="warned"?sl(e.entries[t]):e.kind==="undelivered"?ar(e.entries[t]):yr(e.entries[t])}function t0(e){return e.entries.map((t,n)=>{const o=Ct(t);return{id:t.id,subject:o||"Command",sentence:e0(e,n),dismissLabel:`Dismiss ${o||Jg[e.kind]}`,tags:t.tags}})}function Ft(e){const{kind:t,onDismiss:n,live:o=!0}=e,r=e["aria-label"]??Qg[t],a=t==="found"?"info":"warn";if(!o&&e.entries.length===0)return null;const s=t0(e).map(l=>i.jsxs(r0,{role:o?void 0:"listitem",$tone:a,children:[bt(l.tags)==="ribbon"?i.jsx(s0,{$tone:a,children:l.subject}):i.jsx(a0,{"aria-hidden":"true",$tone:a,children:Cr(l.subject)}),i.jsx(i0,{children:l.sentence}),n&&i.jsx(Er,{type:"button","data-dismiss":"",onClick:c=>{Ni(c.currentTarget),n(l.id)},"aria-label":l.dismissLabel,children:"✕"})]},l.id));return o?i.jsx(o0,{forwardedAs:"div","aria-label":r,"data-command-list":"",additionsOnly:!0,children:s}):i.jsx(n0,{role:"list","aria-label":r,"data-command-list":"",children:s})}const il=O`
  display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: var(--gap-message-stack);
  /* Matches the queue container's inset, so the boxes line up with the tiles above. */
  margin: var(--outset-command-strip);
`,n0=k.div`
  ${il}
`,o0=k(kt)`
  ${il}
  &:empty {
    margin: 0;
  }
`,r0=k.div`
  display: flex;
  align-items: flex-start;
  gap: var(--gap-glyph-box);
  padding: var(--inset-surface);
  border: var(--border-width-hairline) solid ${({$tone:e})=>fe[e]};
  border-radius: var(--radius-regular);
  background: ${({$tone:e})=>`color-mix(in srgb, ${fe[e]} 18%, var(--color-surface-raised))`};
  color: var(--color-text-primary);
  text-align: left;
`,a0=k.span`
  flex: 0 0 auto;
  display: grid;
  place-items: center;
  min-width: 34px;
  padding: var(--inset-glyph);
  align-self: stretch;
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-bold);
  color: ${({$tone:e})=>Fe[e]};
  border: var(--border-width-hairline) solid ${({$tone:e})=>fe[e]};
  border-radius: var(--radius-regular);
  background: ${({$tone:e})=>`color-mix(in srgb, ${fe[e]} 14%, var(--color-surface-raised))`};
`,s0=k.span`
  flex: 0 0 auto;
  align-self: center;
  font-size: var(--font-size-compact);
  font-weight: var(--font-weight-bold);
  color: ${({$tone:e})=>Fe[e]};
`,i0=k.span`
  flex: 1 1 auto;
  min-width: 0;
  font-size: var(--font-size-compact);
  line-height: var(--line-height-body);
  /* Wraps, never truncates: the numbers are at the end of the sentence. */
  overflow-wrap: anywhere;
`;function Bt(e,t){if(e===t)return!0;if(e===null||t===null)return e===t;if(Array.isArray(e)||Array.isArray(t))return!Array.isArray(e)||!Array.isArray(t)||e.length!==t.length?!1:e.every((n,o)=>Bt(n,t[o]));if(e instanceof Date||t instanceof Date)return e instanceof Date&&t instanceof Date&&Object.is(e.getTime(),t.getTime());if(e instanceof Set||t instanceof Set){if(!(e instanceof Set)||!(t instanceof Set)||e.size!==t.size)return!1;const n=[...t];return[...e].every(o=>{const r=n.findIndex(a=>Bt(o,a));return r===-1?!1:(n.splice(r,1),!0)})}if(e instanceof Map||t instanceof Map){if(!(e instanceof Map)||!(t instanceof Map)||e.size!==t.size)return!1;for(const[n,o]of e)if(!t.has(n)||!Bt(o,t.get(n)))return!1;return!0}if(typeof e=="object"&&typeof t=="object"){const n=e,o=t,r=new Set;for(const a of Object.keys(n))n[a]!==void 0&&r.add(a);for(const a of Object.keys(o))o[a]!==void 0&&r.add(a);for(const a of r)if(!Bt(n[a],o[a]))return!1;return!0}return!1}function wo(e,t,n,o){const[r,a]=p.useState(o),s=p.useRef(t);s.current=t;const l=p.useRef(n);l.current=n;const c=p.useRef(r);return c.current=r,p.useEffect(()=>{if(!e)return;let d=c.current;const u=()=>{const v=s.current(e);l.current(d,v)||(d=v,a(v))};u(),e.addEventListener("scroll",u,{passive:!0});const h=new ResizeObserver(u);h.observe(e);for(const v of Array.from(e.children))h.observe(v);let g;const m=new MutationObserver(v=>{if(v.some(x=>x.type==="childList")){for(const x of Array.from(e.children))h.observe(x);u();return}g===void 0&&(g=requestAnimationFrame(()=>{g=void 0,u()}))});return m.observe(e,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["style"]}),()=>{e.removeEventListener("scroll",u),h.disconnect(),m.disconnect(),g!==void 0&&cancelAnimationFrame(g)}},[e]),r}function l0(e){return e.scrollHeight>e.clientHeight||e.scrollWidth>e.clientWidth}function ll(e){return wo(e,l0,Object.is,!1)?0:void 0}function c0({label:e,selected:t,count:n,onToggle:o}){return i.jsxs(d0,{type:"button",$selected:t,onClick:o,"aria-pressed":t,children:[i.jsx("span",{children:e}),n!==void 0&&i.jsx(u0,{children:n})]})}const d0=k.button`
  ${Pr("chip")}
  display: inline-flex;
  align-items: center;
  gap: var(--gap-glyph-control);
  padding: var(--inset-control-small);
  /* --radius-pill keeps the stadium shape through a padding change. */
  border-radius: var(--radius-pill);
  font-size: var(--font-size-compact);
  font-weight: var(--font-weight-semibold);
  /* Sentence case: a real toggle button rather than a Badge, and its label is not the kit's to shout. */
  cursor: pointer;
  transition:
    background var(--duration-fast) var(--ease-standard),
    border-color var(--duration-fast) var(--ease-standard),
    color var(--duration-fast) var(--ease-standard);

  background: ${({$selected:e})=>e?"var(--color-accent-fg)":"transparent"};
  color: ${({$selected:e})=>e?"var(--color-text-inverse)":"var(--color-text-dim)"};
  border: var(--border-width-hairline) solid
    ${({$selected:e})=>e?"var(--color-accent-fg)":"var(--color-border-subtle)"};

  &:hover {
    border-color: var(--color-accent-fg);
    color: ${({$selected:e})=>e?"var(--color-text-inverse)":"var(--color-text-primary)"};
  }

  ${Kt}

  @media (pointer: coarse) {
    min-height: var(--touch-target);
  }
`,u0=k.span`
  font-variant-numeric: tabular-nums;
  font-size: var(--font-size-caption);
  opacity: 0.75;
`;function h0({value:e,onChange:t,clearLabel:n="Clear search",className:o,...r}){const a=p.useRef(null);return i.jsxs(f0,{className:o,children:[i.jsx(p0,{...r,ref:a,type:"search",value:e,onChange:s=>t(s.target.value)}),e!==""&&i.jsx(g0,{children:i.jsx(Er,{type:"button","aria-label":n,onClick:()=>{t(""),a.current?.focus()},children:i.jsx(_i,{size:"var(--icon-size-control)"})})})]})}const f0=k.div`
  position: relative;
  display: flex;
  align-items: center;
`,p0=k(hp)`
  && {
    padding-right: var(--inset-field-clearable-end);
  }
`,g0=k.span`
  position: absolute;
  right: 0;
  display: inline-flex;
`;function Iw({segment:e="filters",label:t="Search",placeholder:n="Filter..."}={}){const o=sd(e),r=[...new Set(o)],[a,s]=p.useState(()=>new Set),[l,c]=p.useState(""),d=p.useId(),u=v=>{s(x=>{const y=new Set(x);return y.has(v)?y.delete(v):y.add(v),y})},h=[...a,l].filter(v=>v.length>0).map(v=>v.toLowerCase()),g=i.jsxs(Zs,{gap:"related-packed",children:[i.jsxs(dp,{children:[i.jsx(up,{htmlFor:d,children:t}),i.jsx(h0,{id:d,value:l,placeholder:n,onChange:c})]}),r.length>0&&i.jsx(Mg,{justify:"start",gap:"related-packed",wrap:!0,role:"group","aria-label":"Filters",children:r.map(v=>i.jsx(c0,{label:v,selected:a.has(v),onToggle:()=>u(v)},v))})]}),m={matches:v=>{const x=v.toLowerCase();return h.every(y=>x.includes(y))},active:h.length>0};return cl.set(m,g),m}const cl=new WeakMap;function dl(e){return cl.get(e)??null}function Pw({filter:e,children:t,fill:n=!1}){return i.jsxs(Zs,{gap:"related-dense",fill:n,children:[dl(e),t]})}const m0=p.createContext(null),v0="data-floating-layer",x0={accent:"var(--color-accent-fg)",warn:"var(--color-warn-mark)"},b0=24,y0=96;function w0({children:e,padded:t,caption:n,footer:o,strip:r,shape:a="rounded",edgeCue:s,...l}){const c=a==="circle",d=!c||s===void 0?[]:[s].flat(),u=!c&&r!==void 0&&r!==null&&r!==!1;return i.jsxs(k0,{$padded:t&&!u,$stacked:u,$circle:c,$cued:d.length>0,"data-shape":c?"circle":void 0,...l,children:[u?i.jsxs(i.Fragment,{children:[i.jsx(E0,{$padded:t,children:e}),i.jsx(A0,{"data-framed-display-strip":"",children:r})]}):c&&s!==void 0?i.jsx($0,{children:e}):e,d.length>0&&i.jsx(j0,{cues:d}),n!=null&&i.jsx(hl,{children:n}),o!=null&&i.jsx(R0,{children:o})]})}const k0=k.div`
  position: relative;
  display: flex;
  flex-direction: ${({$stacked:e})=>e?"column":"row"};
  min-height: 0;
  min-width: 0;
  /* Sunken: the visual sits inside the panel surface rather than floating on it. */
  background: var(--color-surface-sunken);
  border: var(--border-width-hairline) solid var(--color-border-subtle);
  /* The container answers with a corner proportioned to the box, so a frame never needs to know its own size. */
  border-radius: ${({$circle:e})=>e?"50%":"var(--radius-display-frame)"};
  /* A cued circle clips its contents in a layer of its own, so the cue can grow outward past the border. */
  overflow: ${({$cued:e})=>e?"visible":"hidden"};
  padding: ${({$padded:e})=>e?"var(--inset-framed-display)":"0"};
  ${({$circle:e})=>e?"aspect-ratio: 1 / 1; flex: none; align-self: center;":""}

  /* A child SVG or canvas fills the frame instead of its intrinsic 300x150. */
  & > svg,
  & > canvas {
    display: block;
    width: 100%;
    height: 100%;
  }
`,$0=k.div`
  position: relative;
  flex: 1;
  display: flex;
  min-height: 0;
  min-width: 0;
  border-radius: var(--radius-circle);
  overflow: hidden;

  & > svg,
  & > canvas {
    display: block;
    width: 100%;
    height: 100%;
  }
`,Ue=12,Ua=1,_0=3,ul=1,M0=100*ul/200,Xa=e=>e*Math.PI/180;function S0(e,t=M0){const n=Math.min(Math.max(e.span??90,1),359),o=Math.min(Math.max(Number.isFinite(e.grow)?e.grow:0,0),1),r=50,s=50+(Ua+(_0-Ua)*o)*t,l=Xa(e.angle-n/2),c=Xa(e.angle+n/2),d=(h,g)=>`${(50+h*Math.cos(g)).toFixed(3)} ${(50-h*Math.sin(g)).toFixed(3)}`,u=n>180?1:0;return`M${d(r,l)}A${r} ${r} 0 ${u} 0 ${d(r,c)}L${d(s,c)}A${s} ${s} 0 ${u} 1 ${d(s,l)}Z`}function j0({cues:e}){const{ref:t,size:n}=mo({w:100+2*Ue,h:100+2*Ue}),o=(100+2*Ue)/Math.max(n.w,1),r=ul*o;return i.jsx("div",{ref:t,"aria-hidden":"true",style:{position:"absolute",left:`${-Ue}%`,top:`${-Ue}%`,width:`${100+2*Ue}%`,height:`${100+2*Ue}%`,pointerEvents:"none"},children:i.jsx("svg",{"aria-hidden":"true","data-edge-cues":"",viewBox:`${-Ue} ${-Ue} ${100+2*Ue} ${100+2*Ue}`,style:{display:"block",width:"100%",height:"100%",overflow:"visible"},children:e.map(a=>i.jsx("path",{"data-edge-cue":"",d:S0(a,r),fill:x0[a.tone]},`${a.angle}-${a.tone}`))})})}const E0=k.div`
  flex: 7 1 0;
  display: flex;
  min-height: 0;
  min-width: 0;
  padding: ${({$padded:e})=>e?"var(--inset-framed-display)":"0"};

  & > svg,
  & > canvas {
    display: block;
    width: 100%;
    height: 100%;
  }
`,A0=k.div`
  flex: 3 1 0;
  display: flex;
  min-height: ${b0}px;
  max-height: ${y0}px;
  min-width: 0;
  overflow: hidden;
`,hl=k.div`
  position: absolute;
  top: var(--offset-frame-caption-top);
  left: var(--offset-frame-caption-left);
  z-index: 1;
  padding: var(--inset-notice-pill);
  border-radius: var(--radius-regular);
  /* The smallest rung, flush, so the label covers as little of the drawing as it can. */
  font-size: var(--font-size-caption);
  line-height: var(--line-height-flush);
  color: var(--color-text-muted);
  background: var(--color-surface-sunken);
  pointer-events: none;

  /* A circle cuts the corners away, so its labels sit on the vertical axis. */
  [data-shape="circle"] > & {
    left: 50%;
    transform: translateX(-50%);
  }
`,R0=k(hl)`
  top: auto;
  bottom: var(--offset-frame-footer-bottom);
  left: var(--offset-frame-footer-left);
`,Ga={width:160,height:72},T0=2.5,C0=420;function Ow({width:e,height:t,plotHasData:n}){return!n&&e>=Ga.width&&t>=Ga.height?"center":e>=C0&&e>=t*T0?"beside":"inline"}const L0={overlay:O`
    position: absolute;
    bottom: var(--offset-graph-notice-bottom);
    left: var(--offset-graph-notice-left);
  `,center:O`
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    max-width: 90%;
    text-align: center;
  `,inline:O`
    flex: 0 0 auto;
    align-self: flex-start;
    max-width: 100%;
    margin-top: var(--gap-sub-readout);
  `,beside:O`
    flex: 0 1 30%;
    align-self: flex-start;
    max-width: 40%;
  `};function I0({placement:e,role:t="status",children:n,...o}){return i.jsx(P0,{$placement:e,role:t,...o,children:n})}const P0=k.div`
  font-size: var(--font-size-compact);
  color: var(--color-text-faint);
  /* No surface token is translucent, so this scrim stays a raw value. */
  background: color-mix(in srgb, var(--color-scrim) 70%, transparent);
  padding: var(--inset-notice-pill);
  border-radius: ${id.regular};
  pointer-events: none;

  ${({$placement:e})=>L0[e]}
`,oo=8,fl=.56;function zr(e,t=!1){const n=t?e+1:e,o=[{cols:1,rows:t?e-1+fl:e}];for(let r=2;r<=n;r++){const a=Math.ceil(n/r);a<(o.at(-1)?.rows??e)&&o.push({cols:r,rows:a})}return o}function pl(e){return e===0?"0px":`(${e}px + var(--gap-related))`}const gl=(e,t)=>`calc(${e} * ${t} + ${(e-1)*oo}px)`,O0=(e,t,n)=>`calc(${e} * (${t} + ${n+oo}px) + ${(e-1)*oo}px)`;function F0(e,t,n,o,r,a=!1){const s=pl(n),l=zr(e,a),c=l.slice(1).map(({cols:u,rows:h})=>`
  @container grid-squares-width (width >= ${gl(u,t)}) {
    --cell: calc((100cqw - ${u-1} * ${o}) / ${u});
    --rows: ${h};
  }`).join(""),d=u=>`calc(var(--rows) * (${u} + ${s}) + (var(--rows) - 1) * ${o})`;return r!==void 0?`
  --cell: 100cqw;
  --rows: ${l[0].rows};
  ${c}
  min-height: var(--grid-squares-height, ${d(r)});
`:`
  --cell: 100cqw;
  --rows: ${l[0].rows};
  ${c}
  min-height: var(--grid-squares-height, clamp(${d(`min(var(--cell), ${t}, 100cqh - ${s})`)}, 100cqh, ${d("var(--cell)")}));
`}function N0(e,t,n,o,r){const a=r!==void 0,s=zr(e,a),l=o!==void 0,c=s.slice(1).map(({cols:h,rows:g},m)=>`
  @container grid-squares ${ml(h,s[m].rows,l?g:s[m].rows,t,n,o)} {
    --cols: ${h};
    --rows: ${g};${a?`
    grid-template-rows: repeat(${g}, minmax(0, 1fr));
    & > :nth-child(${r+1}) {
      grid-column: span 2;
    }`:""}
  }`).join("");if(!a)return c;const d=e===1?1:fl;return`
  grid-auto-flow: dense;
  grid-template-rows: ${Array.from({length:e},(h,g)=>g===r?`minmax(0, ${d}fr)`:"minmax(0, 1fr)").join(" ")};
${c}`}function ml(e,t,n,o,r,a=o){return`(aspect-ratio >= ${(.88*e/t).toFixed(2)}) and ((width >= ${gl(e,o)}) or (height < ${O0(n,a,r)}))`}function D0(e,t,n){const o=`
  & > * > * {
    --grid-square-heading: ${e===0?"0px":`calc${pl(e)}`};
  }`;if(e===0||t===void 0)return o;const r=e+oo,a=(u,h,g)=>`
  @container (width < ${h}px) or (height < ${g+r}px) {
    & > ${u} > * {
      --grid-square-heading: 0px;
    }
    & > ${u} [data-grid-square-heading] {
      display: none;
    }
  }`;if(!n)return`${o}${a("*",t,t)}`;const s=`:nth-child(${n.index+1})`,[l,c]=zr(n.count,!0),d=`${o}${a(`:not(${s})`,t,t)}${a(s,t,t/2)}`;return c?`${d}
  @container grid-squares ${ml(c.cols,l.rows,l.rows,n.min,e)} {${a(s,2*t,t)}
  }`:d}function Ya({unconfirmed:e,failed:t,answered:n,tiny:o}){const r=[{count:e,word:o?"no reply":"unconfirmed"},{count:t,word:"failed"},{count:n,word:"answered"}].filter(s=>s.count>0);if(o)return r.map(s=>`${s.count} ${s.word}`).join(", ");const a=s=>s===1?"command":"commands";if(r.length>1){const s=r[r.length-1];return`${r.map(l=>`${l.count} ${l.word}`).join(", ")} ${a(s.count)}`}return t>0?`${t} ${a(t)} failed`:e>0?`${e} ${a(e)} unconfirmed`:n>0?`${n} answered`:""}function z0(e){const t=new Set;return e.map(n=>{const o=n.inFlight.filter(r=>t.has(r.id)?!1:(t.add(r.id),!0));return o.length===n.inFlight.length?n:{...n,inFlight:o}})}function ln(e){const t=new Set;return e.filter(n=>t.has(n.id)?!1:(t.add(n.id),!0))}function B0(e){const t=new Map;for(const n of e)for(const o of n.warnings??[]){const r=`${o.command}\0${o.label}\0${o.warning}`;t.has(r)||t.set(r,{...o,id:r,tags:n.tags})}return[...t.values()]}const H0=360,W0=.7;function U0(e){const n=e?.closest("[data-panel-body]")?.clientHeight??0;return n>0?n:null}const qa=new Map,X0=new Set(["overdue","lost"]);function G0(e){const t=new Set,n=new Set;for(const o of e){for(const r of o.refusals??[])t.add(r.id);for(const r of o.failures??[])t.add(r.id);for(const r of o.undelivered??[])t.add(r.id);for(const r of o.founds??[])(r.outcome==="ran"?n:t).add(r.id)}return{failed:t,ran:n}}function Y0(e){const t=new Map;for(const d of e)for(const u of d.inFlight)u.settling||t.set(u.id,{handleId:d.id,row:u});const{failed:n,ran:o}=G0(e),[r,a]=p.useState({last:qa,settling:qa}),s=[...r.last].filter(([d])=>!t.has(d));if(s.length>0||t.size!==r.last.size||[...t].some(([d,u])=>r.last.get(d)?.row!==u.row)){const d=s.map(([u,h])=>{const g=n.has(u)||X0.has(h.row.predictedPhase)&&!o.has(u)?"failed":"confirmed",m=g==="confirmed"?Ca(h.row):0;return[u,{...h,row:{...h.row,settling:g,settleSeconds:m}}]});a({last:t,settling:d.length===0?r.settling:new Map([...r.settling,...d])})}const c=p.useRef(new Map);return p.useEffect(()=>{const d=c.current;for(const[u,h]of r.settling){if(d.has(u))continue;const g=setTimeout(()=>{d.delete(u),a(m=>{const v=new Map(m.settling);return v.delete(u),{...m,settling:v}})},(h.row.settleSeconds??0)*1e3+yn);d.set(u,g)}},[r.settling]),p.useEffect(()=>{const d=c.current;return()=>{for(const u of d.values())clearTimeout(u)}},[]),r.settling.size===0?e:e.map(d=>{const u=[...r.settling.values()].filter(h=>h.handleId===d.id&&!t.has(h.row.id)).map(h=>h.row.settling==="confirmed"&&n.has(h.row.id)?{...h.row,settling:"failed",settleSeconds:0}:h.row.settling==="failed"&&o.has(h.row.id)?{...h.row,settling:"confirmed",settleSeconds:Ca(h.row)}:h.row);return u.length===0?d:{...d,inFlight:[...d.inFlight,...u]}})}function q0(e){if(bt(e.tags)==="ribbon"){const t=e.effectiveDelaySeconds,n=e.ribbons?.length??0,o=e.streams?.length??0;return $n(t)?n>0||(t??0)>=Dr&&o>0:!1}return e.inFlight.length>0}function vl({tiny:e}={}){const t=wd(),n=xr();p.useEffect(()=>n?kd(n):void 0,[n]);const o=z0(Y0(t)).filter(q0),r=B0(t),a=ln(t.flatMap(_=>(_.refusals??[]).map(X=>({...X,tags:_.tags})))),s=ln(t.flatMap(_=>(_.losses??[]).map(X=>({...X,tags:_.tags})))),l=ln(t.flatMap(_=>(_.founds??[]).map(X=>({...X,tags:_.tags})))),c=ln(t.flatMap(_=>(_.undelivered??[]).map(X=>({...X,tags:_.tags})))),d=ln(t.flatMap(_=>(_.failures??[]).map(X=>({...X,tags:_.tags})))),u=a.length+c.length+d.length,h=o.length>0||u>0||s.length>0||l.length>0||r.length>0,[g,m]=p.useState(!1),[v,x]=p.useState(!1),[y,M]=p.useState(!1),b=g||v&&!y;p.useEffect(()=>{h||(m(!1),x(!1),M(!1))},[h]);const S=p.useId(),A=p.useRef(null),[C,R]=p.useState(null);p.useLayoutEffect(()=>{if(!b){R(null);return}const _=()=>R(U0(A.current));_();const X=A.current?.closest("[data-panel-body]");if(!X||typeof ResizeObserver>"u")return;const ee=new ResizeObserver(_);return ee.observe(X),()=>ee.disconnect()},[b]);const T=C!==null&&C<H0,w=b&&(!g||T),P=[...o.filter(_=>bt(_.tags)==="ribbon"),...o.filter(_=>bt(_.tags)!=="ribbon")],D=o.some(_=>bt(_.tags)==="ribbon"),E=P.filter(_=>bt(_.tags)!=="ribbon"),L=o.find(_=>$n(_.effectiveDelaySeconds))?.effectiveDelaySeconds??null,F=b&&!D&&$n(L)&&L>=Dr,Y=Bi(o.filter(_=>bt(_.tags)!=="ribbon").flatMap(_=>_.inFlight)),pe=t.some(_=>_.dismiss&&(_.refusals?.length??0)>0)?_=>{for(const X of t)X.refusals?.some(ee=>ee.id===_)&&X.dismiss?.(_)}:void 0,he=t.some(_=>_.dismiss&&(_.losses?.length??0)>0)?_=>t.find(X=>X.losses?.some(ee=>ee.id===_))?.dismiss?.(_):void 0,we=t.some(_=>_.dismiss&&(_.undelivered?.length??0)>0)?_=>t.find(X=>X.undelivered?.some(ee=>ee.id===_))?.dismiss?.(_):void 0,le=t.some(_=>_.dismiss&&(_.failures?.length??0)>0)?_=>{for(const X of t)X.failures?.some(ee=>ee.id===_)&&X.dismiss?.(_)}:void 0,be=t.some(_=>_.dismiss&&(_.founds?.length??0)>0)?_=>{for(const X of t)X.founds?.some(ee=>ee.id===_)&&X.dismiss?.(_)}:void 0;return i.jsxs(V0,{ref:A,"data-panel-rail-frame":"","data-overlays":w||void 0,style:w&&C!==null?{"--panel-rail-overlay-height":`${Math.floor(C*W0)}px`}:void 0,$tiny:e,$hasContent:h,onMouseEnter:()=>{M(!1),x(!0)},onMouseLeave:()=>x(!1),children:[t.length>0&&i.jsxs(kt,{visuallyHidden:!0,additionsOnly:!0,children:[a.map(_=>i.jsxs("span",{children:[Tt(_)," "]},`refusal:${_.id}`)),s.map(_=>i.jsxs("span",{children:[yr(_)," "]},`loss:${_.id}`)),c.map(_=>i.jsxs("span",{children:[ar(_)," "]},`undelivered:${_.id}`)),d.map(_=>i.jsxs("span",{children:[rr(_)," "]},`failure:${_.id}`)),l.map(_=>i.jsxs("span",{children:[br(_)," "]},`found:${_.id}`)),r.map(_=>i.jsx("span",{children:sl(_)},`warning:${_.id}`))]}),h?i.jsxs("div",{"data-panel-rail-opening":"",children:[i.jsxs(Z0,{"data-panel-rail":"","data-grown":b,"data-pinned":g,"data-suppress-hover":y,onKeyDown:_=>{_.key==="Escape"&&g&&(_.stopPropagation(),m(!1),M(!0))},children:[b&&Y.length>0&&!D&&!F&&i.jsx(Va,{children:i.jsx(La,{items:Y,height:em})}),i.jsx(Se,{text:!b&&u>0?[...a.map(Tt),...c.map(ar),...d.map(rr)].join(" "):!b&&Y.length>0?`In flight: ${Y.filter(_=>!_.settling).map(_=>_.label).join(", ")}`:null,children:i.jsx(Q0,{type:"button","aria-expanded":g,"aria-controls":S,"aria-label":"Signal-delay detail",onClick:()=>{m(_=>{const X=!_;return X||M(!0),X})},children:i.jsx(rm,{"aria-hidden":"true",hidden:!b,children:"▲"})})}),i.jsxs(tm,{id:S,"data-panel-rail-detail":"",children:[F&&L!==null&&i.jsx(al,{oneWay:L,variant:"expanded",ariaLabel:"Delay detail"}),P.filter(_=>!b||bt(_.tags)==="ribbon").map(_=>i.jsx(Wa,{handle:_,variant:b?"expanded":"rail","aria-label":_["aria-label"]??(b?"Delay detail":void 0)},_.id)),b&&E.length>0&&i.jsx(Wa,{handles:E,variant:"expanded","aria-label":"Commands in flight"},"queue"),!b&&(u>0||s.length>0||l.length>0||r.length>0)&&i.jsxs(nm,{children:[(u>0||s.length>0)&&i.jsx(Ka,{children:Ya({unconfirmed:s.length,failed:u,answered:l.length,tiny:e===!0})}),r.length>0&&i.jsx(Ka,{children:r.length===1?"1 warning":`${r.length} warnings`}),l.length>0&&u===0&&s.length===0&&i.jsx(om,{children:Ya({unconfirmed:0,failed:0,answered:l.length,tiny:e===!0})})]})]}),b&&Y.length>0&&(D||F)&&i.jsx(Va,{"data-over-graph":"true",children:i.jsx(La,{items:Y,height:J0})})]}),b&&r.length>0&&i.jsx(Ft,{kind:"warned",entries:r,live:!1}),b&&a.length>0&&i.jsx(Ft,{kind:"refused",entries:a,onDismiss:pe,live:!1}),b&&s.length>0&&i.jsx(Ft,{kind:"lost",entries:s,onDismiss:he,live:!1}),b&&c.length>0&&i.jsx(Ft,{kind:"undelivered",entries:c,onDismiss:we,live:!1}),b&&d.length>0&&i.jsx(Ft,{kind:"failed",entries:d,onDismiss:le,live:!1}),b&&l.length>0&&i.jsx(Ft,{kind:"found",entries:l,onDismiss:be,live:!1})]}):null]})}const V0=k.div`
  /* Never shrinks below its content: the grown rail keeps its full height and the body gives up the difference. */
  flex: 0 0 auto;
  /* Fully opaque so content scrolling under the rail never ghosts through: except a tiny panel's empty band, which paints nothing so the panel's own focus ring stays visible behind it. */
  background: ${({$tiny:e,$hasContent:t})=>e&&!t?"transparent":"var(--color-surface-panel)"};
  /* Up into the container's top inset, the band; both read --panel-rail-band, so they cannot drift. */
  margin-top: calc(-1 * var(--panel-rail-band));
  min-height: var(--panel-rail-band);

  /* On hover and on a short panel the frame keeps the band's height and the grown rail is laid over the title and body below it. */
  &[data-overlays] {
    position: relative;
    height: var(--panel-rail-band);
  }

  /* No z-index: positioned, it already paints over the header and body, which sit later in the sticky unit and the scroller in normal flow. */
  &[data-overlays] > [data-panel-rail-opening] {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    max-height: var(--panel-rail-overlay-height, none);
    overflow-x: hidden;
    overflow-y: auto;
    background: var(--color-surface-panel);
    border-bottom: var(--border-width-hairline) solid var(--color-border-subtle);
    box-shadow: var(--shadow-raised);
  }
`,K0=O`
  display: flex;
  flex-direction: column;
  gap: var(--gap-delay-rail);
  /* A generous cap the grown content fits inside; the visible height settles at the content height. */
  max-height: 800px;
  /* Full-bleed, so the stream graph spans the widget edge to edge; each child owns its own inset. */
  padding: 0;

  & > *,
  & > [data-panel-rail-detail] > * {
    grid-area: auto;
  }
`,Z0=k.div`
  width: 100%;
  margin: 0;
  padding: 0;
  position: relative;

  /* Height follows min(content, max-height), so animating max-height opens and collapses the rail (auto is not animatable). */
  display: grid;
  height: auto;
  /* The band, and nothing over it: the strip a widget reserves is the strip the rail fills. */
  max-height: var(--panel-rail-band);
  /* A count alone is one line tall, so without a floor the grid shrinks to it and the count rides the panel's top edge instead of centring in the band. */
  min-height: var(--panel-rail-band);
  overflow: hidden;
  transition: max-height var(--duration-slow) var(--ease-standard);

  & > *,
  & > [data-panel-rail-detail] > * {
    grid-area: 1 / 1;
  }

  &:not([data-pinned="true"]) > [data-panel-rail-detail] > * {
    pointer-events: none;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }

  /* Open (pinned or hover preview) grows past the band, driven by React state because the published height must be the grown one only. */
  &[data-grown="true"] {
    ${K0}
  }
`,Q0=k.button`
  appearance: none;
  position: absolute;
  inset: 0;
  border: 0;
  margin: 0;
  padding: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  cursor: pointer;

  ${En}

  &[aria-expanded="true"] {
    pointer-events: none;
  }

`,J0=86,em=40,Va=k.div`
  pointer-events: none;

  &[data-over-graph="true"] {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
  }
`,tm=k.div`
  display: contents;
`,Ka=k.span`
  color: ${Fe.warn};
`,nm=k.span`
  align-self: center;
  justify-self: end;
  /* A run wider than the band is clipped at the band's edge rather than drawn past the panel. */
  min-width: 0;
  max-width: 100%;
  overflow: hidden;
  display: flex;
  gap: var(--gap-rail-summaries);
  padding: 0 var(--gutter-panel);
  font-size: var(--font-size-compact);
  /* Flush, so single-line chrome text fits the reserved band on a coarse pointer too. */
  line-height: var(--line-height-flush);
  font-weight: var(--font-weight-bold);
  letter-spacing: calc(0.04em * var(--tracking-scale));
  white-space: nowrap;
  pointer-events: none;
`,om=k.span`
  color: var(--color-info-text);
`,rm=k.span`
  position: absolute;
  top: var(--offset-rail-hint);
  right: var(--gutter-panel);
  font-size: var(--font-size-caption);
  color: var(--color-text-muted);
  letter-spacing: calc(0.06em * var(--tracking-scale));
  text-transform: uppercase;
  pointer-events: auto;
  cursor: pointer;
  z-index: 1;

  &::before {
    content: "";
    position: absolute;
    inset: calc(-1 * var(--outset-rail-hint-target));
  }
`,xl=p.createContext(null);function Fw({badges:e,children:t}){return i.jsx(xl.Provider,{value:e,children:t})}function am(){return p.useContext(xl)}function sr({severity:e,count:t=1,label:n,hidden:o}){const r=t>1;return i.jsx(sm,{"data-panel-status-dot":"","data-severity":e,hidden:o,role:"img","aria-label":n??(r?`${t} ${xn[e]}`:xn[e]),$mark:fe[e],$digits:r?String(t).length:1,children:r&&i.jsx(im,{$fill:Vn[e],$ink:vr[e],children:i.jsx(lm,{"aria-hidden":"true",children:i.jsx("text",{x:"50%",y:"50%",dy:"0.365em",textAnchor:"middle",children:t})})})})}const Za="8px",sm=k.span`
  position: relative;
  flex: 0 0 auto;
  display: inline-flex;
  &[hidden] {
    display: none;
  }
  align-items: center;
  justify-content: center;
  /* One fixed diameter whether or not a count is shown; the count is out of flow, so it cannot affect this box's size. */
  height: ${Za};
  /* The count's own size, so the width below can be counted in its digits. Digits this size are six pixels tall, which centre in the eight-pixel dot on whole pixels; at seven they are five, and one engine places the baseline half a pixel above or below the middle. */
  font-size: 8px;
  /* More than one digit grows the dot sideways into a pill, keeping its height and its place on the title's line. */
  width: ${({$digits:e})=>e>1?`calc(${e}ch + 4px)`:Za};
  border-radius: ${({$digits:e})=>e>1?"var(--radius-pill)":"var(--radius-circle)"};
  background: ${({$mark:e})=>e};
  /* A rim in a lighter tint of the dot's own fill plus a glow bloom, so the dot reads as a lit indicator. */
  box-shadow:
    0 0 0 1px color-mix(in srgb, ${({$mark:e})=>e} 78%, white),
    0 0 4px 1px ${({$mark:e})=>e};
`,im=k.span`
  /* Out of flow, centred over the fixed parent box with no say over its size. */
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: ${({$fill:e})=>e};
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
  color: ${({$ink:e})=>e};
  /* Below the --font-size-2xs floor, which would not fit the 8px dot. */
  font-size: inherit;
  font-variant-numeric: tabular-nums;
  font-weight: var(--font-weight-bold);
  line-height: var(--line-height-flush);
`,lm=k.svg`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  fill: currentColor;
`,cm=()=>()=>{},Qa=()=>ld;function bl(){const e=Qs();return p.useSyncExternalStore(e?e.subscribe:cm,e?e.getBreakdown:Qa,e?e.getBreakdown:Qa)}const dm=()=>()=>{},Ja=()=>null;function um(){const e=Qs();return p.useSyncExternalStore(e?e.subscribe:dm,e?e.getSummary:Ja,e?e.getSummary:Ja)}const Br=O`
  font-size: var(--font-size-value);
  font-weight: var(--font-weight-semibold);
  letter-spacing: calc(0.15em * var(--tracking-scale));
  text-transform: uppercase;
  color: var(--color-text-dim);
`,hm=12;function fm(e,t){if(!e||typeof document>"u")return 0;const n=e.cloneNode(!0);n.textContent=t,n.style.position="fixed",n.style.visibility="hidden",n.style.pointerEvents="none",n.style.left="-99999px",n.style.top="-99999px",n.style.width="max-content",n.style.maxWidth="none",document.body.appendChild(n);const o=n.getBoundingClientRect().width;return document.body.removeChild(n),o}function pm(e,t,n){if(t<=0||n.length===0||n[0]<=0)return 0;for(let o=0;o<n.length;o++){const r=o<e?t-hm:t;if(n[o]<=r)return o}return n.length-1}function gm(e,t,n){const[o,r]=p.useState(0),a=p.useRef(o);a.current=o;const s=[t,...n].join(`
`),l=p.useCallback(()=>{const c=e.current,d=s.split(`
`);if(!c||d.length<2){a.current!==0&&(a.current=0,r(0));return}const u=d.map(g=>fm(c,g)),h=pm(a.current,c.clientWidth,u);h!==a.current&&(a.current=h,r(h))},[e,s]);return p.useLayoutEffect(()=>{l()},[l]),p.useEffect(()=>{const c=e.current;if(!c||typeof ResizeObserver>"u")return;const d=new ResizeObserver(()=>l());return d.observe(c),()=>d.disconnect()},[e,l]),{index:o,compacted:o>0}}const mm=24;function vm(e,t,n,o,r=!0){if(t<=0||n<=0)return e;const a=o!==void 0&&o>0&&o!==n;return e&&!a&&r?!(t>n+mm):n>t}function No(e,t={},n,o){const r=e?.parentNode;if(!e||!r)return 0;const a=e.cloneNode(!0);n!==void 0&&(a.textContent=n),Object.assign(a.style,{position:"absolute",visibility:"hidden",pointerEvents:"none",top:"0",left:"0",width:"max-content",minWidth:"0",maxWidth:"none",...t}),a.setAttribute("aria-hidden","true"),o?.(a),r.insertBefore(a,e.nextSibling);const s=a.getBoundingClientRect().width;return r.removeChild(a),s}const xm={flexDirection:"row",flexWrap:"nowrap",padding:"0",border:"0"},yl='[data-panel-status-dot][data-severity="neutral"]';function bm(e){e.querySelector(yl)?.removeAttribute("hidden")}function mt(e){return Number.parseFloat(e)||0}function ym(e,t,n,o,r){const[a,s]=p.useState(!1),[l,c]=p.useState(!0),d=p.useRef(a);d.current=a;const u=p.useRef(void 0),h=p.useRef(void 0),g=p.useRef(!1),m=p.useRef(o);m.current=o;const v=p.useCallback(()=>{const y=e.current;if(!y)return;const M=getComputedStyle(y),b=y.getBoundingClientRect().width-mt(M.paddingLeft)-mt(M.paddingRight),S=No(t.current,{},m.current),A=No(n.current,xm),C=n.current?.closest("[data-panel-aside-expand]")?.parentElement,R=C?getComputedStyle(C):null,T=S===0||A===0?S+A:S+mt(M.columnGap)+mt(R?.paddingLeft??"")+mt(R?.paddingRight??"")+A,w=r?.current??null;if(w?.querySelector(yl)&&b>0){const L=No(w,{display:"inline-flex"},void 0,bm);L>0&&c(S===0||S+mt(M.columnGap)+mt(R?.paddingLeft??"")+mt(R?.paddingRight??"")+L<=b)}const P=d.current,D=b>0&&h.current!==void 0&&b<h.current;P&&D&&(g.current=!0);const E=vm(P,b,T,u.current,g.current);E!==P&&(g.current=E&&D),b>0&&(h.current=b),T>0&&(u.current=T),E!==d.current&&(d.current=E,s(E))},[e,t,n,r]),x=p.useRef({title:null,aside:null,observer:null});return p.useLayoutEffect(()=>{const y=t.current,M=n.current,b=x.current;if(b.observer===null||b.title!==y||b.aside!==M){b.observer?.disconnect(),b.title=y,b.aside=M,b.observer=typeof MutationObserver>"u"?null:new MutationObserver(()=>v());for(const A of[y,M])A&&b.observer?.observe(A,{subtree:!0,childList:!0,characterData:!0,attributes:!0});const S=r?.current;S&&b.observer?.observe(S,{subtree:!0,childList:!0,characterData:!0}),v();return}b.observer.takeRecords().length>0&&v()}),p.useEffect(()=>{const y=x.current;return()=>{y.observer?.disconnect(),y.observer=null}},[]),p.useEffect(()=>{const y=e.current;if(!y||typeof ResizeObserver>"u")return;const M=new ResizeObserver(()=>v());return M.observe(y),n.current&&M.observe(n.current),()=>M.disconnect()},[e,n,v]),{collapsed:a,neutralDotFits:l}}const wl=p.createContext("full"),wm=wl.Provider;function Nw(){return p.useContext(wl)}const ko=p.createContext(null);function kl({children:e}){const[t,n]=p.useState(null),o=p.useMemo(()=>({scroller:t,registerScroller:n}),[t]);return i.jsx(ko.Provider,{value:o,children:e})}function km({children:e}){return i.jsx(kl,{children:e})}const $l=`
  & > [${ei}] {
    flex: 1 1 auto;
    min-height: var(--size-section-fill-floor);
  }
`,ro=k.div`
  /* Chrome only: border, surface and clip. The inset is Panel.Body's and the glow is Panel.Glow's. */
  background: var(--color-surface-panel);
  /* A size container, so the popped-open aside sizes itself in cqw against the panel's width. */
  container-type: inline-size;
  border: var(--border-width-hairline) solid var(--color-border-subtle);
  border-radius: var(--radius-regular);
  box-shadow: var(--shadow-raised);
  /* Top only: the delay rail's band, reserved on every widget so a command in flight never pushes the title down. Sides and bottom stay zero so visual content can reach the chrome. */
  padding: var(--panel-rail-band) 0 0;
  /* When the rail travels with the header, the band is the sticky unit's first row instead. */
  ${({$railTravels:e})=>e?"padding-top: 0;":""}
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: 0;
  overflow: hidden;
  /* A hoverTitle panel is itself the tab stop, and the grid cell clips an outset ring, so the ring is drawn inside the edge. */
  ${({$hoverTitle:e})=>e?"position: relative;":""}
  ${({$hoverTitle:e})=>e?En:""}
  /* A hand-composed panel can put sections straight in here, so this box owns the leftover height. */
  ${$l}
`,$m=k.h3`
  margin: 0;
  /* No top inset: PanelHeader__Row carries it, so the header pays for it once. */
  padding: var(--inset-panel-header);
  ${Br}
  /* Flush, so the all-caps glyphs centre on the box the row aligns the aside against. */
  line-height: var(--line-height-flush);
  /* One line always: a wrapped title would push the aside down. */
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`,_l=p.forwardRef(function({compact:t,children:n,...o},r){const a=p.useRef(null),s=typeof n=="string"?n:"",l=t===void 0||s===""?_m:typeof t=="string"?[t]:t,{index:c,compacted:d}=gm(a,s,l);return i.jsx(Se,{text:d?s:void 0,children:i.jsx($m,{...o,ref:u=>{if(a.current=u,typeof r=="function"){r(u);return}r&&(r.current=u)},"aria-label":d?s:void 0,children:c===0?n:l[c-1]})})}),_m=[],Mm=k.div`
  padding-top: var(--inset-panel-header-top);
  display: flex;
  /* Centred, which levels the collapsed dots and chevron on the single-line title. */
  align-items: center;
  justify-content: space-between;
  gap: var(--gap-panel-header);
  min-width: 0;
  /* Wraps so PanelToolbar's full basis starts its own line; the aside never wraps, because the title column absorbs the pressure first. */
  flex-wrap: wrap;
  /* Never shrink, or a short tile's body would overprint the title. */
  flex-shrink: 0;
`,Sm=k.div`
  min-width: 0;
  /* A zero basis, so a long title shrinks beside the aside instead of wrapping it onto a second line; useFittedTitle measures the room this leaves. */
  flex-grow: 1;
  flex-shrink: 1;
  flex-basis: 0;
  display: flex;
  align-items: center;
  & > h3 {
    flex: 1 1 auto;
    min-width: 0;
  }
`,jm=k.span`
  display: flex;
  flex: 0 0 0;
  width: 0;
  overflow: hidden;
  visibility: hidden;
  & > *::before {
    content: "\\00a0";
  }
`,Em=k.div`
  display: flex;
  align-items: center;
  gap: var(--gap-panel-aside);
  /* Never grows or wraps: an aside that stops fitting collapses to the dots. */
  justify-content: flex-end;
  flex-shrink: 0;
  /* Mirrors PanelTitle's inset so the badges line up with the title. No left inset: the title's own and the row's gap already part the two. */
  padding: var(--inset-panel-header);
  padding-left: 0;
`,Am=k.details`
  position: relative;
  margin: 0;
  display: flex;
  align-items: center;
  /* Drops the ::details-content box, which otherwise breaks this element's shrink-to-fit sizing. */
  &::details-content {
    display: contents;
  }
  /* Exactly its content wide: the inline aside, or the dots summary once collapsed. */
  flex: 0 0 auto;

  & > summary {
    /* Wide default: no collapsed affordance, the aside just shows inline. */
    display: none;
    align-items: center;
    gap: var(--gap-panel-aside);
    list-style: none;
    cursor: pointer;
    /* Lands the dots on the title's cap band rather than its line box centre. */
    transform: translateY(-1px);
    /* Panel sets no foreground, so the currentColor chevron needs one. */
    color: var(--color-text-dim);
  }
  & > summary {
    ${Kt}
  }
  & > summary::-webkit-details-marker {
    display: none;
  }
  & > summary [data-panel-aside-chevron] {
    /* A CSS caret, not an icon, so the header stays out of every widget's SVG queries. Points down closed. */
    flex: 0 0 auto;
    width: 6px;
    height: 6px;
    /* Extra space before the chevron only: the rotated box's corner eats into the gap. */
    margin-left: var(--gap-panel-aside);
    border-right: 1.5px solid currentColor;
    border-bottom: 1.5px solid currentColor;
    /* The rotation leaves the ink centroid 1.4px low; the lift centres it on the dots. */
    transform: translateY(-1.4px) rotate(45deg);
    transition: transform var(--duration-base) var(--ease-standard);
  }
  &[open] > summary [data-panel-aside-chevron] {
    /* Points up when open; the centroid moves above centre, so the lift flips sign. */
    transform: translateY(1.4px) rotate(225deg);
  }

  & > [data-panel-aside-full] {
    /* Wide default: the full aside shows inline whatever the [open] state. */
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: var(--gap-panel-aside);
    flex-wrap: wrap;
    min-width: 0;
  }

  /*
   * A title with short forms picks one by the room beside the summary, so a
   * summary that grew with its second dot would change the title as badges come
   * and go. The width is two 8px dots, the 6px chevron and their three gaps.
   */
  ${({$collapsed:e,$holdDotRoom:t})=>e&&t&&O`
      & > summary {
        min-width: calc(22px + 3 * var(--gap-panel-aside));
      }
    `}

  ${({$collapsed:e})=>e&&O`
      & > summary {
        display: inline-flex;
        justify-content: flex-end;
      }
      /* Hidden rather than display: none, so useHeaderAsideFit's clone measurement sees it as it sees the inline state. */
      &:not([open]):not([data-hovering]) > [data-panel-aside-full] {
        position: absolute;
        top: 0;
        right: 0;
        visibility: hidden;
        pointer-events: none;
      }
      /* Collapsed and open, or held open by the pointer: floats over the body so its controls do not reflow the panel. */
      &[open] > [data-panel-aside-full],
      &[data-hovering] > [data-panel-aside-full] {
        position: absolute;
        top: calc(100% + var(--offset-popover));
        right: 0;
        /* Widget-internal stacking above the header, off the app-global z ladder. */
        z-index: 3;
        flex-direction: column;
        align-items: stretch;
        justify-content: flex-start;
        flex-wrap: nowrap;
        /* A real floor so a control has room, capped at the panel width. */
        min-width: min(14rem, 90cqw);
        max-width: 90cqw;
        padding: var(--inset-popover);
        background: var(--color-surface-panel);
        border: var(--border-width-hairline) solid var(--color-border-subtle);
        border-radius: var(--radius-regular);
        box-shadow: var(--shadow-popover);
      }
      &[open] > [data-panel-aside-full] > [data-panel-aside-group],
      &[data-hovering] > [data-panel-aside-full] > [data-panel-aside-group] {
        flex-direction: column;
        align-items: stretch;
      }
      &[open] > [data-panel-aside-full] > [data-panel-aside-group="readouts"],
      &[data-hovering]
        > [data-panel-aside-full]
        > [data-panel-aside-group="readouts"] {
        border-left: none;
        padding-left: 0;
        border-top: var(--border-width-hairline) solid
          var(--color-border-subtle);
        padding-top: var(--gap-panel-aside);
      }
    `}
`,es=k.div`
  display: flex;
  align-items: center;
  gap: var(--gap-panel-aside);

  &[data-panel-aside-group="readouts"] {
    border-left: var(--border-width-hairline) solid var(--color-border-subtle);
    padding-left: var(--gap-panel-aside);
  }
`;function Rm({controls:e,readouts:t}){return e===null||t===null?i.jsxs(i.Fragment,{children:[e,t]}):i.jsxs(i.Fragment,{children:[i.jsx(es,{"data-panel-aside-group":"controls",children:e}),i.jsx(es,{"data-panel-aside-group":"readouts",children:t})]})}const Tm=120,Ml=p.createContext([]);function Sl(e){const t=e.map(n=>n.labels.length===0?`${n.count} ${xn[n.severity]}`:`${xn[n.severity]}: ${n.labels.join(", ")}`);return t.length===0?null:t.join(`
`)}function jl({title:e,compactTitle:t,aside:n,toolbar:o,...r}){const a=bl(),s=p.useRef(null),l=p.useRef(null),c=p.useRef(null),d=p.useRef(null),u=p.useRef(null),{collapsed:h,neutralDotFits:g}=ym(s,l,c,typeof e=="string"?e:void 0,u),[m,v]=p.useState(!1),[x,y]=p.useState(!1),M=p.useRef(null),b=p.useCallback(()=>{M.current!==null&&clearTimeout(M.current),M.current=null},[]);p.useEffect(()=>{h||(v(!1),y(!1))},[h]),p.useEffect(()=>b,[b]);const S=h&&(m||x);p.useEffect(()=>{if(!S)return;const w=D=>{D.key==="Escape"&&d.current?.contains(document.activeElement)&&(D.stopPropagation(),b(),y(!1),v(!1),u.current?.focus())},P=D=>{d.current?.contains(D.target)||(b(),y(!1),v(!1))};return document.addEventListener("keydown",w,!0),document.addEventListener("pointerdown",P,!0),()=>{document.removeEventListener("keydown",w,!0),document.removeEventListener("pointerdown",P,!0)}},[S,b]);const A=p.useContext(Ml),C=h&&[Sl(a),...A].filter(Boolean).join(`
`)||null,{anchor:R,tip:T}=An(S?null:C);return i.jsxs(Mm,{ref:s,"data-panel-header":"",...r,children:[i.jsxs(Sm,{children:[e!==void 0&&i.jsx(_l,{ref:l,compact:t,children:e}),i.jsx(jm,{"aria-hidden":"true",children:i.jsx(eo,{children:null})})]}),n!==void 0&&i.jsx(Em,{children:i.jsxs(Am,{ref:d,"data-panel-aside-expand":"","data-hovering":h&&x?"":void 0,$collapsed:h,$holdDotRoom:t!==void 0,open:h?m:!0,onToggle:w=>{h&&(v(w.currentTarget.open),w.currentTarget.open||y(!1))},onPointerEnter:w=>{!h||w.pointerType==="touch"||(b(),y(!0))},onPointerLeave:w=>{w.pointerType!=="touch"&&(b(),M.current=setTimeout(()=>{M.current=null,y(!1)},Tm))},children:[i.jsxs("summary",{ref:u,"data-tooltip":R["data-tooltip"],onPointerDown:R.onPointerDown,onPointerUp:R.onPointerUp,onFocus:R.onFocus,onBlur:R.onBlur,"aria-description":C??void 0,"aria-label":a.length===0&&A.length===0?"Panel status and controls":`${[...a.map(w=>`${w.count} ${xn[w.severity]}`),...A].join(", ")}. Panel status and controls`,children:[a.map(w=>i.jsx(sr,{severity:w.severity,count:w.count},w.severity)),A.length>0?i.jsx(sr,{severity:"neutral",count:A.length,label:A.join(", "),hidden:!g}):null,i.jsx("span",{"data-panel-aside-chevron":"","aria-hidden":"true"})]}),T,i.jsx(wm,{value:h?"collapsed":"full",children:i.jsx("div",{"data-panel-aside-full":"",ref:c,children:n})})]})}),o!==void 0&&i.jsx(El,{children:o})]})}const El=k.div`
  ${Pr("panel-toolbar")}
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--gap-control-row);
  padding: var(--inset-panel-toolbar);
  min-width: 0;
  /* Never shrink, or a short tile squeezes the controls away. */
  flex-shrink: 0;
  /* A full basis, so the toolbar always takes its own line in the wrapping header row. */
  flex-basis: 100%;
  width: 100%;
  /* Opaque: the sticky header's scroll glow only masks its top strip, so a tall toolbar would let scrolled rows draw through it. */
  background: var(--color-surface-panel);
`,Al="44px",ts="32px",Rl=`scroll-padding-block: ${Al};`,Cm=k.div`
  --gap-related: var(--gap-related-comfortable);
  --gap-section: var(--gap-section-comfortable);
  --bleed-inline: var(--gutter-panel);
  /* The body's side and bottom inset; a lone framed drawing steps this down under a narrow container. */
  --panel-body-gutter: var(--gutter-panel);
  --panel-body-bottom: var(--inset-panel-bottom);

  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: var(--gap-related);
  /* Longhands, because jsdom drops a shorthand made of var() calls. */
  padding-top: var(--inset-panel-top);
  padding-right: var(--panel-body-gutter);
  padding-bottom: var(--panel-body-bottom);
  padding-left: var(--panel-body-gutter);
  /* Body is the scroller, so the inset sits inside the scrolling box and never clips overflow. */
  overflow: auto;
  ${Rl}
  ${En}
  /* The glow shows scroll state, so the native bar is hidden. */
  scrollbar-width: none;
  -ms-overflow-style: none;
  &::-webkit-scrollbar {
    width: 0;
    height: 0;
    display: none;
  }
  /* Fit-to-size never scrolls, and centres only once measurement says the content fits: Firefox clips safe center while reporting support for it. */
  ${({$fitToSize:e})=>e?"flex: 1; overflow: hidden;":""}
  ${({$loneFrame:e})=>e?`@container (width < ${Lm}) {
           --panel-body-gutter: var(--inset-tiny);
           --panel-body-bottom: var(--inset-tiny);
         }`:""}
  /* The title row is out of flow entirely (see PanelHoverTop), so the body
     takes the same thin inset a lone framed drawing gets under a narrow
     container, unconditionally: a hoverTitle panel is always that narrow. */
  ${({$hoverTitle:e})=>e?`--panel-body-gutter: var(--inset-tiny);
         --panel-body-bottom: var(--inset-tiny);`:""}
  /*
   * A body section nests several insets, and in a narrow tile what is left can
   * be narrower than one word or one button. Boxes and controls give way here,
   * so what is composed into the body does not scroll it sideways.
   */
  ${bn} {
    /* The header fits its title and folds its aside itself, and a box holding an icon keeps the icon's room. */
    :where(div, section, fieldset, p, span, label, legend, h3, h4, h5, h6, dt, dd):not(
        [data-panel-header] *,
        :has(> svg)
      ) {
      min-width: 0;
    }

    /* And the tile is short of height, so it takes the compact gaps a card does. */
    --gap-related: var(--gap-related-compact);
    --gap-section: var(--gap-section-compact);

    button,
    select,
    input {
      min-width: 0;
      max-width: 100%;
    }

    /* A button may give up its words' room, never its icon's shape. */
    button svg {
      flex-shrink: 0;
    }
  }
  /* A word is never split: in a narrow body, one longer than its line ends in an ellipsis. */
  ${({$hoverTitle:e})=>e?"":O`
          ${bn} {
            /* Text with no elements inside it, so a mark placed outside its box is never cut. */
            :where(div, p, span, button, label, legend, h3, h4, h5, h6, dt, dd):not(
                :has(*),
                [data-figure],
                [data-unit],
                [data-panel-header] *
              ) {
              overflow-x: clip;
              text-overflow: ellipsis;
            }

            /* A button's flex row overflows both ways and draws no ellipsis, so one holding only words is laid out as a block. */
            button:not(:has(*)) {
              display: inline-block;
              padding-inline: var(--gap-tiny-content);
            }
          }
        `}
  ${$l}
  /* A lone drawing is the whole body, so nothing squeezes it and it keeps giving room back. */
  ${({$loneFrame:e})=>e?`& > [${ei}] {
           min-height: 0;
         }`:""}
`,Lm="25rem";function Tl({children:e,fitToSize:t,loneFrame:n,hoverTitle:o,...r}){const s=p.useContext(ko)?.registerScroller,[l,c]=p.useState(null),d=p.useCallback(h=>{s?.(h),c(h)},[s]),u=ll(l);return i.jsx(Cm,{ref:d,tabIndex:u,"data-panel-body":"",$fitToSize:t,$loneFrame:n,"data-panel-lone-frame":n?"":void 0,$hoverTitle:o,...r,children:e})}const Im="13rem",Cl=k.div`
  display: grid;
  grid-template-columns: repeat(
    auto-fit,
    minmax(
      max(
        min(${({$min:e})=>e}, 100%),
        ${({$columns:e})=>`calc((100% - ${e-1} * var(--gap-panel-columns)) / ${e})`}
      ),
      1fr
    )
  );
  /* Wider between columns than rows: a column gap has no section title doing the separating. */
  gap: var(--gap-panel-sections) var(--gap-panel-columns);
  /* Natural heights, so a short section beside a tall one does not read as an empty box. */
  align-items: start;
  & > [${cd}] {
    grid-column: 1 / -1;
  }
  /* A grid opened only to carry the augment slot, with nothing bound, takes no gap above it: a filling section reaches the body's bottom inset. */
  &:empty {
    display: none;
  }
`,Pm=k.div`
  align-self: stretch;
  display: flex;
  flex-direction: column;
  gap: var(--gap-panel-sections);
  /* The same space above as between two sections of the grid */
  margin-top: calc(var(--gap-panel-sections) - var(--gap-tiny-content));
  &:empty {
    display: none;
  }
`;function Om({children:e,hoverTitle:t}){const n=p.useRef(null),o=p.useRef(null),{fits:r,extraShown:a}=Dm(n,o);return i.jsx(Fm,{ref:n,$fits:r,"data-panel-fit-body":"","data-fit-extra-hidden":a?void 0:"",children:i.jsx(Nm,{ref:o,$fits:r,$hoverTitle:t,"data-panel-fit-shifted":r&&t?"":void 0,children:e})})}const Fm=k.div`
  flex: 1;
  min-height: 0;
  /* Takes back the body's gap above and its bottom inset, so the box is all the room a tiny tile has and centring is measured against it. Reads the body's own custom property rather than the raw token, so a stepped-down bottom inset (loneFrame, hoverTitle) is taken back by exactly as much. */
  margin-top: calc(-1 * var(--gap-related));
  margin-bottom: calc(-1 * var(--panel-body-bottom));
  display: flex;
  flex-direction: column;
  /* Never clips: the body owns the real boundary. */
  ${({$fits:e})=>e?"justify-content: center;":"justify-content: flex-start;"}
  /* Sections that would not fit under the content take no room, so they never move it. */
  &[data-fit-extra-hidden] [data-fit-extra] {
    display: none;
  }
`,Nm=k.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  /* Aligned like its box: centring here would push overflowing content up under the header. */
  ${({$fits:e})=>e?"justify-content: center;":"justify-content: flex-start;"}
  /* The delay rail band above still reserves its own strip on a hoverTitle
     panel (see PanelProps.hoverTitle), so the box this centres within is
     shorter at the top than the panel actually is, by the band's own height.
     Centred content would read as sitting low by half of it, the same way it
     would if the box below a real header were centred on the whole panel
     instead of the room under that header. The band has no visible header to
     read as the reason, so the shift here is what keeps the figure reading as
     centred on the panel while the box itself stays exactly what fitToSize's
     own docs promise: never clipped, and unaffected while the content does
     not fit.

     The flex centring above absorbs half of any margin change into its own
     free-space split (a flex item's centred position moves by m/2 for a
     margin-top of m, not m), so the full band's height is what actually
     buys the half-band visual shift this needs. */
  ${({$fits:e,$hoverTitle:t})=>e&&t?"margin-top: calc(-1 * var(--panel-rail-band));":""}
  gap: var(--gap-tiny-content);
  min-height: 0;
  /*
   * In a narrow tile, a sections grid wider than the tile would hang off both
   * edges, and nothing scrolls to the left one. A widget's own content is left
   * to size itself, and so is a tiny tile, whose form may use the tile's inset.
   */
  ${({$hoverTitle:e})=>e?"":O`
          ${bn} {
            & > ${Cl} {
              max-width: 100%;
              min-width: 0;
            }
          }
        `}
  /* A query container, so a tiny presentation sizes its headline in cqw against the tile rather than the viewport. */
  container-type: inline-size;
`;function Dm(e,t){const[n,o]=p.useState({fits:!0,extraShown:!0}),r=p.useRef(0);return p.useLayoutEffect(()=>{const a=e.current,s=t.current;if(!a||!s)return;const l=()=>{const h=a.clientHeight,g=ns(s,!1),m=ns(s,!0);m>g&&(r.current=m-g);const v={fits:os(g,h),extraShown:os(g+r.current,h)};o(x=>x.fits===v.fits&&x.extraShown===v.extraShown?x:v)};if(l(),typeof ResizeObserver>"u")return;const c=new ResizeObserver(l),d=()=>{c.observe(a),c.observe(s);for(const h of Array.from(s.children))c.observe(h)};d();const u=new MutationObserver(()=>{d(),l()});return u.observe(s,{childList:!0}),()=>{c.disconnect(),u.disconnect()}},[e,t]),n}function ns(e,t){const n=Array.from(e.children).filter(o=>(t||!o.hasAttribute("data-fit-extra"))&&o.getClientRects().length>0).map(o=>o.getBoundingClientRect());return n.length===0?e.scrollHeight:Math.max(...n.map(o=>o.bottom))-Math.min(...n.map(o=>o.top))}function os(e,t){return e<=t}const zm=k.div`
  position: relative;
  display: flex;
  flex-direction: column;
  /* Fills the flex-column parent so the inner scroller engages rather than spilling past the panel edge. */
  flex: 1;
  min-height: 0;
  /* Out to the panel's edges, its content back on the column, so a strip inside that bleeds is not clipped by this scroller. */
  margin-inline: calc(-1 * var(--bleed-inline));
  /* A frame owns its edge and its inset, so the glow meets the border and no caller padding can come between them. */
  ${({$framed:e,$maxHeight:t})=>e?`
    flex: 0 1 auto;
    margin-inline: 0;
    --bleed-inline: var(--gap-related);
    border: var(--border-width-hairline) solid var(--color-border-subtle);
    border-radius: var(--radius-regular);
    overflow: hidden;
    max-height: ${t??"16rem"};
  `:""}
`,Bm=k.div`
  flex: 1;
  min-height: 0;
  overflow: auto;
  padding-inline: var(--bleed-inline);
  ${Rl}
  ${En}
  /* The glow indicators show scroll state, so the native bar is hidden. */
  scrollbar-width: none;
  -ms-overflow-style: none;
  &::-webkit-scrollbar {
    width: 0;
    height: 0;
    display: none;
  }
`,ao=k.div`
  position: absolute;
  /* Flush with the scroller's edges: the body's inset is inside the scroller, so nothing pads this. */
  left: 0;
  right: 0;
  ${({$position:e})=>e==="top"?"top: 0;":"bottom: 0;"}
  /* The box both layers fade within; each sets its own reach in its gradient stops. */
  height: ${Al};
  /* The audit reads the mask depth from the gradient stops, not from this height. */
  ${Jp("panel-scroll-glow")}
  pointer-events: none;
  opacity: ${({$visible:e})=>e?1:0};
  transition: opacity var(--duration-base) var(--ease-standard);
  /*
   * A fully opaque panel-colour mask, full width, since only an opaque mask
   * keeps scrolled content from ghosting through the sticky title. The light
   * affordance tint over it is a layer of its own, so it alone can taper at
   * the sides.
   */
  background: linear-gradient(
    ${({$position:e})=>e==="top"?"to bottom":"to top"},
    var(--color-surface-panel) 0%,
    var(--color-surface-panel) 27%,
    transparent 50%
  );
  &::before {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(
      ${({$position:e})=>e==="top"?"to bottom":"to top"},
      color-mix(
        in srgb,
        color-mix(in srgb, var(--color-surface-panel), white 20%) 55%,
        transparent
      ),
      transparent 40%
    );
    mask-image: linear-gradient(
      to right,
      transparent,
      black ${ts},
      black calc(100% - ${ts}),
      transparent
    );
  }
  /* Widget-internal stacking, off the app-global z ladder so it never lifts over dashboard chrome. */
  z-index: 1;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,Hr=p.forwardRef(function({children:t,framed:n,maxHeight:o,...r},a){const s=p.useRef(null),[l,c]=p.useState(null),d=p.useCallback(g=>{s.current=g,c(g)},[]);p.useImperativeHandle(a,()=>s.current);const u=wo(l,Ur,Xr,Wr),h=ll(l);return i.jsxs(zm,{...r,$framed:n,$maxHeight:o,children:[i.jsx(Bm,{ref:d,tabIndex:h,"data-scroll-area-inner":"",children:t}),i.jsx(ao,{$position:"top",$visible:u.top}),i.jsx(ao,{$position:"bottom",$visible:u.bottom})]})});function Hm(e){const t=Number.parseFloat(e);if(Number.isFinite(t)){if(e.endsWith("px"))return t;if(e.endsWith("rem")){const n=typeof document>"u"?16:Number.parseFloat(getComputedStyle(document.documentElement).fontSize||"16");return t*(Number.isFinite(n)?n:16)}}}const rs="14rem",Wm=5,Um="45%",Xm=`min(${fd(1,Wm).pxH}px, ${Um})`;function as(e,t){return e==="start"?`minmax(0, ${t}) minmax(0, 1fr)`:`minmax(0, 1fr) minmax(0, ${t})`}const Gm=k.div`
  flex: 1;
  min-height: 0;
  min-width: 0;
  display: grid;
  gap: 0;
  /* Every track is minmax(0, ...), or a sidebar with its own ScrollArea floors at its content and is clipped instead of scrolling. */
  ${({$axis:e,$side:t,$size:n})=>e==="inline"?`grid-template-columns: ${as(t,n)};
         grid-template-rows: minmax(0, 1fr);`:`grid-template-columns: minmax(0, 1fr);
         grid-template-rows: ${as(t,n)};`}

  /* Visual placement only: the sidebar always follows the body in the DOM, so reading and tab order never depend on its side. */
  ${({$side:e})=>e==="start"?"& > [data-panel-sidebar] { order: -1; }":""}

  /* The sidebar gets the rail band when the rail travels with the header, since only the body's scroller holds it. Under the body it is nowhere near the header, so it takes none. */
  ${({$railBand:e,$axis:t,$side:n})=>e&&!(t==="block"&&n==="end")?`& > [data-panel-sidebar] {
           padding-block-start: var(--panel-rail-band);
         }`:""}

  /* Under the body the sidebar follows the body's own bottom inset, so it takes a small top inset rather than the panel's. */
  ${({$axis:e,$side:t})=>e==="block"&&t==="end"?`& > [data-panel-sidebar] > * > [data-scroll-area-inner] {
           padding-top: var(--inset-panel-sidebar-under);
         }`:""}

  /* On the inline axis the sidebar gives back its inset on the edge facing the body, which already pays one. */
  ${({$axis:e,$side:t})=>e==="inline"?`& > [data-panel-sidebar] > * > [data-scroll-area-inner] {
           padding-inline-${t==="start"?"end":"start"}: 0;
         }`:""}
`;function Ym({side:e="end",size:t,placement:n="auto",railBand:o,children:r,...a}){const{ref:s,size:l}=mo({w:1,h:1}),c=Hm(t??rs),d=l.w<=1||c===void 0||l.w>=c*2,u=n==="below"?"block":(n==="beside"||l.w>=l.h)&&d?"inline":"block",h=t??(u==="inline"?rs:Xm);return i.jsx(Gm,{ref:s,"data-panel-split":u,$axis:u,$side:e,$size:h,$railBand:o,...a,children:r})}const qm=k(Hr)`
  /* Longhands, because jsdom drops a shorthand made of var() calls. */
  & > [data-scroll-area-inner] {
    padding-top: var(--inset-panel-top);
    padding-right: var(--gutter-panel);
    padding-bottom: var(--inset-panel-bottom);
    padding-left: var(--gutter-panel);
  }
`,Vm=k.div`
  display: flex;
  flex-direction: column;
  /* Grid items floor at min-content, which would let the ScrollArea grow the track instead of scrolling. */
  min-width: 0;
  min-height: 0;
`;function Ll({children:e,...t}){return i.jsx(Vm,{"data-panel-sidebar":"",...t,children:i.jsx(qm,{children:e})})}const Wr={top:!1,bottom:!1};function Ur(e){return{top:e.scrollTop>1,bottom:e.scrollTop+e.clientHeight<e.scrollHeight-1}}function Xr(e,t){return e.top===t.top&&e.bottom===t.bottom}const Km=k.div`
  position: relative;
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
`;function Il({children:e,railBandAbove:t,...n}){const o=p.useContext(ko),r=o?.scroller??null;p.useEffect(()=>{},[o]);const a=wo(r,Ur,Xr,Wr);return i.jsxs(Km,{...n,children:[e,i.jsx(ao,{$position:"top",$visible:a.top&&!t}),i.jsx(ao,{$position:"bottom",$visible:a.bottom})]})}function Zm(e,t){if(e===void 0||e.length===0)return t??[];if(t===null||t.length===0)return e;const n=new Set(e.map(o=>o.id));return[...e,...t.filter(o=>!n.has(o.id))]}const Dw=["sections","actions"],cn=Object.freeze({});function Qm({summary:e}){const t=p.useRef(e.severity),[n,o]=p.useState(0);p.useEffect(()=>{t.current!==e.severity&&(t.current=e.severity,o(a=>a+1))},[e.severity]);const r=Sl(bl());return i.jsx(Jm,{$pulse:n,children:i.jsx(Se,{text:r,focusable:!0,children:i.jsx(eo,{tone:e.severity,size:"sm",children:e.label})})})}const Jm=k.span`
  display: inline-flex;
  ${({$pulse:e})=>e>0&&O`
      @media (prefers-reduced-motion: no-preference) {
        animation: ${e%2===0?"panel-status-pulse":"panel-status-pulse-b"}
          var(--duration-slow) var(--ease-emphasis);
      }
    `}
  @keyframes panel-status-pulse-b {
    0% {
      transform: scale(1);
    }
    35% {
      transform: scale(1.14);
    }
    100% {
      transform: scale(1);
    }
  }
  @keyframes panel-status-pulse {
    0% {
      transform: scale(1);
    }
    35% {
      transform: scale(1.14);
    }
    100% {
      transform: scale(1);
    }
  }
`,Pl=k.div`
  flex-shrink: 0;
  border-top: var(--border-width-hairline) solid var(--color-border-subtle);
  padding: var(--inset-panel-footer);
  background: var(--color-surface-panel);
`,ev=k.div`
  position: sticky;
  /* Reach the scroller's true top edge, cancelling the body's own top inset. */
  top: calc(-1 * var(--inset-panel-top));
  z-index: 2;
  /* Cancel the body's inset so the unit spans the full panel width. */
  margin: calc(-1 * var(--inset-panel-top)) calc(-1 * var(--panel-body-gutter))
    0;
  display: flex;
  flex-direction: column;
  /* Never shrink, or a short tile crushes the band and the title. */
  flex-shrink: 0;
  /* Opaque: the scroll glow only masks the first strip of the header, so rows scrolled under a taller title would show through. */
  background: var(--color-surface-panel);

  /* The band is this unit's own first row, so the rail frame does not pull up into container padding. */
  & > [data-panel-rail-frame] {
    margin-top: 0;
    /* The unit's backing is the opaque surface and the glow sits on it, so the band shows the glow with the rail drawn over it. */
    background: transparent;
  }

  /* A tiny tile's centred content is pulled up into the rail band's strip and cannot scroll under it, so an opaque backing would only clip the figure's top. */
  &:has(+ [data-panel-fit-body] [data-panel-fit-shifted]) {
    background: transparent;
  }

  /* The top glow is the first background layer while the body is scrolled, over the opaque surface and under the rail and header; capped at the unit's height so a short unit never masks rows below it. */
  &[data-panel-glow-top] {
    background:
      linear-gradient(
          to bottom,
          color-mix(
            in srgb,
            color-mix(in srgb, var(--color-surface-panel), white 20%) 55%,
            transparent
          ),
          transparent 40%
        )
        top / 100% min(44px, 100%) no-repeat,
      linear-gradient(
          to bottom,
          var(--color-surface-panel) 0%,
          var(--color-surface-panel) 27%,
          transparent 50%
        )
        top / 100% min(44px, 100%) no-repeat,
      var(--color-surface-panel);
  }

  /* Rows scrolling under the header fade out at its lower edge, where the eye meets them, instead of being cut off hard. */
  &[data-panel-glow-top]::after {
    content: "";
    position: absolute;
    left: 0;
    right: 0;
    top: 100%;
    height: 20px;
    pointer-events: none;
    background: linear-gradient(
      to bottom,
      var(--color-surface-panel),
      transparent
    );
  }
`;function tv({children:e}){const t=p.useContext(ko),n=wo(t?.scroller??null,Ur,Xr,Wr);return i.jsx(ev,{"data-panel-sticky-top":"","data-panel-glow-top":n.top?"":void 0,children:e})}function nv({render:e}){const{ref:t,size:n}=mo({w:0,h:0});return i.jsx(ov,{ref:t,"data-panel-trend":"",children:n.w>0&&n.h>0&&e(n)})}const ov=k.div`
  flex: 0 0 var(--size-panel-trend);
  height: var(--size-panel-trend);
  min-width: 0;
  overflow: hidden;
`,rv=k.div`
  flex: 1 1 100%;
  min-width: 0;
`,av=k(jl)`
  /* The rail band above is this header's top inset. */
  padding-top: 0;
  /* The one header that reads over scrolled content gets a title a notch brighter than the dim chrome token. */
  & h3 {
    color: color-mix(
      in srgb,
      var(--color-text-dim),
      var(--color-text-primary) 45%
    );
  }
`,sv=k.div`
  position: absolute;
  top: var(--inset-tiny);
  left: var(--inset-tiny);
  right: var(--inset-tiny);
  /* Above the panel's own content (PanelGlow, trend, footer), local sibling ordering inside this panel's own stacking context. Not app-global chrome, so no named z rung. */
  z-index: 3;
  display: flex;
  align-items: flex-start;
  gap: var(--gap-panel-aside);
  pointer-events: none;
`,iv=k(ut)`
  margin: 0;
  ${Br}
  font-size: var(--font-size-caption);
  line-height: var(--line-height-flush);
  max-width: 100%;
  text-overflow: ellipsis;
  ${ro}:hover &,
  ${ro}:focus & {
    position: static;
    width: auto;
    height: auto;
    clip: auto;
    background: var(--color-surface-raised);
    border: var(--border-width-hairline) solid var(--color-border-strong);
    border-radius: var(--radius-pill);
    padding: var(--inset-chip);
  }
`;function so(e){return e.held===void 0?e.label:`${e.label}: ${gr(e.held)}`}function lv(e){let t=null;for(const n of e){const o=to(n),{tone:r}=o;r===void 0||r==="neutral"||(t===null||wa(r)>wa(t.severity))&&(t={severity:r,label:so(o)})}return t}function ss({badges:e}){return i.jsx(i.Fragment,{children:e.map(t=>i.jsx(cv,{entry:t},t.id))})}function cv({entry:e}){const t=to(e),{tone:n}=t;return pr(n===void 0||n==="neutral"?null:{id:e.id,severity:n,label:so(t)}),null}function dv({summary:e,announcement:t}){return i.jsxs(i.Fragment,{children:[i.jsx(Se,{text:e.label,focusable:!0,children:i.jsx(uv,{children:i.jsx(sr,{severity:e.severity})})}),i.jsx(kt,{visuallyHidden:!0,assertive:!0,children:t})]})}const uv=k.span`
  display: inline-flex;
  align-items: center;
  padding: var(--inset-chip);
`,hv=k.div`
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: var(--gap-panel-aside);
  pointer-events: auto;
`;function fv(e){return e.hoverTitle?i.jsx(pv,{...e}):i.jsx(Ol,{...e,hoverTitleId:void 0})}function pv(e){const t=p.useId();return i.jsx(Ol,{...e,hoverTitleId:t})}function Ol({panelTitle:e,compactTitle:t,panelAside:n,panelBadges:o,panelStatus:r,panelToolbar:a,panelFilter:s,panelFooter:l,panelTrend:c,inactive:d,fitToSize:u,hoverTitle:h,hoverTitleId:g,panelSidebar:m,sidebarSide:v,sidebarSize:x,sidebarPlacement:y,sections:M,sectionMinWidth:b=Im,children:S,...A}){const C=am(),R=ba("actions"),T=ba("sections"),w=Zm(o,C),P=w.map(to).filter(V=>V.tone===void 0||V.tone==="neutral").map(V=>so(V)).join("\0"),D=p.useMemo(()=>P===""?[]:P.split("\0"),[P]),E=w.length===0?null:w.map(V=>{const oe=to(V),{label:ce,tone:Ke,title:Ze}=oe;return i.jsx(Se,{text:Ze,focusable:!0,children:i.jsx(eo,{tone:Ke,held:oe.held,report:Ke===void 0||Ke==="neutral"?void 0:{id:V.id,label:so(oe)},children:ce})},V.id)}),L=s===void 0?a:i.jsxs(i.Fragment,{children:[a,i.jsx(rv,{children:dl(s)})]}),F=r??null,Y=F!==null&&F!=="none"&&F!=="live"?F:null;pr(Y?{id:"stream",severity:To(Y),label:ya(Y)??""}:null);const te=um(),pe=te!==null&&w.some(V=>V.id===te.id),Z=Y===null?null:ya(Y),he=pe?null:te!==null?i.jsx(Qm,{summary:te}):Y===null||Z===null?null:i.jsx(Se,{text:`Telemetry stream: ${Z}`,focusable:!0,children:i.jsx(eo,{tone:To(Y),size:"sm",children:Z})}),re=te?.label??Z,we=re===null||re===""?"":typeof e=="string"?`${e}: ${re}`:`Status: ${re}`,q=n===void 0&&he===null&&E===null&&!R?void 0:i.jsx(Rm,{controls:n===void 0&&!R?null:i.jsxs(i.Fragment,{children:[n,R&&i.jsx(an,{segment:"actions",props:cn})]}),readouts:E===null&&he===null?null:i.jsxs(i.Fragment,{children:[E,he]})}),le=te??lv(w)??(Y===null||Z===null?null:{severity:To(Y),label:Z}),_e=le?.severity!=="nogo"?void 0:typeof e=="string"?`${e}: ${le.label}`:`Status: ${le.label}`,be=n===void 0&&le===null&&!R?w.length===0?void 0:i.jsx(ss,{badges:w}):i.jsxs(i.Fragment,{children:[n,R&&i.jsx(an,{segment:"actions",props:cn}),i.jsx(ss,{badges:w}),le!==null&&i.jsx(dv,{summary:le,announcement:_e})]}),_=d!==void 0,X=_?[]:p.Children.toArray(M),ee=X.length>0,ge=S===void 0&&!T&&!u&&X.length===1&&gv(X[0]),ae=[];for(const V of X){const oe=!u&&p.isValidElement(V)&&V.props.fill===!0,ce=ae.at(-1);!oe&&ce!==void 0&&!ce.fill?ce.nodes.push(V):ae.push({fill:oe,nodes:[V]})}ee&&!ae.some(V=>!V.fill)&&ae.push({fill:!1,nodes:[]});const Ve=ae.reduce((V,oe,ce)=>oe.fill?V:ce,-1),ze=V=>Math.max(1,V.filter(oe=>!(p.isValidElement(oe)&&oe.props.full===!0)).length),je=[];for(const V of ae){const oe=je.length;if(V.fill){je.push(V.nodes[0]);continue}je.push(i.jsxs(Cl,{$min:b,$columns:ze(V.nodes),children:[V.nodes,oe===Ve&&!u&&i.jsx(an,{segment:"sections",props:cn})]},`sections-${oe}`))}const He=_?i.jsx(dd,{reason:d}):ee?i.jsxs(i.Fragment,{children:[S,je,u&&T&&i.jsx(Pm,{"data-fit-extra":"",children:i.jsx(an,{segment:"sections",props:cn})})]}):S,Pe=i.jsxs(Tl,{fitToSize:u,loneFrame:ge,hoverTitle:h,children:[i.jsxs(tv,{children:[i.jsx(vl,{tiny:h}),!h&&i.jsx(Ml.Provider,{value:D,children:i.jsx(av,{title:e,compactTitle:t,aside:q,toolbar:L})})]}),u?i.jsx(Om,{hoverTitle:h,children:He}):He,!ee&&!_&&i.jsx(an,{segment:"sections",props:cn})]});return i.jsx(km,{children:i.jsxs(ro,{$railTravels:!0,$hoverTitle:h,...h?{tabIndex:0,role:"group","aria-labelledby":g,"data-tiny-panel":""}:{},...A,children:[i.jsx(Il,{railBandAbove:!0,children:m===void 0||_?Pe:i.jsxs(Ym,{side:v,size:x,placement:y,railBand:!0,children:[Pe,i.jsx(Ll,{children:m})]})}),!_&&c!==void 0&&i.jsx(nv,{render:c}),!_&&l!==void 0&&i.jsx(Pl,{children:l}),h&&i.jsxs(sv,{"data-panel-hover-title":"",children:[i.jsx(iv,{as:"h3",id:g,children:e}),be!==void 0&&i.jsx(hv,{children:be})]}),i.jsx(kt,{visuallyHidden:!0,children:h&&_e!==void 0?"":we})]})})}function gv(e){if(!p.isValidElement(e)||e.type!==Js||e.props.fill!==!0)return!1;let t=e.props.children;for(;;){const n=p.Children.toArray(t).filter(r=>!(p.isValidElement(r)&&r.type===I0));if(n.length!==1)return!1;const[o]=n;if(!p.isValidElement(o))return!1;if(o.type===w0)return!0;if(o.type!==p.Fragment&&typeof o.type!="string")return!1;t=o.props.children}}const zw=Object.assign(fv,{Context:kl,Delay:vl,Container:ro,Header:jl,Toolbar:El,Footer:Pl,Title:_l,Glow:Il,Body:Tl,Section:Js,Sidebar:Ll}),mv={center:"center",start:"start",baseline:"baseline",stretch:"stretch"};function Bw({cols:e,minColWidth:t,fit:n=!1,gap:o="related-dense",rowGap:r,align:a="center",squares:s=!1,squareHeadingPx:l=0,squareHeadingMinPx:c,minRowHeight:d,children:u,...h}){const{justify:g="stretch",doubleSquareIndex:m,...v}=h;if(s){const y=p.Children.toArray(u).length,M=t??"120px",b=m!==void 0&&m<y?m:void 0,S=i.jsx(jv,{$count:y,$min:M,$headingPx:l,$gap:Ht[o],$rowMin:d,$double:b!==void 0,children:i.jsx(Ev,{$count:y,$min:M,$headingPx:l,$gap:Ht[o],$rowMin:d,$headingMin:c,$double:b,"data-grid-squares":"",children:u})});return i.jsx(Mv,{$rowMin:d,...v,children:d===void 0?S:i.jsx(Sv,{children:S})})}const x=e===Fl?_v:zl;return i.jsx(x,{$cols:e,$minColWidth:t,$fit:n,$gap:o,$rowGap:r,$align:a,$justify:g,...v,children:u})}const Fl="auto 1fr",Nl=8,vv=O`
  min-width: 0;

  &[data-grid-stacked] {
    grid-template-columns: minmax(0, 1fr);
    /* Half the panel's right gutter, which a long label needs more than the margin does. */
    margin-right: calc(-0.5 * var(--gutter-panel));

    & > * {
      min-width: 0;
      overflow-wrap: break-word;
    }
  }

  /* Stacking is decided from the columns' content, so side by side they keep its full width in a narrow panel too. */
  &&&:not([data-grid-stacked]) > * {
    min-width: auto;
    overflow-x: visible;
  }

  /* Stacked in a narrow panel, a word too long for the tile is shortened rather than split. */
  ${bn} {
    &[data-grid-stacked] > * {
      overflow-wrap: normal;
    }
  }

  & [data-grid-whole] {
    white-space: nowrap;
  }

  &[data-grid-stacked] [data-grid-whole] {
    display: inline-block;
    white-space: normal;
  }

  /* A tile narrower than one figure breaks inside it. */
  @container (width < 5rem) {
    &[data-grid-stacked] [data-grid-whole] * {
      white-space: normal;
    }
  }

  /*
   * The border counts once towards the width the columns need and once against
   * the room they have, so half the gutter allowance takes all of it back.
   */
  &[data-grid-clipped] {
    border-right: ${Nl/2}px solid transparent;
  }

  &&&[data-grid-clipped][data-grid-stacked] {
    border-right: 0;
    margin-right: 0;

    & > * {
      overflow-wrap: anywhere;
    }
  }
`,_n=new Map,Gr=new WeakMap,io=new WeakMap,xv=64;function Dl({needed:e,room:t}){return e>t+Nl}function bv(e,t,n){if(document.fonts?.status==="loading")return;const o=io.get(e)??new Map;o.size>=xv&&o.clear(),o.set(t,n),io.set(e,o)}function yv(e,t){_n.delete(e),Gr.set(e,t.room),e.toggleAttribute("data-grid-stacked",Dl(t))}function wv(){const e=[..._n].filter(([a])=>a.isConnected);_n.clear();const t=e.map(([a])=>a),n=t.map(a=>{a.removeAttribute("data-grid-stacked");const s=a.getAttribute("style");return a.style.flex="none",a.style.width="min-content",s}),o=t.map(a=>a.offsetWidth);t.forEach((a,s)=>{const l=n[s];l===null?a.removeAttribute("style"):a.setAttribute("style",l)});const r=t.map(a=>a.clientWidth);e.forEach(([a,s],l)=>{const c={needed:o[l],room:r[l]};Gr.set(a,c.room),bv(a,s,c),Dl(c)&&a.setAttribute("data-grid-stacked","")})}const kv=/\d(?=[^<>]*(?:<|$))/g,$v=/ (?:data-tooltip|title|aria-label|aria-description)="[^"]*"/g;function is(e){const t=e.innerHTML.replace($v,"");return`${e.className}
${t.replace(kv,"0")}`}function ls(e,t){_n.size===0&&queueMicrotask(wv),_n.set(e,t)}function _v(e){const t=p.useRef(null),n=p.useRef(void 0);return p.useLayoutEffect(()=>{const o=t.current;if(!o)return;const r=is(o);if(r===n.current)return;n.current=r;const a=io.get(o)?.get(r);a?yv(o,a):ls(o,r)}),p.useLayoutEffect(()=>{const o=t.current;if(!o||typeof ResizeObserver>"u")return;let r=0;const a=new ResizeObserver(()=>{cancelAnimationFrame(r),r=requestAnimationFrame(()=>{o.clientWidth!==Gr.get(o)&&(io.delete(o),ls(o,is(o)))})});return a.observe(o),()=>{cancelAnimationFrame(r),a.disconnect()}},[]),i.jsx(zl,{ref:t,...e})}const zl=k.div`
  display: grid;
  align-items: ${({$align:e})=>mv[e]};
  justify-items: ${({$justify:e})=>e};
  gap: ${({$gap:e,$rowGap:t})=>t?`${Ht[t]} ${Ht[e]}`:Ht[e]};
  grid-template-columns: ${({$cols:e,$minColWidth:t,$fit:n})=>e||(t?`repeat(${n?"auto-fit":"auto-fill"}, minmax(min(${t}, 100%), 1fr))`:"1fr")};
  ${({$cols:e})=>e===Fl?vv:""}
`,Mv=k.div`
  container: grid-squares-width / inline-size;
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  flex-direction: column;
  ${({$rowMin:e})=>e&&`
  flex-basis: 0;
  min-height: ${e};
`}
`,Sv=k(Hr)`
  & > [data-scroll-area-inner] {
    display: flex;
    flex-direction: column;
  }
`,jv=k.div`
  container: grid-squares / size;
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  ${({$count:e,$min:t,$headingPx:n,$gap:o,$rowMin:r,$double:a})=>F0(e,t,n,o,r,a)}
`,Ev=k.div`
  --cols: 1;
  --rows: ${({$count:e})=>e};
  display: grid;
  flex: 1 1 0;
  min-height: 0;
  grid-template-columns: repeat(var(--cols), minmax(0, 1fr));
  grid-template-rows: repeat(var(--rows), minmax(0, 1fr));
  gap: ${({$gap:e})=>e};
  ${({$count:e,$min:t,$headingPx:n,$rowMin:o,$double:r})=>N0(e,t,n,o,r)}
  /*
   * The counts change with the size, several times over within one layout, and
   * an inherited property that changes restyles everything under it. They stop
   * at the cells, so a change of size leaves what is drawn in them alone.
   */
  & > * {
    container-type: size;
    min-width: 0;
    min-height: 0;
    --cell: initial;
    --cols: initial;
    --rows: initial;
  }
  ${({$headingPx:e,$headingMin:t,$double:n,$count:o,$min:r})=>D0(e,t,n===void 0?void 0:{index:n,count:o,min:r})}
`,Av={telemetry:{bg:"var(--color-go-status)",fg:"var(--color-accent-fg)",border:"var(--color-go-status)"},control:{bg:"var(--color-tag-dark-brown-bg)",fg:"var(--color-tag-yellow-fg)",border:"var(--color-tag-dark-brown-border)"},system:{bg:"var(--color-tag-blue-bg)",fg:"var(--color-tag-blue-fg)",border:"var(--color-tag-blue-border)"},kos:{bg:"var(--color-tag-purple-bg)",fg:"var(--color-tag-purple-fg)",border:"var(--color-tag-blue-border)"}},Rv={bg:"var(--color-surface-panel)",fg:"var(--color-text-dim)",border:"var(--color-border-subtle)"};function Tv(e){return Av[e]??Rv}function Hw({label:e,symbol:t,name:n=!1,...o}){const r=Tv(e);return i.jsxs(Cv,{$bg:r.bg,$fg:r.fg,$border:r.border,$symbol:t!==void 0,$name:n,...o,children:[t!==void 0&&i.jsx(Lv,{$name:n,"aria-hidden":"true",children:i.jsx(Iv,{children:t})}),t!==void 0?i.jsx(Pv,{$name:n,children:e}):e]})}const Cv=k.span`
  display: ${({$symbol:e})=>e?"inline-flex":"inline-block"};
  ${({$symbol:e,$name:t})=>e?O`padding: 0;`:t?O`padding: 0 var(--gap-glyph);`:O`padding: var(--inset-chip);`}
  border-radius: var(--radius-regular);
  ${({$symbol:e})=>e&&"overflow: hidden;"}
  ${({$name:e})=>e?O`
          font-size: var(--font-size-compact);
        `:O`
          font-size: var(--font-size-caption);
          font-weight: var(--font-weight-semibold);
          letter-spacing: calc(0.08em * var(--tracking-scale));
          text-transform: uppercase;
        `}

  ${({$bg:e,$fg:t,$border:n})=>O`
    background: ${e};
    color: ${t};
    border: var(--border-width-hairline) solid ${n};
  `}
`,Lv=k.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  ${({$name:e})=>e?O`padding: 0 var(--gap-glyph);`:O`padding: var(--inset-chip);`}
  background: currentColor;
`,Iv=k.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1.3em;
  font-weight: 800;
  line-height: var(--line-height-flush);
  color: var(--color-surface-panel);
`,Pv=k.span`
  ${({$name:e})=>e?O`padding: 0 var(--gap-glyph) 0 var(--gap-glyph-tray);`:O`padding: var(--inset-chip);`}
`,Bl=p.createContext(void 0);function Ww({marks:e,children:t}){return i.jsx(Bl.Provider,{value:e,children:t})}function Ov(){return p.useContext(Bl)}const Hl=.89,Yr=.45;function Wl({kind:e,x:t,y:n,scale:o=1,ghost:r=!1}){const a=ue[e],s=a.canvasRadius*o,l={fill:a.color,opacity:r?Yr:void 0,"data-reckoning-mark":e,"aria-hidden":!0};if(e==="held"){const d=s*Hl;return i.jsx("rect",{x:t-d,y:n-d,width:2*d,height:2*d,...l})}const c=`${t},${n-s} ${t+s},${n+s*.8} ${t-s},${n+s*.8}`;return i.jsx("polygon",{points:c,...l})}function Ul(e,t,n){return getComputedStyle(e).getPropertyValue(t).trim()||n}function cs(e,t,n,o,r,{ghost:a=!1,scale:s=1}={}){const l=ue[n],c=l.canvasRadius*s;if(t.save(),t.globalAlpha=a?Yr:1,t.fillStyle=Ul(e,l.cssVar,l.fallback),t.beginPath(),n==="held"){const d=c*Hl;t.rect(o-d,r-d,2*d,2*d)}else t.moveTo(o,r-c),t.lineTo(o+c,r+c*.8),t.lineTo(o-c,r+c*.8),t.closePath();t.fill(),t.restore()}function Uw(e,t,{held:n,modelled:o},r={}){n!==void 0&&o!==void 0&&(t.save(),t.globalAlpha=Yr,t.strokeStyle=Ul(e,ue.modelled.cssVar,ue.modelled.fallback),t.lineWidth=1,t.setLineDash([2,3]),t.beginPath(),t.moveTo(n.x,n.y),t.lineTo(o.x,o.y),t.stroke(),t.restore()),n!==void 0&&cs(e,t,"held",n.x,n.y,{...r,ghost:o!==void 0}),o!==void 0&&cs(e,t,"modelled",o.x,o.y,r)}const lo=14,Ye=4,Ge=6,Fv=6,ds=12,Oe=6,vn=8,On=4.5,ir=4,Nv=12,Dv=190,zv=80;function pn(e,t){return t<1?"":e.length<=t?e:`${e.slice(0,Math.max(1,t-1))}…`}function Bv(e,t,n,o){const r=o??e,a=r.x1-r.x0,s=e.y1-e.y0,l=a>=Dv&&s>=zv,c=l||o!==void 0,d=l||o?n:n.filter(R=>!R.detail),u=a-Oe*2-Ye*2-vn-ir,h=o!==void 0,g=Math.floor(u/Ge),m=R=>pn(R.value??Vo,g-(R.currency?R.currency.length+2:0)),v=R=>{const T=R.value??Vo;if(h)return pn(R.label,g);if(l)return`${R.label} ${T}`;const w=Math.floor((u-T.length*Ge)/Ge)-1-(R.modelled?2:0),P=pn(R.label,Math.min(w,Nv));if(P!=="")return`${P} ${T}`;const D=Math.floor(u/Ge)-(R.modelled?2:0);return pn(T,D)},x=R=>(l||h)&&R.currency?R.currency:"",y=R=>x(R)?Fv+x(R).length*Ge+(R.modelled?ds:0):R.modelled?ds:0,M=l?0:vn+ir,b=Math.floor((a-Oe*2-Ye*2)/Ge),S=Math.max(...d.map(R=>h?M+Math.max(v(R).length*Ge,m(R).length*Ge+y(R)):M+v(R).length*Ge+y(R)),c?Math.min(t.length,b)*Ge:0),A=c?1:0,C=(d.length*(h?2:1)+A)*lo+Ye*2;return{full:l,named:c,headingChars:b,stacked:h,rows:d,text:v,valueText:m,currencyText:x,cardW:h?a:Math.min(S+Ye*2,a-Oe*2),cardH:C,headRows:A,fits:C<=s-Oe*2}}function Hv(e,t,n,o,r){const a=(s,l)=>s>=t&&s<=t+o&&l>=n&&l<=n+r;for(let s=1;s<e.cx.length;s++){const[l,c,d,u]=[e.cx[s-1],e.cy[s-1],e.cx[s],e.cy[s]];if(![l,c,d,u].every(Number.isFinite))continue;const h=Math.max(1,Math.ceil(Math.hypot(d-l,u-c)/lo));for(let g=0;g<=h;g++)if(a(l+(d-l)*g/h,c+(u-c)*g/h))return!0}return!1}function qr({x:e,plot:t,heading:n,rows:o,column:r,avoid:a=[],traces:s=[]}){const l=Bv(t,n,o,r),{rows:c,cardW:d,cardH:u,fits:h}=l,g=t.y0+Oe,m=c.flatMap(w=>w.y===void 0||w.y===null?[]:[w.y]),v=(w,P)=>m.every(D=>e+On<w||e-On>w+d||D+On<P||D-On>P+u),x=t.x1-e-Oe,y=x>=d||x>=e-t.x0,M=w=>Math.max(t.x0+Oe,Math.min(t.x1-Oe-d,w)),b=y?[e+Oe,e-Oe-d]:[e-Oe-d,e+Oe],S=[g,t.y1-Oe-u].flatMap(w=>b.map(P=>({cardX:M(P),cardY:w}))),A=(w,P)=>s.every(D=>!Hv(D,w,P,d,u)),C=(w,P)=>a.every(D=>w+d<D.x0||w>D.x1||P+u<D.y0||P>D.y1),R=S.find(w=>v(w.cardX,w.cardY)&&A(w.cardX,w.cardY)&&C(w.cardX,w.cardY))??S.find(w=>v(w.cardX,w.cardY)&&C(w.cardX,w.cardY))??S.find(w=>v(w.cardX,w.cardY)&&A(w.cardX,w.cardY))??S.find(w=>v(w.cardX,w.cardY)),T=h?r?{cardX:r.x0,cardY:r.y0+Oe}:R:void 0;return{layout:l,place:T}}function Xw(e){return qr(e).place!==void 0}function Wv(e){const{layout:t,place:n}=qr(e);if(n!==void 0)return{x0:n.cardX,y0:n.cardY,x1:n.cardX+t.cardW,y1:n.cardY+t.cardH}}function Uv({x:e,plot:t,heading:n,rows:o,column:r,avoid:a,traces:s}){const{layout:l,place:c}=qr({x:e,plot:t,heading:n,rows:o,column:r,avoid:a,traces:s}),{full:d,named:u,headingChars:h,stacked:g,rows:m,text:v,valueText:x,currencyText:y,cardW:M,cardH:b,headRows:S}=l,A=c!==void 0,C=c?.cardX??0,R=c?.cardY??0,T=w=>w+Ye+(d?0:vn+ir);return i.jsxs("g",{pointerEvents:"none","data-plot-crosshair":"",children:[i.jsx("line",{x1:e,y1:t.y0,x2:e,y2:t.y1,stroke:"var(--color-text-primary)",strokeWidth:1,opacity:.7}),m.map(w=>w.y===void 0||w.y===null?null:i.jsx("circle",{cx:e,cy:w.y,r:3.5,fill:w.color,stroke:"var(--color-text-primary)",strokeWidth:1},w.id)),A&&i.jsxs("g",{"data-plot-crosshair-card":"",children:[i.jsx("rect",{x:C,y:R,width:M,height:b,rx:3,fill:"var(--color-surface-panel)",stroke:"var(--color-border-strong)"}),u&&i.jsx("text",{x:C+Ye,y:R+Ye+10,fill:"var(--color-text-muted)",fontSize:10,children:pn(n,h)}),m.map((w,P)=>{const D=g?2:1,E=R+Ye+(P*D+S)*lo+10,L=E+(g?lo:0);return i.jsxs("g",{"data-plot-crosshair-row":w.id,children:[!d&&i.jsx("rect",{x:C+Ye,y:E-8,width:vn,height:vn,fill:w.color,"data-plot-crosshair-swatch":""}),i.jsx("text",{x:T(C),y:E,fill:w.value===null||g?"var(--color-text-faint)":w.color,fontSize:10,style:{whiteSpace:"pre"},children:v(w)}),g&&i.jsx("text",{x:T(C),y:L,fill:w.value===null?"var(--color-text-faint)":w.color,fontSize:10,style:{whiteSpace:"pre"},children:x(w)}),w.modelled&&i.jsx(Wl,{kind:"modelled",x:C+M-Ye-y(w).length*Ge-(y(w)?8:4),y:L-3}),y(w)&&i.jsx("text",{x:C+M-Ye,y:L,textAnchor:"end",fill:"var(--color-text-faint)",fontSize:10,children:y(w)})]},w.id)})]})]})}const us=720,Xv=110,Gv=200,hs=56,Yv=20,qv=112,Vv=260,Kv=.4,Zv=300;function Qv({width:e,height:t,contentWidth:n,legendHeight:o=0,cardHeight:r=0}){const a=Math.max(qv,Math.ceil(n));if((t>e||e<us)&&t>=Gv)return{placement:"below"};if(e<us||t<Xv||a>Math.min(Vv,e*Kv)||e-a<Zv)return{placement:"overlay"};const l=t>=hs+o+r;return!l&&t<hs+Yv+r?{placement:"overlay"}:{placement:"beside",columnWidth:a,legendBelow:!l}}const Jv={combination:"computed from several readings of the same moment","kepler-propagation":"propagated forward on two-body motion","linear-dead-reckoning":"carried forward at the last observed velocity","live-run":"flown forward from the latest readings with the controls as they are","powered-integration":"integrated forward through the burn","rate-integration":"integrated forward at the last observed rate"};function ex(e){return Jv[e]}const fs=4;function tx({clusters:e,plotY0:t,plotY1:n}){return i.jsx(i.Fragment,{children:e.map(o=>{const r=Math.min(o.from,o.lines[0]-fs),a=Math.max(o.to,o.lines[o.lines.length-1]+fs);return i.jsx(Se,{text:o.name,focusable:!0,children:i.jsxs("g",{role:"img","aria-label":o.name,"data-chart-mark":"",children:[i.jsx("title",{}),i.jsx("rect",{x:r,y:t,width:a-r,height:n-t,fill:"transparent"}),o.lines.map((s,l)=>i.jsx("line",{x1:s,y1:t,x2:s,y2:n,stroke:"var(--color-text-muted)",strokeWidth:1},l)),i.jsx("text",{x:o.from,y:n-4,fill:"var(--color-text-primary)",stroke:"var(--color-surface-panel)",strokeWidth:3,paintOrder:"stroke",fontSize:10,children:o.label})]})},o.id)})})}const Nt=4,Fn=3,lr=6;function nx(e,t){return e.x0<t.x1&&e.x1>t.x0&&e.y0<t.y1&&e.y1>t.y0}function ox(e,t){const n=(o,r)=>o>=t.x0&&o<=t.x1&&r>=t.y0&&r<=t.y1;if(e.cx.length===1)return Number.isFinite(e.cx[0])&&n(e.cx[0],e.cy[0]);for(let o=1;o<e.cx.length;o++){const[r,a,s,l]=[e.cx[o-1],e.cy[o-1],e.cx[o],e.cy[o]];if(![r,a,s,l].every(Number.isFinite))continue;const c=Math.max(1,Math.ceil(Math.hypot(s-r,l-a)/lr));for(let d=0;d<=c;d++)if(n(r+(s-r)*d/c,a+(l-a)*d/c))return!0}return!1}function rx({plot:e,card:t,traces:n,obstacles:o}){if(t.width<=0||t.height<=0||t.width>e.x1-e.x0-Nt*2||t.height>e.y1-e.y0-Nt*2)return;const r=e.x0+Nt,a=e.x1-Nt-t.width,s=e.y0+Nt,l=e.y1-Nt-t.height;return[{x:a,y:s},{x:r,y:l},{x:a,y:l},{x:r,y:s}].find(d=>{const u={x0:d.x-Fn,y0:d.y-Fn,x1:d.x+t.width+Fn,y1:d.y+t.height+Fn};return!n.some(h=>ox(h,u))&&!o.some(h=>nx(u,h))})}function ax(e){const t=[],n=[];let o=!0;for(let r=e.y0;r<=e.y1+lr;r+=lr){const a=Math.min(r,e.y1);t.push(o?e.x0:e.x1,o?e.x1:e.x0),n.push(a,a),o=!o}return{cx:t,cy:n}}const sx=6,cr=3;function ps(e,t){const n=e.map(c=>c.mark.label).join(", "),o=n.length*sx,r=e[0].px,a=e[e.length-1].px,s=r+cr,l=s+o<=t?s:a-cr-o;return{id:e.map(c=>c.mark.id).join(" "),lines:e.map(c=>c.px),label:n,name:e.map(c=>c.mark.name).join("; "),from:l,to:l+o}}function ix(e,t,n,o){const r=Math.min(...n),a=Math.max(...n),s=e.filter(c=>c.x>=r&&c.x<=a).map(c=>({mark:c,px:t(c.x)})).sort((c,d)=>c.px-d.px),l=[];for(const c of s){let d=[c],u=ps(d,o),h=l[l.length-1];for(;h&&u.from<h.cluster.to+cr;)l.pop(),d=[...h.run,...d],u=ps(d,o),h=l[l.length-1];l.push({run:d,cluster:u})}return l.map(c=>c.cluster)}function lx(e,t){return e?.includes(t)??!1}function gs(e,t){const{reckoned:n,spans:o}=e.data;return n?.some(r=>t>=r.from&&t<=r.to)?"modelled":o?.some(r=>t>=r.from&&t<=r.to&&r.status==="recorded")?"recorded":"measured"}function cx(e){const{x:t,y:n,y2:o}=e.data;let r=!0;for(let s=0;s<t.length;s++)if(!Number.isFinite(t[s])||s>0&&t[s]<t[s-1]){r=!1;break}if(r)return e;const a=t.map((s,l)=>l).filter(s=>Number.isFinite(t[s])).sort((s,l)=>t[s]-t[l]||s-l);return{...e,data:{x:a.map(s=>t[s]),y:a.map(s=>n[s]),...o?{y2:a.map(s=>o[s])}:{}}}}function dx(e,t,n){const o=e.data.x,r=e.data.y,a=Math.min(o.length,r.length);if(a===0||t<o[0]||t>o[a-1])return null;let s=0,l=a-1;for(;s<l;){const v=s+l>>1;o[v]<t?s=v+1:l=v}const c=s,d=Math.max(0,c-1);if(o[c]!==t&&c>0&&lx(e.data.breaks,c))return null;const u=t-o[d]<=o[c]-t?d:c;if(n!==void 0&&Math.abs(o[u]-t)>n)return null;const h=o[c]-o[d];if(e.readBetween&&h>0&&o[c]!==t){const v=r[d]+(r[c]-r[d])*(t-o[d])/h;return Number.isFinite(v)?{index:u,x:t,y:v,currency:gs(e,u)}:null}const g=r[u];if(!Number.isFinite(g))return null;const m=e.data.y2?.[u];return{index:u,x:o[u],y:g,...m!==void 0&&Number.isFinite(m)?{y2:m}:{},currency:gs(e,u)}}function ux(e){const t=new Set;for(const n of e)if(!((n.type??"line")==="band"&&!n.data.y2))for(const o of n.data.x)Number.isFinite(o)&&t.add(o);return[...t].sort((n,o)=>n-o)}function ms(e,t,n){if(e.length===0)return null;if(t===null)return e[e.length-1];let o=0,r=e.length-1;for(;o<r;){const s=o+r>>1;e[s]<t?o=s+1:r=s}let a=o+n;return e[o]!==t&&n>0&&(a-=1),e[Math.max(0,Math.min(e.length-1,a))]}function hx({x:e,y:t,size:n,color:o,text:r}){const a=n/2,s=`M 0 ${-a} L ${a} ${a*.8} L ${-a} ${a*.8} Z`,l=`M -0.9 ${-a*.42} H 0.9 V ${a*.2} H -0.9 Z`,c=`M -0.9 ${a*.4} H 0.9 V ${a*.64} H -0.9 Z`;return i.jsx(Se,{text:r,focusable:!0,children:i.jsxs("g",{role:"img","aria-label":r,"data-limit-crossing":"",transform:`translate(${e} ${t})`,children:[i.jsx("title",{}),i.jsx("circle",{r:12,fill:"transparent"}),i.jsx("path",{d:`${s} ${l} ${c}`,fillRule:"evenodd",fill:"var(--color-warn-mark)"}),i.jsx("path",{d:s,fill:"none",stroke:o,strokeWidth:1.5,strokeLinejoin:"round"})]})})}function Xl(e,t,n){return n==="above"?e>=t:e<=t}function fx({y:e,cx:t,cy:n,limit:o,limitY:r,bad:a,breaks:s=[],step:l=!1,minGapPx:c}){const d=(y,M,b)=>{if(!M)return{index:y,x:t[y],y:n[y],entered:!1};if(b===null)return{index:y,x:t[y],y:r,entered:!0};const S=n[y]-n[b],A=S===0?1:(r-n[b])/S;return{index:y,x:t[b]+(t[y]-t[b])*A,y:r,entered:!0}},u=new Set(s),h=[];let g=null,m=!1,v=!1,x=Number.NEGATIVE_INFINITY;for(let y=0;y<e.length;y++){if(!Number.isFinite(e[y])){g=null;continue}const M=Xl(e[y],o,a);if(M&&!v){const b=d(y,m,l||u.has(y)?null:g),S=h[h.length-1];S!==void 0&&b.x-x<c?S.spells++:h.push({...b,spells:1}),x=b.x}v=M,m=!0,g=y}return h}const px=1;function gx(e,t,n,o,r){const a=n.to;if(a<1||a>=e.length)return!1;const s=o(e[a-1]),l=o(e[a]),c=r(t[a-1]),d=r(t[a]);return l>s?n.t.some((u,h)=>{const g=o(u),m=c+(d-c)*(g-s)/(l-s);return Math.abs(r(n.v[h])-m)>px}):!1}function Do(e,t,n,o){const r=t-e;if(r===0){const a=(n+o)/2;return()=>a}return a=>n+(a-e)/r*(o-n)}function dr(e,t,n=5){if(e===t)return Array.from({length:n},()=>e);const r=(t-e)/(n-1),a=10**Math.floor(Math.log10(r)),l=([1,2,2.5,5,10].find(g=>g*a>=r)??10)*a,c=Math.ceil(e/l)*l,d=[];for(let g=0;d.length<n;g++){const m=c+g*l;if(m>t+l*.01)break;d.push(m)}if(d.length>=2)return d;const u=Math.floor(e/l)*l,h=Math.ceil(t/l)*l;return h>u?[u,h]:[u,u+l]}function Gl(e,t){const n=Math.floor(e/1e3);if(t>=36e5){const a=Math.floor(n/3600),s=Math.floor(n%3600/60),l=n%60;return`${a}:${String(s).padStart(2,"0")}:${String(l).padStart(2,"0")}`}const o=Math.floor(n/60),r=n%60;return`${o}:${String(r).padStart(2,"0")}`}function vs(e,t,n,o,r=[]){if(e.length===0)return"";const a=[];let s=!1;for(let l=0;l<e.length;l++){if(!$o(e[l],t[l])){s=!1;continue}const c=n(e[l]).toFixed(2),d=o(t[l]).toFixed(2),u=!s||r.includes(l);a.push(`${u?"M":"L"}${c},${d}`),s=!0,u&&Yl(e,t,l,r)&&a.push(`L${c},${d}`)}return a.join(" ")}function $o(e,t){return Number.isFinite(e)&&Number.isFinite(t)}function Yl(e,t,n,o){return n+1>=e.length||o.includes(n+1)||!$o(e[n+1],t[n+1])}function mx(e,t,n,o,r=[]){if(e.length===0)return"";const a=[];let s=null;for(let l=0;l<e.length;l++){if(!$o(e[l],t[l])){s=null;continue}const c=n(e[l]).toFixed(2),d=o(t[l]).toFixed(2);if(s===null||r.includes(l)){a.push(`M${c},${d}`),Yl(e,t,l,r)&&a.push(`L${c},${d}`),s=d;continue}a.push(`H${c}`),d!==s&&a.push(`V${d}`),s=d}return a.join(" ")}function vx(e,t,n,o,r,a=[],s=[],l=[]){if(e.length===0)return[];if(s.length===0&&l.length===0)return[{d:r(e,t,n,o,a)}];function c(x,y){const M=new Array(e.length);for(const b of x){const S=Math.min(e.length-1,b.to);for(let A=Math.max(0,b.from);A<=S;A++)M[A]=y(b)}return M}const d=c(s,x=>x.status),u=c(l,x=>x.basis),h=new Set(a),g=[];let m=0;const v=(x,y)=>{const M=x>0&&!h.has(x)?x-1:x,b=C=>C.slice(M,y+1),S=[];for(const C of a)C>M&&C<=y&&S.push(C-M);const A=r(b(e),b(t),n,o,S);A!==""&&g.push({status:d[x],basis:u[x],d:A})};for(let x=1;x<=e.length;x++)(x===e.length||d[x]!==d[m]||u[x]!==u[m])&&(v(m,x-1),m=x);return g}function Mn(e,t,n,o,r,a=[]){if(e.length===0)return"";const s=Math.min(e.length,t.length,n.length),l=[[]];for(let d=0;d<s;d++)a.includes(d)&&l[l.length-1].length>0&&l.push([]),$o(e[d],t[d])&&Number.isFinite(n[d])&&l[l.length-1].push(d);const c=[];for(const d of l)if(d.length!==0){d.forEach((u,h)=>{const g=o(e[u]).toFixed(2),m=r(n[u]).toFixed(2);c.push(`${h===0?"M":"L"}${g},${m}`)});for(let u=d.length-1;u>=0;u--){const h=d[u],g=o(e[h]).toFixed(2),m=r(t[h]).toFixed(2);c.push(`L${g},${m}`)}c.push("Z")}return c.join(" ")}function xx(e,t,n,o){const r=[];for(const a of t){const{bandLo:s,bandHi:l,bandKind:c}=a;if(!s||!l||c===void 0)continue;const d=[];for(let h=a.from;h<=a.to&&h<e.length;h++)d.push(e[h]);const u=Mn(d,s,l,n,o);u!==""&&r.push({d:u,kind:c})}return r}function bx(e,t,n){const o=[];for(const r of e){const{bandLo:a,bandHi:s,bandKind:l}=r;if(!a||!s||l===void 0)continue;const c=Mn([...r.t],[...a],[...s],t,n);c!==""&&o.push({d:c,kind:l})}return o}function yx(e,t,n,o){const r=[],a=t.filter(({to:l,swing:c})=>c&&l>=1&&l<e.length).sort((l,c)=>l.to-c.to);for(const{to:l,swing:c}of a){if(!c)continue;let d=r.at(-1);(!d||d.to!==l-1)&&(d={x:[],lo:[],hi:[],to:l},r.push(d)),d.x.push(e[l-1],e[l]),d.lo.push(c.lo,c.lo),d.hi.push(c.hi,c.hi),d.to=l}const s=[];for(const l of r){const c=Mn(l.x,l.lo,l.hi,n,o);c!==""&&s.push({d:c,kind:"bound"})}return s}function xs(e,t,n,o){if(e===t){const d=(n+o)/2;return()=>d}const r=e>0?e:1e-9,a=t>r?t:r*10,s=Math.log10(r),c=Math.log10(a)-s;if(c===0){const d=(n+o)/2;return()=>d}return d=>{const u=d>0?d:r;return n+(Math.log10(u)-s)/c*(o-n)}}function wx(e,t,n=5){if(!(e>0)||!(t>0)||t<=e)return dr(e,t,n);const o=Math.log10(e),r=Math.log10(t);if(r-o<1)return dr(e,t,n);const s=Math.ceil(o),l=Math.floor(r),c=Math.max(1,Math.ceil((l-s+1)/n)),d=[];for(let u=s;u<=l;u+=c)d.push(10**u);return d.length>0?d:[e,t]}const zo=.86,bs=[[0,-1.15],[1.05,.8],[-1.05,.8]],ys=.3,Ne={cssVar:"--color-accent-fg",color:"var(--color-accent-fg)",fallback:"rgb(0 255 136)",lost:{cssVar:"--color-nogo-mark",color:"var(--color-nogo-mark)",fallback:"rgb(255 77 77)"},squareHalf:zo,triangle:bs,outlineWidth:ys,keylineWidth:.2,reach:Math.max(Math.hypot(zo,zo),...bs.map(([e,t])=>Math.hypot(e,t)))+ys/2},kx={"aria-hidden":!0};function ql(e,t,n,o){const r=Ne.squareHalf;return(e==="modelled"?Ne.triangle:[[-r,-r],[r,-r],[r,r],[-r,r]]).map(([s,l])=>[t+s*o,n+l*o])}const Vl=[{ring:"light",color:"rgb(250 250 250)",widths:2},{ring:"dark",color:"rgb(5 5 5)",widths:1}];function Kl(e,t,n){const o=e==="current"?0:Ne.outlineWidth;return t*(o+2*n*Ne.keylineWidth)}function $x({x:e,y:t,r:n,state:o="current",keyline:r=!1}){const a=o==="current"?"":ql(o,0,0,n).map(([s,l])=>`${s},${l}`).join(" ");return i.jsxs("g",{"data-vessel-mark":o,transform:`translate(${e} ${t})`,...kx,children:[r&&Vl.map(({ring:s,color:l,widths:c})=>{const d={"data-vessel-keyline":s,fill:"none",stroke:l,strokeWidth:Kl(o,n,c),strokeLinejoin:"round"};return o==="current"?i.jsx("circle",{r:n,...d},s):i.jsx("polygon",{points:a,...d},s)}),o==="current"?i.jsx("circle",{r:n,fill:Ne.color}):i.jsx("polygon",{points:a,fill:o==="lost"?"none":ue[o].color,stroke:o==="lost"?Ne.lost.color:Ne.color,strokeWidth:n*Ne.outlineWidth,strokeLinejoin:"round"})]})}function Un(e,t,n){return getComputedStyle(e).getPropertyValue(t).trim()||n}function Zl(e,t,n,o,r){if(e.beginPath(),t==="current"){e.arc(n,o,r,0,Math.PI*2);return}ql(t,n,o,r).forEach(([a,s],l)=>{l===0?e.moveTo(a,s):e.lineTo(a,s)}),e.closePath()}function _x(e,t,n,o,r){e.save(),e.lineJoin="round";for(const{color:a,widths:s}of Vl)Zl(e,t,n,o,r),e.strokeStyle=a,e.lineWidth=Kl(t,r,s),e.stroke();e.restore()}function Mx(e,t,n,o,r,a=4,{keyline:s=!1}={}){s&&_x(t,n,o,r,a);const l=Un(e,Ne.cssVar,Ne.fallback);if(t.save(),Zl(t,n,o,r,a),n==="current")t.fillStyle=l,t.fill();else{if(n!=="lost"){const c=ue[n];t.fillStyle=Un(e,c.cssVar,c.fallback),t.fill()}t.strokeStyle=n==="lost"?Un(e,Ne.lost.cssVar,Ne.lost.fallback):l,t.lineWidth=a*Ne.outlineWidth,t.lineJoin="round",t.stroke()}t.restore()}function Gw(e,t,n,o=4,r={}){const{held:a,modelled:s}=n;a!==void 0&&s!==void 0&&(t.save(),t.globalAlpha=.45,t.strokeStyle=Un(e,ue.modelled.cssVar,ue.modelled.fallback),t.lineWidth=1,t.setLineDash([2,3]),t.beginPath(),t.moveTo(a.x,a.y),t.lineTo(s.x,s.y),t.stroke(),t.restore());for(const l of["lost","held","current","modelled"]){const c=n[l];c!==void 0&&Mx(e,t,l,c.x,c.y,o,r)}}const Yt=56;function Ql(e,t,n,o){const r=Math.max(0,Math.min(t-1,Math.floor(n))),a=Math.max(0,Math.min(t-1,Math.floor(o))),s=Math.min(t-1,r+1),l=Math.min(t-1,a+1),c=Math.max(0,Math.min(1,n-r)),d=Math.max(0,Math.min(1,o-a)),u=e[a*t+r]+(e[a*t+s]-e[a*t+r])*c,h=e[l*t+r]+(e[l*t+s]-e[l*t+r])*c;return u+(h-u)*d}const ws=400,Sx=16,jx=8,ks=.06,Ex=3.3,Ax=.6,Rx=60,Tx=40,$s=[6,12],_s=[48,96],Nn=2;function Bo(e,t,n){const o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)}function Ms(e,t){const n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)}function Ss(e,t){const n=t/e,o=e<=t?.07:.09,r=Ex**Math.exp(-((e-t)**2)/(2*o**2*t**2));return n**5*Math.exp(-1.25*n**4)*r}function Jl(e,t,n){if(!(e>0)||!(t>0)||!(n>0)||!Number.isFinite(e+t+n))return[];const o=Math.sqrt(n*2*Math.PI/ws),r=Ss(o,o),a=[];for(let s=-Nn;s<=Sx*Nn;s++){const l=ws/2**(s/Nn),c=l/e,d=Bo($s[0],$s[1],c)*(1-Bo(_s[0],_s[1],c))*(1-Bo(t,2*t,l));if(d<=.001)continue;const u=2*Math.PI/l,h=Math.sqrt(n*u),g=Math.sqrt(Math.min(1,Ss(h,o)/r)),m=(h>=o?ks:ks*g)/Math.sqrt(Nn),v=(Rx+(Ms(s,1)-.5)*2*Tx)*Math.PI/180;a.push({kx:u*Math.sin(v),ky:u*Math.cos(v),k:u,amplitude:m/u,omega:h,phase:Ms(s,2)*2*Math.PI,weight:d})}return a.slice(0,jx)}function Cx(e,t,n,o){let r=0;for(const a of e)r+=a.weight*a.amplitude*Math.cos(a.kx*t+a.ky*n-a.omega*o+a.phase);return r}const Xn=ec(-.25,.3,.92),Lx=2.6,Ix=ec(Xn[0],Xn[1],Xn[2]+1),Px=.8,Ox=3,Fx=.95,Nx=.35,Dx=235,zx=.5,Bx=.35;function ec(e,t,n){const o=Math.hypot(e,t,n);return[e/o,t/o,n/o]}function Hx(e,t,n,o){const{east0:r,north0:a,dx:s,dy:l,seconds:c,colour:d,waves:u,isSea:h}=o,[g,m,v]=Xn,[x,y,M]=Ix,b=u.length,S=new Float64Array(b*t),A=new Float64Array(b*t),C=new Float64Array(b*n),R=new Float64Array(b*n);for(let L=0;L<b;L++){const F=u[L];for(let Y=0;Y<t;Y++){const te=F.kx*(r+(Y+.5)*s);S[L*t+Y]=Math.cos(te),A[L*t+Y]=Math.sin(te)}for(let Y=0;Y<n;Y++){const te=F.ky*(a-(Y+.5)*l)-F.omega*c+F.phase;C[L*n+Y]=Math.cos(te),R[L*n+Y]=Math.sin(te)}}const T=new Float64Array(b),w=new Float64Array(b),P=u.map(L=>L.kx*L.weight*L.amplitude),D=u.map(L=>L.ky*L.weight*L.amplitude),E=u.map(L=>Ax*L.k*L.weight*L.amplitude);for(let L=0;L<n;L++)for(let F=0;F<t;F++){const Y=(L*t+F)*4;if(h&&!h(F,L)){e[Y+3]=0;continue}let te=0,pe=0,Z=1;for(let _=0;_<b;_++){const X=S[_*t+F],ee=A[_*t+F],ge=C[_*n+L],ae=R[_*n+L];T[_]=X*ge-ee*ae,w[_]=ee*ge+X*ae}for(let _=0;_<b;_++){const X=b>1?1+Px*T[(_+Ox)%b]:1;te-=P[_]*T[_]*X,pe-=D[_]*T[_]*X,Z-=E[_]*w[_]*X}const he=1/Math.sqrt(te*te+pe*pe+Z*Z),re=(te*g+pe*m+Z*v)*he-v,we=1+Lx*re;let q=0;const le=(te*x+pe*y+Z*M)*he;if(le>Fx){let _=le;for(let X=0;X<7;X++)_*=_;q=255*Nx*_}const _e=Math.max(0,we-1)*Bx,be=Math.min(1,we)*zx;e[Y]=d.r*be+(255-d.r*be)*_e+q,e[Y+1]=d.g*be+(255-d.g*be)*_e+q,e[Y+2]=d.b*be+(255-d.b*be)*_e+q,e[Y+3]=Dx}}function js(e){const t=n=>{const o=n/255;return o<=.04045?o/12.92:((o+.055)/1.055)**2.4};return .2126*t(e.r)+.7152*t(e.g)+.0722*t(e.b)}function Wx(e,t){const n=js(t),o=Math.max(e.r,e.g,e.b,1),r=c=>({r:Math.min(255,e.r*c),g:Math.min(255,e.g*c),b:Math.min(255,e.b*c)});let a=0,s=255/o;for(let c=0;c<32;c++){const d=(a+s)/2;js(r(d))<n?a=d:s=d}const l=r((a+s)/2);return{r:Math.round(l.r),g:Math.round(l.g),b:Math.round(l.b)}}const Ux=192,Xx=30,Gx="--color-info-mark",tc=.42;function Yx(e,t){const n=e.view==="plan",o=t.scaleX,r=t.scaleYPrimary,a=1/(o(1)-o(0)),s=1/(r(1)-r(0)),l=M=>(M-o(0))*a,c=M=>(M-r(0))*s,d=Math.min(o(e.bounds.x0),o(e.bounds.x1)),u=Math.max(o(e.bounds.x0),o(e.bounds.x1)),h=Math.min(r(e.bounds.y0),r(e.bounds.y1)),g=Math.max(r(e.bounds.y0),r(e.bounds.y1)),m=n?d:Math.max(t.plotX0,d),v=n?u:Math.min(t.plotX1,u),x=n?h:Math.max(t.plotY0,h),y=n?g:Math.min(t.plotY1,g);return n&&(u<t.plotX0||d>t.plotX1||g<t.plotY0||h>t.plotY1)||!(v-m>=1&&y-x>=1)||!Number.isFinite(a+s)?null:{left:m,top:x,width:v-m,height:y-x,x0:l(m),x1:l(v),y0:c(y),y1:c(x)}}function Es(e,t){if(!t)return null;e.fillStyle=t;const n=/^#([0-9a-f]{6})$/i.exec(String(e.fillStyle));if(!n)return null;const o=Number.parseInt(n[1],16);return{r:o>>16&255,g:o>>8&255,b:o&255}}function nc(e,t,n){const o=Es(t,getComputedStyle(e).getPropertyValue(Gx).trim());if(!o)return null;const r=n?Es(t,n):null;return r?Wx(r,o):o}function qx(e,t,n){const[o,r]=p.useState(null);return p.useLayoutEffect(()=>{const a=n&&e.current?document.createElement("canvas").getContext("2d"):null,s=a&&e.current&&nc(e.current,a,t);r(s?`rgb(${s.r}, ${s.g}, ${s.b})`:null)},[e,t,n]),o}function Vx(e,t,n,o,r,a){const s=Yt,l=(n.x1-n.x0)/s,c=(n.y1-n.y0)/s,d=t.sea,u=o.scaleYPrimary(t.bounds.y0)<o.scaleYPrimary(t.bounds.y1),h=d&&d.size>1&&d.heights.length>=d.size*d.size?(m,v)=>{const x=u?v:s-1-v;return Ql(d.heights,d.size,m/(s-1)*(d.size-1),x/(s-1)*(d.size-1))<0}:void 0,g=e.createImageData(s,s);Hx(g.data,s,s,{east0:t.origin.east+n.x0,north0:t.origin.north+n.y1,dx:l,dy:c,seconds:r,colour:a,waves:Jl(Math.max(l,c),n.x1-n.x0,t.gravity),isSea:h}),e.putImageData(g,0,0)}function Kx(e,t,n,o,r){const{width:a,height:s}=e.canvas,l=Zx(t,n,a),c=l.length>1?(l[l.length-1]-l[0])/(l.length-1):n.x1-n.x0,d=Jl(c,n.x1-n.x0,t.gravity),u=(t.bearingDeg??90)*Math.PI/180,h=v=>(v-n.x0)/(n.x1-n.x0)*a,g=v=>(n.y1-v)/(n.y1-n.y0)*s;e.clearRect(0,0,a,s),e.beginPath(),l.forEach((v,x)=>{const y=Cx(d,t.origin.east+v*Math.sin(u),t.origin.north+v*Math.cos(u),o);x===0?e.moveTo(h(v),g(y)):e.lineTo(h(v),g(y))});const m=`${r.r}, ${r.g}, ${r.b}`;e.strokeStyle=`rgba(${m}, 0.9)`,e.lineWidth=1,e.stroke(),e.lineTo(h(l[l.length-1]),s),e.lineTo(h(l[0]),s),e.closePath(),e.fillStyle=`rgba(${m}, ${tc})`,e.fill()}function Zx(e,t,n){const o=(e.samples??[]).filter(r=>r>t.x0&&r<t.x1);return e.samples&&e.samples.length>1?[t.x0,...o,t.x1]:Array.from({length:n+1},(r,a)=>t.x0+a/n*(t.x1-t.x0))}function Qx({layer:e,frame:t}){const n=Yx(e,t),o=p.useRef(null),r=p.useRef(null);r.current=n?{layer:e,at:n,frame:t}:null;const a=n?e.view==="plan"?Yt:Math.max(1,Math.min(Ux,Math.round(n.width))):0,s=n?e.view==="plan"?Yt:Math.max(1,Math.round(n.height*a/n.width)):0,l=e.tint;return p.useEffect(()=>{const c=o.current,d=c?.getContext("2d")??null;if(!c||!d||a===0||s===0)return;const u=nc(c,d,l);if(!u)return;const h=()=>{const b=r.current;if(!b)return;const S=Date.now()/1e3;b.layer.view==="plan"?Vx(d,b.layer,b.at,b.frame,S,u):Kx(d,b.layer,b.at,S,u)};if(h(),typeof window.matchMedia!="function"||window.matchMedia("(prefers-reduced-motion: reduce)").matches||typeof requestAnimationFrame!="function")return;let m=!0;const v=typeof IntersectionObserver=="function"?new IntersectionObserver(b=>{m=b.some(S=>S.isIntersecting)}):null;v?.observe(c);let x=Number.NEGATIVE_INFINITY,y=0;const M=b=>{y=requestAnimationFrame(M),!(!m||document.hidden||b-x<1e3/Xx)&&(x=b,h())};return y=requestAnimationFrame(M),()=>{cancelAnimationFrame(y),v?.disconnect()}},[a,s,l]),n?i.jsx("g",{"aria-hidden":"true","data-plot-layer":e.id,"data-plot-layer-kind":"water",children:i.jsx("foreignObject",{x:n.left,y:n.top,width:n.width,height:n.height,children:i.jsx("canvas",{ref:o,width:a,height:s,style:{display:"block",width:"100%",height:"100%",imageRendering:e.view==="plan"?"pixelated":"auto"}})})}):null}const Jx={faint:.45,normal:.85,bright:1},eb=1.5,tb=5,nb=.9,dn=7,Ut=6,ur=10,qt=9,dt=12,oc=6.2,Gn=4,ob=.65,rb=9,Sn=13,ab=6.7,sb=4,ib=.1,Xt={paintOrder:"stroke",strokeWidth:3,strokeLinejoin:"round"},Ho=5,lb=.5,cb=.5;function wt(e){return fe[e.tone??"neutral"]}function jn(e){return Fe[e.tone??"neutral"]}function et(e){return Jx[e.emphasis??"normal"]}function qe(e,t){return t.axis==="secondary"?e.scaleYSecondary:e.scaleYPrimary}function db(e){const t=e.axis==="secondary"?"secondary":"primary";switch(e.kind){case"series":return{xs:e.points.map(n=>n.x),ys:e.points.map(n=>n.y),axis:t};case"region":return{xs:[...e.boundary,...e.boundaryHigh??[]].map(n=>n.x),ys:[...e.boundary,...e.boundaryHigh??[]].map(n=>n.y),axis:t};case"rule":return e.along==="y"?{xs:[],ys:[e.value],axis:t}:{xs:[e.value],ys:[],axis:t};case"marker":case"annotation":return{xs:[e.at.x],ys:[e.at.y],axis:t};default:return{xs:[],ys:[],axis:t}}}const Wo=2;function ub(e,t){const n=e.x1-e.x0,o=e.y1-e.y0;let r=0,a=1;for(const[s,l]of[[-n,e.x0-t.x0],[n,t.x1-e.x0],[-o,e.y0-t.y0],[o,t.y1-e.y0]]){if(s===0&&l<0)return!1;s<0&&(r=Math.max(r,l/s)),s>0&&(a=Math.min(a,l/s))}return r<a}function hb(e,t){return e.flatMap(n=>{if(n.kind!=="series"||n.style==="scatter")return[];const o=qe(t,n),r=n.points.flatMap((a,s)=>{const l={x:t.scaleX(a.x),y:o(a.y)};return n.style==="step"&&s>0?[{x:l.x,y:o(n.points[s-1].y)},l]:[l]});return r.slice(1).map((a,s)=>({x0:r[s].x,y0:r[s].y,x1:a.x,y1:a.y}))})}const Vt=5.8,At=11,Uo=4;function fb(e,t){const n=t.text.length*Vt,{frame:o,edges:r}=t,a=o.plotX0+4+r.left*Sn,s=o.plotX1-4-r.right*Sn,l=t.anchorX+t.gap,c=t.anchorX-t.gap,d=l+n<=s,u=!d&&c-n<a,h=d||u?"start":"end",g=u?Math.max(a,Math.min(t.anchorX-n/2,s-n)):d?l:c,m=h==="start"?g:g-n,v=m+n,x=E=>e.some(L=>m<L.x1&&v>L.x0&&E-At<L.y1&&E+2>L.y0),y=E=>Math.min(Math.max(E,o.plotY0+At),o.plotY1-At),M=y(t.anchorY+3),b=E=>y(M+E*At),S=Math.ceil((o.plotY1-o.plotY0)/At),A=Array.from({length:S},(E,L)=>L+1),C=A.filter(E=>E<=Uo),R=A.filter(E=>E>Uo),T=[...u?[]:[0],...C,...C.map(E=>-E),...R,...R.map(E=>-E)],P=pb(e,t.lines??[],[{x:g,anchor:h},{x:l,anchor:"start"},{x:c,anchor:"end"},{x:s,anchor:"end"},{x:a,anchor:"start"}],n,T.map(b),{least:a,most:s})??{x:g,anchor:h,y:T.map(b).find(E=>!x(E))??b(-Uo)},D=P.anchor==="start"?P.x:P.x-n;return e.push({x0:D,x1:D+n,y0:P.y-At,y1:P.y+2}),P}function pb(e,t,n,o,r,{least:a,most:s}){if(t.length===0)return;const l=(c,d)=>{const u={x0:c-Wo,x1:c+o+Wo,y0:d-At,y1:d+Wo};return!e.some(h=>u.x0<h.x1&&u.x1>h.x0&&u.y0<h.y1&&u.y1>h.y0)&&!t.some(h=>ub(h,u))};for(const c of r)for(const d of n){const u=d.anchor==="start"?d.x:d.x-o;if(u>=a&&u+o<=s&&l(u,c))return{...d,y:c}}}function gb(e){return e.map((t,n)=>`${n===0?"M":"L"}${t.x.toFixed(2)},${t.y.toFixed(2)}`).join(" ")}function mb(e){if(e.length===0)return"";const t=[`M${e[0].x.toFixed(2)},${e[0].y.toFixed(2)}`];for(let n=1;n<e.length;n++)t.push(`H${e[n].x.toFixed(2)}`,`V${e[n].y.toFixed(2)}`);return t.join(" ")}function Vr(e,{scaleX:t}){return t(1)>=t(0)?e:e==="right"?"left":e==="left"?"right":e}function rc(e,t,n){if(e.length===0)return[];const o=e[0],r=e[e.length-1],a=[...e];if(t==="right"||t==="left"){const s=Vr(t,n)==="right"?n.plotX1:n.plotX0;a.push({x:s,y:r.y},{x:s,y:o.y})}else{const s=t==="above"?n.plotY0:n.plotY1;a.push({x:r.x,y:s},{x:o.x,y:s})}return a}function vb(e,t){const n=[];for(const o of e){if(o.kind==="relief"||o.kind==="water"){const s=qe(t,o),{x0:l,y0:c,x1:d,y1:u}=o.bounds;n.push([{x:t.scaleX(l),y:s(c)},{x:t.scaleX(d),y:s(c)},{x:t.scaleX(d),y:s(u)},{x:t.scaleX(l),y:s(u)}]);continue}if(o.kind!=="region"||o.hatched)continue;const r=qe(t,o),a=o.boundary.map(s=>({x:t.scaleX(s.x),y:r(s.y)}));if(!(a.length<2))if(o.side==="between"){if(!o.boundaryHigh)continue;n.push([...a,...o.boundaryHigh.map(s=>({x:t.scaleX(s.x),y:r(s.y)})).reverse()])}else n.push(rc(a,o.side,t))}return(o,r)=>n.some(a=>{let s=!1;for(let l=0,c=a.length-1;l<a.length;c=l++){const d=a[l],u=a[c];d.y>r!=u.y>r&&o<(u.x-d.x)*(r-d.y)/(u.y-d.y)+d.x&&(s=!s)}return s})}function xb({layer:e,frame:t}){if(e.stops.length===0)return null;const n=qe(t,e),o=e.along==="y"?t.plotY1-t.plotY0:t.plotX1-t.plotX0;if(o<=0)return null;const r=e.along==="y"?t.plotY0:t.plotX0,a=e.along==="y"?n:t.scaleX,s=e.maxOpacity??cb,l=e.tint??wt(e),c=e.blur!==void 0?Math.ceil(e.blur*3):0,d=`plot-field-${e.id}-${t.uid}`,u=`plot-field-blur-${e.id}-${t.uid}`,h=e.along==="y"?t.plotY1:t.plotX1,g=e.stops.map(m=>({offset:(a(m.at)-r)/o*100,intensity:Math.max(0,Math.min(1,m.intensity))})).sort((m,v)=>m.offset-v.offset);return i.jsxs(i.Fragment,{children:[i.jsxs("defs",{children:[i.jsx("linearGradient",{id:d,gradientUnits:"userSpaceOnUse",x1:t.plotX0,y1:t.plotY0,x2:e.along==="x"?h:t.plotX0,y2:e.along==="y"?h:t.plotY0,children:g.map((m,v)=>i.jsx("stop",{offset:`${m.offset.toFixed(2)}%`,stopColor:l,stopOpacity:s*m.intensity},v))}),e.blur!==void 0&&i.jsx("filter",{id:u,children:i.jsx("feGaussianBlur",{stdDeviation:e.blur})})]}),i.jsx("rect",{"data-plot-layer":e.id,"data-plot-layer-kind":"field",x:t.plotX0-c,y:t.plotY0-c,width:t.plotX1-t.plotX0+2*c,height:t.plotY1-t.plotY0+2*c,fill:`url(#${d})`,filter:e.blur!==void 0?`url(#${u})`:void 0})]})}const bb=6,Dt=[[0,[26,32,40]],[.35,[36,52,56]],[.6,[58,70,66]],[.8,[90,90,74]],[1,[132,130,116]]];function yb(e){const t=Math.max(0,Math.min(1,e));for(let n=1;n<Dt.length;n++)if(t<=Dt[n][0]){const[o,r]=Dt[n-1],[a,s]=Dt[n],l=a>o?(t-o)/(a-o):0;return[Math.round(r[0]+(s[0]-r[0])*l),Math.round(r[1]+(s[1]-r[1])*l),Math.round(r[2]+(s[2]-r[2])*l)]}return Dt[Dt.length-1][1]}const wb=[150,156,160],kb=[200,80,70],ac=4,sc=5,Yn=e=>e!==ac&&e!==sc;function $b(e,t){if(t===3)return wb;if(t!==1&&t!==2)return e;const n=.3*e[0]+.59*e[1]+.11*e[2],o=(a,s,l)=>a+(l-a)*s,r=e.map(a=>o(o(a,.5,n),.06,235));return t===1?r:r.map((a,s)=>o(a,.3,kb[s]))}function _b(e,t){const n=2*(t-1),o=(e%n+n)%n;return o<t?o:n-o}const ic="water";function Mb(e,t,n,o,r,a,s){const l=a*n+s;if(t[l]===ac)return"";if(t[l]===sc)return ic;const c=e[l],d=r?_b(c,o):c,[u,h,g]=$b(yb(d/(o-1)),t[l]),m=M=>Yn(t[M])?e[M]:c,v=s>0?m(l-1):c,x=a>0?m(l-n):c,y=v!==c||x!==c?.5:1;return`rgb(${Math.round(u*y)}, ${Math.round(h*y)}, ${Math.round(g*y)})`}function Sb(e,t){const{bounds:n}=e,o=qe(t,e),r=t.scaleX(n.x0),a=t.scaleX(n.x1),s=o(n.y0),l=o(n.y1),c=Math.abs(a-r)/Yt,d=Math.abs(l-s)/Yt;return!(c>0)||!(d>0)?null:{left:Math.min(r,a),top:Math.min(s,l),cellW:c,cellH:d,flipRows:s<l}}function jb(e,t){const{size:n,values:o}=e;if(!t||n<2||o.length<n*n)return null;const{left:r,top:a,cellW:s,cellH:l,flipRows:c}=t;let d=Number.POSITIVE_INFINITY,u=Number.NEGATIVE_INFINITY;for(let T=0;T<n*n;T++){const w=o[T];if(!Number.isFinite(w))return null;Yn(e.veil?.[T])&&(w<d&&(d=w),w>u&&(u=w))}const h=u-d,g=e.bandMetres!=null&&e.bandMetres>0?e.bandMetres:null,m=e.veil,v=Math.max(2,e.bands??bb),x=Yt,y=new Int16Array(x*x),M=new Uint8Array(x*x),b=m!=null&&m.length>=n*n,S=b&&!m.every(Yn),A=(T,w)=>[Math.floor(w),Math.ceil(w)].some(P=>[Math.floor(T),Math.ceil(T)].some(D=>!Yn(m?.[P*n+D])));for(let T=0;T<x;T++)for(let w=0;w<x;w++){const P=w/(x-1)*(n-1),D=T/(x-1)*(n-1);b&&(M[T*x+w]=m[Math.round(D)*n+Math.round(P)]??0);const E=S&&A(P,D)?o[Math.round(D)*n+Math.round(P)]:Ql(o,n,P,D);if(g!=null){y[T*x+w]=Math.floor(E/g);continue}const L=h>0?(E-d)/h:.5;y[T*x+w]=Math.max(0,Math.min(v-1,Math.floor(L*v)))}const C=[],R=[];for(let T=0;T<x;T++){const w=c?T:x-1-T;let P=0,D="";for(let E=0;E<=x;E++){const L=E<x?Mb(y,M,x,v,g!=null,T,E):"";if(E===0){D=L;continue}if(!(L===D&&E<x)){if(D!==""){const F=D===ic;(F?R:C).push(i.jsx("rect",{x:r+P*s,y:a+w*l,width:(E-P)*s+(E<x?.5:0),height:l+.5,fill:F?void 0:D},`${T}-${P}`))}P=E,D=L}}}return{ground:C,water:R}}function Eb({layer:e,frame:t}){const n=Sb(e,t),{values:o,size:r,veil:a,bandMetres:s,bands:l}=e,{left:c,top:d,cellW:u,cellH:h,flipRows:g}=n??{},m=p.useMemo(()=>jb(e,n),[o,r,a,s,l,c,d,u,h,g]),v=p.useRef(null),x=(m?.water.length??0)>0,y=qx(v,e.waterTint,x);return m?i.jsxs("g",{ref:v,"data-plot-layer":e.id,"data-plot-layer-kind":"relief",shapeRendering:"crispEdges",opacity:et(e),"aria-hidden":"true",children:[m.ground,x&&y&&i.jsx("g",{"data-open-water":"",fill:y,opacity:tc,children:m.water})]}):null}function lc(e,t){if(e.kind!=="region"||!e.label)return;const n=Vr(e.side,t);if(n!=="left"&&n!=="right")return;const o=qe(t,e),r=(t.plotY0+t.plotY1)/2,a=e.label.length*ab/2,[s,l]=[r-a,r+a],c=n==="left"?t.plotX0:t.plotX1,d=e.boundary.map(h=>({x:t.scaleX(h.x),y:o(h.y)}));return d.slice(1).some((h,g)=>{const m=d[g],v=Math.max(s,Math.min(m.y,h.y)),x=Math.min(l,Math.max(m.y,h.y));if(v>x)return!1;const y=b=>m.y===h.y?m.x:m.x+(h.x-m.x)*(b-m.y)/(h.y-m.y);return(m.y===h.y?[m.x,h.x]:[y(v),y(x)]).some(b=>Math.abs(b-c)<Sn+sb)})?void 0:n}function Ab({layer:e,frame:t}){const n=p.useId(),o=qe(t,e),r=h=>({x:t.scaleX(h.x),y:o(h.y)}),a=e.boundary.map(r);if(a.length<2)return null;const s=e.side==="between"?[...a,...(e.boundaryHigh??[]).map(r).reverse()]:rc(a,e.side,t);if(e.side==="between"&&!e.boundaryHigh)return null;const l=Vr(e.side,t),c=l==="right"?t.plotX1-4:l==="left"?t.plotX0+11:a[a.length-1].x,d=(t.plotY0+t.plotY1)/2,u=l!=="left"&&l!=="right"||lc(e,t)!==void 0;return i.jsxs(i.Fragment,{children:[e.hatched&&i.jsx("defs",{children:i.jsx("pattern",{id:n,width:Ho,height:Ho,patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)",children:i.jsx("line",{x1:0,y1:0,x2:0,y2:Ho,stroke:wt(e),strokeWidth:1,strokeOpacity:e.opacity??lb})})}),i.jsx("polygon",{"data-plot-layer":e.id,"data-plot-layer-kind":"region","data-hatched":e.hatched?"":void 0,points:s.map(h=>`${h.x.toFixed(2)},${h.y.toFixed(2)}`).join(" "),fill:e.hatched?`url(#${n})`:wt(e),fillOpacity:e.hatched?void 0:e.opacity??ib}),t.labels&&e.label&&u&&i.jsx("text",{x:c,y:d,transform:`rotate(-90 ${c} ${d})`,textAnchor:"middle",fontSize:rb,letterSpacing:"0.14em",fill:"var(--color-text-muted)",stroke:"var(--color-surface-raised)",...Xt,children:e.label})]})}function Rb({layer:e,frame:t}){const n=qe(t,e),o=e.points.map(a=>({x:t.scaleX(a.x),y:n(a.y)}));if(o.length===0)return null;const r=eb*(e.weight??1);if(e.style==="scatter"){const a=e.radius===void 0?r:Math.abs(t.scaleX(e.radius)-t.scaleX(0));return i.jsx("g",{"data-plot-layer":e.id,"data-plot-layer-kind":"series",fill:wt(e),opacity:et(e),children:o.map((s,l)=>i.jsx("circle",{cx:s.x,cy:s.y,r:a},l))})}return i.jsx("path",{"data-plot-layer":e.id,"data-plot-layer-kind":"series",d:e.style==="step"?mb(o):gb(o),fill:"none",stroke:wt(e),strokeOpacity:et(e),strokeWidth:r,strokeLinecap:"round",strokeLinejoin:"round",strokeDasharray:e.dashed?"5 3.5":void 0})}function Tb({layer:e,frame:t}){const n=qe(t,e),o=e.dashed??!0,r=wt(e),a=e.along==="y",s=a?n(e.value):t.scaleX(e.value),l=!a&&s+3+(e.label?.length??0)*Vt>t.plotX1,c=l?s-3:s+3;return i.jsxs(i.Fragment,{children:[i.jsx("line",{"data-plot-layer":e.id,"data-plot-layer-kind":"rule",x1:a?t.plotX0:s,x2:a?t.plotX1:s,y1:a?s:t.plotY0,y2:a?s:t.plotY1,stroke:r,strokeOpacity:et(e),strokeWidth:1,strokeDasharray:o?"4 3":void 0}),t.labels&&e.label&&i.jsx("text",{"data-rule-label":"",x:a?t.plotX1-4:c,y:a?s-3:t.plotY0+10,textAnchor:a||l?"end":"start",fill:jn(e),fontSize:qt,children:e.label})]})}function Cb({layer:e,frame:t,placed:n,edges:o,lines:r}){const a=qe(t,e),s=t.scaleX(e.at.x),l=a(e.at.y),c=e.across??"x",d=wt(e),u=t.labels&&e.label?fb(n,{anchorX:s,anchorY:l,gap:dn+3,text:e.label,frame:t,edges:o,lines:r}):null;return i.jsxs(i.Fragment,{children:[i.jsx("line",{"data-plot-layer":e.id,"data-plot-layer-kind":"annotation",x1:c==="x"?s-dn:s,x2:c==="x"?s+dn:s,y1:c==="x"?l:l-dn,y2:c==="x"?l:l+dn,stroke:d,strokeOpacity:et(e),strokeWidth:1.75,strokeLinecap:"round"}),u&&e.label&&i.jsx("text",{x:u.x,y:u.y,textAnchor:u.anchor,fontSize:qt,letterSpacing:"0.05em",fill:jn(e),fillOpacity:et(e),stroke:"var(--color-surface-raised)",...Xt,children:e.label})]})}function Lb({layer:e,frame:t}){const n=qe(t,e),o=t.scaleX(e.at.x),r=n(e.at.y)+(e.offsetPx??0),a=tb*(e.scale??1),s=wt(e),l=e.shape??"dot",c={"data-plot-layer":e.id,"data-plot-layer-kind":"marker",opacity:et(e)},d=l==="none"?null:l==="vessel"?i.jsx("g",{...c,children:i.jsx($x,{state:e.markState??"current",x:o,y:r,r:a*nb,keyline:!0})}):l==="dot"?i.jsx("circle",{...c,cx:o,cy:r,r:a,fill:s,stroke:"var(--color-surface-raised)",strokeWidth:1.5}):l==="ring"?i.jsx("circle",{...c,cx:o,cy:r,r:a,fill:"none",stroke:s,strokeWidth:1.5}):l==="cross"?i.jsx("path",{...c,d:`M${o-a},${r} L${o+a},${r} M${o},${r-a} L${o},${r+a}`,stroke:s,strokeWidth:1.5,strokeLinecap:"round"}):l==="chevron-up"||l==="chevron-down"?i.jsx("polyline",{...c,points:l==="chevron-up"?`${o-a},${r+a*.5} ${o},${r-a*.5} ${o+a},${r+a*.5}`:`${o-a},${r-a*.5} ${o},${r+a*.5} ${o+a},${r-a*.5}`,fill:"none",stroke:s,strokeWidth:1.25,strokeLinecap:"round",strokeLinejoin:"round"}):null,u=(e.label?.length??0)*Vt/2+3,h=l==="none"?Math.min(Math.max(o,t.plotX0+u),t.plotX1-u):o+a+3,g=l==="none"?Math.min(Math.max(r+3,t.plotY0+qt+3),t.plotY1-4):r+3;return i.jsxs(i.Fragment,{children:[d,t.labels&&e.label&&i.jsx("text",{x:h,y:g,textAnchor:l==="none"?"middle":void 0,fontSize:qt,fill:jn(e),fillOpacity:et(e),stroke:"var(--color-surface-raised)",...Xt,children:e.label})]})}function cc(e,t){const n=[];for(const o of e.split(" ")){const r=n[n.length-1];r===void 0||r.length+1+o.length>t?n.push(o):n[n.length-1]=`${r} ${o}`}return n}function Ib(e,t,n){const o=t.plotX1-t.plotX0-Ut-(n.left+n.right)*Sn-Gn;return cc(e,Math.floor(o/oc))}function Pb(e,t){const n=(t.plotX1-t.plotX0)*ob;return e.length*Vt<=n?[e]:cc(e,Math.floor(n/Vt))}function dc(e,t,n,o){const r=e.anchor.startsWith("top"),a=e.anchor.endsWith("right"),s=M=>Ut+M*Sn,l=a?t.plotX1-s(o.right):t.plotX0+s(o.left),c=Ib(e.text,t,o),d=e.caption?Pb(e.caption,t):[],u=c.length+d.length,h=r?t.plotY0+Ut+ur+n:t.plotY1-Ut-n-(c.length-1)*dt,g=Math.max(Math.max(...c.map(M=>M.length))*oc,Math.max(0,...d.map(M=>M.length))*Vt)+2*Gn,m=u*dt+1,v=a?l-g+Gn:l-Gn,x=(r?h:h-d.length*dt)-ur-1;return{top:r,right:a,x:l,heading:d,words:c,lines:u,baseY:h,backing:{x:v,y:x,width:g,height:m}}}function Ob(e,t,n){const o=new Map,r=new Map,a=[];for(const s of e){if(s.kind!=="caption")continue;const l=o.get(s.anchor)??{row:0,taken:0},{lines:c,backing:d}=dc(s,t,l.taken,n);r.set(s,l),o.set(s.anchor,{row:l.row+1,taken:l.taken+c*dt+2}),!s.anchor.endsWith("-edge")&&a.push({x0:d.x,x1:d.x+d.width,y0:d.y,y1:d.y+d.height})}return{slots:r,backings:a}}function As(e,t,n){return e.length===1?e[0]:e.map((o,r)=>i.jsxs("tspan",{x:t,dy:r===0?0:dt,children:[n&&r>0?` ${o}`:o,!n&&r<e.length-1?" ":""]},r))}function Fb({layer:e,frame:t,row:n,taken:o,edges:r}){if(e.anchor==="left-edge"||e.anchor==="right-edge"){const m=e.anchor==="left-edge"?t.plotX0+Ut+n*dt:t.plotX1-Ut-n*dt,v=t.plotY1-34;return i.jsx("text",{"data-plot-layer":e.id,"data-plot-layer-kind":"caption",x:m,y:v,transform:`rotate(-90 ${m} ${v})`,fontSize:qt,letterSpacing:"0.14em",fill:jn(e),fillOpacity:et(e),stroke:"var(--color-surface-raised)",...Xt,children:e.text})}const{top:a,right:s,x:l,heading:c,words:d,baseY:u,backing:h}=dc(e,t,o,r),g=a?u:u-c.length*dt;return i.jsxs("g",{"data-plot-layer":e.id,"data-plot-layer-kind":"caption",textAnchor:s?"end":"start",children:[i.jsx("rect",{...h,rx:3,fill:"var(--color-surface-raised)",fillOpacity:.8}),e.caption&&i.jsx("text",{x:l,y:g,fontSize:qt,letterSpacing:"0.05em",fill:"var(--color-text-faint)",stroke:"var(--color-surface-raised)",...Xt,children:As(c,l,s)}),i.jsx("text",{x:l,y:a?u+c.length*dt:u,fontSize:ur,fontWeight:700,fill:jn(e),fillOpacity:et(e),stroke:"var(--color-surface-raised)",...Xt,children:As(d,l,s)})]})}const Rs={relief:-1,field:0,region:1,water:1.5,series:2,rule:3,annotation:4,marker:5,caption:6},Nb={relief:"background",water:"background",field:"background",region:"background",series:"foreground",rule:"foreground",annotation:"foreground",marker:"foreground",caption:"caption"};function Xo({layers:e,frame:t,pass:n}){const o=e.map((g,m)=>({layer:g,index:m})).sort((g,m)=>Rs[g.layer.kind]-Rs[m.layer.kind]||(g.layer.z??0)-(m.layer.z??0)||g.index-m.index),r=o.filter(({layer:g})=>Nb[g.kind]===n),a=g=>e.some(m=>lc(m,t)===g)?1:0,s=g=>a(g)+e.filter(m=>m.kind==="caption"&&m.anchor===`${g}-edge`).length,l={left:s("left"),right:s("right")},c=g=>g==="left-edge"?a("left"):g==="right-edge"?a("right"):0,d=Ob(o.map(({layer:g})=>g),t,l),u=[...d.backings],h=hb(e,t);return i.jsx(i.Fragment,{children:r.map(({layer:g,index:m})=>{const v=`${g.id}-${m}`;switch(g.kind){case"relief":return i.jsx(Eb,{layer:g,frame:t},v);case"water":return i.jsx(Qx,{layer:g,frame:t},v);case"field":return i.jsx(xb,{layer:g,frame:t},v);case"region":return i.jsx(Ab,{layer:g,frame:t},v);case"series":return i.jsx(Rb,{layer:g,frame:t},v);case"rule":return i.jsx(Tb,{layer:g,frame:t},v);case"annotation":return i.jsx(Cb,{layer:g,frame:t,placed:u,edges:l,lines:h},v);case"marker":return i.jsx(Lb,{layer:g,frame:t},v);case"caption":{const{row:x,taken:y}=d.slots.get(g)??{row:0,taken:0};return i.jsx(Fb,{layer:g,frame:t,row:x+c(g.anchor),taken:y,edges:l},v)}default:return null}})})}function Db(e){return e.map(t=>t.description).filter(t=>typeof t=="string"&&t.length>0)}const Ts=11,Dn=3,zn=4,Cs=(e,t)=>e.x0<t.x1&&t.x0<e.x1&&e.y0<t.y1&&t.y0<e.y1;function zb(e,t,n,o,r){let a=0,s=1;const l=n-e,c=o-t,d=[[-l,e-r.x0],[l,r.x1-e],[-c,t-r.y0],[c,r.y1-t]];for(const[u,h]of d){if(u===0&&h<0)return!1;if(u!==0){const g=h/u;u<0?a=Math.max(a,g):s=Math.min(s,g)}}return a<=s}function Bb(e,t){for(let n=1;n<e.cx.length;n++){const o=[e.cx[n-1],e.cy[n-1],e.cx[n],e.cy[n]];if(o.every(Number.isFinite)&&zb(o[0],o[1],o[2],o[3],t))return!0}return!1}function Hb({labels:e,plot:t,obstacles:n,traces:o}){const r=[],a=new Map;for(const s of e){const l={y0:s.lineY-Dn-Ts,y1:s.lineY-Dn},c={y0:s.lineY+Dn,y1:s.lineY+Dn+Ts},d={x0:t.x1-zn-s.width,x1:t.x1-zn},u={x0:t.x0+zn,x1:t.x0+zn+s.width},h=[{...d,...l,anchor:"end"},{...d,...c,anchor:"end"},{...u,...l,anchor:"start"},{...u,...c,anchor:"start"}];let g=null;for(const m of h){if(!(m.x0>=t.x0&&m.x1<=t.x1&&m.y0>=t.y0&&m.y1<=t.y1)||r.some(y=>Cs(m,y)))continue;const x=2*n.filter(y=>Cs(m,y)).length+o.filter(y=>Bb(y,m)).length;(g===null||x<g.cost)&&(g={spot:m,cost:x})}if(g===null){a.set(s.id,null);continue}r.push(g.spot),a.set(s.id,{x:g.spot.anchor==="end"?g.spot.x1:g.spot.x0,y:g.spot.y1-2,anchor:g.spot.anchor})}return a}function Wb(e,t,n,o="linear"){const r=n&&Yb(t,n)?0:t;if(n&&o==="log")return Me(De(e,r),{decimals:hr(e,r).decimals});if(!n)return Me(De(e,r),{decimals:0});const a=Ub(e,n)?e:void 0;return Me(De(e,r),{decimals:qb(e,r,n,a),...a?{format:a}:{}})}function Ub(e,t){const n=t.map(o=>Me(De(e,o),{decimals:qn}));return n.some((o,r)=>r>0&&o===n[r-1])}function Xb(e,t){const n=new Set(t.map(o=>Wb(e,o,t).replace(/^[\d.,\s-]+/,"")));return n.size===1?[...n][0]:void 0}function Gb(e,t,n){const o=Xb(t,n);if(o===void 0)return e;const r=ud({magnitude:0,unit:t},{format:t}).symbol,a=` (${r})`;return r!==""&&e.endsWith(a)?`${e.slice(0,-a.length)} (${o})`:e}function Yb(e,t){const n=t.length>1?Math.abs(t[1]-t[0]):0;return n>0&&Math.abs(e)<n*1e-6}const qn=3;function uc(e){return{figure:Number.parseFloat(e.replace(/[^\d.-]/g,"")),unit:e.replace(/[\d.,\s-]/g,"")}}function hr(e,t,n){const o=a=>uc(Me(De(e,t),{decimals:a,...n?{format:n}:{}})),r=o(qn);for(let a=0;a<qn;a++)if(o(a).figure===r.figure)return{decimals:a,unit:r.unit};return{decimals:qn,unit:r.unit}}function qb(e,t,n,o){const r=hr(e,t,o);let a=r.decimals;for(const s of n){const l=hr(e,s,o);l.unit===r.unit&&(a=Math.max(a,l.decimals))}return a}function Yw(e){const t=uc(Me(e,{decimals:3})),n=Math.abs(t.figure),o=Number.isFinite(n)&&n>0?Math.max(0,2-Math.floor(Math.log10(n))):0;return Me(e,{decimals:o})}function Go(e,t,n){for(let o=n;o<6;o++){const r=e.map(a=>(a/t).toFixed(o));if(r.every((a,s)=>s===0||a!==r[s-1]))return o}return 6}const Vb=4,Bn=2,Kb=2.5;function Zb(e,t){if(e.length===0)return!1;const n=e[e.length-1]-t;return n===0?!0:e.length===1?!1:Math.sign(e[0]-t)!==Math.sign(n)}function Qb(e,t){return e==="marker"?{line:"var(--color-text-primary)",label:"var(--color-text-primary)"}:t?e==="limit"?{line:"var(--color-warn-mark)",label:"var(--color-warn-text)"}:{line:"var(--color-go-mark)",label:"var(--color-go-text)"}:{line:"var(--color-text-faint)",label:"var(--color-text-faint)"}}const Jb=(e,t)=>Gl(e-t[0],t[1]-t[0]),qw=(e,t)=>Gl((e-t[0])*1e3,(t[1]-t[0])*1e3),Yo={top:10,bottom:28,left:50};function hc(e,t,n){const o=(a,s,l)=>Math.max(a,Math.min(l,s)),r=o(30,Math.round(e*.18),Yo.left);return{top:Yo.top,right:n?r:o(14,Math.round(e*.07),20),bottom:t<150?20:Yo.bottom,left:r}}const Ls=e=>e.length*6.5+6,e1=4,t1=.4,n1=26,xt=14,o1=3,r1=6,a1=160,Xe=16,Hn=4,s1=6,un=(e,t)=>Math.min(e.length*6+8,t);function i1(e,t){const n=[];let o=0,r=0;for(const a of e)r>0&&r+a>t&&(o+=1,r=0),n.push({row:o,x:r}),r+=a+s1;return{rows:e.length===0?0:o+1,positions:n}}const Is=4,l1=.03;function qo(e,t){const n=Math.max(0,Math.floor(t/6));if(e.length<=n)return e;const o=e.lastIndexOf(" (");if(o>0&&e.length-o+4<=n){const r=n-(e.length-o)-3;return`${e.slice(0,r)}...${e.slice(o)}`}return n<4?"":`${e.slice(0,n-3)}...`}function Ps(e,t){const n=e.split(/(?=M)/).filter(r=>r.length>0),o=[];for(const r of n){const a=[...r.matchAll(/[ML](-?[\d.]+),(-?[\d.]+)/g)];if(a.length<2)continue;const s=a[0],l=a[a.length-1];o.push(`${r.trim()} L${l[1]},${t} L${s[1]},${t} Z`)}return o.length>0?o.join(" "):null}function c1(e,t,n,o,r=1){const a=[],s=n1*Math.max(.5,Math.min(2,r));for(let l=e+s/2;l<t;l+=s)for(let c=n+s/2;c<o;c+=s)a.push({key:`sg-${Math.round(l)}-${Math.round(c)}`,x:l,y:c});return a}const d1=120,u1=90,h1=120,f1=1.5,p1=70,g1=35,m1=.02,v1=.6,x1=2,b1=12,Os=8,y1=2,vt=14,co=6,uo=12,w1=16,k1=12,$1=200,Fs=10,_1=.2,Ns=.6,Ds="5 3",M1=.15,S1=.25,j1=.45,E1="the value is inside the shaded region";function lt(e,t){for(const n of t)e.push(n)}function A1(e){const t=[...e.data.y];(e.type??"line")==="band"&&e.data.y2&&lt(t,e.data.y2);for(const n of e.data.reckoned??[])n.bandLo&&n.bandHi&&(lt(t,n.bandLo),lt(t,n.bandHi));e.data.spread&&(lt(t,e.data.spread.lo),lt(t,e.data.spread.hi));for(const n of e.data.bridges??[])lt(t,n.v),n.swing&&t.push(n.swing.lo,n.swing.hi),n.bandLo&&n.bandHi&&(lt(t,n.bandLo),lt(t,n.bandHi));return t.filter(Number.isFinite)}const R1=1e-5,T1=1e-9;function C1({series:e,thresholds:t,yTickFormat:n}){const o=a=>a*co,r=[];for(const a of e)r.push(o(a.label.length)+8);for(const a of t){if(a.kind==="marker"&&!a.label)continue;const s=a.label??n(a.value);r.push(o(s.length)+uo+8)}return Math.max(0,...r)+b1}function L1({width:e,height:t,hasSecondary:n,series:o,thresholds:r}){const a=r.filter(u=>u.label);if(o.length===0||a.length===0)return!1;const s=Math.max(...o.map(u=>u.label.length*6+8)),l=Math.max(...a.map(u=>(u.label?.length??0)*co+uo)),c=hc(e,t,n),d=e-c.left-c.right-xt-w1;return s+l+k1>d}function Vw({series:e,xDomain:t,yDomainPrimary:n,yDomainSecondary:o,yTickValues:r,yGutter:a,xTickFormat:s=Jb,yTickFormat:l=I1,yScalePrimary:c="linear",yScaleSecondary:d="linear",thresholds:u,legend:h="overlay",hideXAxis:g=!1,density:m="chart",spatial:v=!1,gridScale:x=1,layers:y,"aria-label":M,crosshair:b=!1,xKind:S="time",xReadFormat:A,xAxisLabel:C,yAxisLabel:R,ySecondaryAxisLabel:T,yTickUnit:w,card:P,cardForms:D=1,plotNotice:E,width:L,height:F}){const Y=p.useId(),te=Ov(),pe=m==="compact",Z=pe?"none":h,he=v,re=he||pe,we=b&&!re&&e.some(f=>f.data.x.length>0),[q,le]=p.useState(null),[_e,be]=p.useState(!1),[_,X]=p.useState(""),[ee,ge]=p.useState(null),[ae,Ve]=p.useState(null),ze=ae?.w===L&&ae.h===F?ae.form:0,[je,He]=p.useState(null),Pe=P!=null,V=je?.form===ze?je:null;p.useLayoutEffect(()=>{if(!ee){He(null);return}const f=()=>He(j=>{const N={w:ee.offsetWidth,h:ee.offsetHeight,form:ze};return j?.w===N.w&&j?.h===N.h&&j?.form===N.form?j:N});f();const $=new ResizeObserver(f);return $.observe(ee),()=>$.disconnect()},[ee,ze]);const oe=L,ce=F,Ke=e.filter(f=>f.axis==="primary"&&f.data.x.length>0),Ze=e.filter(f=>f.axis==="secondary"&&f.data.x.length>0),Ee=Ze.length>0,Zt=Z!=="none"&&e.length>0||(u??[]).some(f=>f.label),$t=C1({series:e,thresholds:u??[],yTickFormat:l}),tt=Pe&&V!==null&&V.w+Os<=Math.max(112,Math.ceil($t)),Ae=re||!Zt?{placement:"overlay"}:Qv({width:oe,height:ce,contentWidth:$t,legendHeight:Z==="none"?0:e.length*Xe+6,cardHeight:tt&&V!==null?V.h:0}),Qe=Ae.placement==="overlay"&&!re&&Z!=="none"&&ce>=$1&&L1({width:oe,height:ce,hasSecondary:Ee,series:e,thresholds:u??[]})?{placement:"below"}:Ae,G=Z!=="none"&&(Qe.placement==="below"||Qe.placement==="beside"&&Qe.legendBelow),ke=G?i1(e.map(f=>un(f.label,oe-2*Hn)),oe-2*Hn):{rows:0,positions:[]},me=ke.rows===0?0:ke.rows*Xe+4,Be=oe>=a1,nt=!re&&!g&&!!C,ot=!re&&Be&&!!R,rt=!re&&Be&&Ee&&!!T,ht=he?0:1,ye=re?{top:ht,right:ht,bottom:ht,left:ht}:hc(oe,ce,Ee),ve={...ye,bottom:ye.bottom+(nt?xt:0)+me},K=ve.top,Q=ce-ve.bottom,We=Q-K,Tn=p.useMemo(()=>{const f={primary:[],secondary:[]};for(const $ of y??[]){const j=db($);lt(f[j.axis],j.ys)}return f},[y]),Lt=p.useMemo(()=>zs(Ke,n,c,Tn.primary),[Ke,n,c,Tn]),It=p.useMemo(()=>zs(Ze,o,d,Tn.secondary),[Ze,o,d,Tn]),Ce=c==="log"?xs(Lt[0],Lt[1],Q,K):Do(Lt[0],Lt[1],Q,K),Le=d==="log"?xs(It[0],It[1],Q,K):Do(It[0],It[1],Q,K),Kr=Math.max(2,Math.min(7,Math.round(We/g1))),_o=(f,$,j,N,B=!1)=>{const U=Math.min(f,$),z=Math.max(f,$),I=(z-U)*1e-6||1e-6,ne=st=>st>=U-I&&st<=z+I,se=st=>N==="log"?wx(U,z,st):dr(U,z,st),$e=B?Math.max(2,Math.ceil(j*v1)):2,at=B?j+1:j;let rn;for(let st=j;st<=64;st*=2){const it=se(st).filter(ne);if(it.length<2)continue;if(it.length<$e){rn??=it;continue}if(it.length<=at)return it;if(B){const pa=Math.ceil((it.length-1)/j);return it.filter((ga,Pc)=>Pc%pa===0)}const Lc=(it.length-1)/(j-1),Ic=Array.from({length:j},(pa,ga)=>it[Math.round(ga*Lc)]);return Array.from(new Set(Ic))}return rn??[U,z]},Qt=r?[...r]:_o(Lt[0],Lt[1],Kr,c==="log"?"log":"linear",c!=="log"),Cn=Ee?_o(It[0],It[1],Kr,d==="log"?"log":"linear",d!=="log"):[],Zr=(f,$)=>f.length===0?$:Math.max($,Math.min(Math.round(oe*t1),Math.max(...f.map(j=>Ls(l(j,f))))+e1)),Ln=ot?w&&c!=="log"?Gb(R,w,Qt):R:"",Qr=Ln.length<=o1,Jr=Qr?Math.max(xt,Ln.length*r1+4):xt,Mo=re?ve:{left:Math.max(Zr(Qt,ve.left)+(ot?Jr:0),a??0),right:(Ee?Zr(Cn,ve.right):ve.right)+(rt?xt:0)},J=Mo.left,So=Qe.placement==="beside"?Qe.columnWidth:0,xe=oe-Mo.right-So,Re=xe-J,ea=oe-So-xt/2,_t=Re>=d1&&We>=(he&&Re>f1*We?h1:u1),de=So>0?{x0:xe+(Ee?Mo.right:0)+Os,y0:K,x1:oe-y1,y1:Q}:void 0,ta=Z==="none"||de||G?[]:e.map((f,$)=>({x0:J+3,y0:K+6+$*Xe,x1:J+3+un(f.label,Re-6),y1:K+6+$*Xe+13})),ie=Do(t[0],t[1],J,xe),gc=Math.max(2,Math.min(8,Math.round(Re/p1))),na=_o(t[0],t[1],gc,"linear"),Jt=t[0]>t[1]?[...na].reverse():na,mc=p.useMemo(()=>{const f=[],$=Jt.length-1;if($<0)return f;const j=Ls,N=6,B=z=>{const I=Jt[z],ne=s(I,t,Jt),se=ie(I),$e=j(ne),at=z===0?"start":z===$?"end":"middle",rn=at==="start"?se:at==="end"?se-$e:se-$e/2;return{x:se,text:ne,anchor:at,leftEdge:rn,rightEdge:rn+$e}},U=B(0);if(f.push({x:U.x,text:U.text,anchor:U.anchor}),$>=1){const z=B($);if(z.leftEdge>=U.rightEdge+N){let I=U.rightEdge;for(let ne=1;ne<$;ne++){const se=B(ne);se.leftEdge>=I+N&&se.rightEdge<=z.leftEdge-N&&(f.push({x:se.x,text:se.text,anchor:se.anchor}),I=se.rightEdge)}f.push({x:z.x,text:z.text,anchor:z.anchor})}}return f},[Jt,t,ie,s]),oa=(f,$,j)=>{const N=new Set,B=f.length;if(B===0||(N.add(0),B===1))return N;const U=16,z=$(f[0]),I=$(f[B-1]);if(Math.abs(I-z)<U)return N;if(!j){const se=Math.abs($(f[1])-z),$e=Math.max(1,Math.ceil(U/Math.max(se,1e-6)));for(let at=$e;at<B;at+=$e)N.add(at);return N}let ne=z;for(let se=1;se<B-1;se++){const $e=$(f[se]);Math.abs($e-ne)>=U&&Math.abs(I-$e)>=U&&(N.add(se),ne=$e)}return N.add(B-1),N},vc=oa(Qt,Ce,c==="log"),xc=oa(Cn,Le,d==="log"),ft=p.useMemo(()=>e.filter(f=>f.data.x.length>0).map(f=>{const $=f.axis==="primary"?Ce:Le,j=f.type??"line";if(j==="band")return f.data.y2?{id:f.id,kind:"band",color:f.color,opacity:f.fillOpacity??_1,d:Mn(f.data.x,f.data.y,f.data.y2,ie,$,f.data.breaks)}:{id:f.id,kind:"noop"};if(j==="scatter"){const I=f.data.x.flatMap((ne,se)=>{const $e=f.data.y[se];return Number.isFinite(ne)&&Number.isFinite($e)?[{cx:ie(ne),cy:$($e)}]:[]});return{id:f.id,kind:"scatter",color:f.color,points:I}}const N=j==="step"?mx:vs,B=(f.data.bridges??[]).filter(I=>I.swing!==void 0&&I.to>=1&&I.to<f.data.x.length),U=(f.data.bridges??[]).filter(I=>I.swing===void 0&&gx(f.data.x,f.data.y,I,ie,$)),z=[...new Set([...f.data.breaks??[],...U.map(I=>I.to),...B.map(I=>I.to)])].sort((I,ne)=>I-ne);return{id:f.id,kind:"stroked",color:f.color,dashed:f.dashed??!1,uncertainty:[...f.data.spread?[{d:Mn(f.data.x,[...f.data.spread.lo],[...f.data.spread.hi],ie,$),kind:"spread"}].filter(I=>I.d!==""):[],...xx(f.data.x,f.data.reckoned??[],ie,$),...bx(f.data.bridges??[],ie,$),...yx(f.data.x,B,ie,$)],segments:vx(f.data.x,f.data.y,ie,$,N,z,f.data.spans,f.data.reckoned),modelled:U.map(I=>({basis:I.basis,d:vs([f.data.x[I.to-1],...I.t,f.data.x[I.to]],[f.data.y[I.to-1],...I.v,f.data.y[I.to]],ie,$)})),tail:f.data.x.length>0&&(f.data.reckoned??[]).some(I=>I.to>=f.data.x.length-1)?{cx:ie(f.data.x[f.data.x.length-1]),cy:$(f.data.y[f.data.y.length-1])}:null,observed:[...new Set([...U,...B].flatMap(I=>[I.to-1,I.to]))].filter(I=>Number.isFinite(f.data.y[I])).map(I=>({cx:ie(f.data.x[I]),cy:$(f.data.y[I])}))}}),[e,ie,Ce,Le]),Mt=p.useMemo(()=>u?u.map(f=>{const $=f.axis??"primary",j=e.filter(B=>B.axis===$&&B.type!=="band"&&!B.dashed),N=f.kind==="limit"?j.some(B=>{const U=B.data.y.filter(I=>Number.isFinite(I));return(f.judgedBy==="any"?U:U.slice(-1)).some(I=>Xl(I,f.value,f.bad))}):f.kind==="target"&&j.some(B=>Zb(B.data.y,f.value));return{id:f.id,label:f.label,spokenLabel:f.spokenLabel,value:f.value,kind:f.kind,passed:N,currency:ho(f.reading,{drawsReckoning:!0}),tone:Qb(f.kind,N),dashed:f.kind!=="marker",y:$==="primary"?Ce(f.value):Le(f.value)}}):[],[u,e,Ce,Le]),en=p.useMemo(()=>{const f=($,j,N)=>Math.max($,Math.min(N,j));return(u??[]).flatMap($=>{if($.kind!=="limit"||!Number.isFinite($.value))return[];const j=$.axis??"primary",N=j==="primary"?Ce:Le,B=N($.value),U=$.bad==="above"?-1:1,z=$.label||`the limit at ${l($.value)}`;return e.filter(I=>I.axis===j&&I.data.x.length>0&&(I.type??"line")!=="band"&&!I.dashed).flatMap(I=>fx({y:I.data.y,cx:I.data.x.map(ie),cy:I.data.y.map(N),limit:$.value,limitY:B,bad:$.bad,breaks:I.data.breaks,step:I.type==="step"||I.type==="scatter",minGapPx:vt}).slice(_t?0:-1).map(ne=>{const se=l(I.data.y[ne.index]),$e=s(I.data.x[ne.index],t);return{key:`${$.id}-${I.id}-${ne.index}`,color:I.color,x:f(J+vt/2+1,ne.x-Fs*(ne.entered?1:-1),xe-vt/2-1),y:f(K+vt/2+1,ne.y+U*Fs,Q-vt/2-1),text:ne.entered?ne.spells>1?`${I.label} went past ${z} ${ne.spells} times from ${$e}, first reading ${se}`:`${I.label} went past ${z} at ${$e}, reading ${se}`:`${I.label} was already past ${z} when this window began at ${$e}, reading ${se}`}}))})},[u,e,ie,Ce,Le,s,l,t,J,xe,K,Q,_t]),Te=(()=>{if(!Pe||V===null||re)return;if(de&&tt){const B={x0:de.x0,y0:Q-V.h,x1:de.x0+V.w,y1:Q},U=K+(Z==="none"||G?0:e.length*Xe+6);return B.x1<=de.x1&&B.y0>=U?B:void 0}const f=vt/2,$=[...e.filter(B=>(B.type??"line")!=="band").flatMap(B=>{const U=B.axis==="primary"?Ce:Le,z=B.data.x.map(ie),I=B.data.y.map(U);return B.type==="scatter"?z.map((ne,se)=>({cx:[ne],cy:[I[se]]})):[{cx:z,cy:I}]}),...Mt.map(B=>({cx:[J,xe],cy:[B.y,B.y]}))],j=[...en.map(B=>({x0:B.x-f,y0:B.y-f,x1:B.x+f,y1:B.y+f})),...Z==="none"||de||G?[]:e.map((B,U)=>({x0:J+3,y0:K+6+U*16,x1:J+3+Math.min(B.label.length*6+8,Re-6),y1:K+6+U*16+13}))],N=rx({plot:{x0:J,y0:K,x1:xe,y1:Q},card:{width:V.w,height:V.h},traces:$,obstacles:j});return N?{x0:N.x,y0:N.y,x1:N.x+V.w,y1:N.y+V.h}:void 0})(),Pt=p.useMemo(()=>{if(!_t)return new Map;const f=vt/2;return Hb({labels:Mt.filter($=>$.label).map($=>({id:$.id,width:($.label?.length??0)*co+($.currency.held?uo:0),lineY:$.y})),plot:de??{x0:J,y0:K,x1:xe,y1:Q},obstacles:[...Te?[Te]:[],...en.map($=>({x0:$.x-f,y0:$.y-f,x1:$.x+f,y1:$.y+f})),...Z==="none"||G?[]:e.map(($,j)=>({x0:de?de.x0:J+3,y0:K+6+j*Xe,x1:(de?de.x0:J+3)+un($.label,de?de.x1-de.x0:Re-6),y1:K+6+j*Xe+13}))],traces:(de?[]:e).filter($=>($.type??"line")!=="band").map($=>({cx:$.data.x.map(ie),cy:$.data.y.map($.axis==="primary"?Ce:Le)}))})},[_t,Te,de,Mt,en,Z,G,e,ie,Ce,Le,J,xe,K,Q,Re]),bc=(()=>{const f=K+6;if(Z==="none"||G||e.length===0)return f;const $=de?de.x0:J+3,j=$+Math.max(...e.map(U=>un(U.label,de?de.x1-de.x0:Re-6))),N=Mt.flatMap(U=>{const z=Pt.get(U.id);if(!U.label||!z)return[];const I=U.label.length*co+(U.currency.held?uo:0),ne=z.anchor==="end"?z.x-I:z.x;return[{x0:ne,y0:z.y-9,x1:ne+I,y1:z.y+2}]});Te&&N.push(Te);const B=e.length*Xe-3;for(let U=f;U+B<=Q;U+=Xe){const z={x0:$,y0:U,x1:j,y1:U+B};if(!N.some(I=>z.x0<I.x1&&I.x0<z.x1&&z.y0<I.y1&&I.y0<z.y1))return U}return f})(),yc=e.flatMap(f=>{const $=ft.find(z=>z.id===f.id),j=[...$?.kind==="stroked"?$.modelled.map(z=>z.basis):[],...(f.data.bridges??[]).filter(z=>z.swing!==void 0).map(z=>z.basis)],N=f.data.reckoned??[];if(N.length===0&&j.length===0)return[];const U=[...new Set([...N.map(z=>z.basis),...j])].map(z=>`${f.label}: part of this trace is reckoned, ${ex(z)}, not measured`);return(N.some(z=>z.bandLo&&z.bandHi)||(f.data.bridges??[]).some(z=>z.bandLo&&z.bandHi||z.swing))&&U.push(`${f.label}: ${E1}`),U}),wc=Mt.flatMap(f=>{const $=f.spokenLabel??f.label??f.id,j=[];return f.passed&&f.kind==="limit"&&j.push(`${$}: limit passed`),f.passed&&f.kind==="target"&&j.push(`${$}: target reached`),f.currency.held&&j.push(Ji($,f.currency.caption)),f.label&&!Pt.get(f.id)&&j.length===0&&j.push(f.spokenLabel??f.label),j}),jo=[...yc,...wc],kc=[M??"Telemetry line chart",...Db(y??[]),...jo].join("; "),Eo=p.useMemo(()=>e.filter(f=>f.data.x.length>0).map(f=>S==="value"?cx(f):f),[e,S]),Ao=p.useMemo(()=>we?ux(Eo):[],[we,Eo]),tn=Math.min(t[0],t[1]),nn=Math.max(t[0],t[1]),$c=S==="value"?(nn-tn)*l1:void 0;function ra(f){const $=Eo.map(j=>{const N=dx(j,f,$c),B=j.format??l,U=j.axis==="primary"?Ce:Le,z=(j.type??"line")==="band";return N===null?{id:j.id,label:j.label,color:j.color,value:null}:{id:j.id,label:j.label,color:j.color,value:z&&N.y2!==void 0?`${B(N.y)} to ${B(N.y2)}`:B(N.y),currency:N.currency==="measured"?void 0:N.currency,modelled:N.currency==="modelled",y:z?void 0:U(N.y)}});if(_t)for(const j of Mt)j.kind!=="marker"&&$.push({id:`threshold-${j.id}`,label:j.kind,color:j.tone.label,value:j.label??l(j.value),detail:!0,currency:j.currency.held?j.currency.mark==="modelled"?"modelled":"held":void 0,modelled:j.currency.held&&j.currency.mark==="modelled"});return{heading:(A??s)(f,t),rows:$}}function aa(f){const{heading:$,rows:j}=ra(f);return[$,...j.map(N=>`${N.label} ${N.value??"no sample"}${N.currency?`, ${N.currency}`:""}`)].join("; ")}const sa=e.filter(f=>(f.type??"line")!=="band").map(f=>({cx:f.data.x.map(ie),cy:f.data.y.map(f.axis==="primary"?Ce:Le)})),ia=Te?[...sa,ax(Te)]:sa,la=Pe&&!re&&V!==null&&V.w>0&&V.h>0&&!Te&&ze<D-1;p.useLayoutEffect(()=>{la&&Ve({w:L,h:F,form:ze+1})},[la,L,F,ze]);const _c=f=>{let $=f,j=Number.POSITIVE_INFINITY;for(const N of Ao)N<tn||N>nn||Math.abs(N-f)<j&&(j=Math.abs(N-f),$=N);return $},St=we&&q!==null&&q.at>=tn&&q.at<=nn?_c(q.at):null,Ot=St===null?null:ra(St),on=Ot!==null&&St!==null?Wv({x:ie(St),plot:{x0:J,y0:K,x1:xe,y1:Q},heading:Ot.heading,rows:Ot.rows,avoid:ta,traces:ia}):void 0,Mc=Te!==void 0&&on!==void 0&&on.x0<Te.x1&&on.x1>Te.x0&&on.y0<Te.y1&&on.y1>Te.y0;function Sc(f){const $=f.currentTarget.getBoundingClientRect(),j=f.clientX-$.left;return j<J||j>xe?null:t[0]+(j-J)/(xe-J)*(t[1]-t[0])}function jc(f){const $=Sc(f);if($===null){le(j=>j?.source==="pointer"?null:j);return}le({at:$,source:"pointer"})}function Ec(f){const $=Ao.filter(U=>U>=tn&&U<=nn),j={ArrowLeft:f.shiftKey?-10:-1,ArrowRight:f.shiftKey?10:1,Home:-$.length,End:$.length};if(f.key==="Escape"){if(q===null)return;f.preventDefault(),le(null),X("");return}const N=j[f.key];if(N===void 0)return;f.preventDefault();const B=ms($,St,N);B!==null&&(le({at:B,source:"keys"}),X(aa(B)))}function Ac(f){try{be(f.currentTarget.matches(":focus-visible"))}catch{be(!0)}if(q!==null)return;const $=ms(Ao.filter(j=>j>=tn&&j<=nn),null,0);$!==null&&(le({at:$,source:"keys"}),X(aa($)))}function Rc(){be(!1),le(f=>f?.source==="keys"?null:f),X("")}const Tc=we?{tabIndex:0,onPointerMove:jc,onPointerLeave:()=>le(f=>f?.source==="pointer"?null:f),onKeyDown:Ec,onFocus:Ac,onBlur:Rc}:{},In={scaleX:ie,scaleYPrimary:Ce,scaleYSecondary:Le,plotX0:J,plotX1:xe,plotY0:K,plotY1:Q,uid:Y,labels:_t},Cc=he&&y?vb(y,In):()=>!1,Ro=`plot-layer-clip-${Y}`,ca=`plot-trace-clip-${Y}`,da=te&&!he?ix(te,ie,t,xe):[];if(Re<=0||We<=0)return i.jsx("svg",{width:Math.max(0,oe),height:Math.max(0,ce),role:"img","aria-label":"Chart too small to render",style:{display:"block"},children:i.jsx("title",{children:"Chart too small to render"})});const ua=i.jsxs("svg",{width:oe,height:ce,role:en.length>0||da.length>0||we?"group":"img","aria-label":kc,"aria-describedby":we?`${Y}-crosshair-hint`:void 0,...Tc,style:{fontFamily:"var(--font-family-mono)",overflow:"visible",display:"block",...we?{touchAction:"pan-y",outline:_e?"2px solid var(--color-focus)":"none",outlineOffset:2}:{}},children:[i.jsxs("defs",{children:[i.jsx("clipPath",{id:Ro,children:i.jsx("rect",{x:J,y:K,width:Re,height:We})}),i.jsx("clipPath",{id:ca,children:i.jsx("rect",{x:J-Bn,y:K-Bn,width:Re+2*Bn,height:We+2*Bn})})]}),jo.length>0&&i.jsx("title",{children:jo.join("; ")}),i.jsx("rect",{"data-plot-area":"",x:J,y:K,width:Re,height:We,fill:"var(--color-surface-panel)"}),y&&y.length>0&&i.jsx("g",{clipPath:`url(#${Ro})`,children:i.jsx(Xo,{layers:y,frame:In,pass:"background"})}),!re&&Qt.map((f,$)=>{const j=Ce(f);return i.jsxs(Pn.Fragment,{children:[i.jsx("line",{x1:J,y1:j,x2:xe,y2:j,stroke:"var(--color-border-subtle)",strokeWidth:1}),vc.has($)&&i.jsx("text",{x:J-4,y:j,textAnchor:"end",dominantBaseline:"middle",fill:"var(--color-text-faint)",fontSize:11,children:l(f,Qt)})]},`py-${$}`)}),!re&&Cn.map((f,$)=>xc.has($)?i.jsx("text",{x:xe+4,y:Le(f),textAnchor:"start",dominantBaseline:"middle",fill:"var(--color-text-faint)",fontSize:11,children:l(f,Cn)},`sy-${$}`):null),!g&&!re&&Jt.map((f,$)=>i.jsx("line",{x1:ie(f),y1:K,x2:ie(f),y2:Q,stroke:"var(--color-border-subtle)",strokeWidth:1},`xg-${$}`)),!g&&!re&&mc.map((f,$)=>i.jsx("text",{x:f.x,y:Q+14,textAnchor:f.anchor,fill:"var(--color-text-faint)",fontSize:11,children:f.text},`xl-${$}`)),nt&&i.jsx("text",{x:(J+xe)/2,y:ce-me-5,textAnchor:"middle",fill:"var(--color-text-muted)",fontSize:10,"data-axis-title":"x",children:qo(C,Re)}),ot&&(Qr?i.jsx("text",{x:Jr/2,y:K+6,textAnchor:"middle",dominantBaseline:"central",fill:"var(--color-text-muted)",fontSize:10,"data-axis-title":"y",children:Ln}):i.jsx("text",{x:xt/2,y:(K+Q)/2,transform:`rotate(-90 ${xt/2} ${(K+Q)/2})`,textAnchor:"middle",dominantBaseline:"central",fill:"var(--color-text-muted)",fontSize:10,"data-axis-title":"y",children:qo(Ln,We)})),rt&&i.jsx("text",{x:ea,y:(K+Q)/2,transform:`rotate(90 ${ea} ${(K+Q)/2})`,textAnchor:"middle",dominantBaseline:"central",fill:"var(--color-text-muted)",fontSize:10,"data-axis-title":"y2",children:qo(T,We)}),he&&c1(J,xe,K,Q,x).filter(f=>!Cc(f.x,f.y)).map(f=>i.jsx("circle",{cx:f.x,cy:f.y,r:1,fill:"var(--color-text-faint)",opacity:.35},f.key)),!re&&i.jsxs(i.Fragment,{children:[i.jsx("line",{x1:J,y1:K,x2:J,y2:Q,stroke:"var(--color-border-strong)",strokeWidth:1}),i.jsx("line",{x1:J,y1:Q,x2:xe,y2:Q,stroke:"var(--color-border-strong)",strokeWidth:1}),Ee&&i.jsx("line",{x1:xe,y1:K,x2:xe,y2:Q,stroke:"var(--color-border-strong)",strokeWidth:1})]}),i.jsxs("g",{clipPath:`url(#${ca})`,children:[ft.filter(f=>f.kind==="band").map(f=>i.jsx("path",{d:f.d,fill:f.color,fillOpacity:f.opacity,stroke:"none"},f.id)),ft.filter(f=>f.kind==="stroked").flatMap(f=>f.uncertainty.map(($,j)=>i.jsx("path",{d:$.d,"data-band-kind":$.kind,fill:f.color,fillOpacity:$.kind==="spread"?S1:M1,stroke:$.kind==="bound"?f.color:"none",strokeOpacity:$.kind==="bound"?j1:void 0,strokeWidth:$.kind==="bound"?1:void 0},`${f.id}-band-${j}`))),ft.filter(f=>f.kind==="stroked").flatMap(f=>f.segments.map(($,j)=>i.jsxs(Pn.Fragment,{children:[pe&&$.basis===void 0&&Ps($.d,Q)&&i.jsx("path",{d:Ps($.d,Q)??void 0,fill:f.color,fillOpacity:.12,stroke:"none"}),i.jsx("path",{d:$.d,"data-stream-status":$.status,"data-reckoning-basis":$.basis,stroke:f.color,strokeWidth:1.5,fill:"none",strokeLinejoin:"round",strokeLinecap:"round",strokeOpacity:$.basis!==void 0?Ns:void 0,strokeDasharray:$.basis!==void 0?Ds:f.dashed?"4 3":void 0})]},`${f.id}-${j}`))),ft.filter(f=>f.kind==="stroked").flatMap(f=>f.modelled.map(($,j)=>i.jsx("path",{d:$.d,"data-reckoning-basis":$.basis,stroke:f.color,strokeWidth:1.5,fill:"none",strokeLinejoin:"round",strokeLinecap:"round",strokeOpacity:Ns,strokeDasharray:Ds},`${f.id}-modelled-${j}`))),ft.map(f=>f.kind==="stroked"&&f.tail!==null?i.jsx(Wl,{kind:"modelled",x:f.tail.cx,y:f.tail.cy},`${f.id}-tail`):null),ft.filter(f=>f.kind==="stroked").flatMap(f=>f.observed.map(($,j)=>i.jsx("circle",{cx:$.cx,cy:$.cy,r:Kb,fill:f.color,"data-observed-sample":""},`${f.id}-observed-${j}`))),ft.filter(f=>f.kind==="scatter").flatMap(f=>f.points.map(($,j)=>i.jsx("circle",{cx:$.cx,cy:$.cy,r:x1,fill:f.color},`${f.id}-${j}`)))]}),e.map(f=>{if(!f.headMark)return null;const $=f.axis==="primary"?Ce:Le;let j=f.data.x.length-1;for(;j>=0&&!(Number.isFinite(f.data.x[j])&&Number.isFinite(f.data.y[j]));)j-=1;return j<0?null:i.jsx("circle",{cx:ie(f.data.x[j]),cy:$(f.data.y[j]),r:Vb,fill:f.headMark==="dot"?f.color:"var(--color-surface-panel)",stroke:f.color,strokeWidth:f.headMark==="dot"?0:1.5,"data-head-mark":f.headMark},`${f.id}-head`)}),y&&y.length>0&&i.jsx("g",{clipPath:`url(#${Ro})`,children:i.jsx(Xo,{layers:y,frame:In,pass:"foreground"})}),Mt.map(f=>i.jsxs(Pn.Fragment,{children:[i.jsx("line",{x1:J,y1:f.y,x2:pe&&f.kind==="marker"?J+24:xe,y2:f.y,stroke:f.tone.line,strokeWidth:1,strokeDasharray:f.dashed?"4 3":void 0,"data-threshold-kind":f.kind,"data-threshold-passed":f.passed||void 0}),pe&&f.kind==="marker"&&f.label&&i.jsx("text",{x:J+28,y:f.y+3.5,fill:f.tone.label,fontSize:10,children:f.label}),!(pe&&f.kind==="marker")&&f.label&&Pt.get(f.id)&&i.jsxs("text",{x:Pt.get(f.id)?.x,y:Pt.get(f.id)?.y,textAnchor:Pt.get(f.id)?.anchor,fill:f.tone.label,fontSize:10,children:[f.label,f.currency.held&&i.jsx(nr,{size:10,kind:f.currency.mark??"held"})]})]},f.id)),i.jsx(tx,{clusters:da,plotY0:K,plotY1:Q}),en.map(f=>i.jsx(hx,{x:f.x,y:f.y,size:vt,color:f.color,text:f.text},f.key)),Z!=="none"&&e.map((f,$)=>{const j=G?ke.positions[$]:void 0,N=j?ce-me+2+j.row*Xe:bc+$*Xe;if(!G&&N+13>Q)return null;const B=j?Hn+j.x:de?de.x0:J+3,U=G?oe-2*Hn:de?de.x1-de.x0:Re-6,z=un(f.label,U),I=Math.max(1,Math.floor((z-8)/6)),ne=f.label.length>I?`${f.label.slice(0,Math.max(1,I-1))}...`:f.label;return i.jsxs(Pn.Fragment,{children:[i.jsx("rect",{x:B,y:N,width:z,height:13,rx:2,fill:"color-mix(in srgb, var(--color-scrim) 55%, transparent)"}),i.jsx("text",{x:B+3,y:N+10,fill:f.color,fontSize:10,children:ne})]},f.id)}),y&&y.length>0&&_t&&i.jsx(Xo,{layers:y,frame:In,pass:"caption"}),Ot!==null&&St!==null&&i.jsx(Uv,{x:ie(St),plot:{x0:J,y0:K,x1:xe,y1:Q},heading:Ot.heading,rows:Ot.rows,avoid:ta,traces:ia})]}),ha=Pe?i.jsx("div",{ref:ge,"data-plot-card":"",style:{position:"absolute",left:Te?.x0??0,top:Te?.y0??0,visibility:Te&&!Mc?"visible":"hidden",pointerEvents:"none",width:"max-content",padding:"var(--gap-line) var(--gap-related)",background:"var(--color-surface-panel)",border:"var(--border-width-hairline) solid var(--color-border-strong)",borderRadius:3},children:typeof P=="function"?P({width:Re-Is*2,height:We-Is*2,form:ze}):P}):null,fa=E?i.jsx("div",{"data-plot-notice":"",style:{position:"absolute",left:J,top:K,width:Re,height:We,pointerEvents:"none"},children:E}):null;return we?i.jsxs(i.Fragment,{children:[ua,ha,fa,i.jsx(ut,{id:`${Y}-crosshair-hint`,children:"Use the arrow keys to read the values at each sample"}),i.jsx(ut,{role:"status","aria-live":"polite",children:_})]}):i.jsxs(i.Fragment,{children:[ua,ha,fa]})}function zs(e,t,n,o=[]){if(t)return t;if(e.length===0&&o.length===0)return n==="log"?[1,10]:[0,1];let r=[...e.flatMap(A1),...o.filter(Number.isFinite)];if(n==="log"&&(r=r.filter(c=>c>0)),r.length===0)return n==="log"?[1,10]:[0,1];let a=r[0],s=r[0];for(const c of r)c<a&&(a=c),c>s&&(s=c);const l=Math.max(Math.max(Math.abs(a),Math.abs(s))*R1,T1);if(n==="linear"||n===void 0){if(a>0&&a<(s-a)*m1&&(a=0),s===a){const c=Math.abs(a)>0?Math.abs(a)*.1:1;return[a-c,s+c]}if(s>a&&s-a<l){const c=(a+s)/2;return[c-l,c+l]}}return[a,s]}function I1(e,t){if(e===0)return"0";const n=Math.abs(e);if(n>=1e6){const o=t?Go(t,1e6,1):1;return`${(e/1e6).toFixed(o)}M`}if(n>=1e3){const o=t?Go(t,1e3,1):1;return`${(e/1e3).toFixed(o)}k`}if(Number.isInteger(e))return String(e);if(n<.01){const o=Math.floor(Math.log10(n)),r=e/10**o;return Math.abs(r-1)<1e-9?`1e${o}`:`${r.toFixed(1)}e${o}`}return e.toFixed(t?Go(t,1,2):2)}const fc=p.createContext(null);function P1(e,t){const n=p.useContext(fc),o=n?.setFooter,r=n?.setDirty;p.useEffect(()=>(o?.(e),()=>o?.(null)),[o,e]),p.useEffect(()=>(r?.(t),()=>r?.(!1)),[r,t])}function Kw(e){const{onSave:t,value:n,saved:o,saveLabel:r="Save",extra:a,disabled:s}=e,l=p.useRef(null);l.current===null&&(l.current={v:n});const c=!Bt(n,l.current.v)&&!Bt(n,o),d=p.useRef(t);d.current=t;const u=p.useMemo(()=>i.jsxs(i.Fragment,{children:[a,i.jsx(tr,{variant:"primary",type:"button",onClick:()=>d.current(),disabled:s,children:r})]}),[a,s,r]);P1(u,c)}const pc=p.createContext(null);let O1=0;function Zw({children:e}){const[t,n]=p.useState([]),o=p.useCallback((s,l)=>{const c=`modal-${++O1}`;return n(d=>[...d,{id:c,title:l?.title,titleAdornment:l?.titleAdornment,headerActions:l?.headerActions,"aria-label":l?.["aria-label"],width:l?.width,expanded:l?.expanded,content:s}]),c},[]),r=p.useCallback(s=>{n(l=>l.filter(c=>c.id!==s))},[]),a=p.useMemo(()=>({open:o,close:r}),[o,r]);return i.jsxs(pc.Provider,{value:a,children:[e,t.map((s,l)=>i.jsx(F1,{entry:s,isTop:l===t.length-1,onClose:()=>r(s.id)},s.id))]})}function Qw(){const e=p.useContext(pc);if(!e)throw new Error("useModal must be used inside <ModalProvider>");return e}const Bs='button:not(:disabled), [href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])';function F1({entry:e,isTop:t,onClose:n}){const o=p.useRef(null),[r,a]=p.useState(null),s=p.useRef(t);s.current=t,p.useEffect(()=>{const A=document.activeElement instanceof HTMLElement?document.activeElement:null;return()=>{if(A?.isConnected){document.documentElement.setAttribute(Qo,"");try{A.focus()}finally{document.documentElement.removeAttribute(Qo)}}}},[]);const l=p.useId(),c=p.useRef(!1),[d,u]=p.useState(null),[h,g]=p.useState(!1),[m,v]=p.useState(!1),x=p.useRef(null),y=p.useRef(h);y.current=h;const M=p.useRef(m);M.current=m;const b=p.useMemo(()=>({setFooter:u,setDirty:g}),[]),S=p.useCallback(()=>{if(y.current){v(!0);return}n()},[n]);return p.useEffect(()=>{function A(C){if(!(C.key!=="Escape"||!s.current)){if(M.current){C.stopPropagation(),v(!1);return}S()}}return document.addEventListener("keydown",A),()=>document.removeEventListener("keydown",A)},[S]),p.useEffect(()=>{m&&x.current?.focus()},[m]),p.useEffect(()=>{function A(C){const R=o.current;if(C.key!=="Tab"||!s.current||!R)return;const T=R.querySelectorAll(Bs),w=T[0],P=T[T.length-1];if(T.length===0){C.preventDefault();return}if(C.shiftKey){document.activeElement===w&&(C.preventDefault(),P?.focus());return}document.activeElement===P&&(C.preventDefault(),w?.focus())}return document.addEventListener("keydown",A),()=>document.removeEventListener("keydown",A)},[]),p.useEffect(()=>{m||Array.from(o.current?.querySelectorAll(Bs)??[]).find(A=>!A.matches('[role="img"]')&&!A.closest("[data-modal-adornment]"))?.focus()},[m]),i.jsx(i.Fragment,{children:ti.createPortal(i.jsx(N1,{ref:a,[v0]:"",onMouseDown:A=>{c.current=A.target===A.currentTarget},onMouseUp:A=>{c.current&&A.target===A.currentTarget&&S(),c.current=!1},children:i.jsxs(D1,{ref:o,role:"dialog","aria-modal":"true","aria-labelledby":e.title?l:void 0,"aria-label":e.title?void 0:e["aria-label"],$width:e.width,$expanded:e.expanded,children:[i.jsxs(z1,{children:[e.title&&i.jsxs(H1,{children:[i.jsx(U1,{id:l,children:e.title}),e.titleAdornment&&i.jsx(W1,{"data-modal-adornment":!0,children:e.titleAdornment})]}),i.jsxs(B1,{children:[e.headerActions&&i.jsx("span",{"data-modal-adornment":!0,children:e.headerActions}),i.jsx(Er,{onClick:S,"aria-label":"Close","data-tooltip":"",children:i.jsx(_i,{size:16})})]})]}),i.jsx(X1,{children:i.jsx(vd,{children:i.jsx(fc.Provider,{value:b,children:i.jsx(m0.Provider,{value:r,children:e.content})})})}),d&&!m&&i.jsx(Hs,{children:d}),m&&i.jsxs(Hs,{role:"alertdialog","aria-label":"Discard unsaved changes?",children:[i.jsx(G1,{children:"Discard unsaved changes?"}),i.jsx(tr,{variant:"ghost",type:"button",onClick:()=>v(!1),children:"Keep editing"}),i.jsx(tr,{variant:"primary",ref:x,type:"button",onClick:()=>{v(!1),n()},children:"Discard"})]})]})}),document.body)})}const N1=k.div`
  position: fixed;
  inset: 0;
  background: color-mix(in srgb, var(--color-shadow) 72%, transparent);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: var(--z-modal);
`,D1=k.div`
  background: var(--color-surface-panel);
  border: var(--border-width-hairline) solid var(--color-border-strong);
  border-radius: var(--radius-floating);
  min-width: min(320px, 100vw - 16px);
  max-width: ${({$width:e})=>e??"560px"};
  width: 90vw;
  /* The dvh line is the visible viewport on a phone, where vh is the height with the browser bars away. */
  max-height: 80vh;
  max-height: 80dvh;
  display: flex;
  flex-direction: column;
  box-shadow: var(--shadow-modal);
  ${({$expanded:e})=>e?`
    width: calc(100vw - 48px);
    max-width: none;
    height: calc(100vh - 48px);
    height: calc(100dvh - 48px);
    max-height: none;
  `:""}
`,z1=k.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--inset-modal-bar);
  border-bottom: var(--border-width-hairline) solid var(--color-border-subtle);
  flex-shrink: 0;
`,B1=k.div`
  display: flex;
  margin-inline-start: auto;
  align-items: center;
  gap: var(--gap-related);
  flex-shrink: 0;
`,H1=k.div`
  display: flex;
  align-items: center;
  gap: var(--gap-related);
  min-width: 0;
`,W1=k.span`
  display: inline-flex;
  align-items: center;
`,U1=k.h2`
  margin: 0;
  ${Br}
`,X1=k(Hr)`
  margin-inline: 0;

  [data-scroll-area-inner] {
    padding: var(--inset-modal-body);
    /* A tab strip or table inside reaches the dialog's edges, not just the body's content column. */
    --bleed-inline: var(--inset-modal-body);
    -webkit-overflow-scrolling: touch;
  }

  /* Content that asks for a minimum width (a form row, a table) must not push the body wider than a phone: it wraps or scrolls inside the dialog instead of scrolling the whole body sideways. */
  [data-scroll-area-inner] > * {
    min-width: 0;
  }
`,Hs=k.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: var(--gap-control-row);
  padding: var(--inset-modal-bar);
  border-top: var(--border-width-hairline) solid var(--color-border-subtle);
  flex-shrink: 0;
`,G1=k.span`
  margin-right: auto;
  font-size: var(--font-size-compact);
  color: var(--color-text-primary);
`;export{Hw as $,Vy as A,eo as B,Dy as C,Cy as D,iy as E,dp as F,fy as G,iw as H,Er as I,vy as J,Zw as K,Sy as L,By as M,Wy as N,Oy as O,zw as P,Hy as Q,Py as R,tw as S,ew as T,nw as U,Ey as V,Hr as W,$w as X,jy as Y,Lf as Z,Uy as _,Qy as a,Wd as a$,vw as a0,_w as a1,ut as a2,Bt as a3,sy as a4,db as a5,mo as a6,Qw as a7,P1 as a8,Kw as a9,Ay as aA,er as aB,cw as aC,dw as aD,by as aE,Ap as aF,yy as aG,nr as aH,uw as aI,hw as aJ,fw as aK,wy as aL,xw as aM,fc as aN,my as aO,_y as aP,Fw as aQ,py as aR,Uv as aS,ue as aT,Hd as aU,ji as aV,Wl as aW,Zf as aX,gy as aY,rw as aZ,ow as a_,qw as aa,kt as ab,Oa as ac,Se as ad,Bd as ae,Kp as af,Jy as ag,Ky as ah,Ew as ai,Ww as aj,Yy as ak,Mg as al,Wa as am,Ft as an,Ly as ao,Gg as ap,Tr as aq,dy as ar,vd as as,Ny as at,$d as au,Dw as av,Pw as aw,hy as ax,I0 as ay,Bw as az,Zy as b,jw as b$,wr as b0,Dr as b1,Fy as b2,h0 as b3,Mi as b4,$y as b5,Pi as b6,xn as b7,fe as b8,vr as b9,Sw as bA,Wv as bB,Xw as bC,ri as bD,bo as bE,ex as bF,Lw as bG,Ji as bH,Oi as bI,Bi as bJ,ly as bK,wd as bL,go as bM,xr as bN,Nw as bO,Iw as bP,bl as bQ,um as bR,An as bS,Ng as bT,Og as bU,Rr as bV,Mw as bW,Vw as bX,Yw as bY,Wb as bZ,Kt as b_,Vn as ba,Fe as bb,Sd as bc,Aw as bd,Ne as be,$x as bf,or as bg,Gt as bh,to as bi,rr as bj,br as bk,Co as bl,yr as bm,Id as bn,Tt as bo,ar as bp,sl as bq,md as br,oi as bs,uy as bt,Uw as bu,cs as bv,Mx as bw,Gw as bx,Ow as by,Qv as bz,My as c,cy as c0,Xd as c1,fi as c2,np as c3,Yf as c4,cu as c5,bn as c6,Fi as c7,Tw as c8,Ag as c9,pg as ca,gw as cb,_r as cc,pw as cd,Gf as ce,mw as cf,xp as cg,Ta as ch,En as ci,Gd as cj,Rw as ck,Fa as cl,ll as cm,m0 as cn,v0 as co,qd as cp,Yd as cq,Cw as cr,ky as d,tr as e,Gy as f,qy as g,Xy as h,_i as i,bw as j,Iy as k,ww as l,up as m,yw as n,c0 as o,kw as p,w0 as q,lw as r,sw as s,Ry as t,Ty as u,aw as v,zy as w,xy as x,hp as y,If as z};
