import{j as s}from"./ext-react-jsx-runtime-Cf8x2fCZ.js";import w,{css as C,createGlobalStyle as vc,keyframes as dr}from"./ext-styled-components-DeiMR9EC.js";import{r as p,R as Cn}from"./ext-react-C0MU9AHG.js";import{h as Ls,l as xc}from"./logger-2_QM1wvD.js";import{v as De,gc as Tt,eu as At,gg as Is,f7 as ca,e9 as bc,eA as Ps,aY as yc}from"./same-curve-Bt3wqGEB.js";import"./ksp-enum-names-D_DgpWB2.js";import{R as wc,d as zn,H as kc,e as Fs,af as $c,a7 as _c}from"./use-command-XYLUbe1X.js";import{$ as jc,a0 as Sc,T as je,v as Mc,_ as Ec,r as io,N as Xo,e as Os,a1 as Ac,a2 as Rc,c as Ns,M as ur,t as hr,a3 as fr,a4 as Tc,a5 as Cc,a6 as Lc,a7 as Ds,a8 as Ic,a9 as Pc,aa as zs,B as Fc,E as da,ab as Oc,ac as Nc,ad as Dc,ae as zc,af as Bc,V as Bt,H as Hc,j as Bs,X as Wc,I as Hs,ag as Uc,S as Ws,ah as Us,O as ua,f as ha,s as Eo,A as on,ai as fa,aj as Xc,ak as Gc,x as Yc}from"./contributionsRead-B_gMXAzi.js";import{r as Xs}from"./ext-react-dom-DVisZhm3.js";import"./use-transmissions-D2UJ4JWO.js";import"./provider-patches-7GKD7dlZ.js";import{J as qc}from"./index-E8bj5Ltm.js";import{gridToPixels as Vc}from"./ext-ui-kit-grid-CYQFMmYG.js";const T1={colors:{text:{primary:"var(--color-text-primary)",muted:"var(--color-text-muted)",dim:"var(--color-text-dim)",faint:"var(--color-text-faint)",inverse:"var(--color-text-inverse)"},surface:{app:"var(--color-surface-app)",panel:"var(--color-surface-panel)",raised:"var(--color-surface-raised)",sunken:"var(--color-surface-sunken)"},border:{subtle:"var(--color-border-subtle)",strong:"var(--color-border-strong)"},accent:{fg:"var(--color-accent-fg)",bg:"var(--color-accent-bg)"},focus:"var(--color-focus)",palette:{go1:"var(--status-go-1)",go2:"var(--status-go-2)",go3:"var(--status-go-3)",go4:"var(--status-go-4)",nogo1:"var(--status-nogo-1)",nogo2:"var(--status-nogo-2)",nogo3:"var(--status-nogo-3)",warn1:"var(--status-warn-1)",warn2:"var(--status-warn-2)",warn3:"var(--status-warn-3)",warn4:"var(--status-warn-4)",info1:"var(--status-info-1)",onFill:"var(--status-on-fill)"},tag:{blueFg:"var(--color-tag-blue-fg)",blueBg:"var(--color-tag-blue-bg)",blueBorder:"var(--color-tag-blue-border)",purpleFg:"var(--color-tag-purple-fg)",purpleBg:"var(--color-tag-purple-bg)",purpleBorder:"var(--color-tag-purple-border)",yellowFg:"var(--color-tag-yellow-fg)",yellowBg:"var(--color-tag-yellow-bg)",yellowBorder:"var(--color-tag-yellow-border)",darkBrownBg:"var(--color-tag-dark-brown-bg)",darkBrownBorder:"var(--color-tag-dark-brown-border)",cyanFg:"var(--color-tag-cyan-fg)",orangeFg:"var(--color-tag-orange-fg)",redFg:"var(--color-tag-red-fg)"},marker:{prograde:"var(--color-marker-prograde)",normal:"var(--color-marker-normal)",radial:"var(--color-marker-radial)",maneuver:"var(--color-marker-maneuver)",target:"var(--color-marker-target)"},shadow:"var(--color-shadow)",scrim:"var(--color-scrim)",imagery:{ksc:"var(--color-imagery-ksc)",launchSite:"var(--color-imagery-launch-site)",contract:"var(--color-imagery-contract)",anomaly:"var(--color-imagery-anomaly)",other:"var(--color-imagery-other)"},highlight:"var(--color-highlight)",alarm:{set:"var(--color-alarm-set)",arm:"var(--color-alarm-arm)",fire:"var(--color-alarm-fire)",notice:"var(--color-alarm-notice)",offline:"var(--color-alarm-offline)",overlay:"var(--color-alarm-overlay)"},poll:{go:"var(--color-poll-go)",noGo:"var(--color-poll-no-go)",abort:"var(--color-poll-abort)",none:"var(--color-poll-none)"},diagram:{orbitBurn:"var(--color-diagram-orbit-burn)",orbitRetro:"var(--color-diagram-orbit-retro)",atmosphereOxygen:"var(--color-diagram-atmosphere-oxygen)",atmosphereInert:"var(--color-diagram-atmosphere-inert)",encounter:"var(--color-diagram-encounter)",flyby:"var(--color-diagram-flyby)",impact:"var(--color-diagram-impact)",depthAbove:"var(--color-diagram-depth-above)",depthLevel:"var(--color-diagram-depth-level)",depthBelow:"var(--color-diagram-depth-below)",dockingMisaligned:"var(--color-diagram-docking-misaligned)",signalLive:"var(--color-diagram-signal-live)",danger:"var(--color-diagram-danger)",power:"var(--color-diagram-power)"},data:["var(--color-data-1)","var(--color-data-2)","var(--color-data-3)","var(--color-data-4)","var(--color-data-5)","var(--color-data-6)","var(--color-data-7)","var(--color-data-8)","var(--color-data-9)","var(--color-data-10)","var(--color-data-11)","var(--color-data-12)","var(--color-data-13)","var(--color-data-14)","var(--color-data-15)","var(--color-data-16)","var(--color-data-17)","var(--color-data-18)","var(--color-data-19)","var(--color-data-20)","var(--color-data-21)","var(--color-data-22)","var(--color-data-23)","var(--color-data-24)"]},typography:{family:{mono:"var(--font-family-mono)"},size:{xs:"var(--font-size-xs)",sm:"var(--font-size-sm)",base:"var(--font-size-base)",lg:"var(--font-size-lg)"},microSize:"var(--font-size-2xs)",lineHeight:{flush:"var(--line-height-flush)",tight:"var(--line-height-tight)",body:"var(--line-height-body)",prose:"var(--line-height-prose)"},weight:{semibold:"var(--font-weight-semibold)",bold:"var(--font-weight-bold)"},iconSize:{control:"var(--icon-size-control)",standalone:"var(--icon-size-standalone)"}},radius:{regular:"var(--radius-regular)",floating:"var(--radius-floating)",displayFrame:"var(--radius-display-frame)",displayFrameAside:"var(--radius-display-frame-aside)",pill:"var(--radius-pill)",banner:"var(--radius-banner)"},space:{hair:"var(--space-hair)",2:"var(--space-2)",4:"var(--space-4)",6:"var(--space-6)",8:"var(--space-8)",10:"var(--space-10)",12:"var(--space-12)",16:"var(--space-16)",24:"var(--space-24)"},sizes:{controlHeight:"var(--control-height)",fab:"var(--fab-size)"},density:{related:{comfortable:"var(--gap-related-comfortable)",compact:"var(--gap-related-compact)",dense:"var(--gap-related-dense)",packed:"var(--gap-related-packed)"},section:{comfortable:"var(--gap-section-comfortable)",compact:"var(--gap-section-compact)"},panelGutter:"var(--gutter-panel)",screenGutter:"var(--gutter-screen)"},floating:{padding:"var(--inset-floating)"},borderWidth:{hairline:"var(--border-width-hairline)",strong:"var(--border-width-strong)"},motion:{standard:"var(--ease-standard)",emphasis:"var(--ease-emphasis)"}};function C1({children:e,layout:t="inline",...n}){return s.jsx(Zc,{$layout:t,...n,children:e})}const Kc={inline:C``,fill:C`
    width: 100%;
    height: 100%;
    flex: 1;
    min-height: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: var(--inset-empty-state);
  `},Zc=w.div`
  color: var(--color-text-muted);
  font-size: var(--font-size-compact);
  letter-spacing: calc(0.04em * var(--tracking-scale));

  ${({$layout:e})=>Kc[e]}
`,Oe={neutral:"var(--color-neutral-text)",info:"var(--color-info-text)",go:"var(--color-go-text)",caution:"var(--color-caution-text)",warn:"var(--color-warn-text)",nogo:"var(--color-nogo-text)",offline:"var(--color-offline-text)"},he={neutral:"var(--color-neutral-mark)",info:"var(--color-info-mark)",go:"var(--color-go-mark)",caution:"var(--color-caution-mark)",warn:"var(--color-warn-mark)",nogo:"var(--color-nogo-mark)",offline:"var(--color-offline-mark)"},Xn={neutral:"var(--color-neutral-status)",info:"var(--color-info-status)",go:"var(--color-go-status)",caution:"var(--color-caution-status)",warn:"var(--color-warn-status)",nogo:"var(--color-nogo-status)",offline:"var(--color-offline-status)"},pr={neutral:"var(--color-neutral-on-status)",info:"var(--color-info-on-status)",go:"var(--color-go-on-status)",caution:"var(--color-caution-on-status)",warn:"var(--color-warn-on-status)",nogo:"var(--color-nogo-on-status)",offline:"var(--color-offline-on-status)"},vn={neutral:"neutral",info:"info",go:"nominal",caution:"caution",warn:"warning",nogo:"critical",offline:"offline"};function L1(e){return e==="neutral"?"var(--color-border-subtle)":he[e]}function I1(e){const t=pr[e];return`
  background: ${Xn[e]};
  color: ${t};
  --color-neutral-text: ${t};
  --color-text-primary: ${t};
  --color-text-muted: ${t};
  --color-text-dim: ${t};
  --color-text-faint: ${t};
`}function Qc(){const e=Sc();return{register:e.register,update:e.update,subscribe:e.subscribe,getActiveHandles:e.getSnapshot}}const lo=jc(Qc),P1=lo.Context;function Jc({children:e}){return s.jsx(lo.Provider,{children:s.jsx(ed,{children:e})})}function ed({children:e}){const t=lo.useStore();return s.jsx(wc.Provider,{value:t,children:e})}const gr=lo.useStore,td=()=>()=>{},nd=[],pa=()=>nd;function od(){const e=gr();return p.useSyncExternalStore(e?e.subscribe:td,e?e.getActiveHandles:pa,e?e.getActiveHandles:pa)}const un=new WeakMap,Go=new WeakMap;function ga(e){for(const t of Go.get(e)??[])t()}function rd(e){return un.set(e,(un.get(e)??0)+1),ga(e),()=>{un.set(e,(un.get(e)??1)-1),ga(e)}}function Gs(){const e=gr();return p.useSyncExternalStore(t=>{if(!e)return()=>{};const n=Go.get(e)??new Set;return Go.set(e,n),n.add(t),()=>n.delete(t)},()=>e!==null&&(un.get(e)??0)>0,()=>!1)}const Dt={muted:"var(--color-text-muted)",faint:"var(--color-text-faint)"},ad={color:Dt.faint,"--color-neutral-text":Dt.faint,"--color-text-primary":Dt.faint,"--color-text-muted":Dt.faint,"--color-text-dim":Dt.faint};function F1(){return Object.entries(ad).map(([e,t])=>`${e}: ${t};`).join(`
`)}const sd={regular:C`
    font-weight: 400;
  `,semibold:C`
    font-weight: var(--font-weight-semibold);
  `},id={xs:C`
    font-size: var(--font-size-compact);
  `,sm:C`
    font-size: var(--font-size-value);
  `,base:C`
    font-size: var(--font-size-prose);
  `,lg:C`
    font-size: var(--font-size-figure);
  `};function ld({tone:e="neutral",level:t,spaced:n=!1,size:o,weight:r,children:a,...i}){return s.jsx(cd,{$color:e==="neutral"&&t!==void 0?Dt[t]:Oe[e],$spaced:n,$size:o,$weight:r,...i,children:a})}const cd=w.span`
  font-variant-numeric: tabular-nums;
  color: ${({$color:e})=>e};
  ${({$size:e})=>e&&id[e]}
  ${({$weight:e})=>e&&sd[e]}
  ${({$spaced:e})=>e&&"margin-left: var(--gap-lead-figure);"}
`,ma=e=>je(e),dd=e=>e.isFinite()&&e.greaterThan(De("s",1))?je(De("s",Math.round(e.in("s").valueOf())),{decimals:0}):je(e),pt={contact:{"in-contact":()=>"In contact","loss-in":e=>`LOS in ${ma(e)}`,"back-in":e=>`No contact, back in ${ma(e)}`,none:e=>e==="unpowered"?"No contact, no electric charge aboard":"No contact"},delay:{held:e=>`${dd(e)} signal delay`,absent:()=>"no signal path"},arrival:{expected:"Expected to arrive","likely-lost":"Likely lost"},sends:{now:()=>"Sends now",held:(e,t)=>t===void 0?`Held until ${je(e)}`:`Held until ${je(e)}, arrives ${je(t)}`}};function Ys(e){const{contact:t}=e,n=t.kind==="loss-in"||t.kind==="back-in"?pt.contact[t.kind](t.seconds):t.kind==="none"?pt.contact.none(t.reason):pt.contact[t.kind](),o=e.signalDelay===void 0?pt.delay.absent():pt.delay.held(e.signalDelay),r=e.sends==="now"&&e.arrival==="expected"?pt.sends.now():e.sends==="held"&&e.heldUntilUt!==void 0?pt.sends.held(e.heldUntilUt,e.arrivesUt):pt.arrival[e.arrival];return`${n} · ${o}
${r}`}function qs(e){if(e!==void 0)return e.arrival==="likely-lost"?"at-risk":e.sends==="held"?"held":void 0}function gt(e,t){return je({magnitude:e,unit:t})}function ud(e,t){const{limit:n,actual:o,unit:r}=t;if(n==null||o==null)return null;switch(e){case At.LimitReached:{const a=hd(t.quantity),i=`${gt(o,r)} of ${gt(n,r)}`;return t.facilityName?`the ${t.facilityName} holds ${i} ${a}`:`it holds ${i} ${a}`}case At.AlreadyAtMaximum:return`it is already at ${t.quantity||"level"} ${gt(o,r)} of ${gt(n,r)}`;case At.InsufficientFunds:return`it costs ${gt(Math.trunc(o),r)} and funds are ${gt(Math.trunc(n),r)}`;case At.InsufficientScience:return`it costs ${gt(o,r)} and science is ${gt(n,r)}`;default:return null}}function hd(e){return e.replace(/([a-z0-9])([A-Z])/g,"$1 $2").toLowerCase()}function va(e){return e&&Is(e)?.sentence||null}function fd(e){const t=e?.trim().replace(/\.$/,"");return t||null}function Rt(e){return co(e,"refused")}function Ao(e){return co(e,"unavailable")}function xa(e){return co(e,"likely to be refused")}function pd(e){return co(e,null)}function co(e,t){const n=Tt(e),o=(e.breach?ud(e.errorCode,e.breach):null)??fd(e.detail)??va(e.reason)??va(e.errorCode)??e.reason??e.errorCode;return t===null?n?`${n}: ${o}.`:`${o.charAt(0).toUpperCase()}${o.slice(1)}.`:n?`${n} ${t}: ${o}.`:`${t.charAt(0).toUpperCase()}${t.slice(1)}: ${o}.`}function mr(e){const n=Tt(e)||e.command||"The command";if(e.outcome==="refused"){const o=e.errorCode===void 0?"":gd(Rt({errorCode:e.errorCode,reason:e.reason,command:e.command,args:e.args,label:e.label,breach:e.breach,detail:e.detail}));return o?`${n} was refused: ${o}`:`${n} was refused.`}if(e.outcome==="errored"){const o=e.error?.message?.trim().replace(/\.$/,"");return o?`${n} failed: ${o}.`:`${n} failed.`}return`${n} ran.`}function gd(e){const t=e.indexOf(": ");return t===-1?e:e.slice(t+2)}function vr(e){return`${Tt(e)||e.command||"The command"}: no reply. May have run.`}function md(e){const t=e.inFlight.filter(n=>n.predictedPhase==="overdue"||n.predictedPhase==="lost");return{unconfirmed:t,hasUnconfirmed:t.length>0||(e.losses?.length??0)>0,hasFailure:(e.undelivered?.length??0)>0||(e.failures?.length??0)>0,dismiss:e.dismiss??(()=>{})}}function vd(e,t){const n=e===void 0||e.phase==="in-flight"||e.phase==="idle"?null:e.requestId,o=r=>(r.dispatchedAt??0)+(r.oneWaySeconds??0);return t.filter(r=>r.id!==n&&(r.predictedPhase==="awaiting-reply"||r.predictedPhase==="due")).sort((r,a)=>o(r)-o(a))}function Vs(e,t,n,o){let r=e,a=!1;for(const i of vd(t,n)){if(i.args===void 0){if(typeof i.commandedValue=="number"){r=i.commandedValue!==0,a=!0;continue}typeof r=="boolean"&&(r=!r,a=!0);continue}const l=Yo(i.args),c=l!==void 0?l:o?.(r,i.args);c!==void 0&&(a=!0,r=c)}return a?r:void 0}function xd(e,t,n,o=void 0,r){return e?"sent":n.some(a=>a.held===!0)?"held":Vs(o,t,n,r)===void 0?null:"modelled"}function bd(e,t,n,o=[],r){return t!=="modelled"?e:Vs(e,n,o,r)??e}function yd(e,t){return e===void 0||e.phase==="idle"?!1:e.phase==="in-flight"?!0:e.phase!=="confirmed"&&e.phase!=="found"?!1:t.some(n=>n.id===e.requestId)}function Yo(e){if(e===null||typeof e!="object")return;const t="state"in e?e.state:"enabled"in e?e.enabled:void 0;return typeof t=="boolean"?t:void 0}function Ks(e,t){switch(t){case"held":return`${e} held until contact returns`;case"sent":return`${e} sent, not yet received`;case"modelled":return`${e} shown as predicted: the command should have reached the craft, and its reply is on its way back`;default:return null}}function wd(e,t,n){if(t!=="held"&&t!=="modelled")return n;const o=Ks(e,t)??"";return{kind:t,caption:n===null?o:`${n.caption}. ${o}`}}const kd=5e3;function Ro(e){try{return JSON.stringify(e)??""}catch{return null}}const xr="Not connected to the mod. Nothing can be sent",$d=4e3,_d=8e3,jd=500,Sd="its state has not been read yet",Ht="SENT",Zs="Refused",Qs="No reply",Js="Found";function ei(e,t){return e.gateFor?e.gateFor(t):e.gate}function uo({command:e,toggle:t,unavailable:n,advise:o}){const r=e.handle,a=e.members?void 0:zn(e),i=e.options.label,[l,c]=p.useState("idle"),[d,u]=p.useState(null),[f,g]=p.useState(null),[m,v]=p.useState(!1),[x,b]=p.useState(0),[j,$]=p.useState(!1),M=p.useRef(null),E=r.streamDown===!0,A=ei(r,a),R=r.gateStopsPress===!0,P=t?.unavailable??n??(R&&o?Ao({errorCode:At.ModeUnavailable,detail:o,label:i,args:a}):null)??null,y=P===null&&t!==void 0&&(t.state===null||t.state===void 0)&&t.args(t.state)===void 0,O=P??(y?Ao({errorCode:At.ModeUnavailable,detail:Sd,label:i,args:a}):null),G=A?.blocked===!0&&R||P!==null,N=(A?.blocked===!0&&!R||A?.advisory===!0)&&O===null,L=p.useRef(!0),I=p.useRef(0);p.useEffect(()=>(L.current=!0,()=>{L.current=!1}),[]);const Y=r.founds,te=p.useRef(null),fe=p.useRef(Y?.length??0);p.useEffect(()=>{const X=Y?.length??0,ke=X>fe.current;fe.current=X;const me=Y?.[X-1],Be=te.current;if(!ke||!me||Be===null)return;const tt=me.label!==void 0&&me.label!==""&&Be.label!==void 0&&me.label!==Be.label,nt=me.args!==void 0&&Be.args!==void 0&&JSON.stringify(me.args)!==JSON.stringify(Be.args);tt||nt||(te.current=null,g(me),u(null),c("found"))},[Y]),p.useEffect(()=>{if(l!=="armed")return;const X=setTimeout(()=>c("idle"),$d);return()=>clearTimeout(X)},[l]),p.useEffect(()=>{if(l!=="refused"&&l!=="lost"&&l!=="found")return;const X=setTimeout(()=>{c("idle"),u(null),te.current=null,g(null)},_d);return()=>clearTimeout(X)},[l]);const Z=p.useRef(null);p.useEffect(()=>{if(x===0)return;const X=setTimeout(()=>v(!1),jd);return()=>clearTimeout(X)},[x]);const pe=p.useCallback((X=e)=>{const ke=X.members?void 0:zn(X),me=X.options.label,Be=I.current+1;I.current=Be,te.current=null,M.current=null,c("idle"),u(null),v(!0),b(ye=>ye+1),$(!0);const tt=(ye,ve)=>{Z.current?.seq===Be&&(Z.current=null),!(!L.current||I.current!==Be)&&(u(ve),c(ye),$(!1),ye!=="idle"&&v(!1))},nt=ye=>({errorCode:ye.errorCode,reason:ye.reason,command:ye.command,args:ye.args,label:ye.label??me,breach:ye.breach,detail:ye.detail}),ot=X.options;let ht;if(X.members){const ye=X.members.map(ve=>({...ve,options:{...ve.options,onRejected:K=>{ve.options.onRejected?.(K);const Q=ca(K);Q.kind==="refused"&&ve.options.onRefused?.(Rt({...nt(Q),label:Q.label??ve.options.label}))}}}));ht=kc(ye,X.set??{}).then(ve=>ve.failed>0?Promise.reject(ve.firstError):void 0)}else ot.before?.(ke),ht=X.handle.dangerouslySendWithoutInput(ke,me||ot.topic?{label:me,topic:ot.topic}:void 0);ht.then(ye=>{tt("idle",null),ot.onConfirmed?.(ye)},ye=>{const ve=ca(ye);if(X.members||(ot.onRejected?.(ye),ve.kind==="refused"&&ot.onRefused?.(Rt(nt(ve)))),ve.kind==="lost"){te.current={args:ke,label:me},tt("lost",null);return}if(ve.kind!=="refused"){tt("idle",null);return}tt("refused",nt(ve))})},[e]),{hasUnconfirmed:re,hasFailure:we}=md(r),q=r.status,le=j&&q?.phase==="in-flight"&&q.accepted!==!0&&(M.current===null||M.current===q.requestId),_e=m||le;p.useEffect(()=>{j&&M.current===null&&q?.phase==="in-flight"&&(M.current=q.requestId),Z.current!==null&&q?.phase==="in-flight"&&q.accepted===!0&&M.current===q.requestId&&(Z.current=null)},[j,q]);const be=t?r.inFlight.filter(t.rows??(()=>!0)):[],_=t?xd(_e,q,be,t.state,t.modelled):null,U=t?bd(t.state,_,q,be,t.modelled):void 0,ee=bc(),ge=p.useRef(void 0),ae=p.useRef(void 0),[Ye,ze]=p.useState(null),Me=q?.phase==="confirmed"?q.requestId:null;p.useEffect(()=>{if(Me===null)return;const X=setTimeout(()=>ze(Me),kd);return()=>clearTimeout(X)},[Me]);const He=p.useRef(null);t!==void 0&&_==="modelled"&&q!==void 0&&q.phase!=="idle"&&ge.current!==void 0&&U===ge.current&&(He.current=q.requestId);const Pe=p.useRef(null);q?.phase==="in-flight"&&be.some(X=>X.id===q.requestId&&X.held===!0)&&(Pe.current=q.requestId);const V=(q?.phase==="confirmed"||q?.phase==="found"&&q.outcome==="ran")&&Pe.current===q.requestId&&be.some(X=>X.id===q.requestId&&X.predictedPhase!=="overdue"&&X.predictedPhase!=="lost");t!==void 0&&ge.current!==void 0&&t.state===ge.current&&t.state!==ae.current&&(ge.current=void 0,ae.current=void 0);const ce=t!==void 0&&_!=="modelled"&&ge.current!==void 0&&t.state===ae.current&&(V||Me!==null&&Me!==Ye&&He.current===Me)?ge.current:U,Ve=(yd(q,r.inFlight)||q?.phase==="confirmed"&&ge.current!==void 0&&t?.state===ae.current)&&ge.current!==void 0?ge.current:ce,Ee=p.useRef(Ve);Ee.current=Ve;const Vt=p.useCallback(X=>{if(E||G)return;if(t){const me=t.args(Ee.current);if(me===void 0)return;ge.current=Yo(me),ae.current=t.state,ge.current!==void 0&&(Ee.current=ge.current),pe({...e,args:me});return}if(l==="refused"||l==="lost"||l==="found"){u(null),g(null),te.current=null,c("idle");return}if(X){if(_e)return;if(l!=="armed"){$t.current=Ro(a),et.current=ee,c("armed");return}}const ke=Ro(a);ke!==null&&Z.current?.key===ke||(pe(),Z.current=ke===null?null:{key:ke,seq:I.current})},[l,_e,E,G,pe,a,t,e,ee]),$t=p.useRef(null),et=p.useRef(ee);p.useEffect(()=>{l==="armed"&&(Ro(a)!==$t.current||ee!==et.current)&&c("idle")},[l,a,ee]);const Ae=l==="refused"||l==="lost"||l==="found"?l:_e?"sent":G?"blocked":l,Ke=Ae==="blocked"||O!==null?null:N&&A?(A.advisory?pd:xa)({...A,label:A.label??i,args:A.args??a}):o?xa({errorCode:At.ModeUnavailable,detail:o,label:i,args:a}):null;return{phase:Ae,isSent:Ae==="sent",isArmed:Ae==="armed",isRefused:Ae==="refused",isLost:Ae==="lost",isFound:Ae==="found",isBlocked:Ae==="blocked",isOffline:E&&Ae!=="sent",isUnavailable:O!==null,isAdvised:Ke!==null,adviceText:Ke,command:e,refusalText:d?Rt(d):O!==null?O:Ae==="blocked"&&A?Ao({...A,label:A.label??i,args:A.args??a}):null,foundText:f?mr(f):null,lossText:Ae==="lost"?vr({args:a,label:i}):null,pressWith:X=>{if(E)return;const ke=zn(X),me=X.handle===r?t?.modelled?.(t.state,ke):void 0;ge.current=Yo(ke)??(typeof me=="boolean"?me:void 0),ae.current=t?.state,pe(X)},toggleAsked:t?ge.current??null:null,toggleView:t?{shown:ce,on:typeof ce=="number"?ce>0:ce===!0,word:_==="sent"?t.sentWord??Ht:t.word(ce),reserve:[...t.words,t.sentWord??Ht],confirmation:_,unavailable:O,marking:wd(t.name,_,t.marking??null),sentence:Ks(t.name,_)}:null,hasUnconfirmed:re,hasFailure:we,press:Vt}}function Md({command:e,unavailable:t,advise:n}){const o=uo({command:{kind:"bound",handle:e.handle,args:void 0,options:e.options},unavailable:t,advise:n}),r=ni(o),a=o.isBlocked||o.isUnavailable||o.isOffline||t!=null;return ti(o,a,r,i=>{if(a)return;const l=e.toArgs(i);l!==void 0&&o.pressWith(Fs(e.handle,l,e.options))},t??null)}function Ed({command:e,unavailable:t,advise:n}){const o=uo({command:e,unavailable:t,advise:n}),r=ni(o),a=o.isBlocked||o.isUnavailable||o.isOffline||t!=null;return ti(o,a,r,()=>{a||o.press(!1)},t??null)}function ti(e,t,n,o,r){const a=e.command.handle,i=e.isBlocked&&!e.isUnavailable,l=e.isSent?Ht:e.isRefused?Zs:e.isLost?Qs:e.isFound?Js:null,c=a.sendStatus,d=c===void 0?void 0:Ys(c),u=e.foundText??e.refusalText??(e.isLost?e.lossText:null),f=u??(e.isSent?"Sent, not yet received":e.isOffline?xr:r??([e.adviceText,d].filter(Boolean).join(`
`)||void 0));return{control:e,send:o,word:l,tip:f??void 0,inert:t,edge:{"data-command-edge":i?"blocked":e.isLost||e.isRefused||e.hasUnconfirmed||e.hasFailure?"warn":void 0,"data-command-phase":e.phase,"data-stream":e.isOffline?"down":void 0,"data-predicted":i?void 0:qs(c)??(e.isAdvised?"at-risk":void 0),"aria-disabled":t?!0:void 0},announce:n?null:u??(e.isSent?"Sent, not yet received":null)}}function ni(e){return Gs()&&e.command.handle.railed===!0}const oi=C`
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
`,Ad=C`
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
`,qt=C`
  &:focus-visible {
    outline: 2px solid var(--color-focus);
    outline-offset: 2px;
  }
`,jn=C`
  &:focus-visible {
    outline: 2px solid var(--color-focus);
    outline-offset: -2px;
  }
`,Rd=C`
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
`,dt=w.span`
  ${Rd}
`;function kt({children:e,"aria-label":t,visuallyHidden:n=!1,additionsOnly:o=!1,assertive:r=!1,as:a="span",className:i}){const c={role:n?void 0:r?"alert":"status","aria-live":r?"assertive":"polite","aria-atomic":o?"false":"true","aria-label":t,className:i,"data-live-region":""};return n?s.jsx(dt,{as:a,...c,children:e}):p.createElement(a,c,e)}const qo="data-restoring-focus",Td=120,Cd=48,Ld=600,Id=120,To=new Set,ba=e=>e.toLowerCase().replace(/[^a-z0-9]+/g," ").trim();function Sn(e){return ri(e,"below")}function ri(e,t){const[n,o]=p.useState(null),[r,a]=p.useState(!1),[i,l]=p.useState(!1),[c,d]=p.useState(!1),[u,f]=p.useState(!1),[g,m]=p.useState(!1),v=p.useRef(null),x=p.useRef(null),b=p.useRef(!1),j=p.useRef(!1),$=p.useRef(!1),M=p.useRef(null),E=p.useRef(null),A=e!=null&&e!==""?e:null,R=n!==null&&(r||i||c||u||g),P=p.useCallback(()=>{M.current!==null&&clearTimeout(M.current),M.current=null,E.current!==null&&clearTimeout(E.current),E.current=null},[]),y=p.useCallback(()=>{P(),o(null),a(!1),l(!1),d(!1),f(!1),m(!1),b.current=!1},[P]);p.useEffect(()=>{const N=v.current;if(!R||N===null)return;const L={anchor:N,close:y};for(const I of To)if(I.anchor!==N&&(I.anchor.contains(N)&&I.close(),N.contains(I.anchor))){y();return}return To.add(L),()=>{To.delete(L)}},[R,y]),p.useEffect(()=>{if(!u)return;const N=()=>{const I=document.getSelection(),Y=I!==null&&!I.isCollapsed&&x.current?.contains(I.anchorNode)===!0;!b.current&&!Y&&f(!1)},L=()=>{b.current=!1,N()};return document.addEventListener("pointerup",L),document.addEventListener("selectionchange",N),()=>{document.removeEventListener("pointerup",L),document.removeEventListener("selectionchange",N)}},[u]),p.useEffect(()=>{if(!R)return;const N=L=>{const I=L.target;I instanceof Node&&(v.current?.contains(I)||x.current?.contains(I)||y())};return document.addEventListener("pointerdown",N,!0),()=>document.removeEventListener("pointerdown",N,!0)},[R,y]);const O=p.useCallback(()=>{P(),M.current=setTimeout(()=>{M.current=null,a(!1),d(!1)},Id)},[P]);if(p.useEffect(()=>P,[P]),p.useEffect(()=>{A===null&&(j.current=!1,y())},[A,y]),p.useEffect(()=>{if(n!==null)return window.addEventListener("scroll",y,!0),window.addEventListener("resize",y),()=>{window.removeEventListener("scroll",y,!0),window.removeEventListener("resize",y)}},[n,y]),p.useEffect(()=>{if(!R||A===null)return;const N=L=>{L.key==="Escape"&&(L.stopPropagation(),y())};return document.addEventListener("keydown",N,!0),()=>document.removeEventListener("keydown",N,!0)},[R,A,y]),A===null)return{anchor:{},tip:null};const G=N=>{v.current=N;const L=N.getBoundingClientRect();o({top:L.bottom,left:L.left,above:t==="above"?L.top>=Cd:window.innerHeight-L.bottom<Td,anchorTop:L.top})};return{anchor:{"data-tooltip":A,onPointerEnter:N=>{N.pointerType!=="touch"&&(P(),$.current=!0)},onPointerMove:N=>{if(N.pointerType==="touch"||!$.current)return;$.current=!1;const L=N.currentTarget;E.current=setTimeout(()=>{E.current=null,G(L),a(!0)},Ld)},onPointerLeave:()=>{$.current=!1,O()},onPointerDown:N=>{$.current=!1,j.current=!0,N.pointerType!=="touch"&&y()},onPointerUp:N=>{if(j.current=!1,N.pointerType==="touch"){if(g){y();return}G(N.currentTarget),m(!0)}},onFocus:N=>{j.current||document.documentElement.hasAttribute(qo)||(G(N.currentTarget),l(!0))},onBlur:()=>{l(!1),!r&&!c&&!g&&o(null)}},tip:R?Xs.createPortal(s.jsx(Pd,{ref:x,at:n,text:A,onPress:()=>{b.current=!0,f(!0)},onPointerEnter:()=>{P(),d(!0)},onPointerLeave:O}),document.body):null}}const Pd=p.forwardRef(function({at:t,text:n,onPress:o,onPointerEnter:r,onPointerLeave:a},i){const l=t.above?{bottom:window.innerHeight-t.anchorTop}:{top:t.top};return s.jsx(Od,{ref:i,"aria-hidden":"true","data-tooltip-tip":"","data-above":t.above?"":void 0,onPointerEnter:r,onPointerLeave:a,onPointerDown:c=>{c.stopPropagation(),o()},onPointerUp:c=>c.stopPropagation(),onClick:c=>c.stopPropagation(),style:{...l,left:t.left,"--tip-left":`${t.left}px`},children:n})});function Mt(e,t){return(...n)=>{typeof e=="function"&&e(...n),t?.(...n)}}function Se({text:e,children:t,focusable:n=!1,announce:o=!0,placement:r="below"}){const{anchor:a,tip:i}=ri(e,r);if(e==null||e==="")return s.jsx(s.Fragment,{children:t});const l=t.props,c=l["aria-label"],d=!o||typeof c=="string"&&ba(c).includes(ba(e));return s.jsxs(s.Fragment,{children:[p.cloneElement(t,{"data-tooltip":e,onPointerEnter:Mt(l.onPointerEnter,a.onPointerEnter),onPointerMove:Mt(l.onPointerMove,a.onPointerMove),onPointerLeave:Mt(l.onPointerLeave,a.onPointerLeave),onPointerDown:Mt(l.onPointerDown,a.onPointerDown),onPointerUp:Mt(l.onPointerUp,a.onPointerUp),onFocus:Mt(l.onFocus,a.onFocus),onBlur:Mt(l.onBlur,a.onBlur),"aria-description":d?l["aria-description"]:e,tabIndex:n?l.tabIndex??0:l.tabIndex}),i,n&&s.jsx(Fd,{})]})}const Fd=vc`
  [data-tooltip][tabindex]:not(button, a, input, select, textarea, summary):focus-visible {
    outline: 2px solid var(--color-focus);
    outline-offset: 2px;
  }
`,Od=w.div`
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
`;function Nd(e){return e==="neutral"?"go":e}const Gn=e=>C`
  background: ${Xn[e]};
  border-color: ${Xn[e]};
  color: ${pr[e]};
`,Dd=e=>C`
  border-color: ${he[e]};
  color: ${Oe[e]};
`,ya={default:C`
    background: var(--color-surface-raised);
    border-color: var(--color-border-strong);
    color: var(--color-text-primary);
  `,ghost:C`
    background: none;
    border-color: var(--color-border-strong);
    /* Clears 4.5:1 on the app background. */
    color: var(--color-text-muted);
  `},zd=C`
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
`,Bd=C`
  @media (pointer: coarse) {
    padding: 0;
  }
`;function Hd(e,t){return e==="text"?zd:e==="primary"?Gn(t):t==="neutral"?ya[e]:C`
    ${ya[e]}
    ${Dd(t)}
  `}const Wd=C`
  @media (hover: hover) {
    &:hover:not(:disabled):not([aria-disabled="true"]) {
      border-color: var(--color-text-faint);
      color: var(--color-text-primary);
    }
  }
`,Ud={sm:C`
    font-size: var(--font-size-caption);
    padding: var(--inset-control-small);
  `,md:C`
    font-size: var(--font-size-compact);
    padding: var(--inset-control);
  `},Xd=C`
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
`,ai=w.button`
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

  ${({$size:e})=>Ud[e]}
  ${({$variant:e,$tone:t})=>Hd(e,t)}
  ${({$pressed:e,$tone:t})=>e?Gn(Nd(t)):""}

  ${({$variant:e,$pressed:t})=>e==="primary"||e==="text"||t?"":Wd}
  ${qt}
  &[data-held-button] {
    position: relative;
  }

  ${Xd}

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

  ${({$variant:e})=>e==="text"?Bd:""}
`,br=w.button`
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
    ${Gn("go")}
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
    ${Gn("go")}
  }
  ${qt}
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
`;function si(e){let t="";return p.Children.forEach(e,n=>{if(typeof n=="string"||typeof n=="number"){t+=String(n);return}p.isValidElement(n)&&(t+=si(n.props.children))}),t.replace(/\s+/g," ").trim()}function ii({label:e,children:t,disabledReason:n}){return Gd({label:e,children:t,disabledReason:n})}function Gd({label:e,children:t,disabledReason:n}){const o=e!==void 0&&e!==""&&e!==si(t)?e:null;return n!==void 0&&n!==""?o===null?n:`${o}: ${n}`:o}function li(e,t){return e===!0&&t!==void 0&&t!==""}function ci(e){e.preventDefault(),e.stopPropagation()}function di(e,t,n){return t===null||e.props["data-tooltip"]!==void 0?e:s.jsx(Se,{text:t,announce:n,children:e})}const O1=p.forwardRef(function(t,n){if(t.command)return s.jsx(Yd,{...t,command:t.command,ref:n});const{command:o,unavailable:r,...a}=t;return s.jsx(ui,{...a,ref:n})}),Yd=p.forwardRef(function({command:t,unavailable:n,onClick:o,...r},a){const i=Ed({command:t,unavailable:n});return s.jsxs(s.Fragment,{children:[s.jsx(Se,{text:i.tip,children:s.jsx(ui,{...r,...i.edge,ref:a,word:i.word,onClick:l=>{i.inert||(i.send(),o?.(l))}})}),s.jsx(kt,{visuallyHidden:!0,children:i.announce})]})}),ui=p.forwardRef(function({label:t,icon:n,type:o,word:r,...a},i){return s.jsx(qd,{ref:i,type:o??"button","aria-label":t,...a,children:s.jsx(hi,{label:t,icon:n,word:r})})}),qd=w.button`
  ${Ad}
`;function hi({label:e,icon:t,word:n}){const o=p.useRef(null),r=p.useRef(null),[a,i]=p.useState(!0);return p.useLayoutEffect(()=>{const l=o.current,c=r.current;if(!l||!c)return;const d=()=>{i(c.scrollWidth<=l.clientWidth)};if(d(),typeof ResizeObserver>"u")return;const u=new ResizeObserver(d);return u.observe(l),u.observe(c),()=>u.disconnect()},[]),s.jsxs(Vd,{ref:o,children:[s.jsx(Kd,{ref:r,"aria-hidden":"true",children:e}),a?s.jsx(Zd,{"aria-hidden":"true",$hidden:!!n,children:e}):s.jsx(Jd,{"aria-hidden":"true","data-fit-label-icon":"",children:t}),a&&n?s.jsx(Qd,{"aria-hidden":"true",children:n}):null]})}const Vd=w.span`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  /* Shrinks to what the parent allows, so an overlong label is detected rather than overflowing its cell. */
  min-width: 0;
  width: 100%;
`,Kd=w.span`
  position: absolute;
  left: 0;
  top: 0;
  visibility: hidden;
  pointer-events: none;
  white-space: nowrap;
`,Zd=w.span`
  /* nowrap, so a label that does not fit overflows and the measurement stays honest. */
  white-space: nowrap;
  ${({$hidden:e})=>e?"visibility: hidden;":""}
`,Qd=w.span`
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  white-space: nowrap;
  pointer-events: none;
  font-size: var(--font-size-caption);
  letter-spacing: calc(0.08em * var(--tracking-scale));
`,Jd=w.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
`;/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fi=(...e)=>e.filter((t,n,o)=>!!t&&t.trim()!==""&&o.indexOf(t)===n).join(" ").trim();/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eu=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tu=e=>e.replace(/^([A-Z])|[\s-_]+(\w)/g,(t,n,o)=>o?o.toUpperCase():n.toLowerCase());/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wa=e=>{const t=tu(e);return t.charAt(0).toUpperCase()+t.slice(1)};/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Co={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nu=e=>{for(const t in e)if(t.startsWith("aria-")||t==="role"||t==="title")return!0;return!1},ou=p.createContext({}),ru=()=>p.useContext(ou),au=p.forwardRef(({color:e,size:t,strokeWidth:n,absoluteStrokeWidth:o,className:r="",children:a,iconNode:i,...l},c)=>{const{size:d=24,strokeWidth:u=2,absoluteStrokeWidth:f=!1,color:g="currentColor",className:m=""}=ru()??{},v=o??f?Number(n??u)*24/Number(t??d):n??u;return p.createElement("svg",{ref:c,...Co,width:t??d??Co.width,height:t??d??Co.height,stroke:e??g,strokeWidth:v,className:fi("lucide",m,r),...!a&&!nu(l)&&{"aria-hidden":"true"},...l},[...i.map(([x,b])=>p.createElement(x,b)),...Array.isArray(a)?a:[a]])});/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const B=(e,t)=>{const n=p.forwardRef(({className:o,...r},a)=>p.createElement(au,{ref:a,iconNode:t,className:fi(`lucide-${eu(wa(e))}`,`lucide-${e}`,o),...r}));return n.displayName=wa(e),n};/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const su=[["path",{d:"M12 17V3",key:"1cwfxf"}],["path",{d:"m6 11 6 6 6-6",key:"12ii2o"}],["path",{d:"M19 21H5",key:"150jfl"}]],iu=B("arrow-down-to-line",su);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lu=[["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"m19 12-7 7-7-7",key:"1idqje"}]],cu=B("arrow-down",lu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const du=[["path",{d:"M8 3 4 7l4 4",key:"9rb6wj"}],["path",{d:"M4 7h16",key:"6tx8e3"}],["path",{d:"m16 21 4-4-4-4",key:"siv7j2"}],["path",{d:"M20 17H4",key:"h6l3hr"}]],uu=B("arrow-left-right",du);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hu=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],fu=B("arrow-left",hu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pu=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],gu=B("arrow-right",pu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mu=[["path",{d:"M5 3h14",key:"7usisc"}],["path",{d:"m18 13-6-6-6 6",key:"1kf1n9"}],["path",{d:"M12 7v14",key:"1akyts"}]],vu=B("arrow-up-to-line",mu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xu=[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]],bu=B("arrow-up",xu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yu=[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0",key:"vwvbt9"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",key:"11g9vi"}]],wu=B("bell",yu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ku=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],$u=B("check",ku);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _u=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],ju=B("chevron-down",_u);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Su=[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]],Mu=B("chevron-left",Su);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Eu=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],Au=B("chevron-right",Eu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ru=[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]],Tu=B("chevron-up",Ru);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cu=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M12 3v18",key:"108xh3"}]],Lu=B("columns-2",Cu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Iu=[["rect",{width:"14",height:"8",x:"5",y:"2",rx:"2",key:"wc9tft"}],["rect",{width:"20",height:"8",x:"2",y:"14",rx:"2",key:"w68u3i"}],["path",{d:"M6 18h2",key:"rwmk9e"}],["path",{d:"M12 18h6",key:"aqd8w3"}]],Pu=B("computer",Iu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fu=[["path",{d:"M20 4v7a4 4 0 0 1-4 4H4",key:"6o5b7l"}],["path",{d:"m9 10-5 5 5 5",key:"1kshq7"}]],Ou=B("corner-down-left",Fu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nu=[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5V19A9 3 0 0 0 21 19V5",key:"1wlel7"}],["path",{d:"M3 12A9 3 0 0 0 21 12",key:"mv7ke4"}]],Du=B("database",Nu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zu=[["circle",{cx:"12",cy:"12",r:"1",key:"41hilf"}],["circle",{cx:"19",cy:"12",r:"1",key:"1wjl8i"}],["circle",{cx:"5",cy:"12",r:"1",key:"1pcz8c"}]],Bu=B("ellipsis",zu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hu=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]],Wu=B("file-text",Hu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uu=[["circle",{cx:"12",cy:"5",r:"1",key:"gxeob9"}],["circle",{cx:"19",cy:"5",r:"1",key:"w8mnmm"}],["circle",{cx:"5",cy:"5",r:"1",key:"lttvr7"}],["circle",{cx:"12",cy:"12",r:"1",key:"41hilf"}],["circle",{cx:"19",cy:"12",r:"1",key:"1wjl8i"}],["circle",{cx:"5",cy:"12",r:"1",key:"1pcz8c"}],["circle",{cx:"12",cy:"19",r:"1",key:"lyex9k"}],["circle",{cx:"19",cy:"19",r:"1",key:"shf9b7"}],["circle",{cx:"5",cy:"19",r:"1",key:"bfqh0e"}]],Xu=B("grip",Uu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gu=[["path",{d:"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5",key:"mvr1a0"}]],Yu=B("heart",Gu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qu=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}],["path",{d:"M12 7v5l4 2",key:"1fdv2h"}]],Vu=B("history",qu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ku=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"r6nss1"}]],Zu=B("house",Ku);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qu=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]],Ju=B("info",Qu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eh=[["path",{d:"M21 17a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-2Z",key:"jg2n2t"}],["path",{d:"M6 15v-2",key:"gd6mvg"}],["path",{d:"M12 15V9",key:"8c7uyn"}],["circle",{cx:"12",cy:"6",r:"3",key:"1gm2ql"}]],th=B("joystick",eh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nh=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],oh=B("layers",nh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rh=[["path",{d:"M16.8 11.2c.8-.9 1.2-2 1.2-3.2a6 6 0 0 0-9.3-5",key:"1fkcox"}],["path",{d:"m2 2 20 20",key:"1ooewy"}],["path",{d:"M6.3 6.3a4.67 4.67 0 0 0 1.2 5.2c.7.7 1.3 1.5 1.5 2.5",key:"10m8kw"}],["path",{d:"M9 18h6",key:"x1upvd"}],["path",{d:"M10 22h4",key:"ceow96"}]],ah=B("lightbulb-off",rh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sh=[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",key:"1gvzjb"}],["path",{d:"M9 18h6",key:"x1upvd"}],["path",{d:"M10 22h4",key:"ceow96"}]],ih=B("lightbulb",sh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lh=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]],ch=B("lock",lh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dh=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3",key:"1dcmit"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3",key:"1e4gt3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3",key:"wsl5sc"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3",key:"18trek"}]],uh=B("maximize",dh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hh=[["path",{d:"M4 5h16",key:"1tepv9"}],["path",{d:"M4 12h16",key:"1lakjw"}],["path",{d:"M4 19h16",key:"1djgab"}]],fh=B("menu",hh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ph=[["path",{d:"M6 18h8",key:"1borvv"}],["path",{d:"M3 22h18",key:"8prr45"}],["path",{d:"M14 22a7 7 0 1 0 0-14h-1",key:"1jwaiy"}],["path",{d:"M9 14h2",key:"197e7h"}],["path",{d:"M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z",key:"1bmzmy"}],["path",{d:"M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3",key:"1drr47"}]],gh=B("microscope",ph);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mh=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3",key:"hohbtr"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3",key:"5jw1f3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3",key:"198tvr"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3",key:"ph8mxp"}]],vh=B("minimize",mh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xh=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1",key:"kaeet6"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1",key:"1wsw3u"}]],bh=B("pause",xh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yh=[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",key:"1a8usu"}],["path",{d:"m15 5 4 4",key:"1mk7zo"}]],wh=B("pencil",yh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kh=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]],$h=B("play",kh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _h=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],jh=B("plus",_h);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sh=[["path",{d:"M16.247 7.761a6 6 0 0 1 0 8.478",key:"1fwjs5"}],["path",{d:"M19.075 4.933a10 10 0 0 1 0 14.134",key:"ehdyv1"}],["path",{d:"M4.925 19.067a10 10 0 0 1 0-14.134",key:"1q22gi"}],["path",{d:"M7.753 16.239a6 6 0 0 1 0-8.478",key:"r2q7qm"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]],Mh=B("radio",Sh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Eh=[["rect",{width:"20",height:"12",x:"2",y:"6",rx:"2",key:"9lu3g6"}]],Ah=B("rectangle-horizontal",Eh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rh=[["rect",{width:"12",height:"20",x:"6",y:"2",rx:"2",key:"1oxtiu"}]],Th=B("rectangle-vertical",Rh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ch=[["path",{d:"M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5",key:"qeys4"}],["path",{d:"M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09",key:"u4xsad"}],["path",{d:"M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z",key:"676m9"}],["path",{d:"M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05",key:"92ym6u"}]],Lh=B("rocket",Ch);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ih=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],Ph=B("rotate-ccw",Ih);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fh=[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8",key:"1p45f6"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}]],Oh=B("rotate-cw",Fh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nh=[["circle",{cx:"6",cy:"19",r:"3",key:"1kj8tv"}],["path",{d:"M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15",key:"1d8sl"}],["circle",{cx:"18",cy:"5",r:"3",key:"gq8acd"}]],Dh=B("route",Nh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zh=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M3 12h18",key:"1i2n21"}]],Bh=B("rows-2",zh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hh=[["path",{d:"M4 10a7.31 7.31 0 0 0 10 10Z",key:"1fzpp3"}],["path",{d:"m9 15 3-3",key:"88sc13"}],["path",{d:"M17 13a6 6 0 0 0-6-6",key:"15cc6u"}],["path",{d:"M21 13A10 10 0 0 0 11 3",key:"11nf8s"}]],Wh=B("satellite-dish",Hh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uh=[["path",{d:"m13.5 6.5-3.148-3.148a1.205 1.205 0 0 0-1.704 0L6.352 5.648a1.205 1.205 0 0 0 0 1.704L9.5 10.5",key:"dzhfyz"}],["path",{d:"M16.5 7.5 19 5",key:"1ltcjm"}],["path",{d:"m17.5 10.5 3.148 3.148a1.205 1.205 0 0 1 0 1.704l-2.296 2.296a1.205 1.205 0 0 1-1.704 0L13.5 14.5",key:"nfoymv"}],["path",{d:"M9 21a6 6 0 0 0-6-6",key:"1iajcf"}],["path",{d:"M9.352 10.648a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l4.296-4.296a1.205 1.205 0 0 0 0-1.704l-2.296-2.296a1.205 1.205 0 0 0-1.704 0z",key:"nv9zqy"}]],Xh=B("satellite",Uh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gh=[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",key:"1c8476"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",key:"1ydtos"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7",key:"t51u73"}]],Yh=B("save",Gh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qh=[["path",{d:"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915",key:"1i5ecw"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],Vh=B("settings",qh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kh=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}]],Zh=B("square",Kh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qh=[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]],Jh=B("star",Qh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ef=[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]],tf=B("trash-2",ef);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nf=[["path",{d:"M9 14 4 9l5-5",key:"102s5s"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11",key:"f3b9sd"}]],of=B("undo-2",nf);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rf=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]],af=B("volume-2",rf);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sf=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15",key:"1ewh16"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15",key:"5ykzw1"}]],lf=B("volume-x",sf);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cf=[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z",key:"1ngwbx"}]],df=B("wrench",cf);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uf=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],hf=B("x",uf),ff="var(--icon-size-control)",pf={strokeWidth:1.8,"aria-hidden":!0};function H(e,t){const n=p.forwardRef(({label:o,size:r=ff,style:a,...i},l)=>{const c=typeof r=="number"?{size:r,style:a}:{style:{width:r,height:r,...a}},d=o?{role:"img","aria-label":o,"aria-hidden":!1}:{};return s.jsx(e,{...pf,...t,...d,...i,...c,ref:l})});return n.displayName=e.displayName??e.name,n}const N1=H(Xu),D1=H(Dh),z1=H(Lh),B1=H(Bu),H1=H(th),W1=H(Vu),U1=H(Zu),X1=H(Ju),G1=H(ch),Y1=H(Mh),q1=H(af),V1=H(lf),K1=H(wu),Z1=H(oh),Q1=H(Vh),J1=H(Xh),ey=H(Wh),ty=H(uh),ny=H(vh),oy=H(Du),ry=H(Pu),ay=H(Wu),sy=H(jh,{strokeWidth:2.4}),pi=H(hf),iy=H(wh),ly=H(Yh),cy=H(tf),dy=H($u),gf=H(Jh),uy=H(Yu),hy=H(fh),mf=H(gh),fy=H($h),py=H(bh),gy=H(Zh),my=H(Tu),vy=H(ju),xy=H(Mu),by=H(Au),yy=H(fu),wy=H(uu),ky=H(bu),$y=H(gu),_y=H(cu),jy=H(vu),Sy=H(iu),My=H(of),Ey=H(Oh),Ay=H(Ph),Ry=H(Lu),Ty=H(Ah),Cy=H(Bh),Ly=H(Th),gi=H(Ou),vf=B("space-helmet",[["path",{d:"M4 11a8 8 0 0 1 16 0v3a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z",key:"shell"}],["path",{d:"M10.5 8h3a3.5 3.5 0 0 1 0 7h-3a3.5 3.5 0 0 1 0-7z",key:"visor"}],["path",{d:"M8 19v2h8v-2",key:"neck"}]]),xf=B("space-helmet-visor-up",[["path",{d:"M4 11a8 8 0 0 1 16 0v3a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z",key:"shell"}],["path",{d:"M8 7.5C9.5 5 14.5 5 16 7.5",key:"visor"}],["circle",{cx:"12",cy:"12.5",r:"2",fill:"currentColor",key:"face"}],["path",{d:"M8 19v2h8v-2",key:"neck"}]]),Iy=H(vf),Py=H(xf),Fy=H(df),Oy=H(ih),Ny=H(ah),xn="@container (width < 8rem)",yr="max(0.075em, 1.25px)",ue={current:{shape:"ring",glyph:"○",color:"var(--color-elsewhere-mark)",cssVar:"--color-elsewhere-mark",fallback:"rgb(170 156 255)",hollowDomSize:"max(calc(0.3em + 2px), 6px)",canvasRadius:5},held:{shape:"square",glyph:"■",color:"var(--color-warn-mark)",cssVar:"--color-warn-mark",fallback:"rgb(217 161 59)",domSize:"max(0.3em, 4px)",hollowDomSize:"max(calc(0.3em + 2px), 6px)",canvasRadius:4},modelled:{shape:"triangle",glyph:"▲",color:"var(--color-modelled-mark)",cssVar:"--color-modelled-mark",fallback:"rgb(138 180 248)",domSize:"max(calc(0.3em + 1px), 5px)",hollowDomSize:"max(calc(0.3em + 3px), 7px)",canvasRadius:5}},Vo=ue.held.domSize,Yn=ue.modelled.domSize,wr="0.14em",Dy=Yn,zy=ue.modelled.hollowDomSize,bf=C`
  &::after {
    content: "";
    display: inline-block;
    width: calc(${Vo} + ${wr});
  }
`,yf=C`
  &::after {
    content: "";
    display: inline-block;
    width: calc(${Yn} + ${wr});
  }
`;function wf(e){return C`
    &::after {
      content: "";
      display: inline-block;
      width: calc(${ue[e].hollowDomSize} + ${wr});
    }
  `}function mi(e,t=!1){return t?wf(e):e==="current"?null:e==="modelled"?yf:bf}const kf=w.span`
  position: absolute;
  right: 0;
  top: 0;
  width: ${Vo};
  height: ${Vo};
  background: ${ue.held.color};
`,$f=w.span`
  position: absolute;
  right: 0;
  top: 0;
  width: ${Yn};
  height: ${Yn};
  clip-path: polygon(50% 0, 100% 100%, 0 100%);
  background: ${ue.modelled.color};
`,kr=e=>C`
  position: absolute;
  right: 0;
  top: 0;
  width: ${ue[e].hollowDomSize};
  height: ${ue[e].hollowDomSize};
`,_f=w.span`
  ${kr("current")}
  border: ${yr} solid ${ue.current.color};
  border-radius: var(--radius-circle);
`,jf=w.span`
  ${kr("held")}
  border: ${yr} solid ${ue.held.color};
`,Sf=w.span`
  ${kr("modelled")}
  --stroke: ${yr};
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
`,Mf={current:_f,held:jf,modelled:Sf};function vi({kind:e,elsewhere:t=!1}){if(e==="current"&&!t)return null;const n=t?Mf[e]:e==="modelled"?$f:kf;return s.jsx(n,{"aria-hidden":"true","data-held-mark":"","data-reckoning-mark":e,"data-elsewhere":t?"":void 0})}const Ef=w.span`
  position: relative;
  white-space: nowrap;
  ${({$kind:e,$elsewhere:t})=>mi(e??"held",t)}
`;function Ko({caption:e,kind:t="held",elsewhere:n=!1,children:o,...r}){const{anchor:a,tip:i}=Sn(e);return s.jsxs(Ef,{$kind:t,$elsewhere:n,...r,...a,children:[o,s.jsx(vi,{kind:t,elsewhere:n}),e!==null&&s.jsxs(dt,{"data-unit-currency":"",children:[", ",e]}),i]})}const Af=w(Ko)`
  position: static;

  &::after {
    content: none;
  }

  & > [data-held-mark] {
    top: 3px;
    right: 3px;
  }
`,xi=p.forwardRef(function({variant:t="default",tone:n,size:o="md",pressed:r,predictedOutcome:a,disabledReason:i,marked:l,type:c="button",...d},u){const f=li(d.disabled,i),g=ii({label:d["aria-label"],children:d.children,disabledReason:f?i:void 0}),{disabled:m,onClick:v,children:x,...b}=d;return di(s.jsx(ai,{ref:u,$variant:t,$tone:n??(t==="primary"?"go":"neutral"),$size:o,$pressed:r===!0,"aria-pressed":r,"data-predicted":a,"data-held-button":l?"":void 0,...b,disabled:f?void 0:m,...f?{"aria-disabled":!0}:{},onClick:f?ci:v,type:c,children:l?s.jsx(Af,{kind:l.kind,caption:l.caption,children:x}):x}),g,f)}),Rf=w.span`
  display: inline-grid;
  justify-items: center;
`,Tf=w.span`
  grid-area: 1 / 1;
`,Cf=w.span`
  grid-area: 1 / 1;
  visibility: hidden;

  &::before {
    content: attr(data-word);
  }
`;function Lf({shown:e,reserve:t}){return s.jsxs(Rf,{children:[[...new Set(t)].map(n=>s.jsx(Cf,{"data-word":n,"aria-hidden":"true"},n)),s.jsx(Tf,{children:e})]})}function Mn(e){return"press"in e&&typeof e.press=="function"}function If(e){return"kind"in e?e:Fs(e,void 0)}function Pf(e){const{command:t,unavailable:n,advise:o,...r}=e;return Mn(t)?s.jsx($r,{...r,control:t}):s.jsx(bi,{...r,command:t,unavailable:n,advise:o})}function Ff(e){const{command:t,unavailable:n,advise:o,...r}=e;return Mn(t)?s.jsx($r,{...r,glyph:!0,control:t}):s.jsx(bi,{...r,glyph:!0,command:t,unavailable:n,advise:o})}function bi({command:e,unavailable:t,advise:n,...o}){const r=uo({command:If(e),unavailable:t,advise:n});return s.jsx($r,{...o,control:r})}function $r({control:e,glyph:t=!1,children:n,confirmLabel:o,refusedLabel:r=Zs,lostLabel:a=Qs,foundLabel:i=Js,confirmAriaLabel:l,sentAriaLabel:c,blockedAriaLabel:d,pressed:u,variant:f="default",tone:g="neutral",icon:m,confirmIcon:v,onPressReady:x,size:b="md",confirmTone:j="go",tip:$,"aria-label":M,...E}){const{phase:A,isSent:R,isArmed:P,isRefused:y,isLost:O,isFound:G,isBlocked:N,isUnavailable:L,isAdvised:I,adviceText:Y,isOffline:te,refusalText:fe,foundText:Z,lossText:pe,hasUnconfirmed:re,hasFailure:we,press:q,command:le}=e,_e=le.handle,be=le.members?void 0:zn(le),_=le.options.label,U=o!==void 0,ee=_?`${_} sent, not yet received`:"Sent, not yet received";p.useEffect(()=>{if(x)return x(()=>q(U)),()=>x(null)},[x,q,U]);const ae=t?R?s.jsx(gi,{"aria-hidden":"true"}):P?v??m??n:n:R?Ht:y?r:O?a:G?i:P?o:n,Ye=m!==void 0&&typeof ae=="string",Me=Ye?s.jsx(hi,{label:ae,icon:P?v??m:m}):!t&&!Ye&&typeof ae=="string"&&ae!==n?s.jsx(zf,{children:ae}):ae,He=[o,Ht,r,a,i],Pe=!t&&m===void 0&&typeof n=="string"&&He.every(X=>X===void 0||typeof X=="string"),V=He.filter(X=>X!==void 0).reduce((X,ke)=>ke.length>X.length?ke:X,Ht),ce=Gs()&&_e.railed===!0?null:y?fe:O?pe:G?Z:R?ee:null,qe=u===!0||P||y,Ve=Df({restTone:f==="primary"?g:"neutral",filled:qe,isRefused:y,isFound:G,isArmed:P,confirmTone:j,tone:g}),Ee=N&&!L,Vt=Ee?t?"blocked":void 0:O||t&&(y||re||we)?"warn":void 0,$t=t?Wf:Hf,et=_e.sendStatus,Ae=[$,Y,et===void 0?null:Ys(et)].filter(Boolean).join(`
`),Ke=te?[$,xr].filter(Boolean).join(`
`):Ae||void 0;return s.jsxs(s.Fragment,{children:[s.jsx(Se,{text:Z??fe??pe??(R?ee:Ke),children:s.jsx($t,{type:"button","data-command-edge":Vt,$tone:Ve,$variant:f,$fit:Ye,$size:b,$pressed:qe,$armed:P,$blocked:Ee,"aria-pressed":u,"aria-disabled":N||te||void 0,"data-unconfirmed":re?"true":void 0,"data-failed":we?"true":void 0,"data-command-phase":A,"data-stream":te?"down":void 0,"data-predicted":Ee?void 0:qs(et)??(I?"at-risk":void 0),"data-gate":Ee?"blocked":I?"advised":ei(_e,be)?.undetermined?"undetermined":void 0,"aria-label":(y?fe??void 0:O?pe??void 0:G?Z??M:N?d??M:R?c??ee:P?l:M)??(Ye?ae:void 0),onClick:()=>q(o!==void 0),"data-rest-label":Pe?n:void 0,"data-armed-label":Pe?V:void 0,...E,children:Pe?s.jsx(Bf,{children:Me}):Me})}),s.jsx(kt,{visuallyHidden:!0,children:ce})]})}function By(e){const{command:t,...n}=e;return Mn(t)?s.jsx(_r,{...n,control:t}):s.jsx(yi,{...n,command:t})}function Of(e){const{command:t,...n}=e;return Mn(t)?s.jsx(_r,{...n,glyph:!0,control:t}):s.jsx(yi,{...n,glyph:!0,command:t})}function yi({command:e,state:t,name:n,unavailable:o,advise:r,children:a,sentWord:i,rows:l,modelled:c,marking:d,glyph:u,...f}){const g=v=>typeof a=="function"?a(v):typeof a=="string"?a:"",m=uo({command:{kind:"bound",handle:e.handle,args:void 0,options:e.options},toggle:{state:t,name:n??"",word:g,words:[...new Set([g(!0),g(!1)])],sentWord:i,rows:l,modelled:c,marking:d,unavailable:o,args:v=>v==null?void 0:e.toArgs(!(typeof v=="number"?v>0:v))},advise:r});return s.jsx(_r,{...f,glyph:u,control:m})}function Nf(e,t){const{isOffline:n,isRefused:o,isLost:r,isBlocked:a,isUnavailable:i,isAdvised:l,adviceText:c,refusalText:d,lossText:u,toggleView:f,hasUnconfirmed:g,hasFailure:m}=e,v=f?.sentence??null,x=f?.confirmation==="held"||f?.confirmation==="modelled",b=n?xr:a&&!i||o?d:r?u:((x?null:v)??[t,c].filter(Boolean).join(`
`))||void 0,M=a&&!i?"blocked":o||r||g||m?"warn":void 0,E=(f?.unavailable??null)!==null||a,A=f?.unavailable??(a?d:null);return{markCarriesIt:x,toggleTip:b,edge:M,predicted:l?"at-risk":void 0,stream:n?"down":void 0,cannotPress:E,cannotPressReason:A}}function _r({control:e,glyph:t=!1,tone:n="go",size:o="md",icon:r,tip:a,"aria-label":i,...l}){const{phase:c,isOffline:d,isAdvised:u,toggleView:f,press:g}=e;if(!f)return null;const{marking:m,sentence:v}=f,{markCarriesIt:x,toggleTip:b,edge:j,cannotPress:$,cannotPressReason:M}=Nf(e,a);return s.jsxs(s.Fragment,{children:[s.jsx(Se,{text:b,children:t?s.jsx(br,{type:"button","aria-pressed":f.on,"aria-disabled":$||void 0,"aria-label":i,"data-command-phase":c,"data-stream":d?"down":void 0,"data-command-edge":j,"data-predicted":u?"at-risk":void 0,onClick:()=>g(!1),...l,children:f.confirmation==="sent"?s.jsx(gi,{"aria-hidden":"true"}):r}):s.jsx(xi,{type:"button",size:o,tone:f.on?n:void 0,pressed:f.on,"aria-pressed":f.on,disabled:$||void 0,disabledReason:M??void 0,marked:m,"aria-label":i,"data-command-phase":c,"data-stream":d?"down":void 0,"data-command-edge":j,"data-predicted":u?"at-risk":void 0,onClick:()=>g(!1),...l,children:r!==void 0&&f.confirmation!=="sent"?r:s.jsx(Lf,{shown:f.word,reserve:f.reserve})})}),s.jsx(kt,{visuallyHidden:!0,children:x?"":v??""})]})}function Df(e){return e.filled?e.isRefused?"warn":e.isFound?"neutral":e.isArmed?e.confirmTone:e.tone:e.restTone}const wi=dr`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.65; }
`,zf=w.span`
  display: block;
  min-width: 0;
  max-width: 100%;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;

  ${xn} {
    white-space: normal;
  }
`,Bf=w.span`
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
`,Hf=w(ai)`
  letter-spacing: calc(0.04em * var(--tracking-scale));

  /* Shrinks below its word so the word can be measured and give way to the icon. */
  ${({$fit:e})=>e?"min-width: 0;":""}

  ${({$armed:e})=>e&&C`
      @media (prefers-reduced-motion: no-preference) {
        animation: ${wi} 1s var(--ease-emphasis) infinite;
      }
    `}

  &:disabled {
    opacity: 0.5;
  }

  /* Dimmed toward the muted text token rather than faded, so the refusal reason stays readable; the warn border says the game refused. */
  ${({$blocked:e})=>e&&C`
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
`,Wf=w(br)`
  ${({$armed:e})=>e&&C`
      @media (prefers-reduced-motion: no-preference) {
        animation: ${wi} 1s var(--ease-emphasis) infinite;
      }
    `}
  ${({$blocked:e})=>e&&C`
      opacity: 0.5;
      cursor: help;
    `}
`,Zo=p.forwardRef(function(t,n){return t.command!==void 0?s.jsx(Pf,{...t}):s.jsx(xi,{ref:n,...t})}),Hy=w.button`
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
  ${qt}
  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`,ki=p.forwardRef(function(t,n){const o=p.useId();if(t.command!==void 0){const{command:$}=t;if("kind"in $&&$.kind==="value"?!0:Mn($)&&$.toggleView!==null){const{children:E,...A}=t;return s.jsx(Of,{...A,icon:E})}return s.jsx(Ff,{...t})}const{pressed:r,disabledReason:a,mark:i,shortcut:l,command:c,...d}=t,u=li(d.disabled,a),f=ii({label:d["aria-label"],children:d.children,disabledReason:u?a:void 0}),g=f!==null&&l!==void 0&&!u?`${f} (${l})`:f,m=g!==null&&i&&!u?`${g}: ${i.label}`:g,{disabled:v,onClick:x,children:b,...j}=d;return di(s.jsxs(br,{ref:n,"aria-pressed":r,...j,disabled:u?void 0:v,...u?{"aria-disabled":!0}:{},...i?{"aria-describedby":o}:{},onClick:u?ci:x,children:[b,i?s.jsxs(s.Fragment,{children:[s.jsx(Uf,{"data-kind":i.kind,"aria-hidden":"true"}),s.jsx(Xf,{id:o,children:i.label})]}):null]}),m,u)}),jr=p.forwardRef(function(t,n){return s.jsx(ki,{ref:n,...t})}),Wy=ki,Uf=w.span`
  position: absolute;
  top: 1px;
  right: 1px;
  width: 8px;
  height: 8px;
  border-radius: var(--radius-pill);
  pointer-events: none;
  background: ${he.info};
  &[data-kind="ring"] {
    background: transparent;
    border: 1.5px solid ${he.info};
  }
`,Xf=w.span`
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
`,Uy=w.div`
  display: flex;
  flex-direction: column;
  gap: ${({$boxed:e})=>e?"var(--gap-form-field-boxed)":"var(--gap-form-field)"};
  ${({$boxed:e})=>e?`
  background: var(--color-surface-panel);
  border: var(--border-width-hairline) solid var(--color-border-subtle);
  border-radius: var(--radius-regular);
  padding: var(--inset-form-box);
`:""}
`,Gf=w.div`
  display: flex;
  flex-direction: column;
  gap: var(--gap-field-label);
`,Xy=w.div`
  display: flex;
  align-items: center;
  gap: var(--gap-field-label-inline);
`,Yf=w.label`
  font-size: var(--font-size-caption);
  font-weight: var(--font-weight-bold);
  letter-spacing: calc(0.1em * var(--tracking-scale));
  text-transform: uppercase;
  color: var(--color-text-dim);
`,Gy=w.span`
  font-size: var(--font-size-compact);
  color: var(--color-text-faint);
`,Yy=w.div`
  display: flex;
  gap: var(--gap-control-row);
  align-items: center;
`,Sr=C`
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

  ${qt}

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
`,qf=w.input`
  ${Sr}
  width: 100%;
  ${oi}
  &[data-command-phase] {
    /* Room for the word of a command inside the field, at its end. */
    padding-inline-end: 8ch;
  }
`,qy=p.forwardRef(function(t,n){if(t.command)return s.jsx(Zf,{...t,command:t.command,forwardedRef:n});const{fit:o,...r}=t;return s.jsx($i,{ref:n,$fit:o===!0,...r})}),$i=w.select`
  ${Sr}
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
  ${oi}
  &[data-command-phase] {
    /* Room for the word inside the field, past the chevron. */
    padding-inline-end: calc(var(--inset-field-select-end) + 8ch);
  }

  @media (pointer: coarse) {
    padding-inline-end: var(--inset-field-select-end);
  }
`,Vf=w.span`
  position: absolute;
  inset-block: 0;
  inset-inline-end: var(--inset-field-select-end);
  display: flex;
  align-items: center;
  pointer-events: none;
  font-size: var(--font-size-caption);
  color: var(--color-text-muted);
  letter-spacing: calc(0.08em * var(--tracking-scale));
`,Kf=w.div`
  position: relative;
  width: 100%;
`;function Zf({command:e,value:t,unavailable:n,forwardedRef:o,children:r,...a}){const i=Md({command:e,unavailable:n}),[l,c]=p.useState(null),d=i.control.isSent;return p.useEffect(()=>{d||c(null)},[d]),s.jsx(Se,{text:i.tip,children:s.jsxs(Kf,{children:[s.jsx($i,{...a,ref:o,value:l??t,...i.edge,onChange:u=>{i.inert||(c(u.target.value),i.send(u.target.value))},children:r}),s.jsx(Vf,{"aria-hidden":"true",children:i.word}),s.jsx(kt,{visuallyHidden:!0,children:i.announce})]})})}const Vy=w.textarea`
  ${Sr}
  width: 100%;
  resize: vertical;
`;function _i(e){return/^(?:T[+−-]|[−-])/.exec(e)?.[0]??""}function ji({words:e,children:t}){return s.jsxs(s.Fragment,{children:[s.jsx("span",{"aria-hidden":"true",children:t}),s.jsx(dt,{"data-unit-word":"",children:e})]})}function Mr(e){return{readsAsOne:(t,n)=>e(t)===e(n)}}function Ky(e={}){return Mr(t=>je(t,e))}const Qf=.01;function Zy({wraps:e=!1}={}){const t=n=>e?n-Math.floor(n):Math.min(1,Math.max(0,n));return{readsAsOne(n,o){const r=Math.abs(t(n)-t(o));return(e?Math.min(r,1-r):r)<=Qf}}}function Si(e,t,n){const o=Array.isArray(t)?t:[t];return e==null?o.length>0:o.some(r=>!n.readsAsOne(e,r))}const Jf=5e3;function Mi(e){const[t,n]=p.useState(e===!0),o=e===void 0?!1:e||t;o!==t&&n(o);const r=o&&e===!1;return p.useEffect(()=>{if(!r)return;const a=setTimeout(()=>n(!1),Jf);return()=>clearTimeout(a)},[r]),o}function Er({value:e,clock:t=!1,precise:n=!1}){const o=typeof e=="number"?void 0:e,r=j=>typeof j=="number"?j:j.magnitude,a=j=>Rc(r(j),{ms:n,sign:t}),i=o!=null&&"state"in o?o:void 0,l=Mc(i),c=Mi(i?.value===void 0||l===void 0?void 0:Si(i.value,l,Mr(a)));if(i?.value!==void 0&&l!==void 0)return c?s.jsx(Ko,{"data-held":"",kind:"modelled",caption:`${Ec}, last received ${a(i.value)}`,children:a(l)}):s.jsx(s.Fragment,{children:a(i.value)});const d=io(o,{drawsReckoning:!0}),{shown:u,held:f,mark:g,caption:m}=d,v=typeof e=="number"?e:u;if(v==null)return Xo;const x=a(v),b=Os({...d,shown:v});if(!f){const j=Ac(r(v)),$=s.jsx("span",{"data-figure":b["data-figure"],children:x});return j===void 0?$:s.jsx(Se,{text:j,announce:!1,children:s.jsx("span",{children:s.jsx(ji,{words:`${_i(x)}${j}`,children:$})})})}return s.jsx(Ko,{...b,kind:g??"held",caption:m,children:x})}const ka={left:!1,right:!1};function ep(e){const[t,n]=p.useState(ka),o=p.useRef(ka);return p.useEffect(()=>{if(!e)return;const r=()=>{const l=e.scrollLeft>1,c=e.scrollLeft+e.clientWidth<e.scrollWidth-1;o.current.left===l&&o.current.right===c||(o.current={left:l,right:c},n(o.current))};r(),e.addEventListener("scroll",r,{passive:!0});const a=typeof ResizeObserver>"u"?null:new ResizeObserver(r);a?.observe(e);for(const l of Array.from(e.children))a?.observe(l);const i=new MutationObserver(()=>{for(const l of Array.from(e.children))a?.observe(l);r()});return i.observe(e,{childList:!0}),()=>{e.removeEventListener("scroll",r),a?.disconnect(),i.disconnect()}},[e]),t}const $a=w.div`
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
`;function ho(e){const t=p.useRef(null),[n,o]=p.useState(e),[r,a]=p.useState(null);return p.useEffect(()=>{t.current!==r&&a(t.current)}),p.useEffect(()=>{if(!r||typeof ResizeObserver>"u")return;const i=new ResizeObserver(l=>{for(const c of l)c.contentRect.width>0&&c.contentRect.height>0&&o({w:Math.floor(c.contentRect.width),h:Math.floor(c.contentRect.height)})});return i.observe(r),()=>i.disconnect()},[r]),{ref:t,size:n}}const tp='button:not(:disabled), [href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])';function Ei(e){const t=e.closest("[data-panel-rail-frame], [data-command-list]");if(!t)return;const n=[...t.querySelectorAll("[data-dismiss]")],o=n.indexOf(e),r=n[o+1]??n[o-1];if(r&&r!==e){r.focus();return}const a=t.closest("[data-panel-rail-frame]"),i=a?a.parentElement?.querySelector("[data-panel-body]"):t.closest("[data-panel-body]");if(!i)return;const l=[...i.querySelectorAll(tp)].find(c=>c!==e);if(l){l.focus();return}i.hasAttribute("tabindex")||i.setAttribute("tabindex","-1"),i.focus()}const bn=700;function Ar(e){const t=e.trim().split(/\s+/).filter(Boolean);return((t.length>1?t[t.length-1]:t[0]??"").replace(/[^a-zA-Z0-9]/g,"")||e).slice(0,4).toUpperCase()}const fo={"in-transit":1/6,"awaiting-reply":1/2,due:2/3,overdue:2/3,lost:2/3};function Ai(e){const t=e.reachEtaSeconds;if(e.hold&&t!==null&&t>0)return np(e.hold);const n=Ri(e);if(t===null||n===null)return fo[e.predictedPhase];const o=n-t,r=e.replyEtaSeconds===null?1/3:2/3;return Math.max(0,Math.min(r,o/(3*n)))}function _a(e){const t=Ri(e);return t===null?0:Math.max(0,(1-Ai(e))*3*t)}function np(e){return Math.max(0,Math.min(1,e.outbound))/3}function Ri(e){const t=e.reachEtaSeconds,n=e.replyEtaSeconds;return t!==null&&n!==null&&n>t?n-t:n===null&&e.oneWaySeconds!=null&&e.oneWaySeconds>0?e.oneWaySeconds:null}function Ti(e){return op(e).map(t=>({id:t.id,label:t.label||t.command,etaSeconds:t.predictedPhase==="in-transit"?t.reachEtaSeconds:t.replyEtaSeconds,phase:t.predictedPhase,progress:t.settling==="confirmed"?1:Ai(t),glyph:t.glyph??Ar(t.label||t.command),...t.held?{held:!0}:{},...t.settling?{settling:t.settling,settleSeconds:t.settleSeconds??0}:{},...t.direction==="telemetry"?{flow:"inbound"}:{}}))}function op(e){return e.some(t=>t.dispatchedAt!==void 0)?e.map((t,n)=>({item:t,index:n})).sort((t,n)=>(t.item.dispatchedAt??Number.NEGATIVE_INFINITY)-(n.item.dispatchedAt??Number.NEGATIVE_INFINITY)||t.index-n.index).map(({item:t})=>t):e}function Qy({oneWaySeconds:e,canQueue:t,alwaysBadge:n=!1}){return e===null||$c(e)!=="shown"?"none":n||_c({oneWaySeconds:De("s",e)})==="live"?"badge":t?"strip":"none"}const rp={"in-transit":"↑","awaiting-reply":"↓",due:"↓",overdue:"!",lost:"?"},ap={"in-transit":"in transit","awaiting-reply":"awaiting reply",due:"due",overdue:"overdue",lost:"unconfirmed"};function yn(e){return e.waiting?"waiting for a path":ap[e.phase]}function sp(e){return e.flow==="inbound"&&e.phase==="in-transit"?"↓":rp[e.phase]}const po=new Set(["overdue","lost"]),ip=180,lp=96;function Ci(e){return je(De("s",Math.max(0,e)))}function cp(e){let t=null;for(const n of e)n.etaSeconds!==null&&(t===null||n.etaSeconds<t)&&(t=n.etaSeconds);return t}const dp=1;function Rr(e){const t=qc(),n=p.useRef(t);n.current=t;const[o,r]=p.useState(e),a=p.useRef({eta:e,ut:Lo(t)}),i=p.useRef(e);return p.useEffect(()=>{const l=a.current.eta;(l===null!=(e===null)||l!==null&&e!==null&&Math.abs(e-l)>=dp)&&(a.current={eta:e,ut:Lo(n.current)},i.current=e,r(e))},[e]),p.useEffect(()=>{const l=setInterval(()=>{const{eta:c,ut:d}=a.current;if(c===null)return;const u=Lo(n.current);if(u===void 0)return;if(d===void 0){a.current={eta:c,ut:u};return}if(u<d){const g=i.current??c;a.current={eta:g,ut:u};return}const f=Math.max(0,c-(u-d));i.current=f,r(f)},1e3);return()=>clearInterval(l)},[]),o}function Lo(e){const t=e?.utNowEstimate();return t!==void 0&&Number.isFinite(t)?t:void 0}function up({items:e,mode:t,density:n="auto",orientation:o="column","aria-label":r="In-flight commands",variant:a="inline",onDismiss:i}){const{ref:l,size:c}=ho({w:320,h:0}),d=a==="rail"||a==="expanded"?e:e.filter(f=>!f.settling);if(a==="rail")return d.length===0?null:s.jsx(hp,{items:d,"aria-label":r});if(a==="expanded")return d.length===0?null:s.jsx($p,{items:d,"aria-label":r,onDismiss:i});const u=n!=="auto"?n:c.w>=ip?"full":c.w>=lp?"compact":"badge";return d.length===0?null:u==="badge"?s.jsx(fp,{ref:l,items:d,mode:t,"aria-label":r}):s.jsx(Fi,{ref:l,role:"list","aria-label":r,"data-mode":t,"data-density":u,$row:o==="row",children:d.map(f=>s.jsx(pp,{item:f,$compact:u==="compact"},f.id))})}const yt=8,Li=1/3;function hp({items:e,"aria-label":t}){const n=e.filter(o=>!o.settling);return s.jsx(gp,{role:"img","aria-label":`${t}: ${n.length} in flight`,children:e.map(o=>{const r=Math.max(0,Math.min(1,o.progress??fo[o.phase]));return s.jsx(Pi,{...o.settling?{"data-role":"settling","data-settling":o.settling}:{"data-role":"glow","data-phase":o.phase,...o.held?{"data-held":""}:{}},$settling:o.settling,style:{"--dot-colour":Ii(o),"--dot-progress":r,"--settle-seconds":o.settleSeconds??0}},o.id)})})}const fp=function({ref:t,items:n,mode:o,"aria-label":r}){const a=Rr(cp(n)),i=n.some(c=>po.has(c.phase)),l=a===null?`${n.length} in flight`:`${n.length} in flight, next in ${Ci(a)}`;return s.jsx(Se,{text:n.map(c=>c.label).join(`
`),focusable:!0,children:s.jsx(Fi,{ref:t,role:"group","aria-label":`${r}: ${l}`,"data-mode":o,"data-density":"badge",$row:!1,children:s.jsxs(Oi,{$phase:i?"overdue":"in-transit",children:[s.jsx(Ni,{"aria-hidden":"true",$pulse:!i,children:"↑"}),s.jsxs(Di,{children:[n.length,a!==null&&s.jsxs(s.Fragment,{children:[" · ",s.jsx(Er,{value:Math.max(0,a)})]})]})]})})})};function pp({item:e,$compact:t}){const n=Rr(e.etaSeconds),o=po.has(e.phase),r=n===null?`${e.label}, ${yn(e)}`:`${e.label}, ${Ci(n)}`;return s.jsxs(Oi,{$phase:e.phase,role:"listitem",...t?{"aria-label":r,title:r}:{},children:[s.jsx(Ni,{"aria-hidden":"true",$pulse:!o,$inherit:o,children:sp(e)}),!t&&s.jsx(Tp,{children:e.label}),s.jsx(Di,{children:n===null?yn(e):s.jsx(Er,{value:Math.max(0,n)})})]})}const qn=dr`
  from { opacity: 1; }
  to { opacity: 0; }
`,gp=w.div`
  position: relative;
  display: block;
  width: 100%;
  height: 16px;
  /* Clips the part of each dot above the strip, whatever box holds it. */
  overflow: hidden;
`,mp=14;function vp(e,t,n){const o=Math.min(mp,(n-yt)/Math.max(1,t)),r=Math.ceil(e/2)*(e%2===1?1:-1),a=n/2+r*o;return Math.max(0,Math.min(n-yt,a-yt/2))}function ja({items:e,height:t}){return s.jsx(yp,{role:"group","aria-label":"Commands on the rail",style:{height:t},children:e.map((n,o)=>{const r=Math.max(0,Math.min(1,n.progress??fo[n.phase]));return s.jsx(Se,{text:n.settling?null:`${n.label}, ${yn(n)}`,announce:!1,focusable:!n.settling,children:s.jsx(Pi,{...n.settling?{"data-role":"settling","data-settling":n.settling,"aria-hidden":!0}:{role:"img","aria-label":`${n.label}, ${yn(n)}`,"data-role":"glow","data-phase":n.phase,...n.held?{"data-held":""}:{}},"data-lane":o,$settling:n.settling,$lane:!0,style:{"--dot-colour":Ii(n),"--dot-progress":r,"--settle-seconds":n.settleSeconds??0,"--lane-top":`${vp(o,e.length,t)}px`}})},n.id)})})}function Ii(e){return e.settling==="confirmed"?"var(--color-accent-fg)":e.held||e.settling==="failed"||po.has(e.phase)?he.warn:"var(--color-accent-fg)"}const xp=e=>e==="confirmed"?C`
        transition: left var(--settle-time) var(--ease-linear);
        animation: ${qn} ${bn}ms var(--ease-standard) var(--settle-time) forwards;
      `:e==="failed"?C`
          animation: ${qn} ${bn}ms var(--ease-standard) forwards;
        `:null,bp=dr`
  from { top: ${-yt*(1-Li)}px; }
  to { top: var(--lane-top); }
`,yp=w.div`
  position: relative;
  width: 100%;
  overflow: hidden;
`,Pi=w.span`
  position: absolute;
  /* The settle time arrives as a bare count of seconds. */
  --settle-time: calc(var(--settle-seconds, 0) * 1000ms);
  top: ${-yt*(1-Li)}px;
  /* The dot's own width is kept inside the strip, so it is whole at both ends. */
  left: calc((100% - ${yt}px) * var(--dot-progress));
  width: ${yt}px;
  height: ${yt}px;
  border-radius: var(--radius-circle);
  background: var(--dot-colour);
  box-shadow:
    0 0 6px 2px color-mix(in srgb, var(--dot-colour) 60%, transparent),
    0 0 14px 4px color-mix(in srgb, var(--dot-colour) 25%, transparent);

  ${({$lane:e,$settling:t})=>e&&C`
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
    ${({$settling:e})=>xp(e)}
    ${({$lane:e,$settling:t})=>e&&!t&&C`
        animation: ${bp} var(--duration-base) var(--ease-entrance);
      `}
  }
`,wp=54,pn=5,kp=3,Tr=wp-8-pn,Vn=60,Sa={"in-transit":"var(--color-accent-fg)","awaiting-reply":"var(--color-accent-fg)",due:"var(--color-accent-fg)",overdue:he.warn,lost:he.warn};function $p({items:e,"aria-label":t,onDismiss:n}){const[o,r]=p.useState(null),a=ep(o),i=a.left||a.right;return s.jsxs(jp,{"data-command-list":"",children:[s.jsx(Sp,{ref:r,role:"list","aria-label":t,...i?{tabIndex:0,"data-scrolls":""}:{},children:e.map(l=>s.jsx(_p,{item:l,onDismiss:n},l.id))}),s.jsx($a,{$position:"left",$visible:a.left}),s.jsx($a,{$position:"right",$visible:a.right})]})}function _p({item:e,onDismiss:t}){const n=e.glyph??Ar(e.label),o=e.settling==="confirmed"?Sa["awaiting-reply"]:e.held||e.settling==="failed"?he.warn:Sa[e.phase],r=Math.max(0,Math.min(1,(e.progress??fo[e.phase])*1.5)),a=po.has(e.phase)&&!!t&&!e.settling,i=`${e.label}, ${yn(e)}`;return s.jsxs(Mp,{role:"listitem","aria-label":i,...e.settling?{"data-settling":e.settling,"aria-hidden":!0}:{"data-phase":e.phase,...e.held?{"data-held":""}:{}},$settling:e.settling,style:{color:o,"--settle-seconds":e.settleSeconds??0},children:[s.jsx(Se,{text:a?`Dismiss ${e.label}`:i,announce:!1,children:s.jsxs(Ep,{as:a?"button":"div",...a?{type:"button","data-dismiss":"",onClick:l=>{Ei(l.currentTarget),t?.(e.id)},"aria-label":`Dismiss ${e.label}`}:{"aria-hidden":!0},children:[s.jsx("span",{className:"glyph","aria-hidden":"true",children:n}),a&&s.jsx("span",{className:"dismiss","aria-hidden":"true",children:"✕"})]})}),s.jsx(Ap,{children:s.jsx("span",{className:"fill",style:{"--fill-ratio":r}})})]})}const jp=w.div.attrs({role:"group"})`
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
    ${Tr}px + ${pn}px + (var(--queue-tile-inset) * 2)
  );
  border-radius: var(--queue-panel-radius);
  background: color-mix(in srgb, var(--color-surface-raised) 68%, transparent);
  backdrop-filter: blur(6px);
  overflow: hidden;
  /* Holds the overflow glows over the row's edges. */
  position: relative;
`,Sp=w.div`
  display: flex;
  flex-direction: row;
  /* Centred on the cross axis so both margins match; the main axis fills from the start, so a short queue reads as started. */
  align-items: center;
  justify-content: flex-start;
  gap: ${kp}px;
  width: 100%;
  height: 100%;
  overflow-x: auto;
  overflow-y: hidden;
  /* Native scrollbar hidden: the edge glows show scroll state. */
  scrollbar-width: none;
  &::-webkit-scrollbar {
    display: none;
  }

  ${jn}
`,Mp=w.div`
  /* The settle time arrives as a bare count of seconds. */
  --settle-time: calc(var(--settle-seconds, 0) * 1000ms);
  display: flex;
  flex: 0 0 auto;
  flex-direction: row;
  min-width: 0;
  min-height: 0;

  @media (prefers-reduced-motion: no-preference) {
    ${({$settling:e})=>e==="confirmed"?C`
            animation: ${qn} ${bn}ms var(--ease-standard)
              var(--settle-time) forwards;
            .fill {
              transition:
                height var(--settle-time) var(--ease-linear),
                width var(--settle-time) var(--ease-linear);
            }
          `:e==="failed"?C`
              animation: ${qn} ${bn}ms var(--ease-standard) forwards;
            `:null}
  }

  @container (min-width: ${Vn}px) {
    flex-direction: column;
  }
`,Ep=w.div`
  --s: ${Tr}px;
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

  @container (min-width: ${Vn}px) {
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
`,Ap=w.div`
  --s: ${Tr}px;
  position: relative;
  flex: 0 0 ${pn}px;
  width: ${pn}px;
  height: var(--s);
  overflow: hidden;
  background: var(--color-surface-panel);
  border: var(--border-width-hairline) solid currentColor;
  border-radius: 0 var(--radius-regular) var(--radius-regular) 0;

  @container (min-width: ${Vn}px) {
    width: var(--s);
    height: ${pn}px;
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
  @container (min-width: ${Vn}px) {
    .fill {
      top: 0;
      bottom: 0;
      left: 0;
      right: auto;
      width: calc(var(--fill-ratio, 0) * 100%);
      height: auto;
    }
  }
`,Fi=w.div`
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
`,Rp={"in-transit":C`
    color: var(--color-text-primary);
  `,"awaiting-reply":C`
    color: var(--color-text-muted);
  `,due:C`
    color: var(--color-text-muted);
  `,overdue:C`
    color: ${Oe.warn};
  `,lost:C`
    color: ${Oe.warn};
  `},Oi=w.div`
  display: flex;
  align-items: baseline;
  gap: var(--gap-command-row);

  ${({$phase:e})=>Rp[e]}
`,Ni=w.span`
  flex: 0 0 auto;
  color: ${({$inherit:e})=>e?"inherit":"var(--color-accent-fg)"};

  ${({$pulse:e})=>e&&C`
      @media (prefers-reduced-motion: no-preference) {
        animation: in-flight-list-pulse 1.6s var(--ease-emphasis) infinite;
      }
    `}

  @keyframes in-flight-list-pulse {
    50% {
      opacity: 0.35;
    }
  }
`,Tp=w.span`
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,Di=w.span`
  flex: 0 0 auto;
`,Cp="Awaiting first signal";function Jy({expectedIn:e}){const t=e??0,n=Number.isFinite(t)&&t>0;return s.jsxs(s.Fragment,{children:[Cp,n&&Ls()&&s.jsx(Lp,{total:t})]})}function Lp({total:e}){return s.jsx(Ip,{seconds:Rr(e)??0})}function Ip({seconds:e}){return e>0?s.jsxs(s.Fragment,{children:[" ",s.jsx(ld,{level:"muted",children:s.jsx(Er,{value:Math.ceil(e)})})]}):null}const Cr=e=>C`
  --fit-box: ${e};
`,Pp=e=>C`
  --fit-mask: ${e};
`;function zi(e){return e==="go"||e==="info"?"caution":e}function Kn({tone:e,size:t="md",live:n=!1,report:o,held:r,children:a,...i}){const l=Ns(r),c=l===void 0?e:zi(e),d=c===void 0||c==="neutral"?void 0:c,u=o?.label??(typeof a=="string"?a:"");ur(o?{id:o.id,severity:d??"go",label:u}:null);const f=n?{role:"status","aria-live":"polite"}:{},g=l===void 0?null:hr(l),m=Reflect.get(i,"data-tooltip")!==void 0,{anchor:v,tip:x}=Sn(m?null:g);return s.jsxs(s.Fragment,{children:[s.jsxs(Dp,{$severity:d,$size:t,...f,...v,...i,children:[a,g!==null&&s.jsxs(s.Fragment,{children:[s.jsx(zp,{"aria-hidden":"true","data-held-mark":""}),s.jsxs(dt,{"data-unit-currency":"",children:[", ",g]})]})]}),x]})}const Fp=C`
  background: var(--color-surface-raised);
  border-color: var(--color-border-subtle);
  color: var(--color-text-muted);
`,Op={go:C`
    background: transparent;
    border-color: ${he.go};
    color: ${Oe.go};
  `,info:C`
    background: transparent;
    border-color: ${he.info};
    color: ${Oe.info};
    box-shadow: 0 0 4px 0 color-mix(in srgb, ${he.info} 40%, transparent);
  `,caution:C`
    background: transparent;
    border-color: ${he.caution};
    color: ${Oe.caution};
    box-shadow: 0 0 5px 0 color-mix(in srgb, ${he.caution} 45%, transparent);
  `,warn:C`
    background: transparent;
    border-color: ${he.warn};
    color: ${Oe.warn};
    box-shadow: 0 0 6px 1px color-mix(in srgb, ${he.warn} 55%, transparent);
  `,nogo:C`
    background: transparent;
    border-color: ${he.nogo};
    color: ${Oe.nogo};
    box-shadow: 0 0 8px 2px color-mix(in srgb, ${he.nogo} 65%, transparent);
  `,offline:C`
    background: transparent;
    border-color: ${he.offline};
    color: ${Oe.offline};
  `},Np={sm:C`
    font-size: var(--font-size-caption);
    padding: var(--inset-chip);
  `,md:C`
    font-size: var(--font-size-compact);
    padding: var(--inset-chip-roomy);
  `},Dp=w.span`
  display: inline-block;
  position: relative;
  /* Sized by its own text, never stretched to a taller flex sibling. */
  align-self: center;
  ${Cr("badge")}
  border: var(--border-width-hairline) solid;
  font-weight: var(--font-weight-semibold);
  letter-spacing: calc(0.08em * var(--tracking-scale));
  text-transform: uppercase;
  white-space: nowrap;

  border-radius: var(--radius-pill);

  ${({$size:e})=>Np[e]}
  ${({$severity:e})=>e===void 0?Fp:Op[e]}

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
`,zp=w.span`
  position: absolute;
  top: 0;
  right: 0;
  width: ${ue.held.domSize};
  height: ${ue.held.domSize};
  transform: translate(45%, -45%);
  background: ${ue.held.color};
  box-shadow: 0 0 0 1px var(--color-surface-panel);
  pointer-events: none;
`,Bp={},Hp={byKey:new Map,unaddressed:void 0,separate:!1};function Ma(e,t){return e===void 0||t===void 0?e===t:e.format===t.format&&e.as===t.as&&e.decimals===t.decimals}function Wp(e,t){if(e.separate!==t.separate||!Ma(e.unaddressed,t.unaddressed)||e.byKey.size!==t.byKey.size)return!1;for(const[n,o]of e.byKey)if(!Ma(o,t.byKey.get(n)))return!1;return!0}function Up(e,t,n,o){const r=new Map;e!==void 0&&r.set(fr(e),n);for(const[a,i]of Object.entries(t??{}))i!==void 0&&r.set(Lc(a),i);return{byKey:r,unaddressed:e===void 0&&t===void 0?n:void 0,separate:o}}function Xp(e,t){return e===void 0||t===void 0?e===t:e.format===t.format&&e.as===t.as&&e.decimals===t.decimals&&e.durationUnits===t.durationUnits}function Gp(e,t){return e!==void 0&&e.reading===t.reading&&e.unit===t.unit&&e.position?.base===t.position?.base&&e.position?.rung===t.position?.rung}function Yp(){const e=new Set,t=new Set;return{family:e,subscribe(n){return t.add(n),()=>{t.delete(n)}},sweep(n){const o=[...e].sort((a,i)=>a.depth-i.depth);let r=!1;for(const a of o)a.resettle(n)&&(r=!0);if(r)for(const a of t)a()}}}function qp(e){const t=new Map,n=new Map,o=new Set,r=e?.root??Yp();let a=Hp;const i=c=>{let d;for(const u of c){const f=u.position;f!==void 0&&(d===void 0||f.base>d.base)&&(d=f)}return d?.rung},l={root:r,depth:e===void 0?0:e.depth+1,hold(c,d,u){const f=t.get(c);if(u===void 0)f!==void 0&&(f.delete(d),f.size===0&&t.delete(c));else{if(Gp(f?.get(d),u))return;f===void 0?t.set(c,new Map([[d,u]])):f.set(d,u)}e===void 0?r.sweep(c):e.hold(c,d,u)},settled:c=>n.get(c),readsAsOneFigure:c=>o.has(c),setPolicy(c){if(!Wp(a,c)){a=c;for(const d of t.keys())r.sweep(d)}},resettle(c){const d=[...t.get(c)?.values()??[]],u=e?.settled(c),f=a.byKey.get(c)??a.unaddressed??Bp,g=f.format??u?.format??i(d),m=f.as??u?.as,v=a.separate?Pc(d,{format:g,as:m}):void 0,x=f.decimals??(a.separate?v:u?.decimals),b=f.decimals!==void 0?void 0:a.separate?v===void 0?void 0:Ic(v):u?.durationUnits,j=g===void 0&&m===void 0&&x===void 0&&b===void 0?void 0:{...g!==void 0&&{format:g},...m!==void 0&&{as:m},...x!==void 0&&{decimals:x},...b!==void 0&&{durationUnits:b}},$=a.separate&&Ds(d,{format:g,as:m,decimals:x,durationUnits:b}),M=$!==o.has(c);return $?o.add(c):o.delete(c),Xp(n.get(c),j)?M:(j===void 0?n.delete(c):n.set(c,j),!0)},attach(){r.family.add(l);for(const c of t.keys())r.sweep(c)},detach(){r.family.delete(l)}};return r.family.add(l),l}const Lr={root:{family:new Set,subscribe:()=>()=>{},sweep:()=>{}},depth:0,hold:()=>{},settled:()=>{},readsAsOneFigure:()=>!1,setPolicy:()=>{},resettle:()=>!1,attach:()=>{},detach:()=>{}},wn=p.createContext(Lr);function Vp(){return p.useContext(wn)!==Lr}function ew({children:e,of:t,pins:n,format:o,as:r,decimals:a,separate:i=!1}){const l=p.useContext(wn),[c]=p.useState(()=>qp(l===Lr?void 0:l));return p.useLayoutEffect(()=>(c.attach(),()=>c.detach()),[c]),p.useLayoutEffect(()=>{c.setPolicy(Up(t,n,{format:o,as:r,decimals:a},i))},[c,t,n,o,r,a,i]),s.jsx(wn.Provider,{value:c,children:e})}function Kp(e,t={}){const n=p.useContext(wn),o=p.useId(),r=Ps(e),a=e?.unit,l=t.format!==void 0||t.as!==void 0||t.scale!==void 0&&t.scale!=="auto"||r===null?void 0:fr(a),c=l===void 0||r===null||a===void 0||Tc(a)===void 0?void 0:Cc(r,a),d=c?.base,u=c?.rung;return p.useLayoutEffect(()=>{if(!(l===void 0||r===null||a===void 0))return n.hold(l,o,{reading:r,unit:a,...d!==void 0&&u!==void 0&&{position:{base:d,rung:u}}}),()=>n.hold(l,o,void 0)},[n,o,l,r,a,d,u]),p.useSyncExternalStore(n.root.subscribe,()=>l===void 0?void 0:n.settled(l),()=>{})}function tw(e,t={}){const n=p.useContext(wn),r=t.format!==void 0||t.as!==void 0||t.scale!==void 0&&t.scale!=="auto"||Ps(e)===null||e===null||e===void 0?void 0:fr(e.unit);return p.useSyncExternalStore(n.root.subscribe,()=>r===void 0?!1:n.readsAsOneFigure(r),()=>!1)}const Zp=Bc,Qp={sci:mf,rep:gf},Bi=w.span`
  /* Relative to the parent's font size with a floor; attached symbols keep full size, and icons take 0.9em so a thin stroke stays legible. */
  font-size: ${({$attached:e,$icon:t})=>e?"1em":t?"0.9em":"max(0.72em, 10px)"};
  /* No margin: the number-unit gap is a thin space character in the markup, so it survives copying. */
  /* "m/s" and "kg/m³" must never wrap mid-symbol. */
  white-space: nowrap;
  /* A unit must survive an uppercasing parent: m and M are metre and mega. */
  text-transform: none;
  /* A glyph centres on the digits beside it rather than sitting on their baseline; the offset is in em so it holds at every size. */
  ${({$icon:e})=>e?"display: inline-flex; align-items: center; vertical-align: -0.12em;":""}
`,Jp=w.span`
  white-space: nowrap;
  ${({$mark:e,$elsewhere:t})=>e!==null?C`
          position: relative;
          ${mi(e,t)}
        `:""}
`,eg=w.span`
  color: var(--color-text-muted);
  white-space: nowrap;
`,tg=w(dt)`
  user-select: none;
`,Hi=w(dt)`
  user-select: none;
`,ng=" ";function og(e,t,n,o){if(t===void 0)return null;const r=m=>zs(m.magnitude,m.unit,{...n,format:o}).value,a=(m,v)=>r(v.minus(m)),i=Ds([t.lo,t.hi],{...n,format:o}),l=a(t.lo,t.value),c=a(t.value,t.hi),d=m=>/^[-+\u2212]?[0.,\s]*$/.test(m),u=d(l)&&d(c),f=r(t.value)===r(e),g={...n,format:o};return{apart:(i||!u)&&Si(e,[t.lo,t.hi],Mr(r)),oneFigure:i,plusMinus:!i&&!u&&f&&l===c?c:null,lo:r(t.lo),hi:r(t.hi),loSaid:da(t.lo,g),hiSaid:da(t.hi,g),kind:t.kind}}function rg(e,t){const n=t===null?null:`with bands at ${t.loSaid} and ${t.hiSaid}`;return e===null?n:n===null?e:`${e}, ${n}`}function Io({token:e,className:t,spaced:n}){const o=Oc(e,Nc(e));if(o==="")return null;const r=Dc(o),a=zc(o),i=Qp[a?.head??o],l=Zp.has(o),c=r!==void 0;return s.jsxs(s.Fragment,{children:[n&&!l?ng:null,s.jsx(Se,{text:r,announce:!1,children:s.jsxs(Bi,{$attached:l,$icon:i!==void 0,className:t,"data-unit":e,children:[i?s.jsxs(s.Fragment,{children:[s.jsx(i,{size:"1em"}),a&&s.jsxs("span",{"aria-hidden":"true",children:["/",a.rest]})]}):c?s.jsx("span",{"aria-hidden":"true",children:o}):o,c&&s.jsxs(Hi,{"data-unit-word":"",children:[" ",r]})]})})]})}function Ea({value:e,children:t,className:n,hideUnitInGroup:o,reckoned:r,marked:a,elsewhere:i,...l}){const c=io(e,{drawsReckoning:r}),d=a!=null&&!c.held&&c.shown!=null?{...c,held:!0,mark:a.kind,caption:a.caption}:c,{shown:u,held:f,mark:g,band:m}=d,v=i!=null&&i!==""&&u!=null,x=g??(v?"current":null),b=v?[d.caption,i].filter(Boolean).join("; "):d.caption,j=Kp(u,l),$=Vp(),M=o===!0&&$,E=j===void 0?l:{...j,...l},A=zs(u?.magnitude,u?.unit,E),R=u==null||m===null||!f?null:og(u,yc(m,u.unit),E,A.rung),P=Mi(R?.apart)?R:null,y=u==null?void 0:Fc(u),O=rg(b,P),{anchor:G,tip:N}=Sn(y===void 0?O:O===null?y:`${y}, ${O}`);if(e!==void 0||t===void 0){const L=s.jsxs(s.Fragment,{children:[A.value,!M&&s.jsx(Io,{token:A.symbol,spaced:!0})]});return s.jsxs(Jp,{className:n,$mark:x,$elsewhere:v,...Os(d),...G,children:[y===void 0?L:s.jsx(ji,{words:`${_i(A.value)}${y}`,children:L}),P!==null&&s.jsxs(eg,{"data-unit-band":"",children:[P.oneFigure?s.jsxs(s.Fragment,{children:[" (",s.jsx("span",{"aria-hidden":"true",children:"~"}),s.jsx(Hi,{"data-unit-word":"",children:"approximately "}),P.lo]}):P.plusMinus===null?` (${P.lo} to ${P.hi}`:` ± ${P.plusMinus}`,!M&&s.jsx(Io,{token:A.symbol,spaced:!0}),P.plusMinus===null?")":null]}),x!==null&&s.jsx(vi,{kind:x,elsewhere:v}),b!==null&&s.jsxs(tg,{"data-unit-currency":"",children:[", ",b]}),N]})}return typeof t!="string"?s.jsx(Bi,{$attached:!1,$icon:!1,className:n,children:t}):s.jsx(Io,{token:t,className:n,spaced:!1})}const ag={between:"space-between",start:"flex-start",center:"center",end:"flex-end"},sg={center:"center",start:"flex-start",baseline:"baseline"},ig=p.forwardRef(function({justify:t="between",align:n="center",gap:o,wrap:r=!1,children:a,...i},l){return s.jsx(lg,{ref:l,$justify:t,$align:n,$gap:o,$wrap:r,...i,children:a})}),lg=w.div`
  display: flex;
  align-items: ${({$align:e})=>sg[e]};
  justify-content: ${({$justify:e})=>ag[e]};
  gap: ${({$gap:e})=>e?Bt[e]:"var(--gap-related)"};
  ${({$wrap:e})=>e?"flex-wrap: wrap;":""}
  min-width: 0;
`;function Zn(e){const t=Ns(e.held);return t===void 0?{label:e.label,tone:e.tone,title:e.title}:{label:e.label,tone:zi(e.tone),title:e.title??`${e.label}: ${hr(t)}`,held:t}}const cg=.72,dg=.76;function Qo({size:e,kind:t="held",figureSize:n}){return s.jsx("tspan",{dy:n===void 0?-e*.55:-(n*cg-e*dg),fontSize:e,fill:ue[t].color,"data-held-mark":"","data-reckoning-mark":t,children:ue[t].glyph})}function nw({end:e,x1:t,y1:n,x2:o,y2:r}){return s.jsx("line",{"data-bound":e,x1:t,y1:n,x2:o,y2:r,stroke:"var(--color-text-primary)",strokeWidth:2,opacity:.62,pointerEvents:"none"})}function Wi(e,t){return t===null?e:`${e}, ${t}`}function ug(e){return e===null?{}:{"data-currency-in-name":""}}function ow({x:e,y:t,size:n,children:o}){return s.jsx("text",{x:e,y:t,textAnchor:"middle",fontSize:n,fill:"var(--color-text-muted)",children:o})}function Aa(e,t){return t?.state!=="held"?e:{...t,value:e}}function bt(e){return e.kind==="continuous"?"ribbon":"dot"}function hg(e){return e.delivery==="acked"}function fg(e){return e.direction==="command"?"outbound":"inbound"}function Ui(e){return e.direction==="command"?"--color-accent-fg":"--color-info-mark"}function go(e){return`${e.direction}/${e.kind}/${e.delivery}`}const pg={"command/event/acked":"in-flight-row","command/discrete/acked":"in-flight-row","command/continuous/acked":"continuous-strip","telemetry/continuous/fire-and-forget":"continuous-strip","telemetry/event/fire-and-forget":"in-flight-row","telemetry/discrete/fire-and-forget":"in-flight-row"};function Ir(e){return pg[go(e)]??null}const Ra=new Set;function Xi(e,t){const n=go(e);if(Ra.has(n))return;Ra.add(n);const o=`Delay rail entry "${t}" is tagged ${n}, and no renderer draws that combination, so it will not appear on the rail. Declare a renderer for it in ui-kit's railTags.ts, or correct the entry's tags.`;Ls()?xc.error(o):console.error(o)}const Gi=16,Xt=Gi/2,Jo=5.5,gg=2,mg=e=>Number.isFinite(e)?e<0?0:e>1?1:e:0;function Pr(e,t,n){return t>0?Math.min(e.length-1,t)/t*n:0}function vg(e,t,n){const o=Math.min(e.length,t);return Math.min(Math.max(1,Math.ceil(n/gg)),Math.max(2,Math.round(o)))}function xg(e,t,n){if(e.length===0)return"";const o=Pr(e,t,n);if(!(o>0))return`M0.00,${Xt.toFixed(2)}`;const r=vg(e,t,o),a=o/n*(t/r),i=e.length-1,l=[];for(let c=0;c<=r;c++){const d=Math.min(c/r*o,o),u=Math.max(0,Math.round((c-.5)*a)),f=Math.min(i,Math.round((c+.5)*a));let g=0;for(let v=u;v<=Math.max(u,f);v++)g=Math.max(g,mg(e[i-Math.min(v,i)]));const m=(c%2===0?-1:1)*g*Jo;l.push(`${d.toFixed(2)},${(Xt+m).toFixed(2)}`)}return`M${l.join(" L")}`}const bg=.25;function yg(e,t,n){const o=Pr(e,t,n);if(!(o>0))return"";const r=e.length-1,a=Math.max(1,Math.min(Math.round(Math.min(e.length,t)),Math.ceil(o/bg))),i=o/n*(t/a),l=[],c=[];for(let d=0;d<a;d++){const u=Math.max(0,Math.round(d*i)),f=Math.min(r,Math.max(u,Math.round((d+1)*i)-1));let g=0,m=0;for(let $=u;$<=f;$++){const M=e[r-$];M&&(Number.isFinite(M.lo)&&(g=Math.min(g,Math.max(-1,M.lo))),Number.isFinite(M.hi)&&(m=Math.max(m,Math.min(1,M.hi))))}const v=d/a*o,x=(d+1)/a*o,b=(Xt-m*Jo).toFixed(2),j=(Xt-g*Jo).toFixed(2);l.push(`${v.toFixed(2)},${b}`,`${x.toFixed(2)},${b}`),c.unshift(`${x.toFixed(2)},${j}`,`${v.toFixed(2)},${j}`)}return`M${l.join(" L")} L${c.join(" L")} Z`}const Fr=.05;function kn(e){return typeof e=="number"&&Number.isFinite(e)&&e>0}const Ta=.02,Ca=1.5,wg=.25,Qn=["--color-data-1","--color-data-2","--color-data-3","--color-data-4"],mo=100,hn=30,kg=1.5,Ie=2,$g=4,ct=hn-Ie-$g,Qe=(e,t,n)=>n+(t<=0?0:Math.min(1,e/t))*(mo-n*2),rn=e=>Ie+(1-Math.max(0,Math.min(1,e)))*ct,Yi=e=>e==="inline"?kg:0;function rw(e="inline"){const t=Yi(e);return(mo-t*2)/3}function qi({tags:e,who:t}){return Xi(e,t),s.jsx("g",{"data-rail-unrepresented":go(e),"data-rail-entry":t})}function Et(e){return e.map((t,n)=>`${n===0?"M":"L"}${t.x.toFixed(2)},${t.y.toFixed(2)}`).join(" ")}function La(e,t){if(e.length===0||e[0].age>=t)return e;const n=e.findIndex(c=>c.age>=t);if(n===-1)return[];const o=e[n-1],r=e[n],a=r.age-o.age||1,i=(t-o.age)/a,l=o.value+i*(r.value-o.value);return[{age:t,value:l},...e.slice(n)]}function Ia(e,t){if(e.length===0||e[e.length-1].age<=t)return e;const o=e.findIndex(d=>d.age>t),r=e.slice(0,o),a=e[o],i=r[r.length-1];if(!i)return[{age:t,value:a.value}];const l=a.age-i.age||1,c=(t-i.age)/l;return[...r,{age:t,value:i.value+c*(a.value-i.value)}]}const _g=.25;function gn(e,t){if(e.length===0)return null;const n=e[0],o=e[e.length-1];if(t<=n.age)return n.value;if(t>o.age)return null;if(t===o.age)return o.value;for(let r=1;r<e.length;r++){const a=e[r];if(t<=a.age){const i=e[r-1],l=(t-i.age)/(a.age-i.age||1);return i.value+l*(a.value-i.value)}}return o.value}function jg(e,t,n){const o=t.length>0&&t[t.length-1].age>=n-wg,r=e.map(l=>{if(gn(t,l.age)===null)return!1;let c=Number.POSITIVE_INFINITY,d=Number.NEGATIVE_INFINITY;const u=v=>{v!==null&&(c=Math.min(c,v),d=Math.max(d,v))},f=l.age-Ca,g=l.age+Ca;let m=gn(t,g);if(m===null){if(!o)return!1;m=t[t.length-1].value}u(gn(t,f)),u(m);for(const v of t)v.age>f&&v.age<g&&u(v.value);return l.value<c-Ta||l.value>d+Ta}),a=[];let i=0;for(let l=1;l<=r.length;l++)l<r.length&&r[l]===r[i]||(a.push({from:i,to:Math.min(l,r.length-1),off:r[i]}),i=l);return a}function Sg({stream:e,span:t,index:n,padX:o,oneT:r,twoT:a}){const l=`var(${Qn[n%Qn.length]})`,c=p.useId(),d=`cds-ramp-${c}-${n}`,u=`cds-fill-${c}-${n}`,f=`cds-tail-${c}-${n}`,g=Ir(e.tags);if(g!=="continuous-strip")return g===null?s.jsx(qi,{tags:e.tags,who:e.id}):null;const m=hg(e.tags),v=m?e.inTransit:Ia(e.inTransit,r),x=v.map(I=>({x:Qe(I.age,t,o),y:rn(I.value)}));if(x.length===0)return null;const j=(m?[]:Ia(La(e.inTransit,r),r*(1+_g))).map(I=>({x:Qe(I.age,t,o),y:rn(I.value)})),$=j.length>1&&j[j.length-1].x>j[0].x,M=`${Et(x)} L${x[x.length-1].x.toFixed(2)},${(Ie+ct).toFixed(2)} L${x[0].x.toFixed(2)},${(Ie+ct).toFixed(2)} Z`,E=m?La(e.echo,a):[],A=E.map(I=>({x:Qe(I.age,t,o),y:rn(I.value)})),R=E.map(I=>({x:Qe(I.age,t,o),y:rn(gn(e.inTransit,I.age)??I.value)})),P=jg(E,e.inTransit,t),y=v[v.length-1].age,O=gn(E,y),G=E.filter(I=>I.age>y),N=(O===null||G.length===0?G:[{age:y,value:O},...G]).map(I=>({x:Qe(I.age,t,o),y:rn(I.value)})),L=N.length>1?`${Et(N)} L${N[N.length-1].x.toFixed(2)},${(Ie+ct).toFixed(2)} L${N[0].x.toFixed(2)},${(Ie+ct).toFixed(2)} Z`:null;return s.jsxs("g",{"data-stream-group":e.id,"data-return-leg":m,children:[s.jsxs("defs",{children:[s.jsxs("linearGradient",{id:d,gradientUnits:"userSpaceOnUse",x1:x[0].x,y1:"0",x2:Math.max(x[x.length-1].x,x[0].x+1),y2:"0",children:[s.jsx("stop",{offset:"0",stopColor:l,stopOpacity:"0.10"}),s.jsx("stop",{offset:"1",stopColor:l,stopOpacity:"0.40"})]}),s.jsxs("linearGradient",{id:u,x1:"0",y1:"0",x2:"0",y2:"1",children:[s.jsx("stop",{offset:"0",stopColor:l,stopOpacity:"0.22"}),s.jsx("stop",{offset:"1",stopColor:l,stopOpacity:"0"})]}),$&&s.jsxs("linearGradient",{id:f,gradientUnits:"userSpaceOnUse",x1:j[0].x,y1:"0",x2:j[j.length-1].x,y2:"0",children:[s.jsx("stop",{offset:"0",stopColor:l,stopOpacity:"0.40"}),s.jsx("stop",{offset:"1",stopColor:l,stopOpacity:"0"})]})]}),s.jsx("path",{"data-role":"area",d:M,fill:`url(#${u})`,stroke:"none"}),L&&s.jsx("path",{"data-role":"echo-area",d:L,fill:`url(#${u})`,stroke:"none"}),s.jsx("path",{"data-role":"commanded","data-stream":e.id,d:Et(x),fill:"none",stroke:`url(#${d})`,strokeWidth:"0.8",strokeLinejoin:"round",strokeLinecap:"round"}),$&&s.jsx("path",{"data-role":"commanded-tail","data-stream":e.id,d:Et(j),fill:"none",stroke:`url(#${f})`,strokeWidth:"0.8",strokeLinejoin:"round",strokeLinecap:"round"}),P.map(I=>I.off?s.jsxs(p.Fragment,{children:[s.jsx("path",{"data-role":"deviation-actual","data-stream":e.id,"data-deviation":"true",d:Et(A.slice(I.from,I.to+1)),fill:"none",stroke:"var(--color-warn-mark)",strokeWidth:"1",strokeLinecap:"round"}),s.jsx("path",{"data-role":"deviation-expected","data-stream":e.id,d:Et(R.slice(I.from,I.to+1)),fill:"none",stroke:l,strokeWidth:"0.8",strokeDasharray:"2 1.5"})]},I.from):I.to>I.from&&s.jsx("path",{"data-role":"echo","data-stream":e.id,d:Et(A.slice(I.from,I.to+1)),fill:"none",stroke:l,strokeWidth:"0.8",strokeLinecap:"round"},I.from))]})}function Mg({ribbon:e,padX:t}){const n=`cds-ribbon-fade-${p.useId()}`,o=e.tags,r=Ir(o);if(r!=="continuous-strip")return r===null?s.jsx(qi,{tags:o,who:e.id}):null;const a=(mo-t*2)/3,i=e.wave,l=i??e.amplitudes,c=e.spanSamples??l.length,d=i!==void 0?yg(i,c,a):"",u=i!==void 0?d:xg(e.amplitudes,c,a);if(u===""&&!(i!==void 0&&i.length>0))return null;const f=Math.max(Pr(i??e.amplitudes,c,a),1),g=`var(${Ui(o)})`,m=fg(o)==="outbound",v=m?0:2*a;return s.jsxs("g",{"data-ribbon-group":e.id,"data-ribbon-zone":v===0?"outgoing":"confirmed",transform:`translate(${t+v} ${Ie}) scale(1 ${ct/Gi})`,children:[s.jsx("defs",{children:s.jsxs("linearGradient",{id:n,gradientUnits:"userSpaceOnUse",x1:m?0:f,y1:"0",x2:m?f:0,y2:"0",children:[s.jsx("stop",{offset:"0",stopColor:g,stopOpacity:"0.9"}),s.jsx("stop",{offset:"1",stopColor:g,stopOpacity:"0.1"})]})}),i!==void 0?s.jsxs(s.Fragment,{children:[s.jsx("line",{"data-role":"ribbon-axis",x1:"0",x2:f,y1:Xt,y2:Xt,stroke:`url(#${n})`,strokeWidth:"1",vectorEffect:"non-scaling-stroke"}),d!==""&&s.jsx("path",{"data-role":"ribbon","data-ribbon":e.id,d,fill:`url(#${n})`,stroke:"none"})]}):s.jsx("path",{"data-role":"ribbon","data-ribbon":e.id,d:u,fill:"none",stroke:`url(#${n})`,strokeWidth:"1",strokeLinecap:"round",strokeLinejoin:"round",vectorEffect:"non-scaling-stroke"})]})}function Eg({streams:e,ribbons:t=[],"aria-label":n="Controls in flight",variant:o="inline",delayReading:r}){const a=[...e,...t].find(l=>l.oneWaySeconds!==null),i=a?.oneWaySeconds??null;return!a||!kn(i)?null:s.jsx(Vi,{oneWay:i,streams:e,ribbons:t,ariaLabel:n,variant:o,delayReading:r})}function Vi({oneWay:e,streams:t=[],ribbons:n=[],ariaLabel:o="Controls in flight",variant:r,delayReading:a}){const i=`cds-divfade-${p.useId()}`,l=a?.state==="held",c=l?io(a??null).caption:null,{anchor:d,tip:u}=Sn(c),f=e>=Fr;if(!f&&n.length===0)return null;const g=3*e,m=e,v=2*e,x=Yi(r),b=Qe(m,g,x),j=Qe(v,g,x),$=t.every(M=>M.inTransit.length===0&&M.echo.length===0)&&n.every(M=>M.amplitudes.length===0);return s.jsxs(Ag,{"data-oneway":e,"data-variant":r,$variant:r,...d,children:[s.jsxs(Rg,{$variant:r,$quiet:$,role:"img","aria-label":Wi(o,c),...ug(c),viewBox:`0 0 ${mo} ${hn}`,preserveAspectRatio:"none",children:[s.jsx("defs",{children:s.jsxs("linearGradient",{id:i,gradientUnits:"userSpaceOnUse",x1:"0",y1:Ie,x2:"0",y2:Ie+ct,children:[s.jsx("stop",{offset:"0",stopColor:"var(--color-border-subtle)",stopOpacity:"0.9"}),s.jsx("stop",{offset:"1",stopColor:"var(--color-border-subtle)",stopOpacity:"0"})]})}),(f?t:[]).map((M,E)=>s.jsx(Sg,{stream:M,span:g,index:E,padX:x,oneT:m,twoT:v},M.id)),n.map(M=>s.jsx(Mg,{ribbon:M,padX:x},M.id)),s.jsx("line",{"data-divider":"t",x1:b,x2:b,y1:Ie,y2:Ie+ct,stroke:`url(#${i})`,strokeWidth:"0.4"}),s.jsx("line",{"data-divider":"2t",x1:j,x2:j,y1:Ie,y2:Ie+ct,stroke:`url(#${i})`,strokeWidth:"0.4"}),r==="inline"&&s.jsxs("g",{"data-role":"hover-labels",children:[s.jsxs("text",{x:b,y:Ie-.4,textAnchor:"middle",fontSize:"2",children:[je(De("s",e),{decimals:1}),l&&s.jsx(Qo,{size:1.2})]}),s.jsxs("text",{x:j,y:Ie-.4,textAnchor:"middle",fontSize:"2",children:[je(De("s",2*e),{decimals:1}),l&&s.jsx(Qo,{size:1.2})]}),s.jsx("text",{x:Qe(e/2,g,x),y:hn-.6,textAnchor:"middle",fontSize:"2",children:"outgoing"}),s.jsx("text",{x:Qe(1.5*e,g,x),y:hn-.6,textAnchor:"middle",fontSize:"2",children:"echo"}),s.jsx("text",{x:Qe(2.5*e,g,x),y:hn-.6,textAnchor:"middle",fontSize:"2",children:"confirmed"})]})]}),r==="expanded"&&s.jsxs(s.Fragment,{children:[s.jsxs(Tg,{"aria-hidden":"true",children:[s.jsxs("span",{children:["outgoing ",s.jsx("b",{children:"0"})]}),s.jsxs("span",{children:["echo"," ",s.jsx("b",{children:s.jsx(Ea,{value:Aa(De("s",e),a),decimals:1})})]}),s.jsxs("span",{children:["confirmed"," ",s.jsx("b",{children:s.jsx(Ea,{value:Aa(De("s",2*e),a),decimals:1})})]})]}),s.jsxs(Cg,{"aria-hidden":"true",children:[(f?t:[]).map((M,E)=>s.jsxs("span",{children:[s.jsx("i",{style:{background:`var(${Qn[E%Qn.length]})`}}),M.label]},M.id)),n.map(M=>s.jsxs("span",{"data-role":"legend-ribbon",children:[s.jsx("i",{style:{background:`var(${Ui(M.tags)})`}}),M.label]},M.id)),f&&t.length>0&&s.jsxs("span",{"data-role":"legend-deviation",children:[s.jsx("i",{style:{background:"var(--color-warn-mark)"}}),"off-command"]})]})]}),u]})}const Ag=w.div`
  flex: 0 0 auto;
  width: 100%;
  ${({$variant:e})=>e==="expanded"&&"display: flex; flex-direction: column; gap: var(--gap-delay-stream);"}
`,Rg=w.svg`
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
`,Tg=w.div`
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
`,Cg=w.div`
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
`;function Pa({handle:e,handles:t,"aria-label":n,mode:o,density:r,orientation:a,variant:i="inline"}){const l=t??(e?[e]:[]),c=l.length===1?l[0]:null,d=c?Ir(c.tags):null;if(c&&d===null)return s.jsx(Lg,{tags:c.tags,who:c["aria-label"]});if(c&&d!=="in-flight-row"){const m=c,v=m.effectiveDelaySeconds;return kn(v)?s.jsx(Eg,{streams:m.streams??[],ribbons:m.ribbons??[],delayReading:m.delayReading,"aria-label":n??m["aria-label"],variant:i}):null}const u=Ti(l.flatMap(m=>m.inFlight)),g=l.some(m=>m.dismiss)?m=>l.find(v=>v.inFlight.some(x=>x.id===m))?.dismiss?.(m):void 0;return s.jsx(up,{items:u,"aria-label":n,mode:o,density:r,orientation:a,variant:i,onDismiss:g})}function Lg({tags:e,who:t}){return Xi(e,t??"unnamed handle"),s.jsx("span",{hidden:!0,"data-rail-unrepresented":go(e)})}function er(e){const n=Tt(e)||e.command||"The command",o=e.code===void 0?void 0:Is(e.code);return o?.kind==="fault"?`${n}: failed, ${o.sentence}.`:`${n}: failed, with no verdict from the game.`}function tr(e){return`${Tt(e)||e.command||"The command"}: never sent. Safe to re-send.`}function Ki(e){return`${Tt(e)||e.command||"The command"}: ${e.warning}`}const Ig={refused:"Refused commands",lost:"Commands with no reply",undelivered:"Commands that were never sent",found:"Unconfirmed commands that answered",failed:"Commands that failed",warned:"Commands likely to be lost"},Pg={refused:"refusal",lost:"unconfirmed command",undelivered:"unsent command",found:"found command",failed:"failed command",warned:"warned command"};function Fg(e,t){return e.kind==="refused"?Rt(e.entries[t]):e.kind==="found"?mr(e.entries[t]):e.kind==="failed"?er(e.entries[t]):e.kind==="warned"?Ki(e.entries[t]):e.kind==="undelivered"?tr(e.entries[t]):vr(e.entries[t])}function Og(e){return e.entries.map((t,n)=>{const o=Tt(t);return{id:t.id,subject:o||t.command||"",sentence:Fg(e,n),dismissLabel:`Dismiss ${o||Pg[e.kind]}`,tags:t.tags}})}function Ft(e){const{kind:t,onDismiss:n,live:o=!0}=e,r=e["aria-label"]??Ig[t],a=t==="found"?"info":"warn";if(!o&&e.entries.length===0)return null;const i=Og(e).map(l=>s.jsxs(zg,{role:o?void 0:"listitem",$tone:a,children:[bt(l.tags)==="ribbon"?s.jsx(Hg,{$tone:a,children:l.subject}):s.jsx(Bg,{"aria-hidden":"true",$tone:a,children:Ar(l.subject)}),s.jsx(Wg,{children:l.sentence}),n&&s.jsx(jr,{type:"button","data-dismiss":"",onClick:c=>{Ei(c.currentTarget),n(l.id)},"aria-label":l.dismissLabel,children:"✕"})]},l.id));return o?s.jsx(Dg,{forwardedAs:"div","aria-label":r,"data-command-list":"",additionsOnly:!0,children:i}):s.jsx(Ng,{role:"list","aria-label":r,"data-command-list":"",children:i})}const Zi=C`
  display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: var(--gap-message-stack);
  /* Matches the queue container's inset, so the boxes line up with the tiles above. */
  margin: var(--outset-command-strip);
`,Ng=w.div`
  ${Zi}
`,Dg=w(kt)`
  ${Zi}
  &:empty {
    margin: 0;
  }
`,zg=w.div`
  display: flex;
  align-items: flex-start;
  gap: var(--gap-glyph-box);
  padding: var(--inset-surface);
  border: var(--border-width-hairline) solid ${({$tone:e})=>he[e]};
  border-radius: var(--radius-regular);
  background: ${({$tone:e})=>`color-mix(in srgb, ${he[e]} 18%, var(--color-surface-raised))`};
  color: var(--color-text-primary);
  text-align: left;
`,Bg=w.span`
  flex: 0 0 auto;
  display: grid;
  place-items: center;
  min-width: 34px;
  padding: var(--inset-glyph);
  align-self: stretch;
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-bold);
  color: ${({$tone:e})=>Oe[e]};
  border: var(--border-width-hairline) solid ${({$tone:e})=>he[e]};
  border-radius: var(--radius-regular);
  background: ${({$tone:e})=>`color-mix(in srgb, ${he[e]} 14%, var(--color-surface-raised))`};
`,Hg=w.span`
  flex: 0 0 auto;
  align-self: center;
  font-size: var(--font-size-compact);
  font-weight: var(--font-weight-bold);
  color: ${({$tone:e})=>Oe[e]};
`,Wg=w.span`
  flex: 1 1 auto;
  min-width: 0;
  font-size: var(--font-size-compact);
  line-height: var(--line-height-body);
  /* Wraps, never truncates: the numbers are at the end of the sentence. */
  overflow-wrap: anywhere;
`;function zt(e,t){if(e===t)return!0;if(e===null||t===null)return e===t;if(Array.isArray(e)||Array.isArray(t))return!Array.isArray(e)||!Array.isArray(t)||e.length!==t.length?!1:e.every((n,o)=>zt(n,t[o]));if(e instanceof Date||t instanceof Date)return e instanceof Date&&t instanceof Date&&Object.is(e.getTime(),t.getTime());if(e instanceof Set||t instanceof Set){if(!(e instanceof Set)||!(t instanceof Set)||e.size!==t.size)return!1;const n=[...t];return[...e].every(o=>{const r=n.findIndex(a=>zt(o,a));return r===-1?!1:(n.splice(r,1),!0)})}if(e instanceof Map||t instanceof Map){if(!(e instanceof Map)||!(t instanceof Map)||e.size!==t.size)return!1;for(const[n,o]of e)if(!t.has(n)||!zt(o,t.get(n)))return!1;return!0}if(typeof e=="object"&&typeof t=="object"){const n=e,o=t,r=new Set;for(const a of Object.keys(n))n[a]!==void 0&&r.add(a);for(const a of Object.keys(o))o[a]!==void 0&&r.add(a);for(const a of r)if(!zt(n[a],o[a]))return!1;return!0}return!1}function vo(e,t,n,o){const[r,a]=p.useState(o),i=p.useRef(t);i.current=t;const l=p.useRef(n);l.current=n;const c=p.useRef(r);return c.current=r,p.useEffect(()=>{if(!e)return;let d=c.current;const u=()=>{const v=i.current(e);l.current(d,v)||(d=v,a(v))};u(),e.addEventListener("scroll",u,{passive:!0});const f=new ResizeObserver(u);f.observe(e);for(const v of Array.from(e.children))f.observe(v);let g;const m=new MutationObserver(v=>{if(v.some(x=>x.type==="childList")){for(const x of Array.from(e.children))f.observe(x);u();return}g===void 0&&(g=requestAnimationFrame(()=>{g=void 0,u()}))});return m.observe(e,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["style"]}),()=>{e.removeEventListener("scroll",u),f.disconnect(),m.disconnect(),g!==void 0&&cancelAnimationFrame(g)}},[e]),r}function Ug(e){return e.scrollHeight>e.clientHeight||e.scrollWidth>e.clientWidth}function Qi(e){return vo(e,Ug,Object.is,!1)?0:void 0}function Xg({label:e,selected:t,count:n,onToggle:o}){return s.jsxs(Gg,{type:"button",$selected:t,onClick:o,"aria-pressed":t,children:[s.jsx("span",{children:e}),n!==void 0&&s.jsx(Yg,{children:n})]})}const Gg=w.button`
  ${Cr("chip")}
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

  ${qt}

  @media (pointer: coarse) {
    min-height: var(--touch-target);
  }
`,Yg=w.span`
  font-variant-numeric: tabular-nums;
  font-size: var(--font-size-caption);
  opacity: 0.75;
`;function qg({value:e,onChange:t,clearLabel:n="Clear search",className:o,...r}){const a=p.useRef(null);return s.jsxs(Vg,{className:o,children:[s.jsx(Kg,{...r,ref:a,type:"search",value:e,onChange:i=>t(i.target.value)}),e!==""&&s.jsx(Zg,{children:s.jsx(jr,{type:"button","aria-label":n,onClick:()=>{t(""),a.current?.focus()},children:s.jsx(pi,{size:"var(--icon-size-control)"})})})]})}const Vg=w.div`
  position: relative;
  display: flex;
  align-items: center;
`,Kg=w(qf)`
  && {
    padding-right: var(--inset-field-clearable-end);
  }
`,Zg=w.span`
  position: absolute;
  right: 0;
  display: inline-flex;
`;function aw({segment:e="filters",label:t="Search",placeholder:n="Filter..."}={}){const o=Hc(e),r=[...new Set(o)],[a,i]=p.useState(()=>new Set),[l,c]=p.useState(""),d=p.useId(),u=v=>{i(x=>{const b=new Set(x);return b.has(v)?b.delete(v):b.add(v),b})},f=[...a,l].filter(v=>v.length>0).map(v=>v.toLowerCase()),g=s.jsxs(Bs,{gap:"related-packed",children:[s.jsxs(Gf,{children:[s.jsx(Yf,{htmlFor:d,children:t}),s.jsx(qg,{id:d,value:l,placeholder:n,onChange:c})]}),r.length>0&&s.jsx(ig,{justify:"start",gap:"related-packed",wrap:!0,role:"group","aria-label":"Filters",children:r.map(v=>s.jsx(Xg,{label:v,selected:a.has(v),onToggle:()=>u(v)},v))})]}),m={matches:v=>{const x=v.toLowerCase();return f.every(b=>x.includes(b))},active:f.length>0};return Ji.set(m,g),m}const Ji=new WeakMap;function el(e){return Ji.get(e)??null}function sw({filter:e,children:t,fill:n=!1}){return s.jsxs(Bs,{gap:"related-dense",fill:n,children:[el(e),t]})}const Qg=p.createContext(null),Jg="data-floating-layer",e0={accent:"var(--color-accent-fg)",warn:"var(--color-warn-mark)"},t0=24,n0=96;function o0({children:e,padded:t,caption:n,footer:o,strip:r,shape:a="rounded",edgeCue:i,...l}){const c=a==="circle",d=!c||i===void 0?[]:[i].flat(),u=!c&&r!==void 0&&r!==null&&r!==!1;return s.jsxs(r0,{$padded:t&&!u,$stacked:u,$circle:c,$cued:d.length>0,"data-shape":c?"circle":void 0,...l,children:[u?s.jsxs(s.Fragment,{children:[s.jsx(d0,{$padded:t,children:e}),s.jsx(u0,{"data-framed-display-strip":"",children:r})]}):c&&i!==void 0?s.jsx(a0,{children:e}):e,d.length>0&&s.jsx(c0,{cues:d}),n!=null&&s.jsx(nl,{children:n}),o!=null&&s.jsx(h0,{children:o})]})}const r0=w.div`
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
`,a0=w.div`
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
`,We=12,Fa=1,s0=3,tl=1,i0=100*tl/200,Oa=e=>e*Math.PI/180;function l0(e,t=i0){const n=Math.min(Math.max(e.span??90,1),359),o=Math.min(Math.max(Number.isFinite(e.grow)?e.grow:0,0),1),r=50,i=50+(Fa+(s0-Fa)*o)*t,l=Oa(e.angle-n/2),c=Oa(e.angle+n/2),d=(f,g)=>`${(50+f*Math.cos(g)).toFixed(3)} ${(50-f*Math.sin(g)).toFixed(3)}`,u=n>180?1:0;return`M${d(r,l)}A${r} ${r} 0 ${u} 0 ${d(r,c)}L${d(i,c)}A${i} ${i} 0 ${u} 1 ${d(i,l)}Z`}function c0({cues:e}){const{ref:t,size:n}=ho({w:100+2*We,h:100+2*We}),o=(100+2*We)/Math.max(n.w,1),r=tl*o;return s.jsx("div",{ref:t,"aria-hidden":"true",style:{position:"absolute",left:`${-We}%`,top:`${-We}%`,width:`${100+2*We}%`,height:`${100+2*We}%`,pointerEvents:"none"},children:s.jsx("svg",{"aria-hidden":"true","data-edge-cues":"",viewBox:`${-We} ${-We} ${100+2*We} ${100+2*We}`,style:{display:"block",width:"100%",height:"100%",overflow:"visible"},children:e.map(a=>s.jsx("path",{"data-edge-cue":"",d:l0(a,r),fill:e0[a.tone]},`${a.angle}-${a.tone}`))})})}const d0=w.div`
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
`,u0=w.div`
  flex: 3 1 0;
  display: flex;
  min-height: ${t0}px;
  max-height: ${n0}px;
  min-width: 0;
  overflow: hidden;
`,nl=w.div`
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
`,h0=w(nl)`
  top: auto;
  bottom: var(--offset-frame-footer-bottom);
  left: var(--offset-frame-footer-left);
`,Na={width:160,height:72},f0=2.5,p0=420;function iw({width:e,height:t,plotHasData:n}){return!n&&e>=Na.width&&t>=Na.height?"center":e>=p0&&e>=t*f0?"beside":"inline"}const g0={overlay:C`
    position: absolute;
    bottom: var(--offset-graph-notice-bottom);
    left: var(--offset-graph-notice-left);
  `,center:C`
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    max-width: 90%;
    text-align: center;
  `,inline:C`
    flex: 0 0 auto;
    align-self: flex-start;
    max-width: 100%;
    margin-top: var(--gap-sub-readout);
  `,beside:C`
    flex: 0 1 30%;
    align-self: flex-start;
    max-width: 40%;
  `};function m0({placement:e,role:t="status",children:n,...o}){return s.jsx(v0,{$placement:e,role:t,...o,children:n})}const v0=w.div`
  font-size: var(--font-size-compact);
  color: var(--color-text-faint);
  /* No surface token is translucent, so this scrim stays a raw value. */
  background: color-mix(in srgb, var(--color-scrim) 70%, transparent);
  padding: var(--inset-notice-pill);
  border-radius: ${Wc.regular};
  pointer-events: none;

  ${({$placement:e})=>g0[e]}
`,Jn=8;function ol(e){const t=[{cols:1,rows:e}];for(let n=2;n<=e;n++){const o=Math.ceil(e/n);o<(t.at(-1)?.rows??e)&&t.push({cols:n,rows:o})}return t}function rl(e){return e===0?"0px":`(${e}px + var(--gap-related))`}const al=(e,t)=>`calc(${e} * ${t} + ${(e-1)*Jn}px)`,x0=(e,t,n)=>`calc(${e} * (${t} + ${n+Jn}px) + ${(e-1)*Jn}px)`;function b0(e,t,n,o,r){const a=rl(n),i=ol(e).slice(1).map(({cols:c,rows:d})=>`
  @container grid-squares-width (width >= ${al(c,t)}) {
    --cell: calc((100cqw - ${c-1} * ${o}) / ${c});
    --rows: ${d};
  }`).join(""),l=c=>`calc(var(--rows) * (${c} + ${a}) + (var(--rows) - 1) * ${o})`;return r!==void 0?`
  --cell: 100cqw;
  --rows: ${e};
  ${i}
  min-height: var(--grid-squares-height, ${l(r)});
`:`
  --cell: 100cqw;
  --rows: ${e};
  ${i}
  min-height: var(--grid-squares-height, clamp(${l(`min(var(--cell), ${t}, 100cqh - ${a})`)}, 100cqh, ${l("var(--cell)")}));
`}function y0(e,t,n,o){const r=ol(e),a=o!==void 0;return r.slice(1).map(({cols:i,rows:l},c)=>`
  @container grid-squares (aspect-ratio >= ${(.88*i/r[c].rows).toFixed(2)}) and ((width >= ${al(i,t)}) or (height < ${x0(a?l:r[c].rows,o??t,n)})) {
    --cols: ${i};
    --rows: ${l};
  }`).join("")}function w0(e,t){const n=`
  & > * > * {
    --grid-square-heading: ${e===0?"0px":`calc${rl(e)}`};
  }`;return e===0||t===void 0?n:`${n}
  @container (width < ${t}px) or (height < ${t+e+Jn}px) {
    & > * > * {
      --grid-square-heading: 0px;
    }
    & > * [data-grid-square-heading] {
      display: none;
    }
  }`}function Da({unconfirmed:e,failed:t,answered:n,tiny:o}){const r=[{count:e,word:o?"no reply":"unconfirmed"},{count:t,word:"failed"},{count:n,word:"answered"}].filter(i=>i.count>0);if(o)return r.map(i=>`${i.count} ${i.word}`).join(", ");const a=i=>i===1?"command":"commands";if(r.length>1){const i=r[r.length-1];return`${r.map(l=>`${l.count} ${l.word}`).join(", ")} ${a(i.count)}`}return t>0?`${t} ${a(t)} failed`:e>0?`${e} ${a(e)} unconfirmed`:n>0?`${n} answered`:""}function k0(e){const t=new Set;return e.map(n=>{const o=n.inFlight.filter(r=>t.has(r.id)?!1:(t.add(r.id),!0));return o.length===n.inFlight.length?n:{...n,inFlight:o}})}function an(e){const t=new Set;return e.filter(n=>t.has(n.id)?!1:(t.add(n.id),!0))}function $0(e){const t=new Map;for(const n of e)for(const o of n.warnings??[]){const r=`${o.command}\0${o.label}\0${o.warning}`;t.has(r)||t.set(r,{...o,id:r,tags:n.tags})}return[...t.values()]}const _0=360,j0=.7;function S0(e){const n=e?.closest("[data-panel-body]")?.clientHeight??0;return n>0?n:null}const za=new Map,M0=new Set(["overdue","lost"]);function E0(e){const t=new Set,n=new Set;for(const o of e){for(const r of o.refusals??[])t.add(r.id);for(const r of o.failures??[])t.add(r.id);for(const r of o.undelivered??[])t.add(r.id);for(const r of o.founds??[])(r.outcome==="ran"?n:t).add(r.id)}return{failed:t,ran:n}}function A0(e){const t=new Map;for(const d of e)for(const u of d.inFlight)u.settling||t.set(u.id,{handleId:d.id,row:u});const{failed:n,ran:o}=E0(e),[r,a]=p.useState({last:za,settling:za}),i=[...r.last].filter(([d])=>!t.has(d));if(i.length>0||t.size!==r.last.size||[...t].some(([d,u])=>r.last.get(d)?.row!==u.row)){const d=i.map(([u,f])=>{const g=n.has(u)||M0.has(f.row.predictedPhase)&&!o.has(u)?"failed":"confirmed",m=g==="confirmed"?_a(f.row):0;return[u,{...f,row:{...f.row,settling:g,settleSeconds:m}}]});a({last:t,settling:d.length===0?r.settling:new Map([...r.settling,...d])})}const c=p.useRef(new Map);return p.useEffect(()=>{const d=c.current;for(const[u,f]of r.settling){if(d.has(u))continue;const g=setTimeout(()=>{d.delete(u),a(m=>{const v=new Map(m.settling);return v.delete(u),{...m,settling:v}})},(f.row.settleSeconds??0)*1e3+bn);d.set(u,g)}},[r.settling]),p.useEffect(()=>{const d=c.current;return()=>{for(const u of d.values())clearTimeout(u)}},[]),r.settling.size===0?e:e.map(d=>{const u=[...r.settling.values()].filter(f=>f.handleId===d.id&&!t.has(f.row.id)).map(f=>f.row.settling==="confirmed"&&n.has(f.row.id)?{...f.row,settling:"failed",settleSeconds:0}:f.row.settling==="failed"&&o.has(f.row.id)?{...f.row,settling:"confirmed",settleSeconds:_a(f.row)}:f.row);return u.length===0?d:{...d,inFlight:[...d.inFlight,...u]}})}function R0(e){if(bt(e.tags)==="ribbon"){const t=e.effectiveDelaySeconds,n=e.ribbons?.length??0,o=e.streams?.length??0;return kn(t)?n>0||(t??0)>=Fr&&o>0:!1}return e.inFlight.length>0}function sl({tiny:e}={}){const t=od(),n=gr();p.useEffect(()=>n?rd(n):void 0,[n]);const o=k0(A0(t)).filter(R0),r=$0(t),a=an(t.flatMap(_=>(_.refusals??[]).map(U=>({...U,tags:_.tags})))),i=an(t.flatMap(_=>(_.losses??[]).map(U=>({...U,tags:_.tags})))),l=an(t.flatMap(_=>(_.founds??[]).map(U=>({...U,tags:_.tags})))),c=an(t.flatMap(_=>(_.undelivered??[]).map(U=>({...U,tags:_.tags})))),d=an(t.flatMap(_=>(_.failures??[]).map(U=>({...U,tags:_.tags})))),u=a.length+c.length+d.length,f=o.length>0||u>0||i.length>0||l.length>0||r.length>0,[g,m]=p.useState(!1),[v,x]=p.useState(!1),[b,j]=p.useState(!1),$=g||v&&!b;p.useEffect(()=>{f||(m(!1),x(!1),j(!1))},[f]);const M=p.useId(),E=p.useRef(null),[A,R]=p.useState(null);p.useLayoutEffect(()=>{if(!$){R(null);return}const _=()=>R(S0(E.current));_();const U=E.current?.closest("[data-panel-body]");if(!U||typeof ResizeObserver>"u")return;const ee=new ResizeObserver(_);return ee.observe(U),()=>ee.disconnect()},[$]);const P=A!==null&&A<_0,y=$&&(!g||P),O=[...o.filter(_=>bt(_.tags)==="ribbon"),...o.filter(_=>bt(_.tags)!=="ribbon")],G=o.some(_=>bt(_.tags)==="ribbon"),N=O.filter(_=>bt(_.tags)!=="ribbon"),L=o.find(_=>kn(_.effectiveDelaySeconds))?.effectiveDelaySeconds??null,I=$&&!G&&kn(L)&&L>=Fr,Y=Ti(o.filter(_=>bt(_.tags)!=="ribbon").flatMap(_=>_.inFlight)),fe=t.some(_=>_.dismiss&&(_.refusals?.length??0)>0)?_=>{for(const U of t)U.refusals?.some(ee=>ee.id===_)&&U.dismiss?.(_)}:void 0,pe=t.some(_=>_.dismiss&&(_.losses?.length??0)>0)?_=>t.find(U=>U.losses?.some(ee=>ee.id===_))?.dismiss?.(_):void 0,we=t.some(_=>_.dismiss&&(_.undelivered?.length??0)>0)?_=>t.find(U=>U.undelivered?.some(ee=>ee.id===_))?.dismiss?.(_):void 0,le=t.some(_=>_.dismiss&&(_.failures?.length??0)>0)?_=>{for(const U of t)U.failures?.some(ee=>ee.id===_)&&U.dismiss?.(_)}:void 0,be=t.some(_=>_.dismiss&&(_.founds?.length??0)>0)?_=>{for(const U of t)U.founds?.some(ee=>ee.id===_)&&U.dismiss?.(_)}:void 0;return s.jsxs(T0,{ref:E,"data-panel-rail-frame":"","data-overlays":y||void 0,style:y&&A!==null?{"--panel-rail-overlay-height":`${Math.floor(A*j0)}px`}:void 0,$tiny:e,$hasContent:f,onMouseEnter:()=>{j(!1),x(!0)},onMouseLeave:()=>x(!1),children:[t.length>0&&s.jsxs(kt,{visuallyHidden:!0,additionsOnly:!0,children:[a.map(_=>s.jsxs("span",{children:[Rt(_)," "]},`refusal:${_.id}`)),i.map(_=>s.jsxs("span",{children:[vr(_)," "]},`loss:${_.id}`)),c.map(_=>s.jsxs("span",{children:[tr(_)," "]},`undelivered:${_.id}`)),d.map(_=>s.jsxs("span",{children:[er(_)," "]},`failure:${_.id}`)),l.map(_=>s.jsxs("span",{children:[mr(_)," "]},`found:${_.id}`)),r.map(_=>s.jsx("span",{children:Ki(_)},`warning:${_.id}`))]}),f?s.jsxs("div",{"data-panel-rail-opening":"",children:[s.jsxs(L0,{"data-panel-rail":"","data-grown":$,"data-pinned":g,"data-suppress-hover":b,onKeyDown:_=>{_.key==="Escape"&&g&&(_.stopPropagation(),m(!1),j(!0))},children:[$&&Y.length>0&&!G&&!I&&s.jsx(Ba,{children:s.jsx(ja,{items:Y,height:F0})}),s.jsx(Se,{text:!$&&u>0?[...a.map(Rt),...c.map(tr),...d.map(er)].join(" "):!$&&Y.length>0?`In flight: ${Y.filter(_=>!_.settling).map(_=>_.label).join(", ")}`:null,children:s.jsx(I0,{type:"button","aria-expanded":g,"aria-controls":M,"aria-label":"Signal-delay detail",onClick:()=>{m(_=>{const U=!_;return U||j(!0),U})},children:s.jsx(z0,{"aria-hidden":"true",hidden:!$,children:"▲"})})}),s.jsxs(O0,{id:M,"data-panel-rail-detail":"",children:[I&&L!==null&&s.jsx(Vi,{oneWay:L,variant:"expanded",ariaLabel:"Delay detail"}),O.filter(_=>!$||bt(_.tags)==="ribbon").map(_=>s.jsx(Pa,{handle:_,variant:$?"expanded":"rail","aria-label":_["aria-label"]??($?"Delay detail":void 0)},_.id)),$&&N.length>0&&s.jsx(Pa,{handles:N,variant:"expanded","aria-label":"Commands in flight"},"queue"),!$&&(u>0||i.length>0||l.length>0||r.length>0)&&s.jsxs(N0,{children:[(u>0||i.length>0)&&s.jsx(Ha,{children:Da({unconfirmed:i.length,failed:u,answered:l.length,tiny:e===!0})}),r.length>0&&s.jsx(Ha,{children:r.length===1?"1 warning":`${r.length} warnings`}),l.length>0&&u===0&&i.length===0&&s.jsx(D0,{children:Da({unconfirmed:0,failed:0,answered:l.length,tiny:e===!0})})]})]}),$&&Y.length>0&&(G||I)&&s.jsx(Ba,{"data-over-graph":"true",children:s.jsx(ja,{items:Y,height:P0})})]}),$&&r.length>0&&s.jsx(Ft,{kind:"warned",entries:r,live:!1}),$&&a.length>0&&s.jsx(Ft,{kind:"refused",entries:a,onDismiss:fe,live:!1}),$&&i.length>0&&s.jsx(Ft,{kind:"lost",entries:i,onDismiss:pe,live:!1}),$&&c.length>0&&s.jsx(Ft,{kind:"undelivered",entries:c,onDismiss:we,live:!1}),$&&d.length>0&&s.jsx(Ft,{kind:"failed",entries:d,onDismiss:le,live:!1}),$&&l.length>0&&s.jsx(Ft,{kind:"found",entries:l,onDismiss:be,live:!1})]}):null]})}const T0=w.div`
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
`,C0=C`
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
`,L0=w.div`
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
    ${C0}
  }
`,I0=w.button`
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

  ${jn}

  &[aria-expanded="true"] {
    pointer-events: none;
  }

`,P0=86,F0=40,Ba=w.div`
  pointer-events: none;

  &[data-over-graph="true"] {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
  }
`,O0=w.div`
  display: contents;
`,Ha=w.span`
  color: ${Oe.warn};
`,N0=w.span`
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
`,D0=w.span`
  color: var(--color-info-text);
`,z0=w.span`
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
`,il=p.createContext(null);function lw({badges:e,children:t}){return s.jsx(il.Provider,{value:e,children:t})}function B0(){return p.useContext(il)}function nr({severity:e,count:t=1,label:n,hidden:o}){const r=t>1;return s.jsx(H0,{"data-panel-status-dot":"","data-severity":e,hidden:o,role:"img","aria-label":n??(r?`${t} ${vn[e]}`:vn[e]),$mark:he[e],$digits:r?String(t).length:1,children:r&&s.jsx(W0,{$fill:Xn[e],$ink:pr[e],children:s.jsx(U0,{"aria-hidden":"true",children:s.jsx("text",{x:"50%",y:"50%",dy:"0.365em",textAnchor:"middle",children:t})})})})}const Wa="8px",H0=w.span`
  position: relative;
  flex: 0 0 auto;
  display: inline-flex;
  &[hidden] {
    display: none;
  }
  align-items: center;
  justify-content: center;
  /* One fixed diameter whether or not a count is shown; the count is out of flow, so it cannot affect this box's size. */
  height: ${Wa};
  /* The count's own size, so the width below can be counted in its digits. Digits this size are six pixels tall, which centre in the eight-pixel dot on whole pixels; at seven they are five, and one engine places the baseline half a pixel above or below the middle. */
  font-size: 8px;
  /* More than one digit grows the dot sideways into a pill, keeping its height and its place on the title's line. */
  width: ${({$digits:e})=>e>1?`calc(${e}ch + 4px)`:Wa};
  border-radius: ${({$digits:e})=>e>1?"var(--radius-pill)":"var(--radius-circle)"};
  background: ${({$mark:e})=>e};
  /* A rim in a lighter tint of the dot's own fill plus a glow bloom, so the dot reads as a lit indicator. */
  box-shadow:
    0 0 0 1px color-mix(in srgb, ${({$mark:e})=>e} 78%, white),
    0 0 4px 1px ${({$mark:e})=>e};
`,W0=w.span`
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
`,U0=w.svg`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  fill: currentColor;
`,X0=()=>()=>{},Ua=()=>Uc;function ll(){const e=Hs();return p.useSyncExternalStore(e?e.subscribe:X0,e?e.getBreakdown:Ua,e?e.getBreakdown:Ua)}const G0=()=>()=>{},Xa=()=>null;function Y0(){const e=Hs();return p.useSyncExternalStore(e?e.subscribe:G0,e?e.getSummary:Xa,e?e.getSummary:Xa)}const Or=C`
  font-size: var(--font-size-value);
  font-weight: var(--font-weight-semibold);
  letter-spacing: calc(0.15em * var(--tracking-scale));
  text-transform: uppercase;
  color: var(--color-text-dim);
`,q0=12;function V0(e,t){if(!e||typeof document>"u")return 0;const n=e.cloneNode(!0);n.textContent=t,n.style.position="fixed",n.style.visibility="hidden",n.style.pointerEvents="none",n.style.left="-99999px",n.style.top="-99999px",n.style.width="max-content",n.style.maxWidth="none",document.body.appendChild(n);const o=n.getBoundingClientRect().width;return document.body.removeChild(n),o}function K0(e,t,n){if(t<=0||n.length===0||n[0]<=0)return 0;for(let o=0;o<n.length;o++){const r=o<e?t-q0:t;if(n[o]<=r)return o}return n.length-1}function Z0(e,t,n){const[o,r]=p.useState(0),a=p.useRef(o);a.current=o;const i=[t,...n].join(`
`),l=p.useCallback(()=>{const c=e.current,d=i.split(`
`);if(!c||d.length<2){a.current!==0&&(a.current=0,r(0));return}const u=d.map(g=>V0(c,g)),f=K0(a.current,c.clientWidth,u);f!==a.current&&(a.current=f,r(f))},[e,i]);return p.useLayoutEffect(()=>{l()},[l]),p.useEffect(()=>{const c=e.current;if(!c||typeof ResizeObserver>"u")return;const d=new ResizeObserver(()=>l());return d.observe(c),()=>d.disconnect()},[e,l]),{index:o,compacted:o>0}}const Q0=24;function J0(e,t,n,o,r=!0){if(t<=0||n<=0)return e;const a=o!==void 0&&o>0&&o!==n;return e&&!a&&r?!(t>n+Q0):n>t}function Po(e,t={},n,o){const r=e?.parentNode;if(!e||!r)return 0;const a=e.cloneNode(!0);n!==void 0&&(a.textContent=n),Object.assign(a.style,{position:"absolute",visibility:"hidden",pointerEvents:"none",top:"0",left:"0",width:"max-content",minWidth:"0",maxWidth:"none",...t}),a.setAttribute("aria-hidden","true"),o?.(a),r.insertBefore(a,e.nextSibling);const i=a.getBoundingClientRect().width;return r.removeChild(a),i}const em={flexDirection:"row",flexWrap:"nowrap",padding:"0",border:"0"},cl='[data-panel-status-dot][data-severity="neutral"]';function tm(e){e.querySelector(cl)?.removeAttribute("hidden")}function mt(e){return Number.parseFloat(e)||0}function nm(e,t,n,o,r){const[a,i]=p.useState(!1),[l,c]=p.useState(!0),d=p.useRef(a);d.current=a;const u=p.useRef(void 0),f=p.useRef(void 0),g=p.useRef(!1),m=p.useRef(o);m.current=o;const v=p.useCallback(()=>{const b=e.current;if(!b)return;const j=getComputedStyle(b),$=b.getBoundingClientRect().width-mt(j.paddingLeft)-mt(j.paddingRight),M=Po(t.current,{},m.current),E=Po(n.current,em),A=n.current?.closest("[data-panel-aside-expand]")?.parentElement,R=A?getComputedStyle(A):null,P=M===0||E===0?M+E:M+mt(j.columnGap)+mt(R?.paddingLeft??"")+mt(R?.paddingRight??"")+E,y=r?.current??null;if(y?.querySelector(cl)&&$>0){const L=Po(y,{display:"inline-flex"},void 0,tm);L>0&&c(M===0||M+mt(j.columnGap)+mt(R?.paddingLeft??"")+mt(R?.paddingRight??"")+L<=$)}const O=d.current,G=$>0&&f.current!==void 0&&$<f.current;O&&G&&(g.current=!0);const N=J0(O,$,P,u.current,g.current);N!==O&&(g.current=N&&G),$>0&&(f.current=$),P>0&&(u.current=P),N!==d.current&&(d.current=N,i(N))},[e,t,n,r]),x=p.useRef({title:null,aside:null,observer:null});return p.useLayoutEffect(()=>{const b=t.current,j=n.current,$=x.current;if($.observer===null||$.title!==b||$.aside!==j){$.observer?.disconnect(),$.title=b,$.aside=j,$.observer=typeof MutationObserver>"u"?null:new MutationObserver(()=>v());for(const E of[b,j])E&&$.observer?.observe(E,{subtree:!0,childList:!0,characterData:!0,attributes:!0});const M=r?.current;M&&$.observer?.observe(M,{subtree:!0,childList:!0,characterData:!0}),v();return}$.observer.takeRecords().length>0&&v()}),p.useEffect(()=>{const b=x.current;return()=>{b.observer?.disconnect(),b.observer=null}},[]),p.useEffect(()=>{const b=e.current;if(!b||typeof ResizeObserver>"u")return;const j=new ResizeObserver(()=>v());return j.observe(b),n.current&&j.observe(n.current),()=>j.disconnect()},[e,n,v]),{collapsed:a,neutralDotFits:l}}const dl=p.createContext("full"),om=dl.Provider;function cw(){return p.useContext(dl)}const xo=p.createContext(null);function ul({children:e}){const[t,n]=p.useState(null),o=p.useMemo(()=>({scroller:t,registerScroller:n}),[t]);return s.jsx(xo.Provider,{value:o,children:e})}function rm({children:e}){return s.jsx(ul,{children:e})}const hl=`
  & > [${Us}] {
    flex: 1 1 auto;
    min-height: var(--size-section-fill-floor);
  }
`,eo=w.div`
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
  ${({$hoverTitle:e})=>e?jn:""}
  /* A hand-composed panel can put sections straight in here, so this box owns the leftover height. */
  ${hl}
`,am=w.h3`
  margin: 0;
  /* No top inset: PanelHeader__Row carries it, so the header pays for it once. */
  padding: var(--inset-panel-header);
  ${Or}
  /* Flush, so the all-caps glyphs centre on the box the row aligns the aside against. */
  line-height: var(--line-height-flush);
  /* One line always: a wrapped title would push the aside down. */
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`,fl=p.forwardRef(function({compact:t,children:n,...o},r){const a=p.useRef(null),i=typeof n=="string"?n:"",l=t===void 0||i===""?sm:typeof t=="string"?[t]:t,{index:c,compacted:d}=Z0(a,i,l);return s.jsx(Se,{text:d?i:void 0,children:s.jsx(am,{...o,ref:u=>{if(a.current=u,typeof r=="function"){r(u);return}r&&(r.current=u)},"aria-label":d?i:void 0,children:c===0?n:l[c-1]})})}),sm=[],im=w.div`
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
`,lm=w.div`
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
`,cm=w.span`
  display: flex;
  flex: 0 0 0;
  width: 0;
  overflow: hidden;
  visibility: hidden;
  & > *::before {
    content: "\\00a0";
  }
`,dm=w.div`
  display: flex;
  align-items: center;
  gap: var(--gap-panel-aside);
  /* Never grows or wraps: an aside that stops fitting collapses to the dots. */
  justify-content: flex-end;
  flex-shrink: 0;
  /* Mirrors PanelTitle's inset so the badges line up with the title. No left inset: the title's own and the row's gap already part the two. */
  padding: var(--inset-panel-header);
  padding-left: 0;
`,um=w.details`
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
    ${qt}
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
  ${({$collapsed:e,$holdDotRoom:t})=>e&&t&&C`
      & > summary {
        min-width: calc(22px + 3 * var(--gap-panel-aside));
      }
    `}

  ${({$collapsed:e})=>e&&C`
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
`,Ga=w.div`
  display: flex;
  align-items: center;
  gap: var(--gap-panel-aside);

  &[data-panel-aside-group="readouts"] {
    border-left: var(--border-width-hairline) solid var(--color-border-subtle);
    padding-left: var(--gap-panel-aside);
  }
`;function hm({controls:e,readouts:t}){return e===null||t===null?s.jsxs(s.Fragment,{children:[e,t]}):s.jsxs(s.Fragment,{children:[s.jsx(Ga,{"data-panel-aside-group":"controls",children:e}),s.jsx(Ga,{"data-panel-aside-group":"readouts",children:t})]})}const fm=120,pl=p.createContext([]);function gl(e){const t=e.map(n=>n.labels.length===0?`${n.count} ${vn[n.severity]}`:`${vn[n.severity]}: ${n.labels.join(", ")}`);return t.length===0?null:t.join(`
`)}function ml({title:e,compactTitle:t,aside:n,toolbar:o,...r}){const a=ll(),i=p.useRef(null),l=p.useRef(null),c=p.useRef(null),d=p.useRef(null),u=p.useRef(null),{collapsed:f,neutralDotFits:g}=nm(i,l,c,typeof e=="string"?e:void 0,u),[m,v]=p.useState(!1),[x,b]=p.useState(!1),j=p.useRef(null),$=p.useCallback(()=>{j.current!==null&&clearTimeout(j.current),j.current=null},[]);p.useEffect(()=>{f||(v(!1),b(!1))},[f]),p.useEffect(()=>$,[$]);const M=f&&(m||x);p.useEffect(()=>{if(!M)return;const y=G=>{G.key==="Escape"&&d.current?.contains(document.activeElement)&&(G.stopPropagation(),$(),b(!1),v(!1),u.current?.focus())},O=G=>{d.current?.contains(G.target)||($(),b(!1),v(!1))};return document.addEventListener("keydown",y,!0),document.addEventListener("pointerdown",O,!0),()=>{document.removeEventListener("keydown",y,!0),document.removeEventListener("pointerdown",O,!0)}},[M,$]);const E=p.useContext(pl),A=f&&[gl(a),...E].filter(Boolean).join(`
`)||null,{anchor:R,tip:P}=Sn(M?null:A);return s.jsxs(im,{ref:i,"data-panel-header":"",...r,children:[s.jsxs(lm,{children:[e!==void 0&&s.jsx(fl,{ref:l,compact:t,children:e}),s.jsx(cm,{"aria-hidden":"true",children:s.jsx(Kn,{children:null})})]}),n!==void 0&&s.jsx(dm,{children:s.jsxs(um,{ref:d,"data-panel-aside-expand":"","data-hovering":f&&x?"":void 0,$collapsed:f,$holdDotRoom:t!==void 0,open:f?m:!0,onToggle:y=>{f&&(v(y.currentTarget.open),y.currentTarget.open||b(!1))},onPointerEnter:y=>{!f||y.pointerType==="touch"||($(),b(!0))},onPointerLeave:y=>{y.pointerType!=="touch"&&($(),j.current=setTimeout(()=>{j.current=null,b(!1)},fm))},children:[s.jsxs("summary",{ref:u,"data-tooltip":R["data-tooltip"],onPointerDown:R.onPointerDown,onPointerUp:R.onPointerUp,onFocus:R.onFocus,onBlur:R.onBlur,"aria-description":A??void 0,"aria-label":a.length===0&&E.length===0?"Panel status and controls":`${[...a.map(y=>`${y.count} ${vn[y.severity]}`),...E].join(", ")}. Panel status and controls`,children:[a.map(y=>s.jsx(nr,{severity:y.severity,count:y.count},y.severity)),E.length>0?s.jsx(nr,{severity:"neutral",count:E.length,label:E.join(", "),hidden:!g}):null,s.jsx("span",{"data-panel-aside-chevron":"","aria-hidden":"true"})]}),P,s.jsx(om,{value:f?"collapsed":"full",children:s.jsx("div",{"data-panel-aside-full":"",ref:c,children:n})})]})}),o!==void 0&&s.jsx(vl,{children:o})]})}const vl=w.div`
  ${Cr("panel-toolbar")}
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
`,xl="44px",Ya="32px",bl=`scroll-padding-block: ${xl};`,pm=w.div`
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
  ${bl}
  ${jn}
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
  ${({$loneFrame:e})=>e?`@container (width < ${gm}) {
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
  ${xn} {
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
  ${({$hoverTitle:e})=>e?"":C`
          ${xn} {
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
  ${hl}
  /* A lone drawing is the whole body, so nothing squeezes it and it keeps giving room back. */
  ${({$loneFrame:e})=>e?`& > [${Us}] {
           min-height: 0;
         }`:""}
`,gm="25rem";function yl({children:e,fitToSize:t,loneFrame:n,hoverTitle:o,...r}){const i=p.useContext(xo)?.registerScroller,[l,c]=p.useState(null),d=p.useCallback(f=>{i?.(f),c(f)},[i]),u=Qi(l);return s.jsx(pm,{ref:d,tabIndex:u,"data-panel-body":"",$fitToSize:t,$loneFrame:n,"data-panel-lone-frame":n?"":void 0,$hoverTitle:o,...r,children:e})}const mm="13rem",wl=w.div`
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
  & > [${Xc}] {
    grid-column: 1 / -1;
  }
  /* A grid opened only to carry the augment slot, with nothing bound, takes no gap above it: a filling section reaches the body's bottom inset. */
  &:empty {
    display: none;
  }
`,vm=w.div`
  align-self: stretch;
  display: flex;
  flex-direction: column;
  gap: var(--gap-panel-sections);
  /* The same space above as between two sections of the grid */
  margin-top: calc(var(--gap-panel-sections) - var(--gap-tiny-content));
  &:empty {
    display: none;
  }
`;function xm({children:e,hoverTitle:t}){const n=p.useRef(null),o=p.useRef(null),{fits:r,extraShown:a}=wm(n,o);return s.jsx(bm,{ref:n,$fits:r,"data-panel-fit-body":"","data-fit-extra-hidden":a?void 0:"",children:s.jsx(ym,{ref:o,$fits:r,$hoverTitle:t,"data-panel-fit-shifted":r&&t?"":void 0,children:e})})}const bm=w.div`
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
`,ym=w.div`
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
  ${({$hoverTitle:e})=>e?"":C`
          ${xn} {
            & > ${wl} {
              max-width: 100%;
              min-width: 0;
            }
          }
        `}
  /* A query container, so a tiny presentation sizes its headline in cqw against the tile rather than the viewport. */
  container-type: inline-size;
`;function wm(e,t){const[n,o]=p.useState({fits:!0,extraShown:!0}),r=p.useRef(0);return p.useLayoutEffect(()=>{const a=e.current,i=t.current;if(!a||!i)return;const l=()=>{const f=a.clientHeight,g=qa(i,!1),m=qa(i,!0);m>g&&(r.current=m-g);const v={fits:Va(g,f),extraShown:Va(g+r.current,f)};o(x=>x.fits===v.fits&&x.extraShown===v.extraShown?x:v)};if(l(),typeof ResizeObserver>"u")return;const c=new ResizeObserver(l),d=()=>{c.observe(a),c.observe(i);for(const f of Array.from(i.children))c.observe(f)};d();const u=new MutationObserver(()=>{d(),l()});return u.observe(i,{childList:!0}),()=>{c.disconnect(),u.disconnect()}},[e,t]),n}function qa(e,t){const n=Array.from(e.children).filter(o=>(t||!o.hasAttribute("data-fit-extra"))&&o.getClientRects().length>0).map(o=>o.getBoundingClientRect());return n.length===0?e.scrollHeight:Math.max(...n.map(o=>o.bottom))-Math.min(...n.map(o=>o.top))}function Va(e,t){return e<=t}const km=w.div`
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
`,$m=w.div`
  flex: 1;
  min-height: 0;
  overflow: auto;
  padding-inline: var(--bleed-inline);
  ${bl}
  ${jn}
  /* The glow indicators show scroll state, so the native bar is hidden. */
  scrollbar-width: none;
  -ms-overflow-style: none;
  &::-webkit-scrollbar {
    width: 0;
    height: 0;
    display: none;
  }
`,to=w.div`
  position: absolute;
  /* Flush with the scroller's edges: the body's inset is inside the scroller, so nothing pads this. */
  left: 0;
  right: 0;
  ${({$position:e})=>e==="top"?"top: 0;":"bottom: 0;"}
  /* The box both layers fade within; each sets its own reach in its gradient stops. */
  height: ${xl};
  /* The audit reads the mask depth from the gradient stops, not from this height. */
  ${Pp("panel-scroll-glow")}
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
      black ${Ya},
      black calc(100% - ${Ya}),
      transparent
    );
  }
  /* Widget-internal stacking, off the app-global z ladder so it never lifts over dashboard chrome. */
  z-index: 1;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,Nr=p.forwardRef(function({children:t,framed:n,maxHeight:o,...r},a){const i=p.useRef(null),[l,c]=p.useState(null),d=p.useCallback(g=>{i.current=g,c(g)},[]);p.useImperativeHandle(a,()=>i.current);const u=vo(l,zr,Br,Dr),f=Qi(l);return s.jsxs(km,{...r,$framed:n,$maxHeight:o,children:[s.jsx($m,{ref:d,tabIndex:f,"data-scroll-area-inner":"",children:t}),s.jsx(to,{$position:"top",$visible:u.top}),s.jsx(to,{$position:"bottom",$visible:u.bottom})]})});function _m(e){const t=Number.parseFloat(e);if(Number.isFinite(t)){if(e.endsWith("px"))return t;if(e.endsWith("rem")){const n=typeof document>"u"?16:Number.parseFloat(getComputedStyle(document.documentElement).fontSize||"16");return t*(Number.isFinite(n)?n:16)}}}const Ka="14rem",jm=5,Sm="45%",Mm=`min(${Vc(1,jm).pxH}px, ${Sm})`;function Za(e,t){return e==="start"?`minmax(0, ${t}) minmax(0, 1fr)`:`minmax(0, 1fr) minmax(0, ${t})`}const Em=w.div`
  flex: 1;
  min-height: 0;
  min-width: 0;
  display: grid;
  gap: 0;
  /* Every track is minmax(0, ...), or a sidebar with its own ScrollArea floors at its content and is clipped instead of scrolling. */
  ${({$axis:e,$side:t,$size:n})=>e==="inline"?`grid-template-columns: ${Za(t,n)};
         grid-template-rows: minmax(0, 1fr);`:`grid-template-columns: minmax(0, 1fr);
         grid-template-rows: ${Za(t,n)};`}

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
`;function Am({side:e="end",size:t,placement:n="auto",railBand:o,children:r,...a}){const{ref:i,size:l}=ho({w:1,h:1}),c=_m(t??Ka),d=l.w<=1||c===void 0||l.w>=c*2,u=n==="below"?"block":(n==="beside"||l.w>=l.h)&&d?"inline":"block",f=t??(u==="inline"?Ka:Mm);return s.jsx(Em,{ref:i,"data-panel-split":u,$axis:u,$side:e,$size:f,$railBand:o,...a,children:r})}const Rm=w(Nr)`
  /* Longhands, because jsdom drops a shorthand made of var() calls. */
  & > [data-scroll-area-inner] {
    padding-top: var(--inset-panel-top);
    padding-right: var(--gutter-panel);
    padding-bottom: var(--inset-panel-bottom);
    padding-left: var(--gutter-panel);
  }
`,Tm=w.div`
  display: flex;
  flex-direction: column;
  /* Grid items floor at min-content, which would let the ScrollArea grow the track instead of scrolling. */
  min-width: 0;
  min-height: 0;
`;function kl({children:e,...t}){return s.jsx(Tm,{"data-panel-sidebar":"",...t,children:s.jsx(Rm,{children:e})})}const Dr={top:!1,bottom:!1};function zr(e){return{top:e.scrollTop>1,bottom:e.scrollTop+e.clientHeight<e.scrollHeight-1}}function Br(e,t){return e.top===t.top&&e.bottom===t.bottom}const Cm=w.div`
  position: relative;
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
`;function $l({children:e,railBandAbove:t,...n}){const o=p.useContext(xo),r=o?.scroller??null;p.useEffect(()=>{},[o]);const a=vo(r,zr,Br,Dr);return s.jsxs(Cm,{...n,children:[e,s.jsx(to,{$position:"top",$visible:a.top&&!t}),s.jsx(to,{$position:"bottom",$visible:a.bottom})]})}function Lm(e,t){if(e===void 0||e.length===0)return t??[];if(t===null||t.length===0)return e;const n=new Set(e.map(o=>o.id));return[...e,...t.filter(o=>!n.has(o.id))]}const dw=["sections","actions"],sn=Object.freeze({});function Im({summary:e}){const t=p.useRef(e.severity),[n,o]=p.useState(0);p.useEffect(()=>{t.current!==e.severity&&(t.current=e.severity,o(a=>a+1))},[e.severity]);const r=gl(ll());return s.jsx(Pm,{$pulse:n,children:s.jsx(Se,{text:r,focusable:!0,children:s.jsx(Kn,{tone:e.severity,size:"sm",children:e.label})})})}const Pm=w.span`
  display: inline-flex;
  ${({$pulse:e})=>e>0&&C`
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
`,_l=w.div`
  flex-shrink: 0;
  border-top: var(--border-width-hairline) solid var(--color-border-subtle);
  padding: var(--inset-panel-footer);
  background: var(--color-surface-panel);
`,Fm=w.div`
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
`;function Om({children:e}){const t=p.useContext(xo),n=vo(t?.scroller??null,zr,Br,Dr);return s.jsx(Fm,{"data-panel-sticky-top":"","data-panel-glow-top":n.top?"":void 0,children:e})}function Nm({render:e}){const{ref:t,size:n}=ho({w:0,h:0});return s.jsx(Dm,{ref:t,"data-panel-trend":"",children:n.w>0&&n.h>0&&e(n)})}const Dm=w.div`
  flex: 0 0 var(--size-panel-trend);
  height: var(--size-panel-trend);
  min-width: 0;
  overflow: hidden;
`,zm=w.div`
  flex: 1 1 100%;
  min-width: 0;
`,Bm=w(ml)`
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
`,Hm=w.div`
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
`,Wm=w(dt)`
  margin: 0;
  ${Or}
  font-size: var(--font-size-caption);
  line-height: var(--line-height-flush);
  max-width: 100%;
  text-overflow: ellipsis;
  ${eo}:hover &,
  ${eo}:focus & {
    position: static;
    width: auto;
    height: auto;
    clip: auto;
    background: var(--color-surface-raised);
    border: var(--border-width-hairline) solid var(--color-border-strong);
    border-radius: var(--radius-pill);
    padding: var(--inset-chip);
  }
`;function no(e){return e.held===void 0?e.label:`${e.label}: ${hr(e.held)}`}function Um(e){let t=null;for(const n of e){const o=Zn(n),{tone:r}=o;r===void 0||r==="neutral"||(t===null||fa(r)>fa(t.severity))&&(t={severity:r,label:no(o)})}return t}function Qa({badges:e}){return s.jsx(s.Fragment,{children:e.map(t=>s.jsx(Xm,{entry:t},t.id))})}function Xm({entry:e}){const t=Zn(e),{tone:n}=t;return ur(n===void 0||n==="neutral"?null:{id:e.id,severity:n,label:no(t)}),null}function Gm({summary:e,announcement:t}){return s.jsxs(s.Fragment,{children:[s.jsx(Se,{text:e.label,focusable:!0,children:s.jsx(Ym,{children:s.jsx(nr,{severity:e.severity})})}),s.jsx(kt,{visuallyHidden:!0,assertive:!0,children:t})]})}const Ym=w.span`
  display: inline-flex;
  align-items: center;
  padding: var(--inset-chip);
`,qm=w.div`
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: var(--gap-panel-aside);
  pointer-events: auto;
`;function Vm(e){return e.hoverTitle?s.jsx(Km,{...e}):s.jsx(jl,{...e,hoverTitleId:void 0})}function Km(e){const t=p.useId();return s.jsx(jl,{...e,hoverTitleId:t})}function jl({panelTitle:e,compactTitle:t,panelAside:n,panelBadges:o,panelStatus:r,panelToolbar:a,panelFilter:i,panelFooter:l,panelTrend:c,inactive:d,fitToSize:u,hoverTitle:f,hoverTitleId:g,panelSidebar:m,sidebarSide:v,sidebarSize:x,sidebarPlacement:b,sections:j,sectionMinWidth:$=mm,children:M,...E}){const A=B0(),R=ua("actions"),P=ua("sections"),y=Lm(o,A),O=y.map(Zn).filter(V=>V.tone===void 0||V.tone==="neutral").map(V=>no(V)).join("\0"),G=p.useMemo(()=>O===""?[]:O.split("\0"),[O]),N=y.length===0?null:y.map(V=>{const oe=Zn(V),{label:ce,tone:qe,title:Ve}=oe;return s.jsx(Se,{text:Ve,focusable:!0,children:s.jsx(Kn,{tone:qe,held:oe.held,report:qe===void 0||qe==="neutral"?void 0:{id:V.id,label:no(oe)},children:ce})},V.id)}),L=i===void 0?a:s.jsxs(s.Fragment,{children:[a,s.jsx(zm,{children:el(i)})]}),I=r??null,Y=I!==null&&I!=="none"&&I!=="live"?I:null;ur(Y?{id:"stream",severity:Eo(Y),label:ha(Y)??""}:null);const te=Y0(),fe=te!==null&&y.some(V=>V.id===te.id),Z=Y===null?null:ha(Y),pe=fe?null:te!==null?s.jsx(Im,{summary:te}):Y===null||Z===null?null:s.jsx(Se,{text:`Telemetry stream: ${Z}`,focusable:!0,children:s.jsx(Kn,{tone:Eo(Y),size:"sm",children:Z})}),re=te?.label??Z,we=re===null||re===""?"":typeof e=="string"?`${e}: ${re}`:`Status: ${re}`,q=n===void 0&&pe===null&&N===null&&!R?void 0:s.jsx(hm,{controls:n===void 0&&!R?null:s.jsxs(s.Fragment,{children:[n,R&&s.jsx(on,{segment:"actions",props:sn})]}),readouts:N===null&&pe===null?null:s.jsxs(s.Fragment,{children:[N,pe]})}),le=te??Um(y)??(Y===null||Z===null?null:{severity:Eo(Y),label:Z}),_e=le?.severity!=="nogo"?void 0:typeof e=="string"?`${e}: ${le.label}`:`Status: ${le.label}`,be=n===void 0&&le===null&&!R?y.length===0?void 0:s.jsx(Qa,{badges:y}):s.jsxs(s.Fragment,{children:[n,R&&s.jsx(on,{segment:"actions",props:sn}),s.jsx(Qa,{badges:y}),le!==null&&s.jsx(Gm,{summary:le,announcement:_e})]}),_=d!==void 0,U=_?[]:p.Children.toArray(j),ee=U.length>0,ge=M===void 0&&!P&&!u&&U.length===1&&Zm(U[0]),ae=[];for(const V of U){const oe=!u&&p.isValidElement(V)&&V.props.fill===!0,ce=ae.at(-1);!oe&&ce!==void 0&&!ce.fill?ce.nodes.push(V):ae.push({fill:oe,nodes:[V]})}ee&&!ae.some(V=>!V.fill)&&ae.push({fill:!1,nodes:[]});const Ye=ae.reduce((V,oe,ce)=>oe.fill?V:ce,-1),ze=V=>Math.max(1,V.filter(oe=>!(p.isValidElement(oe)&&oe.props.full===!0)).length),Me=[];for(const V of ae){const oe=Me.length;if(V.fill){Me.push(V.nodes[0]);continue}Me.push(s.jsxs(wl,{$min:$,$columns:ze(V.nodes),children:[V.nodes,oe===Ye&&!u&&s.jsx(on,{segment:"sections",props:sn})]},`sections-${oe}`))}const He=_?s.jsx(Gc,{reason:d}):ee?s.jsxs(s.Fragment,{children:[M,Me,u&&P&&s.jsx(vm,{"data-fit-extra":"",children:s.jsx(on,{segment:"sections",props:sn})})]}):M,Pe=s.jsxs(yl,{fitToSize:u,loneFrame:ge,hoverTitle:f,children:[s.jsxs(Om,{children:[s.jsx(sl,{tiny:f}),!f&&s.jsx(pl.Provider,{value:G,children:s.jsx(Bm,{title:e,compactTitle:t,aside:q,toolbar:L})})]}),u?s.jsx(xm,{hoverTitle:f,children:He}):He,!ee&&!_&&s.jsx(on,{segment:"sections",props:sn})]});return s.jsx(rm,{children:s.jsxs(eo,{$railTravels:!0,$hoverTitle:f,...f?{tabIndex:0,role:"group","aria-labelledby":g,"data-tiny-panel":""}:{},...E,children:[s.jsx($l,{railBandAbove:!0,children:m===void 0||_?Pe:s.jsxs(Am,{side:v,size:x,placement:b,railBand:!0,children:[Pe,s.jsx(kl,{children:m})]})}),!_&&c!==void 0&&s.jsx(Nm,{render:c}),!_&&l!==void 0&&s.jsx(_l,{children:l}),f&&s.jsxs(Hm,{"data-panel-hover-title":"",children:[s.jsx(Wm,{as:"h3",id:g,children:e}),be!==void 0&&s.jsx(qm,{children:be})]}),s.jsx(kt,{visuallyHidden:!0,children:f&&_e!==void 0?"":we})]})})}function Zm(e){if(!p.isValidElement(e)||e.type!==Ws||e.props.fill!==!0)return!1;let t=e.props.children;for(;;){const n=p.Children.toArray(t).filter(r=>!(p.isValidElement(r)&&r.type===m0));if(n.length!==1)return!1;const[o]=n;if(!p.isValidElement(o))return!1;if(o.type===o0)return!0;if(o.type!==p.Fragment&&typeof o.type!="string")return!1;t=o.props.children}}const uw=Object.assign(Vm,{Context:ul,Delay:sl,Container:eo,Header:ml,Toolbar:vl,Footer:_l,Title:fl,Glow:$l,Body:yl,Section:Ws,Sidebar:kl}),Qm={center:"center",start:"start",baseline:"baseline",stretch:"stretch"};function hw({cols:e,minColWidth:t,fit:n=!1,gap:o="related-dense",rowGap:r,align:a="center",squares:i=!1,squareHeadingPx:l=0,squareHeadingMinPx:c,minRowHeight:d,children:u,...f}){const{justify:g="stretch",...m}=f;if(i){const x=p.Children.toArray(u).length,b=t??"120px",j=s.jsx(av,{$count:x,$min:b,$headingPx:l,$gap:Bt[o],$rowMin:d,children:s.jsx(sv,{$count:x,$min:b,$headingPx:l,$gap:Bt[o],$rowMin:d,$headingMin:c,"data-grid-squares":"",children:u})});return s.jsx(ov,{$rowMin:d,...m,children:d===void 0?j:s.jsx(rv,{children:j})})}const v=e===Sl?nv:El;return s.jsx(v,{$cols:e,$minColWidth:t,$fit:n,$gap:o,$rowGap:r,$align:a,$justify:g,...m,children:u})}const Sl="auto 1fr",Jm=8,ev=C`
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
  ${xn} {
    &[data-grid-stacked] > * {
      overflow-wrap: normal;
    }
  }
`,oo=new Set,Ml=new WeakMap;function tv(){const e=[...oo].filter(r=>r.isConnected);oo.clear();const t=e.map(r=>{r.removeAttribute("data-grid-stacked");const a=r.getAttribute("style");return r.style.flex="none",r.style.width="min-content",a}),n=e.map(r=>r.offsetWidth);e.forEach((r,a)=>{const i=t[a];i===null?r.removeAttribute("style"):r.setAttribute("style",i)});const o=e.map(r=>r.clientWidth);e.forEach((r,a)=>{Ml.set(r,o[a]),n[a]>o[a]+Jm&&r.setAttribute("data-grid-stacked","")})}function Ja(e){oo.size===0&&queueMicrotask(tv),oo.add(e)}function nv(e){const t=p.useRef(null),n=p.useRef(void 0);return p.useLayoutEffect(()=>{const o=t.current;if(!o)return;const r=`${o.className}
${o.innerHTML}`;r!==n.current&&(n.current=r,Ja(o))}),p.useLayoutEffect(()=>{const o=t.current;if(!o||typeof ResizeObserver>"u")return;let r=0;const a=new ResizeObserver(()=>{cancelAnimationFrame(r),r=requestAnimationFrame(()=>{o.clientWidth!==Ml.get(o)&&Ja(o)})});return a.observe(o),()=>{cancelAnimationFrame(r),a.disconnect()}},[]),s.jsx(El,{ref:t,...e})}const El=w.div`
  display: grid;
  align-items: ${({$align:e})=>Qm[e]};
  justify-items: ${({$justify:e})=>e};
  gap: ${({$gap:e,$rowGap:t})=>t?`${Bt[t]} ${Bt[e]}`:Bt[e]};
  grid-template-columns: ${({$cols:e,$minColWidth:t,$fit:n})=>e||(t?`repeat(${n?"auto-fit":"auto-fill"}, minmax(min(${t}, 100%), 1fr))`:"1fr")};
  ${({$cols:e})=>e===Sl?ev:""}
`,ov=w.div`
  container: grid-squares-width / inline-size;
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  flex-direction: column;
  ${({$rowMin:e})=>e&&`
  flex-basis: 0;
  min-height: ${e};
`}
`,rv=w(Nr)`
  & > [data-scroll-area-inner] {
    display: flex;
    flex-direction: column;
  }
`,av=w.div`
  container: grid-squares / size;
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  ${({$count:e,$min:t,$headingPx:n,$gap:o,$rowMin:r})=>b0(e,t,n,o,r)}
`,sv=w.div`
  --cols: 1;
  --rows: ${({$count:e})=>e};
  display: grid;
  flex: 1 1 0;
  min-height: 0;
  grid-template-columns: repeat(var(--cols), minmax(0, 1fr));
  grid-template-rows: repeat(var(--rows), minmax(0, 1fr));
  gap: ${({$gap:e})=>e};
  ${({$count:e,$min:t,$headingPx:n,$rowMin:o})=>y0(e,t,n,o)}
  & > * {
    container-type: size;
    min-width: 0;
    min-height: 0;
  }
  ${({$headingPx:e,$headingMin:t})=>w0(e,t)}
`,iv={telemetry:{bg:"var(--color-go-status)",fg:"var(--color-accent-fg)",border:"var(--color-go-status)"},control:{bg:"var(--color-tag-dark-brown-bg)",fg:"var(--color-tag-yellow-fg)",border:"var(--color-tag-dark-brown-border)"},system:{bg:"var(--color-tag-blue-bg)",fg:"var(--color-tag-blue-fg)",border:"var(--color-tag-blue-border)"},kos:{bg:"var(--color-tag-purple-bg)",fg:"var(--color-tag-purple-fg)",border:"var(--color-tag-blue-border)"}},lv={bg:"var(--color-surface-panel)",fg:"var(--color-text-dim)",border:"var(--color-border-subtle)"};function cv(e){return iv[e]??lv}function fw({label:e,symbol:t,name:n=!1,...o}){const r=cv(e);return s.jsxs(dv,{$bg:r.bg,$fg:r.fg,$border:r.border,$symbol:t!==void 0,$name:n,...o,children:[t!==void 0&&s.jsx(uv,{$name:n,"aria-hidden":"true",children:s.jsx(hv,{children:t})}),t!==void 0?s.jsx(fv,{$name:n,children:e}):e]})}const dv=w.span`
  display: ${({$symbol:e})=>e?"inline-flex":"inline-block"};
  ${({$symbol:e,$name:t})=>e?C`padding: 0;`:t?C`padding: 0 var(--gap-glyph);`:C`padding: var(--inset-chip);`}
  border-radius: var(--radius-regular);
  ${({$symbol:e})=>e&&"overflow: hidden;"}
  ${({$name:e})=>e?C`
          font-size: var(--font-size-compact);
        `:C`
          font-size: var(--font-size-caption);
          font-weight: var(--font-weight-semibold);
          letter-spacing: calc(0.08em * var(--tracking-scale));
          text-transform: uppercase;
        `}

  ${({$bg:e,$fg:t,$border:n})=>C`
    background: ${e};
    color: ${t};
    border: var(--border-width-hairline) solid ${n};
  `}
`,uv=w.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  ${({$name:e})=>e?C`padding: 0 var(--gap-glyph);`:C`padding: var(--inset-chip);`}
  background: currentColor;
`,hv=w.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1.3em;
  font-weight: 800;
  line-height: var(--line-height-flush);
  color: var(--color-surface-panel);
`,fv=w.span`
  ${({$name:e})=>e?C`padding: 0 var(--gap-glyph) 0 var(--gap-glyph-tray);`:C`padding: var(--inset-chip);`}
`,Al=p.createContext(void 0);function pw({marks:e,children:t}){return s.jsx(Al.Provider,{value:e,children:t})}function pv(){return p.useContext(Al)}const Rl=.89,Hr=.45;function Tl({kind:e,x:t,y:n,scale:o=1,ghost:r=!1}){const a=ue[e],i=a.canvasRadius*o,l={fill:a.color,opacity:r?Hr:void 0,"data-reckoning-mark":e,"aria-hidden":!0};if(e==="held"){const d=i*Rl;return s.jsx("rect",{x:t-d,y:n-d,width:2*d,height:2*d,...l})}const c=`${t},${n-i} ${t+i},${n+i*.8} ${t-i},${n+i*.8}`;return s.jsx("polygon",{points:c,...l})}function Cl(e,t,n){return getComputedStyle(e).getPropertyValue(t).trim()||n}function es(e,t,n,o,r,{ghost:a=!1,scale:i=1}={}){const l=ue[n],c=l.canvasRadius*i;if(t.save(),t.globalAlpha=a?Hr:1,t.fillStyle=Cl(e,l.cssVar,l.fallback),t.beginPath(),n==="held"){const d=c*Rl;t.rect(o-d,r-d,2*d,2*d)}else t.moveTo(o,r-c),t.lineTo(o+c,r+c*.8),t.lineTo(o-c,r+c*.8),t.closePath();t.fill(),t.restore()}function gw(e,t,{held:n,modelled:o},r={}){n!==void 0&&o!==void 0&&(t.save(),t.globalAlpha=Hr,t.strokeStyle=Cl(e,ue.modelled.cssVar,ue.modelled.fallback),t.lineWidth=1,t.setLineDash([2,3]),t.beginPath(),t.moveTo(n.x,n.y),t.lineTo(o.x,o.y),t.stroke(),t.restore()),n!==void 0&&es(e,t,"held",n.x,n.y,{...r,ghost:o!==void 0}),o!==void 0&&es(e,t,"modelled",o.x,o.y,r)}const ro=14,Ge=4,Xe=6,gv=6,ts=12,Fe=6,mn=8,Ln=4.5,or=4,mv=12,vv=190,xv=80;function fn(e,t){return t<1?"":e.length<=t?e:`${e.slice(0,Math.max(1,t-1))}…`}function bv(e,t,n,o){const r=o??e,a=r.x1-r.x0,i=e.y1-e.y0,l=a>=vv&&i>=xv,c=l||o!==void 0,d=l||o?n:n.filter(R=>!R.detail),u=a-Fe*2-Ge*2-mn-or,f=o!==void 0,g=Math.floor(u/Xe),m=R=>fn(R.value??Xo,g-(R.currency?R.currency.length+2:0)),v=R=>{const P=R.value??Xo;if(f)return fn(R.label,g);if(l)return`${R.label} ${P}`;const y=Math.floor((u-P.length*Xe)/Xe)-1-(R.modelled?2:0),O=fn(R.label,Math.min(y,mv));if(O!=="")return`${O} ${P}`;const G=Math.floor(u/Xe)-(R.modelled?2:0);return fn(P,G)},x=R=>(l||f)&&R.currency?R.currency:"",b=R=>x(R)?gv+x(R).length*Xe+(R.modelled?ts:0):R.modelled?ts:0,j=l?0:mn+or,$=Math.floor((a-Fe*2-Ge*2)/Xe),M=Math.max(...d.map(R=>f?j+Math.max(v(R).length*Xe,m(R).length*Xe+b(R)):j+v(R).length*Xe+b(R)),c?Math.min(t.length,$)*Xe:0),E=c?1:0,A=(d.length*(f?2:1)+E)*ro+Ge*2;return{full:l,named:c,headingChars:$,stacked:f,rows:d,text:v,valueText:m,currencyText:x,cardW:f?a:Math.min(M+Ge*2,a-Fe*2),cardH:A,headRows:E,fits:A<=i-Fe*2}}function yv(e,t,n,o,r){const a=(i,l)=>i>=t&&i<=t+o&&l>=n&&l<=n+r;for(let i=1;i<e.cx.length;i++){const[l,c,d,u]=[e.cx[i-1],e.cy[i-1],e.cx[i],e.cy[i]];if(![l,c,d,u].every(Number.isFinite))continue;const f=Math.max(1,Math.ceil(Math.hypot(d-l,u-c)/ro));for(let g=0;g<=f;g++)if(a(l+(d-l)*g/f,c+(u-c)*g/f))return!0}return!1}function Wr({x:e,plot:t,heading:n,rows:o,column:r,avoid:a=[],traces:i=[]}){const l=bv(t,n,o,r),{rows:c,cardW:d,cardH:u,fits:f}=l,g=t.y0+Fe,m=c.flatMap(y=>y.y===void 0||y.y===null?[]:[y.y]),v=(y,O)=>m.every(G=>e+Ln<y||e-Ln>y+d||G+Ln<O||G-Ln>O+u),x=t.x1-e-Fe,b=x>=d||x>=e-t.x0,j=y=>Math.max(t.x0+Fe,Math.min(t.x1-Fe-d,y)),$=b?[e+Fe,e-Fe-d]:[e-Fe-d,e+Fe],M=[g,t.y1-Fe-u].flatMap(y=>$.map(O=>({cardX:j(O),cardY:y}))),E=(y,O)=>i.every(G=>!yv(G,y,O,d,u)),A=(y,O)=>a.every(G=>y+d<G.x0||y>G.x1||O+u<G.y0||O>G.y1),R=M.find(y=>v(y.cardX,y.cardY)&&E(y.cardX,y.cardY)&&A(y.cardX,y.cardY))??M.find(y=>v(y.cardX,y.cardY)&&A(y.cardX,y.cardY))??M.find(y=>v(y.cardX,y.cardY)&&E(y.cardX,y.cardY))??M.find(y=>v(y.cardX,y.cardY)),P=f?r?{cardX:r.x0,cardY:r.y0+Fe}:R:void 0;return{layout:l,place:P}}function mw(e){return Wr(e).place!==void 0}function wv(e){const{layout:t,place:n}=Wr(e);if(n!==void 0)return{x0:n.cardX,y0:n.cardY,x1:n.cardX+t.cardW,y1:n.cardY+t.cardH}}function kv({x:e,plot:t,heading:n,rows:o,column:r,avoid:a,traces:i}){const{layout:l,place:c}=Wr({x:e,plot:t,heading:n,rows:o,column:r,avoid:a,traces:i}),{full:d,named:u,headingChars:f,stacked:g,rows:m,text:v,valueText:x,currencyText:b,cardW:j,cardH:$,headRows:M}=l,E=c!==void 0,A=c?.cardX??0,R=c?.cardY??0,P=y=>y+Ge+(d?0:mn+or);return s.jsxs("g",{pointerEvents:"none","data-plot-crosshair":"",children:[s.jsx("line",{x1:e,y1:t.y0,x2:e,y2:t.y1,stroke:"var(--color-text-primary)",strokeWidth:1,opacity:.7}),m.map(y=>y.y===void 0||y.y===null?null:s.jsx("circle",{cx:e,cy:y.y,r:3.5,fill:y.color,stroke:"var(--color-text-primary)",strokeWidth:1},y.id)),E&&s.jsxs("g",{"data-plot-crosshair-card":"",children:[s.jsx("rect",{x:A,y:R,width:j,height:$,rx:3,fill:"var(--color-surface-panel)",stroke:"var(--color-border-strong)"}),u&&s.jsx("text",{x:A+Ge,y:R+Ge+10,fill:"var(--color-text-muted)",fontSize:10,children:fn(n,f)}),m.map((y,O)=>{const G=g?2:1,N=R+Ge+(O*G+M)*ro+10,L=N+(g?ro:0);return s.jsxs("g",{"data-plot-crosshair-row":y.id,children:[!d&&s.jsx("rect",{x:A+Ge,y:N-8,width:mn,height:mn,fill:y.color,"data-plot-crosshair-swatch":""}),s.jsx("text",{x:P(A),y:N,fill:y.value===null||g?"var(--color-text-faint)":y.color,fontSize:10,style:{whiteSpace:"pre"},children:v(y)}),g&&s.jsx("text",{x:P(A),y:L,fill:y.value===null?"var(--color-text-faint)":y.color,fontSize:10,style:{whiteSpace:"pre"},children:x(y)}),y.modelled&&s.jsx(Tl,{kind:"modelled",x:A+j-Ge-b(y).length*Xe-(b(y)?8:4),y:L-3}),b(y)&&s.jsx("text",{x:A+j-Ge,y:L,textAnchor:"end",fill:"var(--color-text-faint)",fontSize:10,children:b(y)})]},y.id)})]})]})}const ns=720,$v=110,_v=200,os=56,jv=20,Sv=112,Mv=260,Ev=.4,Av=300;function Rv({width:e,height:t,contentWidth:n,legendHeight:o=0,cardHeight:r=0}){const a=Math.max(Sv,Math.ceil(n));if((t>e||e<ns)&&t>=_v)return{placement:"below"};if(e<ns||t<$v||a>Math.min(Mv,e*Ev)||e-a<Av)return{placement:"overlay"};const l=t>=os+o+r;return!l&&t<os+jv+r?{placement:"overlay"}:{placement:"beside",columnWidth:a,legendBelow:!l}}const Tv={combination:"computed from several readings of the same moment","kepler-propagation":"propagated forward on two-body motion","linear-dead-reckoning":"carried forward at the last observed velocity","live-run":"flown forward from the latest readings with the controls as they are","powered-integration":"integrated forward through the burn","rate-integration":"integrated forward at the last observed rate"};function Cv(e){return Tv[e]}const rs=4;function Lv({clusters:e,plotY0:t,plotY1:n}){return s.jsx(s.Fragment,{children:e.map(o=>{const r=Math.min(o.from,o.lines[0]-rs),a=Math.max(o.to,o.lines[o.lines.length-1]+rs);return s.jsx(Se,{text:o.name,focusable:!0,children:s.jsxs("g",{role:"img","aria-label":o.name,"data-chart-mark":"",children:[s.jsx("title",{}),s.jsx("rect",{x:r,y:t,width:a-r,height:n-t,fill:"transparent"}),o.lines.map((i,l)=>s.jsx("line",{x1:i,y1:t,x2:i,y2:n,stroke:"var(--color-text-muted)",strokeWidth:1},l)),s.jsx("text",{x:o.from,y:n-4,fill:"var(--color-text-primary)",stroke:"var(--color-surface-panel)",strokeWidth:3,paintOrder:"stroke",fontSize:10,children:o.label})]})},o.id)})})}const Ot=4,In=3,rr=6;function Iv(e,t){return e.x0<t.x1&&e.x1>t.x0&&e.y0<t.y1&&e.y1>t.y0}function Pv(e,t){const n=(o,r)=>o>=t.x0&&o<=t.x1&&r>=t.y0&&r<=t.y1;if(e.cx.length===1)return Number.isFinite(e.cx[0])&&n(e.cx[0],e.cy[0]);for(let o=1;o<e.cx.length;o++){const[r,a,i,l]=[e.cx[o-1],e.cy[o-1],e.cx[o],e.cy[o]];if(![r,a,i,l].every(Number.isFinite))continue;const c=Math.max(1,Math.ceil(Math.hypot(i-r,l-a)/rr));for(let d=0;d<=c;d++)if(n(r+(i-r)*d/c,a+(l-a)*d/c))return!0}return!1}function Fv({plot:e,card:t,traces:n,obstacles:o}){if(t.width<=0||t.height<=0||t.width>e.x1-e.x0-Ot*2||t.height>e.y1-e.y0-Ot*2)return;const r=e.x0+Ot,a=e.x1-Ot-t.width,i=e.y0+Ot,l=e.y1-Ot-t.height;return[{x:a,y:i},{x:r,y:l},{x:a,y:l},{x:r,y:i}].find(d=>{const u={x0:d.x-In,y0:d.y-In,x1:d.x+t.width+In,y1:d.y+t.height+In};return!n.some(f=>Pv(f,u))&&!o.some(f=>Iv(u,f))})}function Ov(e){const t=[],n=[];let o=!0;for(let r=e.y0;r<=e.y1+rr;r+=rr){const a=Math.min(r,e.y1);t.push(o?e.x0:e.x1,o?e.x1:e.x0),n.push(a,a),o=!o}return{cx:t,cy:n}}const Nv=6,ar=3;function as(e,t){const n=e.map(c=>c.mark.label).join(", "),o=n.length*Nv,r=e[0].px,a=e[e.length-1].px,i=r+ar,l=i+o<=t?i:a-ar-o;return{id:e.map(c=>c.mark.id).join(" "),lines:e.map(c=>c.px),label:n,name:e.map(c=>c.mark.name).join("; "),from:l,to:l+o}}function Dv(e,t,n,o){const r=Math.min(...n),a=Math.max(...n),i=e.filter(c=>c.x>=r&&c.x<=a).map(c=>({mark:c,px:t(c.x)})).sort((c,d)=>c.px-d.px),l=[];for(const c of i){let d=[c],u=as(d,o),f=l[l.length-1];for(;f&&u.from<f.cluster.to+ar;)l.pop(),d=[...f.run,...d],u=as(d,o),f=l[l.length-1];l.push({run:d,cluster:u})}return l.map(c=>c.cluster)}function zv(e,t){return e?.includes(t)??!1}function ss(e,t){const{reckoned:n,spans:o}=e.data;return n?.some(r=>t>=r.from&&t<=r.to)?"modelled":o?.some(r=>t>=r.from&&t<=r.to&&r.status==="recorded")?"recorded":"measured"}function Bv(e){const{x:t,y:n,y2:o}=e.data;let r=!0;for(let i=0;i<t.length;i++)if(!Number.isFinite(t[i])||i>0&&t[i]<t[i-1]){r=!1;break}if(r)return e;const a=t.map((i,l)=>l).filter(i=>Number.isFinite(t[i])).sort((i,l)=>t[i]-t[l]||i-l);return{...e,data:{x:a.map(i=>t[i]),y:a.map(i=>n[i]),...o?{y2:a.map(i=>o[i])}:{}}}}function Hv(e,t,n){const o=e.data.x,r=e.data.y,a=Math.min(o.length,r.length);if(a===0||t<o[0]||t>o[a-1])return null;let i=0,l=a-1;for(;i<l;){const v=i+l>>1;o[v]<t?i=v+1:l=v}const c=i,d=Math.max(0,c-1);if(o[c]!==t&&c>0&&zv(e.data.breaks,c))return null;const u=t-o[d]<=o[c]-t?d:c;if(n!==void 0&&Math.abs(o[u]-t)>n)return null;const f=o[c]-o[d];if(e.readBetween&&f>0&&o[c]!==t){const v=r[d]+(r[c]-r[d])*(t-o[d])/f;return Number.isFinite(v)?{index:u,x:t,y:v,currency:ss(e,u)}:null}const g=r[u];if(!Number.isFinite(g))return null;const m=e.data.y2?.[u];return{index:u,x:o[u],y:g,...m!==void 0&&Number.isFinite(m)?{y2:m}:{},currency:ss(e,u)}}function Wv(e){const t=new Set;for(const n of e)if(!((n.type??"line")==="band"&&!n.data.y2))for(const o of n.data.x)Number.isFinite(o)&&t.add(o);return[...t].sort((n,o)=>n-o)}function is(e,t,n){if(e.length===0)return null;if(t===null)return e[e.length-1];let o=0,r=e.length-1;for(;o<r;){const i=o+r>>1;e[i]<t?o=i+1:r=i}let a=o+n;return e[o]!==t&&n>0&&(a-=1),e[Math.max(0,Math.min(e.length-1,a))]}function Uv({x:e,y:t,size:n,color:o,text:r}){const a=n/2,i=`M 0 ${-a} L ${a} ${a*.8} L ${-a} ${a*.8} Z`,l=`M -0.9 ${-a*.42} H 0.9 V ${a*.2} H -0.9 Z`,c=`M -0.9 ${a*.4} H 0.9 V ${a*.64} H -0.9 Z`;return s.jsx(Se,{text:r,focusable:!0,children:s.jsxs("g",{role:"img","aria-label":r,"data-limit-crossing":"",transform:`translate(${e} ${t})`,children:[s.jsx("title",{}),s.jsx("circle",{r:12,fill:"transparent"}),s.jsx("path",{d:`${i} ${l} ${c}`,fillRule:"evenodd",fill:"var(--color-warn-mark)"}),s.jsx("path",{d:i,fill:"none",stroke:o,strokeWidth:1.5,strokeLinejoin:"round"})]})})}function Ll(e,t,n){return n==="above"?e>=t:e<=t}function Xv({y:e,cx:t,cy:n,limit:o,limitY:r,bad:a,breaks:i=[],step:l=!1,minGapPx:c}){const d=(b,j,$)=>{if(!j)return{index:b,x:t[b],y:n[b],entered:!1};if($===null)return{index:b,x:t[b],y:r,entered:!0};const M=n[b]-n[$],E=M===0?1:(r-n[$])/M;return{index:b,x:t[$]+(t[b]-t[$])*E,y:r,entered:!0}},u=new Set(i),f=[];let g=null,m=!1,v=!1,x=Number.NEGATIVE_INFINITY;for(let b=0;b<e.length;b++){if(!Number.isFinite(e[b])){g=null;continue}const j=Ll(e[b],o,a);if(j&&!v){const $=d(b,m,l||u.has(b)?null:g),M=f[f.length-1];M!==void 0&&$.x-x<c?M.spells++:f.push({...$,spells:1}),x=$.x}v=j,m=!0,g=b}return f}const Gv=1;function Yv(e,t,n,o,r){const a=n.to;if(a<1||a>=e.length)return!1;const i=o(e[a-1]),l=o(e[a]),c=r(t[a-1]),d=r(t[a]);return l>i?n.t.some((u,f)=>{const g=o(u),m=c+(d-c)*(g-i)/(l-i);return Math.abs(r(n.v[f])-m)>Gv}):!1}function Fo(e,t,n,o){const r=t-e;if(r===0){const a=(n+o)/2;return()=>a}return a=>n+(a-e)/r*(o-n)}function sr(e,t,n=5){if(e===t)return Array.from({length:n},()=>e);const r=(t-e)/(n-1),a=10**Math.floor(Math.log10(r)),l=([1,2,2.5,5,10].find(g=>g*a>=r)??10)*a,c=Math.ceil(e/l)*l,d=[];for(let g=0;d.length<n;g++){const m=c+g*l;if(m>t+l*.01)break;d.push(m)}if(d.length>=2)return d;const u=Math.floor(e/l)*l,f=Math.ceil(t/l)*l;return f>u?[u,f]:[u,u+l]}function Il(e,t){const n=Math.floor(e/1e3);if(t>=36e5){const a=Math.floor(n/3600),i=Math.floor(n%3600/60),l=n%60;return`${a}:${String(i).padStart(2,"0")}:${String(l).padStart(2,"0")}`}const o=Math.floor(n/60),r=n%60;return`${o}:${String(r).padStart(2,"0")}`}function ls(e,t,n,o,r=[]){if(e.length===0)return"";const a=[];let i=!1;for(let l=0;l<e.length;l++){if(!bo(e[l],t[l])){i=!1;continue}const c=n(e[l]).toFixed(2),d=o(t[l]).toFixed(2),u=!i||r.includes(l);a.push(`${u?"M":"L"}${c},${d}`),i=!0,u&&Pl(e,t,l,r)&&a.push(`L${c},${d}`)}return a.join(" ")}function bo(e,t){return Number.isFinite(e)&&Number.isFinite(t)}function Pl(e,t,n,o){return n+1>=e.length||o.includes(n+1)||!bo(e[n+1],t[n+1])}function qv(e,t,n,o,r=[]){if(e.length===0)return"";const a=[];let i=null;for(let l=0;l<e.length;l++){if(!bo(e[l],t[l])){i=null;continue}const c=n(e[l]).toFixed(2),d=o(t[l]).toFixed(2);if(i===null||r.includes(l)){a.push(`M${c},${d}`),Pl(e,t,l,r)&&a.push(`L${c},${d}`),i=d;continue}a.push(`H${c}`),d!==i&&a.push(`V${d}`),i=d}return a.join(" ")}function Vv(e,t,n,o,r,a=[],i=[],l=[]){if(e.length===0)return[];if(i.length===0&&l.length===0)return[{d:r(e,t,n,o,a)}];function c(x,b){const j=new Array(e.length);for(const $ of x){const M=Math.min(e.length-1,$.to);for(let E=Math.max(0,$.from);E<=M;E++)j[E]=b($)}return j}const d=c(i,x=>x.status),u=c(l,x=>x.basis),f=new Set(a),g=[];let m=0;const v=(x,b)=>{const j=x>0&&!f.has(x)?x-1:x,$=A=>A.slice(j,b+1),M=[];for(const A of a)A>j&&A<=b&&M.push(A-j);const E=r($(e),$(t),n,o,M);E!==""&&g.push({status:d[x],basis:u[x],d:E})};for(let x=1;x<=e.length;x++)(x===e.length||d[x]!==d[m]||u[x]!==u[m])&&(v(m,x-1),m=x);return g}function $n(e,t,n,o,r,a=[]){if(e.length===0)return"";const i=Math.min(e.length,t.length,n.length),l=[[]];for(let d=0;d<i;d++)a.includes(d)&&l[l.length-1].length>0&&l.push([]),bo(e[d],t[d])&&Number.isFinite(n[d])&&l[l.length-1].push(d);const c=[];for(const d of l)if(d.length!==0){d.forEach((u,f)=>{const g=o(e[u]).toFixed(2),m=r(n[u]).toFixed(2);c.push(`${f===0?"M":"L"}${g},${m}`)});for(let u=d.length-1;u>=0;u--){const f=d[u],g=o(e[f]).toFixed(2),m=r(t[f]).toFixed(2);c.push(`L${g},${m}`)}c.push("Z")}return c.join(" ")}function Kv(e,t,n,o){const r=[];for(const a of t){const{bandLo:i,bandHi:l,bandKind:c}=a;if(!i||!l||c===void 0)continue;const d=[];for(let f=a.from;f<=a.to&&f<e.length;f++)d.push(e[f]);const u=$n(d,i,l,n,o);u!==""&&r.push({d:u,kind:c})}return r}function Zv(e,t,n){const o=[];for(const r of e){const{bandLo:a,bandHi:i,bandKind:l}=r;if(!a||!i||l===void 0)continue;const c=$n([...r.t],[...a],[...i],t,n);c!==""&&o.push({d:c,kind:l})}return o}function Qv(e,t,n,o){const r=[],a=t.filter(({to:l,swing:c})=>c&&l>=1&&l<e.length).sort((l,c)=>l.to-c.to);for(const{to:l,swing:c}of a){if(!c)continue;let d=r.at(-1);(!d||d.to!==l-1)&&(d={x:[],lo:[],hi:[],to:l},r.push(d)),d.x.push(e[l-1],e[l]),d.lo.push(c.lo,c.lo),d.hi.push(c.hi,c.hi),d.to=l}const i=[];for(const l of r){const c=$n(l.x,l.lo,l.hi,n,o);c!==""&&i.push({d:c,kind:"bound"})}return i}function cs(e,t,n,o){if(e===t){const d=(n+o)/2;return()=>d}const r=e>0?e:1e-9,a=t>r?t:r*10,i=Math.log10(r),c=Math.log10(a)-i;if(c===0){const d=(n+o)/2;return()=>d}return d=>{const u=d>0?d:r;return n+(Math.log10(u)-i)/c*(o-n)}}function Jv(e,t,n=5){if(!(e>0)||!(t>0)||t<=e)return sr(e,t,n);const o=Math.log10(e),r=Math.log10(t);if(r-o<1)return sr(e,t,n);const i=Math.ceil(o),l=Math.floor(r),c=Math.max(1,Math.ceil((l-i+1)/n)),d=[];for(let u=i;u<=l;u+=c)d.push(10**u);return d.length>0?d:[e,t]}const Oo=.86,ds=[[0,-1.15],[1.05,.8],[-1.05,.8]],us=.3,Ne={cssVar:"--color-accent-fg",color:"var(--color-accent-fg)",fallback:"rgb(0 255 136)",lost:{cssVar:"--color-nogo-mark",color:"var(--color-nogo-mark)",fallback:"rgb(255 77 77)"},squareHalf:Oo,triangle:ds,outlineWidth:us,keylineWidth:.2,reach:Math.max(Math.hypot(Oo,Oo),...ds.map(([e,t])=>Math.hypot(e,t)))+us/2},ex={"aria-hidden":!0};function Fl(e,t,n,o){const r=Ne.squareHalf;return(e==="modelled"?Ne.triangle:[[-r,-r],[r,-r],[r,r],[-r,r]]).map(([i,l])=>[t+i*o,n+l*o])}const Ol=[{ring:"light",color:"rgb(250 250 250)",widths:2},{ring:"dark",color:"rgb(5 5 5)",widths:1}];function Nl(e,t,n){const o=e==="current"?0:Ne.outlineWidth;return t*(o+2*n*Ne.keylineWidth)}function tx({x:e,y:t,r:n,state:o="current",keyline:r=!1}){const a=o==="current"?"":Fl(o,0,0,n).map(([i,l])=>`${i},${l}`).join(" ");return s.jsxs("g",{"data-vessel-mark":o,transform:`translate(${e} ${t})`,...ex,children:[r&&Ol.map(({ring:i,color:l,widths:c})=>{const d={"data-vessel-keyline":i,fill:"none",stroke:l,strokeWidth:Nl(o,n,c),strokeLinejoin:"round"};return o==="current"?s.jsx("circle",{r:n,...d},i):s.jsx("polygon",{points:a,...d},i)}),o==="current"?s.jsx("circle",{r:n,fill:Ne.color}):s.jsx("polygon",{points:a,fill:o==="lost"?"none":ue[o].color,stroke:o==="lost"?Ne.lost.color:Ne.color,strokeWidth:n*Ne.outlineWidth,strokeLinejoin:"round"})]})}function Bn(e,t,n){return getComputedStyle(e).getPropertyValue(t).trim()||n}function Dl(e,t,n,o,r){if(e.beginPath(),t==="current"){e.arc(n,o,r,0,Math.PI*2);return}Fl(t,n,o,r).forEach(([a,i],l)=>{l===0?e.moveTo(a,i):e.lineTo(a,i)}),e.closePath()}function nx(e,t,n,o,r){e.save(),e.lineJoin="round";for(const{color:a,widths:i}of Ol)Dl(e,t,n,o,r),e.strokeStyle=a,e.lineWidth=Nl(t,r,i),e.stroke();e.restore()}function ox(e,t,n,o,r,a=4,{keyline:i=!1}={}){i&&nx(t,n,o,r,a);const l=Bn(e,Ne.cssVar,Ne.fallback);if(t.save(),Dl(t,n,o,r,a),n==="current")t.fillStyle=l,t.fill();else{if(n!=="lost"){const c=ue[n];t.fillStyle=Bn(e,c.cssVar,c.fallback),t.fill()}t.strokeStyle=n==="lost"?Bn(e,Ne.lost.cssVar,Ne.lost.fallback):l,t.lineWidth=a*Ne.outlineWidth,t.lineJoin="round",t.stroke()}t.restore()}function vw(e,t,n,o=4,r={}){const{held:a,modelled:i}=n;a!==void 0&&i!==void 0&&(t.save(),t.globalAlpha=.45,t.strokeStyle=Bn(e,ue.modelled.cssVar,ue.modelled.fallback),t.lineWidth=1,t.setLineDash([2,3]),t.beginPath(),t.moveTo(a.x,a.y),t.lineTo(i.x,i.y),t.stroke(),t.restore());for(const l of["lost","held","current","modelled"]){const c=n[l];c!==void 0&&ox(e,t,l,c.x,c.y,o,r)}}const Gt=56;function zl(e,t,n,o){const r=Math.max(0,Math.min(t-1,Math.floor(n))),a=Math.max(0,Math.min(t-1,Math.floor(o))),i=Math.min(t-1,r+1),l=Math.min(t-1,a+1),c=Math.max(0,Math.min(1,n-r)),d=Math.max(0,Math.min(1,o-a)),u=e[a*t+r]+(e[a*t+i]-e[a*t+r])*c,f=e[l*t+r]+(e[l*t+i]-e[l*t+r])*c;return u+(f-u)*d}const hs=400,rx=16,ax=8,fs=.06,sx=3.3,ix=.6,lx=60,cx=40,ps=[6,12],gs=[48,96],Pn=2;function No(e,t,n){const o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)}function ms(e,t){const n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)}function vs(e,t){const n=t/e,o=e<=t?.07:.09,r=sx**Math.exp(-((e-t)**2)/(2*o**2*t**2));return n**5*Math.exp(-1.25*n**4)*r}function Bl(e,t,n){if(!(e>0)||!(t>0)||!(n>0)||!Number.isFinite(e+t+n))return[];const o=Math.sqrt(n*2*Math.PI/hs),r=vs(o,o),a=[];for(let i=-Pn;i<=rx*Pn;i++){const l=hs/2**(i/Pn),c=l/e,d=No(ps[0],ps[1],c)*(1-No(gs[0],gs[1],c))*(1-No(t,2*t,l));if(d<=.001)continue;const u=2*Math.PI/l,f=Math.sqrt(n*u),g=Math.sqrt(Math.min(1,vs(f,o)/r)),m=(f>=o?fs:fs*g)/Math.sqrt(Pn),v=(lx+(ms(i,1)-.5)*2*cx)*Math.PI/180;a.push({kx:u*Math.sin(v),ky:u*Math.cos(v),k:u,amplitude:m/u,omega:f,phase:ms(i,2)*2*Math.PI,weight:d})}return a.slice(0,ax)}function dx(e,t,n,o){let r=0;for(const a of e)r+=a.weight*a.amplitude*Math.cos(a.kx*t+a.ky*n-a.omega*o+a.phase);return r}const Hn=Hl(-.25,.3,.92),ux=2.6,hx=Hl(Hn[0],Hn[1],Hn[2]+1),fx=.8,px=3,gx=.95,mx=.35,vx=235,xx=.5,bx=.35;function Hl(e,t,n){const o=Math.hypot(e,t,n);return[e/o,t/o,n/o]}function yx(e,t,n,o){const{east0:r,north0:a,dx:i,dy:l,seconds:c,colour:d,waves:u,isSea:f}=o,[g,m,v]=Hn,[x,b,j]=hx,$=u.length,M=new Float64Array($*t),E=new Float64Array($*t),A=new Float64Array($*n),R=new Float64Array($*n);for(let L=0;L<$;L++){const I=u[L];for(let Y=0;Y<t;Y++){const te=I.kx*(r+(Y+.5)*i);M[L*t+Y]=Math.cos(te),E[L*t+Y]=Math.sin(te)}for(let Y=0;Y<n;Y++){const te=I.ky*(a-(Y+.5)*l)-I.omega*c+I.phase;A[L*n+Y]=Math.cos(te),R[L*n+Y]=Math.sin(te)}}const P=new Float64Array($),y=new Float64Array($),O=u.map(L=>L.kx*L.weight*L.amplitude),G=u.map(L=>L.ky*L.weight*L.amplitude),N=u.map(L=>ix*L.k*L.weight*L.amplitude);for(let L=0;L<n;L++)for(let I=0;I<t;I++){const Y=(L*t+I)*4;if(f&&!f(I,L)){e[Y+3]=0;continue}let te=0,fe=0,Z=1;for(let _=0;_<$;_++){const U=M[_*t+I],ee=E[_*t+I],ge=A[_*n+L],ae=R[_*n+L];P[_]=U*ge-ee*ae,y[_]=ee*ge+U*ae}for(let _=0;_<$;_++){const U=$>1?1+fx*P[(_+px)%$]:1;te-=O[_]*P[_]*U,fe-=G[_]*P[_]*U,Z-=N[_]*y[_]*U}const pe=1/Math.sqrt(te*te+fe*fe+Z*Z),re=(te*g+fe*m+Z*v)*pe-v,we=1+ux*re;let q=0;const le=(te*x+fe*b+Z*j)*pe;if(le>gx){let _=le;for(let U=0;U<7;U++)_*=_;q=255*mx*_}const _e=Math.max(0,we-1)*bx,be=Math.min(1,we)*xx;e[Y]=d.r*be+(255-d.r*be)*_e+q,e[Y+1]=d.g*be+(255-d.g*be)*_e+q,e[Y+2]=d.b*be+(255-d.b*be)*_e+q,e[Y+3]=vx}}function xs(e){const t=n=>{const o=n/255;return o<=.04045?o/12.92:((o+.055)/1.055)**2.4};return .2126*t(e.r)+.7152*t(e.g)+.0722*t(e.b)}function wx(e,t){const n=xs(t),o=Math.max(e.r,e.g,e.b,1),r=c=>({r:Math.min(255,e.r*c),g:Math.min(255,e.g*c),b:Math.min(255,e.b*c)});let a=0,i=255/o;for(let c=0;c<32;c++){const d=(a+i)/2;xs(r(d))<n?a=d:i=d}const l=r((a+i)/2);return{r:Math.round(l.r),g:Math.round(l.g),b:Math.round(l.b)}}const kx=192,$x=30,_x="--color-info-mark",jx=.42;function Sx(e,t){const n=e.view==="plan",o=t.scaleX,r=t.scaleYPrimary,a=1/(o(1)-o(0)),i=1/(r(1)-r(0)),l=j=>(j-o(0))*a,c=j=>(j-r(0))*i,d=Math.min(o(e.bounds.x0),o(e.bounds.x1)),u=Math.max(o(e.bounds.x0),o(e.bounds.x1)),f=Math.min(r(e.bounds.y0),r(e.bounds.y1)),g=Math.max(r(e.bounds.y0),r(e.bounds.y1)),m=n?d:Math.max(t.plotX0,d),v=n?u:Math.min(t.plotX1,u),x=n?f:Math.max(t.plotY0,f),b=n?g:Math.min(t.plotY1,g);return n&&(u<t.plotX0||d>t.plotX1||g<t.plotY0||f>t.plotY1)||!(v-m>=1&&b-x>=1)||!Number.isFinite(a+i)?null:{left:m,top:x,width:v-m,height:b-x,x0:l(m),x1:l(v),y0:c(b),y1:c(x)}}function bs(e,t){if(!t)return null;e.fillStyle=t;const n=/^#([0-9a-f]{6})$/i.exec(String(e.fillStyle));if(!n)return null;const o=Number.parseInt(n[1],16);return{r:o>>16&255,g:o>>8&255,b:o&255}}function Mx(e,t,n){const o=bs(t,getComputedStyle(e).getPropertyValue(_x).trim());if(!o)return null;const r=n?bs(t,n):null;return r?wx(r,o):o}function Ex(e,t,n,o,r,a){const i=Gt,l=(n.x1-n.x0)/i,c=(n.y1-n.y0)/i,d=t.sea,u=o.scaleYPrimary(t.bounds.y0)<o.scaleYPrimary(t.bounds.y1),f=d&&d.size>1&&d.heights.length>=d.size*d.size?(m,v)=>{const x=u?v:i-1-v;return zl(d.heights,d.size,m/(i-1)*(d.size-1),x/(i-1)*(d.size-1))<0}:void 0,g=e.createImageData(i,i);yx(g.data,i,i,{east0:t.origin.east+n.x0,north0:t.origin.north+n.y1,dx:l,dy:c,seconds:r,colour:a,waves:Bl(Math.max(l,c),n.x1-n.x0,t.gravity),isSea:f}),e.putImageData(g,0,0)}function Ax(e,t,n,o,r){const{width:a,height:i}=e.canvas,l=Rx(t,n,a),c=l.length>1?(l[l.length-1]-l[0])/(l.length-1):n.x1-n.x0,d=Bl(c,n.x1-n.x0,t.gravity),u=(t.bearingDeg??90)*Math.PI/180,f=v=>(v-n.x0)/(n.x1-n.x0)*a,g=v=>(n.y1-v)/(n.y1-n.y0)*i;e.clearRect(0,0,a,i),e.beginPath(),l.forEach((v,x)=>{const b=dx(d,t.origin.east+v*Math.sin(u),t.origin.north+v*Math.cos(u),o);x===0?e.moveTo(f(v),g(b)):e.lineTo(f(v),g(b))});const m=`${r.r}, ${r.g}, ${r.b}`;e.strokeStyle=`rgba(${m}, 0.9)`,e.lineWidth=1,e.stroke(),e.lineTo(f(l[l.length-1]),i),e.lineTo(f(l[0]),i),e.closePath(),e.fillStyle=`rgba(${m}, ${jx})`,e.fill()}function Rx(e,t,n){const o=(e.samples??[]).filter(r=>r>t.x0&&r<t.x1);return e.samples&&e.samples.length>1?[t.x0,...o,t.x1]:Array.from({length:n+1},(r,a)=>t.x0+a/n*(t.x1-t.x0))}function Tx({layer:e,frame:t}){const n=Sx(e,t),o=p.useRef(null),r=p.useRef(null);r.current=n?{layer:e,at:n,frame:t}:null;const a=n?e.view==="plan"?Gt:Math.max(1,Math.min(kx,Math.round(n.width))):0,i=n?e.view==="plan"?Gt:Math.max(1,Math.round(n.height*a/n.width)):0,l=e.tint;return p.useEffect(()=>{const c=o.current,d=c?.getContext("2d")??null;if(!c||!d||a===0||i===0)return;const u=Mx(c,d,l);if(!u)return;const f=()=>{const $=r.current;if(!$)return;const M=Date.now()/1e3;$.layer.view==="plan"?Ex(d,$.layer,$.at,$.frame,M,u):Ax(d,$.layer,$.at,M,u)};if(f(),typeof window.matchMedia!="function"||window.matchMedia("(prefers-reduced-motion: reduce)").matches||typeof requestAnimationFrame!="function")return;let m=!0;const v=typeof IntersectionObserver=="function"?new IntersectionObserver($=>{m=$.some(M=>M.isIntersecting)}):null;v?.observe(c);let x=Number.NEGATIVE_INFINITY,b=0;const j=$=>{b=requestAnimationFrame(j),!(!m||document.hidden||$-x<1e3/$x)&&(x=$,f())};return b=requestAnimationFrame(j),()=>{cancelAnimationFrame(b),v?.disconnect()}},[a,i,l]),n?s.jsx("g",{"aria-hidden":"true","data-plot-layer":e.id,"data-plot-layer-kind":"water",children:s.jsx("foreignObject",{x:n.left,y:n.top,width:n.width,height:n.height,children:s.jsx("canvas",{ref:o,width:a,height:i,style:{display:"block",width:"100%",height:"100%",imageRendering:e.view==="plan"?"pixelated":"auto"}})})}):null}const Cx={faint:.45,normal:.85,bright:1},Lx=1.5,Ix=5,Px=.9,ln=7,Wt=6,ir=10,Yt=9,lt=12,Wl=6.2,Wn=4,Fx=9,lr=13,Ox=.1,Ut={paintOrder:"stroke",strokeWidth:3,strokeLinejoin:"round"},Do=5,Nx=.5,Dx=.5;function wt(e){return he[e.tone??"neutral"]}function _n(e){return Oe[e.tone??"neutral"]}function Je(e){return Cx[e.emphasis??"normal"]}function ut(e,t){return t.axis==="secondary"?e.scaleYSecondary:e.scaleYPrimary}function zx(e){const t=e.axis==="secondary"?"secondary":"primary";switch(e.kind){case"series":return{xs:e.points.map(n=>n.x),ys:e.points.map(n=>n.y),axis:t};case"region":return{xs:[...e.boundary,...e.boundaryHigh??[]].map(n=>n.x),ys:[...e.boundary,...e.boundaryHigh??[]].map(n=>n.y),axis:t};case"rule":return e.along==="y"?{xs:[],ys:[e.value],axis:t}:{xs:[e.value],ys:[],axis:t};case"marker":case"annotation":return{xs:[e.at.x],ys:[e.at.y],axis:t};default:return{xs:[],ys:[],axis:t}}}const yo=5.8,cn=11,zo=4;function Bx(e,t){const n=t.text.length*yo,{frame:o}=t,r=t.anchorX+t.gap,a=r+n<=o.plotX1-4?"start":"end",i=a==="start"?r:t.anchorX-t.gap,l=a==="start"?i:i-n,c=l+n,d=b=>e.some(j=>l<j.x1&&c>j.x0&&b-cn<j.y1&&b+2>j.y0),u=b=>Math.min(Math.max(b,o.plotY0+cn),o.plotY1-cn),f=u(t.anchorY+3),g=b=>u(f+b*cn),m=Array.from({length:zo+1},(b,j)=>g(j)),v=Array.from({length:zo},(b,j)=>g(-j-1)),x=[...m,...v].find(b=>!d(b))??g(-zo);return e.push({x0:l,x1:c,y0:x-cn,y1:x+2}),{x:i,y:x,anchor:a}}function Hx(e){return e.map((t,n)=>`${n===0?"M":"L"}${t.x.toFixed(2)},${t.y.toFixed(2)}`).join(" ")}function Wx(e){if(e.length===0)return"";const t=[`M${e[0].x.toFixed(2)},${e[0].y.toFixed(2)}`];for(let n=1;n<e.length;n++)t.push(`H${e[n].x.toFixed(2)}`,`V${e[n].y.toFixed(2)}`);return t.join(" ")}function Ul(e,t,n){if(e.length===0)return[];const o=e[0],r=e[e.length-1],a=[...e];if(t==="right"||t==="left"){const i=t==="right"?n.plotX1:n.plotX0;a.push({x:i,y:r.y},{x:i,y:o.y})}else{const i=t==="above"?n.plotY0:n.plotY1;a.push({x:r.x,y:i},{x:o.x,y:i})}return a}function Ux(e,t){const n=[];for(const o of e){if(o.kind==="relief"||o.kind==="water"){const i=ut(t,o),{x0:l,y0:c,x1:d,y1:u}=o.bounds;n.push([{x:t.scaleX(l),y:i(c)},{x:t.scaleX(d),y:i(c)},{x:t.scaleX(d),y:i(u)},{x:t.scaleX(l),y:i(u)}]);continue}if(o.kind!=="region"||o.hatched)continue;const r=ut(t,o),a=o.boundary.map(i=>({x:t.scaleX(i.x),y:r(i.y)}));if(!(a.length<2))if(o.side==="between"){if(!o.boundaryHigh)continue;n.push([...a,...o.boundaryHigh.map(i=>({x:t.scaleX(i.x),y:r(i.y)})).reverse()])}else n.push(Ul(a,o.side,t))}return(o,r)=>n.some(a=>{let i=!1;for(let l=0,c=a.length-1;l<a.length;c=l++){const d=a[l],u=a[c];d.y>r!=u.y>r&&o<(u.x-d.x)*(r-d.y)/(u.y-d.y)+d.x&&(i=!i)}return i})}function Xx({layer:e,frame:t}){if(e.stops.length===0)return null;const n=ut(t,e),o=e.along==="y"?t.plotY1-t.plotY0:t.plotX1-t.plotX0;if(o<=0)return null;const r=e.along==="y"?t.plotY0:t.plotX0,a=e.along==="y"?n:t.scaleX,i=e.maxOpacity??Dx,l=e.tint??wt(e),c=e.blur!==void 0?Math.ceil(e.blur*3):0,d=`plot-field-${e.id}-${t.uid}`,u=`plot-field-blur-${e.id}-${t.uid}`,f=e.along==="y"?t.plotY1:t.plotX1,g=e.stops.map(m=>({offset:(a(m.at)-r)/o*100,intensity:Math.max(0,Math.min(1,m.intensity))})).sort((m,v)=>m.offset-v.offset);return s.jsxs(s.Fragment,{children:[s.jsxs("defs",{children:[s.jsx("linearGradient",{id:d,gradientUnits:"userSpaceOnUse",x1:t.plotX0,y1:t.plotY0,x2:e.along==="x"?f:t.plotX0,y2:e.along==="y"?f:t.plotY0,children:g.map((m,v)=>s.jsx("stop",{offset:`${m.offset.toFixed(2)}%`,stopColor:l,stopOpacity:i*m.intensity},v))}),e.blur!==void 0&&s.jsx("filter",{id:u,children:s.jsx("feGaussianBlur",{stdDeviation:e.blur})})]}),s.jsx("rect",{"data-plot-layer":e.id,"data-plot-layer-kind":"field",x:t.plotX0-c,y:t.plotY0-c,width:t.plotX1-t.plotX0+2*c,height:t.plotY1-t.plotY0+2*c,fill:`url(#${d})`,filter:e.blur!==void 0?`url(#${u})`:void 0})]})}const Gx=6,Nt=[[0,[26,32,40]],[.35,[36,52,56]],[.6,[58,70,66]],[.8,[90,90,74]],[1,[132,130,116]]];function Yx(e){const t=Math.max(0,Math.min(1,e));for(let n=1;n<Nt.length;n++)if(t<=Nt[n][0]){const[o,r]=Nt[n-1],[a,i]=Nt[n],l=a>o?(t-o)/(a-o):0;return[Math.round(r[0]+(i[0]-r[0])*l),Math.round(r[1]+(i[1]-r[1])*l),Math.round(r[2]+(i[2]-r[2])*l)]}return Nt[Nt.length-1][1]}const qx=[150,156,160],Vx=[200,80,70];function Kx(e,t){if(t===3)return qx;if(t!==1&&t!==2)return e;const n=.3*e[0]+.59*e[1]+.11*e[2],o=(a,i,l)=>a+(l-a)*i,r=e.map(a=>o(o(a,.5,n),.06,235));return t===1?r:r.map((a,i)=>o(a,.3,Vx[i]))}function Zx(e,t){const n=2*(t-1),o=(e%n+n)%n;return o<t?o:n-o}function Qx(e,t,n,o,r,a,i){const l=e[a*n+i],c=r?Zx(l,o):l,[d,u,f]=Kx(Yx(c/(o-1)),t[a*n+i]),g=i>0?e[a*n+i-1]:l,m=a>0?e[(a-1)*n+i]:l,v=g!==l||m!==l?.5:1;return`rgb(${Math.round(d*v)}, ${Math.round(u*v)}, ${Math.round(f*v)})`}function Jx(e,t){const{bounds:n}=e,o=ut(t,e),r=t.scaleX(n.x0),a=t.scaleX(n.x1),i=o(n.y0),l=o(n.y1),c=Math.abs(a-r)/Gt,d=Math.abs(l-i)/Gt;return!(c>0)||!(d>0)?null:{left:Math.min(r,a),top:Math.min(i,l),cellW:c,cellH:d,flipRows:i<l}}function eb(e,t){const{size:n,values:o}=e;if(!t||n<2||o.length<n*n)return null;const{left:r,top:a,cellW:i,cellH:l,flipRows:c}=t;let d=Number.POSITIVE_INFINITY,u=Number.NEGATIVE_INFINITY;for(let E=0;E<n*n;E++){const A=o[E];if(!Number.isFinite(A))return null;A<d&&(d=A),A>u&&(u=A)}const f=u-d,g=e.bandMetres!=null&&e.bandMetres>0?e.bandMetres:null,m=e.veil,v=Math.max(2,e.bands??Gx),x=Gt,b=new Int16Array(x*x),j=new Uint8Array(x*x),$=m!=null&&m.length>=n*n;for(let E=0;E<x;E++)for(let A=0;A<x;A++){const R=A/(x-1)*(n-1),P=E/(x-1)*(n-1);$&&(j[E*x+A]=m[Math.round(P)*n+Math.round(R)]??0);const y=zl(o,n,R,P);if(g!=null){b[E*x+A]=Math.floor(y/g);continue}const O=f>0?(y-d)/f:.5;b[E*x+A]=Math.max(0,Math.min(v-1,Math.floor(O*v)))}const M=[];for(let E=0;E<x;E++){const A=c?E:x-1-E;let R=0,P="";for(let y=0;y<=x;y++){const O=y<x?Qx(b,j,x,v,g!=null,E,y):"";if(y===0){P=O;continue}O===P&&y<x||(M.push(s.jsx("rect",{x:r+R*i,y:a+A*l,width:(y-R)*i+.5,height:l+.5,fill:P},`${E}-${R}`)),R=y,P=O)}}return M}function tb({layer:e,frame:t}){const n=Jx(e,t),{values:o,size:r,veil:a,bandMetres:i,bands:l}=e,{left:c,top:d,cellW:u,cellH:f,flipRows:g}=n??{},m=p.useMemo(()=>eb(e,n),[o,r,a,i,l,c,d,u,f,g]);return m?s.jsx("g",{"data-plot-layer":e.id,"data-plot-layer-kind":"relief",shapeRendering:"crispEdges",opacity:Je(e),"aria-hidden":"true",children:m}):null}function nb({layer:e,frame:t}){const n=p.useId(),o=ut(t,e),r=d=>({x:t.scaleX(d.x),y:o(d.y)}),a=e.boundary.map(r);if(a.length<2)return null;const i=e.side==="between"?[...a,...(e.boundaryHigh??[]).map(r).reverse()]:Ul(a,e.side,t);if(e.side==="between"&&!e.boundaryHigh)return null;const l=e.side==="right"?t.plotX1-4:e.side==="left"?t.plotX0+11:a[a.length-1].x,c=(t.plotY0+t.plotY1)/2;return s.jsxs(s.Fragment,{children:[e.hatched&&s.jsx("defs",{children:s.jsx("pattern",{id:n,width:Do,height:Do,patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)",children:s.jsx("line",{x1:0,y1:0,x2:0,y2:Do,stroke:wt(e),strokeWidth:1,strokeOpacity:e.opacity??Nx})})}),s.jsx("polygon",{"data-plot-layer":e.id,"data-plot-layer-kind":"region","data-hatched":e.hatched?"":void 0,points:i.map(d=>`${d.x.toFixed(2)},${d.y.toFixed(2)}`).join(" "),fill:e.hatched?`url(#${n})`:wt(e),fillOpacity:e.hatched?void 0:e.opacity??Ox}),t.labels&&e.label&&s.jsx("text",{x:l,y:c,transform:`rotate(-90 ${l} ${c})`,textAnchor:"middle",fontSize:Fx,letterSpacing:"0.14em",fill:"var(--color-text-muted)",stroke:"var(--color-surface-raised)",...Ut,children:e.label})]})}function ob({layer:e,frame:t}){const n=ut(t,e),o=e.points.map(a=>({x:t.scaleX(a.x),y:n(a.y)}));if(o.length===0)return null;const r=Lx*(e.weight??1);if(e.style==="scatter"){const a=e.radius===void 0?r:Math.abs(t.scaleX(e.radius)-t.scaleX(0));return s.jsx("g",{"data-plot-layer":e.id,"data-plot-layer-kind":"series",fill:wt(e),opacity:Je(e),children:o.map((i,l)=>s.jsx("circle",{cx:i.x,cy:i.y,r:a},l))})}return s.jsx("path",{"data-plot-layer":e.id,"data-plot-layer-kind":"series",d:e.style==="step"?Wx(o):Hx(o),fill:"none",stroke:wt(e),strokeOpacity:Je(e),strokeWidth:r,strokeLinecap:"round",strokeLinejoin:"round",strokeDasharray:e.dashed?"5 3.5":void 0})}function rb({layer:e,frame:t}){const n=ut(t,e),o=e.dashed??!0,r=wt(e),a=e.along==="y",i=a?n(e.value):t.scaleX(e.value),l=!a&&i+3+(e.label?.length??0)*yo>t.plotX1,c=l?i-3:i+3;return s.jsxs(s.Fragment,{children:[s.jsx("line",{"data-plot-layer":e.id,"data-plot-layer-kind":"rule",x1:a?t.plotX0:i,x2:a?t.plotX1:i,y1:a?i:t.plotY0,y2:a?i:t.plotY1,stroke:r,strokeOpacity:Je(e),strokeWidth:1,strokeDasharray:o?"4 3":void 0}),t.labels&&e.label&&s.jsx("text",{"data-rule-label":"",x:a?t.plotX1-4:c,y:a?i-3:t.plotY0+10,textAnchor:a||l?"end":"start",fill:_n(e),fontSize:Yt,children:e.label})]})}function ab({layer:e,frame:t,placed:n}){const o=ut(t,e),r=t.scaleX(e.at.x),a=o(e.at.y),i=e.across??"x",l=wt(e),c=t.labels&&e.label?Bx(n,{anchorX:r,anchorY:a,gap:ln+3,text:e.label,frame:t}):null;return s.jsxs(s.Fragment,{children:[s.jsx("line",{"data-plot-layer":e.id,"data-plot-layer-kind":"annotation",x1:i==="x"?r-ln:r,x2:i==="x"?r+ln:r,y1:i==="x"?a:a-ln,y2:i==="x"?a:a+ln,stroke:l,strokeOpacity:Je(e),strokeWidth:1.75,strokeLinecap:"round"}),c&&e.label&&s.jsx("text",{x:c.x,y:c.y,textAnchor:c.anchor,fontSize:Yt,letterSpacing:"0.05em",fill:_n(e),fillOpacity:Je(e),stroke:"var(--color-surface-raised)",...Ut,children:e.label})]})}function sb({layer:e,frame:t}){const n=ut(t,e),o=t.scaleX(e.at.x),r=n(e.at.y)+(e.offsetPx??0),a=Ix*(e.scale??1),i=wt(e),l=e.shape??"dot",c={"data-plot-layer":e.id,"data-plot-layer-kind":"marker",opacity:Je(e)},d=l==="none"?null:l==="vessel"?s.jsx("g",{...c,children:s.jsx(tx,{state:e.markState??"current",x:o,y:r,r:a*Px,keyline:!0})}):l==="dot"?s.jsx("circle",{...c,cx:o,cy:r,r:a,fill:i,stroke:"var(--color-surface-raised)",strokeWidth:1.5}):l==="ring"?s.jsx("circle",{...c,cx:o,cy:r,r:a,fill:"none",stroke:i,strokeWidth:1.5}):l==="cross"?s.jsx("path",{...c,d:`M${o-a},${r} L${o+a},${r} M${o},${r-a} L${o},${r+a}`,stroke:i,strokeWidth:1.5,strokeLinecap:"round"}):l==="chevron-up"||l==="chevron-down"?s.jsx("polyline",{...c,points:l==="chevron-up"?`${o-a},${r+a*.5} ${o},${r-a*.5} ${o+a},${r+a*.5}`:`${o-a},${r-a*.5} ${o},${r+a*.5} ${o+a},${r-a*.5}`,fill:"none",stroke:i,strokeWidth:1.25,strokeLinecap:"round",strokeLinejoin:"round"}):null,u=(e.label?.length??0)*yo/2+3,f=l==="none"?Math.min(Math.max(o,t.plotX0+u),t.plotX1-u):o+a+3,g=l==="none"?Math.min(Math.max(r+3,t.plotY0+Yt+3),t.plotY1-4):r+3;return s.jsxs(s.Fragment,{children:[d,t.labels&&e.label&&s.jsx("text",{x:f,y:g,textAnchor:l==="none"?"middle":void 0,fontSize:Yt,fill:_n(e),fillOpacity:Je(e),stroke:"var(--color-surface-raised)",...Ut,children:e.label})]})}function ib(e,t){const n=[];for(const o of e.split(" ")){const r=n[n.length-1];r===void 0||r.length+1+o.length>t?n.push(o):n[n.length-1]=`${r} ${o}`}return n}function lb(e,t,n){const o=t.plotX1-t.plotX0-Wt-(n.left?lr:0)-(n.right?lr:0)-Wn;return ib(e,Math.floor(o/Wl))}function Xl(e,t,n,o){const r=e.anchor.startsWith("top"),a=e.anchor.endsWith("right"),i=b=>Wt+(b?lr:0),l=a?t.plotX1-i(o.right):t.plotX0+i(o.left),c=lb(e.text,t,o),d=c.length+(e.caption?1:0),u=r?t.plotY0+Wt+ir+n:t.plotY1-Wt-n-(c.length-1)*lt,f=Math.max(Math.max(...c.map(b=>b.length))*Wl,(e.caption?.length??0)*yo)+2*Wn,g=d*lt+1,m=a?l-f+Wn:l-Wn,v=(r?u:u-(e.caption?lt:0))-ir-1;return{top:r,right:a,x:l,words:c,lines:d,baseY:u,backing:{x:m,y:v,width:f,height:g}}}function cb(e,t,n){const o=new Map,r=new Map,a=[];for(const i of e){if(i.kind!=="caption")continue;const l=o.get(i.anchor)??{row:0,taken:0},{lines:c,backing:d}=Xl(i,t,l.taken,n);r.set(i,l),o.set(i.anchor,{row:l.row+1,taken:l.taken+c*lt+2}),!i.anchor.endsWith("-edge")&&a.push({x0:d.x,x1:d.x+d.width,y0:d.y,y1:d.y+d.height})}return{slots:r,backings:a}}function db({layer:e,frame:t,row:n,taken:o,edges:r}){if(e.anchor==="left-edge"||e.anchor==="right-edge"){const g=e.anchor==="left-edge"?t.plotX0+Wt+n*lt:t.plotX1-Wt-n*lt,m=t.plotY1-34;return s.jsx("text",{"data-plot-layer":e.id,"data-plot-layer-kind":"caption",x:g,y:m,transform:`rotate(-90 ${g} ${m})`,fontSize:Yt,letterSpacing:"0.14em",fill:_n(e),fillOpacity:Je(e),stroke:"var(--color-surface-raised)",...Ut,children:e.text})}const{top:a,right:i,x:l,words:c,baseY:d,backing:u}=Xl(e,t,o,r),f=d-lt;return s.jsxs("g",{"data-plot-layer":e.id,"data-plot-layer-kind":"caption",textAnchor:i?"end":"start",children:[s.jsx("rect",{...u,rx:3,fill:"var(--color-surface-raised)",fillOpacity:.8}),e.caption&&s.jsx("text",{x:l,y:a?d:f,fontSize:Yt,letterSpacing:"0.05em",fill:"var(--color-text-faint)",stroke:"var(--color-surface-raised)",...Ut,children:e.caption}),s.jsx("text",{x:l,y:e.caption&&a?d+lt:d,fontSize:ir,fontWeight:700,fill:_n(e),fillOpacity:Je(e),stroke:"var(--color-surface-raised)",...Ut,children:c.length===1?e.text:c.map((g,m)=>s.jsx("tspan",{x:l,dy:m===0?0:lt,children:m<c.length-1?`${g} `:g},m))})]})}const ys={relief:-1,field:0,region:1,water:1.5,series:2,rule:3,annotation:4,marker:5,caption:6},ub={relief:"background",water:"background",field:"background",region:"background",series:"foreground",rule:"foreground",annotation:"foreground",marker:"foreground",caption:"caption"};function Bo({layers:e,frame:t,pass:n}){const o=e.map((c,d)=>({layer:c,index:d})).sort((c,d)=>ys[c.layer.kind]-ys[d.layer.kind]||(c.layer.z??0)-(d.layer.z??0)||c.index-d.index),r=o.filter(({layer:c})=>ub[c.kind]===n),a={left:e.some(c=>c.kind==="caption"&&c.anchor==="left-edge"||c.kind==="region"&&c.side==="left"&&!!c.label),right:e.some(c=>c.kind==="caption"&&c.anchor==="right-edge"||c.kind==="region"&&c.side==="right"&&!!c.label)},i=cb(o.map(({layer:c})=>c),t,a),l=[...i.backings];return s.jsx(s.Fragment,{children:r.map(({layer:c,index:d})=>{const u=`${c.id}-${d}`;switch(c.kind){case"relief":return s.jsx(tb,{layer:c,frame:t},u);case"water":return s.jsx(Tx,{layer:c,frame:t},u);case"field":return s.jsx(Xx,{layer:c,frame:t},u);case"region":return s.jsx(nb,{layer:c,frame:t},u);case"series":return s.jsx(ob,{layer:c,frame:t},u);case"rule":return s.jsx(rb,{layer:c,frame:t},u);case"annotation":return s.jsx(ab,{layer:c,frame:t,placed:l},u);case"marker":return s.jsx(sb,{layer:c,frame:t},u);case"caption":{const{row:f,taken:g}=i.slots.get(c)??{row:0,taken:0};return s.jsx(db,{layer:c,frame:t,row:f,taken:g,edges:a},u)}default:return null}})})}function hb(e){return e.map(t=>t.description).filter(t=>typeof t=="string"&&t.length>0)}const ws=11,Fn=3,On=4,ks=(e,t)=>e.x0<t.x1&&t.x0<e.x1&&e.y0<t.y1&&t.y0<e.y1;function fb(e,t,n,o,r){let a=0,i=1;const l=n-e,c=o-t,d=[[-l,e-r.x0],[l,r.x1-e],[-c,t-r.y0],[c,r.y1-t]];for(const[u,f]of d){if(u===0&&f<0)return!1;if(u!==0){const g=f/u;u<0?a=Math.max(a,g):i=Math.min(i,g)}}return a<=i}function pb(e,t){for(let n=1;n<e.cx.length;n++){const o=[e.cx[n-1],e.cy[n-1],e.cx[n],e.cy[n]];if(o.every(Number.isFinite)&&fb(o[0],o[1],o[2],o[3],t))return!0}return!1}function gb({labels:e,plot:t,obstacles:n,traces:o}){const r=[],a=new Map;for(const i of e){const l={y0:i.lineY-Fn-ws,y1:i.lineY-Fn},c={y0:i.lineY+Fn,y1:i.lineY+Fn+ws},d={x0:t.x1-On-i.width,x1:t.x1-On},u={x0:t.x0+On,x1:t.x0+On+i.width},f=[{...d,...l,anchor:"end"},{...d,...c,anchor:"end"},{...u,...l,anchor:"start"},{...u,...c,anchor:"start"}];let g=null;for(const m of f){if(!(m.x0>=t.x0&&m.x1<=t.x1&&m.y0>=t.y0&&m.y1<=t.y1)||r.some(b=>ks(m,b)))continue;const x=2*n.filter(b=>ks(m,b)).length+o.filter(b=>pb(b,m)).length;(g===null||x<g.cost)&&(g={spot:m,cost:x})}if(g===null){a.set(i.id,null);continue}r.push(g.spot),a.set(i.id,{x:g.spot.anchor==="end"?g.spot.x1:g.spot.x0,y:g.spot.y1-2,anchor:g.spot.anchor})}return a}function mb(e,t,n,o="linear"){const r=n&&yb(t,n)?0:t;if(n&&o==="log")return je(De(e,r),{decimals:cr(e,r).decimals});if(!n)return je(De(e,r),{decimals:0});const a=vb(e,n)?e:void 0;return je(De(e,r),{decimals:wb(e,r,n,a),...a?{format:a}:{}})}function vb(e,t){const n=t.map(o=>je(De(e,o),{decimals:Un}));return n.some((o,r)=>r>0&&o===n[r-1])}function xb(e,t){const n=new Set(t.map(o=>mb(e,o,t).replace(/^[\d.,\s-]+/,"")));return n.size===1?[...n][0]:void 0}function bb(e,t,n){const o=xb(t,n);if(o===void 0)return e;const r=Yc({magnitude:0,unit:t},{format:t}).symbol,a=` (${r})`;return r!==""&&e.endsWith(a)?`${e.slice(0,-a.length)} (${o})`:e}function yb(e,t){const n=t.length>1?Math.abs(t[1]-t[0]):0;return n>0&&Math.abs(e)<n*1e-6}const Un=3;function Gl(e){return{figure:Number.parseFloat(e.replace(/[^\d.-]/g,"")),unit:e.replace(/[\d.,\s-]/g,"")}}function cr(e,t,n){const o=a=>Gl(je(De(e,t),{decimals:a,...n?{format:n}:{}})),r=o(Un);for(let a=0;a<Un;a++)if(o(a).figure===r.figure)return{decimals:a,unit:r.unit};return{decimals:Un,unit:r.unit}}function wb(e,t,n,o){const r=cr(e,t,o);let a=r.decimals;for(const i of n){const l=cr(e,i,o);l.unit===r.unit&&(a=Math.max(a,l.decimals))}return a}function xw(e){const t=Gl(je(e,{decimals:3})),n=Math.abs(t.figure),o=Number.isFinite(n)&&n>0?Math.max(0,2-Math.floor(Math.log10(n))):0;return je(e,{decimals:o})}function Ho(e,t,n){for(let o=n;o<6;o++){const r=e.map(a=>(a/t).toFixed(o));if(r.every((a,i)=>i===0||a!==r[i-1]))return o}return 6}const kb=4,Nn=2,$b=2.5;function _b(e,t){if(e.length===0)return!1;const n=e[e.length-1]-t;return n===0?!0:e.length===1?!1:Math.sign(e[0]-t)!==Math.sign(n)}function jb(e,t){return e==="marker"?{line:"var(--color-text-primary)",label:"var(--color-text-primary)"}:t?e==="limit"?{line:"var(--color-warn-mark)",label:"var(--color-warn-text)"}:{line:"var(--color-go-mark)",label:"var(--color-go-text)"}:{line:"var(--color-text-faint)",label:"var(--color-text-faint)"}}const Sb=(e,t)=>Il(e-t[0],t[1]-t[0]),bw=(e,t)=>Il((e-t[0])*1e3,(t[1]-t[0])*1e3),Wo={top:10,bottom:28,left:50};function Yl(e,t,n){const o=(a,i,l)=>Math.max(a,Math.min(l,i)),r=o(30,Math.round(e*.18),Wo.left);return{top:Wo.top,right:n?r:o(14,Math.round(e*.07),20),bottom:t<150?20:Wo.bottom,left:r}}const $s=e=>e.length*6.5+6,Mb=4,Eb=.4,Ab=26,xt=14,Rb=3,Tb=6,Cb=160,Ue=16,Dn=4,Lb=6,dn=(e,t)=>Math.min(e.length*6+8,t);function Ib(e,t){const n=[];let o=0,r=0;for(const a of e)r>0&&r+a>t&&(o+=1,r=0),n.push({row:o,x:r}),r+=a+Lb;return{rows:e.length===0?0:o+1,positions:n}}const _s=4,Pb=.03;function Uo(e,t){const n=Math.max(0,Math.floor(t/6));if(e.length<=n)return e;const o=e.lastIndexOf(" (");if(o>0&&e.length-o+4<=n){const r=n-(e.length-o)-3;return`${e.slice(0,r)}...${e.slice(o)}`}return n<4?"":`${e.slice(0,n-3)}...`}function js(e,t){const n=e.split(/(?=M)/).filter(r=>r.length>0),o=[];for(const r of n){const a=[...r.matchAll(/[ML](-?[\d.]+),(-?[\d.]+)/g)];if(a.length<2)continue;const i=a[0],l=a[a.length-1];o.push(`${r.trim()} L${l[1]},${t} L${i[1]},${t} Z`)}return o.length>0?o.join(" "):null}function Fb(e,t,n,o,r=1){const a=[],i=Ab*Math.max(.5,Math.min(2,r));for(let l=e+i/2;l<t;l+=i)for(let c=n+i/2;c<o;c+=i)a.push({key:`sg-${Math.round(l)}-${Math.round(c)}`,x:l,y:c});return a}const Ob=120,Nb=90,Db=70,zb=35,Bb=.02,Hb=.6,Wb=2,Ub=12,Ss=8,Xb=2,vt=14,ao=6,so=12,Gb=16,Yb=12,qb=200,Ms=10,Vb=.2,Es=.6,As="5 3",Kb=.15,Zb=.25,Qb=.45,Jb="the value is inside the shaded region";function it(e,t){for(const n of t)e.push(n)}function e1(e){const t=[...e.data.y];(e.type??"line")==="band"&&e.data.y2&&it(t,e.data.y2);for(const n of e.data.reckoned??[])n.bandLo&&n.bandHi&&(it(t,n.bandLo),it(t,n.bandHi));e.data.spread&&(it(t,e.data.spread.lo),it(t,e.data.spread.hi));for(const n of e.data.bridges??[])it(t,n.v),n.swing&&t.push(n.swing.lo,n.swing.hi),n.bandLo&&n.bandHi&&(it(t,n.bandLo),it(t,n.bandHi));return t.filter(Number.isFinite)}const t1=1e-5,n1=1e-9;function o1({series:e,thresholds:t,yTickFormat:n}){const o=a=>a*ao,r=[];for(const a of e)r.push(o(a.label.length)+8);for(const a of t){if(a.kind==="marker"&&!a.label)continue;const i=a.label??n(a.value);r.push(o(i.length)+so+8)}return Math.max(0,...r)+Ub}function r1({width:e,height:t,hasSecondary:n,series:o,thresholds:r}){const a=r.filter(u=>u.label);if(o.length===0||a.length===0)return!1;const i=Math.max(...o.map(u=>u.label.length*6+8)),l=Math.max(...a.map(u=>(u.label?.length??0)*ao+so)),c=Yl(e,t,n),d=e-c.left-c.right-xt-Gb;return i+l+Yb>d}function yw({series:e,xDomain:t,yDomainPrimary:n,yDomainSecondary:o,yTickValues:r,yGutter:a,xTickFormat:i=Sb,yTickFormat:l=a1,yScalePrimary:c="linear",yScaleSecondary:d="linear",thresholds:u,legend:f="overlay",hideXAxis:g=!1,density:m="chart",spatial:v=!1,gridScale:x=1,layers:b,"aria-label":j,crosshair:$=!1,xKind:M="time",xReadFormat:E,xAxisLabel:A,yAxisLabel:R,ySecondaryAxisLabel:P,yTickUnit:y,card:O,cardForms:G=1,plotNotice:N,width:L,height:I}){const Y=p.useId(),te=pv(),fe=m==="compact",Z=fe?"none":f,pe=v,re=pe||fe,we=$&&!re&&e.some(h=>h.data.x.length>0),[q,le]=p.useState(null),[_e,be]=p.useState(!1),[_,U]=p.useState(""),[ee,ge]=p.useState(null),[ae,Ye]=p.useState(null),ze=ae?.w===L&&ae.h===I?ae.form:0,[Me,He]=p.useState(null),Pe=O!=null,V=Me?.form===ze?Me:null;p.useLayoutEffect(()=>{if(!ee){He(null);return}const h=()=>He(S=>{const F={w:ee.offsetWidth,h:ee.offsetHeight,form:ze};return S?.w===F.w&&S?.h===F.h&&S?.form===F.form?S:F});h();const k=new ResizeObserver(h);return k.observe(ee),()=>k.disconnect()},[ee,ze]);const oe=L,ce=I,qe=e.filter(h=>h.axis==="primary"&&h.data.x.length>0),Ve=e.filter(h=>h.axis==="secondary"&&h.data.x.length>0),Ee=Ve.length>0,Vt=Z!=="none"&&e.length>0||(u??[]).some(h=>h.label),$t=o1({series:e,thresholds:u??[],yTickFormat:l}),et=Pe&&V!==null&&V.w+Ss<=Math.max(112,Math.ceil($t)),Ae=re||!Vt?{placement:"overlay"}:Rv({width:oe,height:ce,contentWidth:$t,legendHeight:Z==="none"?0:e.length*Ue+6,cardHeight:et&&V!==null?V.h:0}),Ke=Ae.placement==="overlay"&&!re&&Z!=="none"&&ce>=qb&&r1({width:oe,height:ce,hasSecondary:Ee,series:e,thresholds:u??[]})?{placement:"below"}:Ae,X=Z!=="none"&&(Ke.placement==="below"||Ke.placement==="beside"&&Ke.legendBelow),ke=X?Ib(e.map(h=>dn(h.label,oe-2*Dn)),oe-2*Dn):{rows:0,positions:[]},me=ke.rows===0?0:ke.rows*Ue+4,Be=oe>=Cb,tt=!re&&!g&&!!A,nt=!re&&Be&&!!R,ot=!re&&Be&&Ee&&!!P,ht=pe?0:1,ye=re?{top:ht,right:ht,bottom:ht,left:ht}:Yl(oe,ce,Ee),ve={...ye,bottom:ye.bottom+(tt?xt:0)+me},K=ve.top,Q=ce-ve.bottom,Ze=Q-K,En=p.useMemo(()=>{const h={primary:[],secondary:[]};for(const k of b??[]){const S=zx(k);it(h[S.axis],S.ys)}return h},[b]),Ct=p.useMemo(()=>Rs(qe,n,c,En.primary),[qe,n,c,En]),Lt=p.useMemo(()=>Rs(Ve,o,d,En.secondary),[Ve,o,d,En]),Te=c==="log"?cs(Ct[0],Ct[1],Q,K):Fo(Ct[0],Ct[1],Q,K),Ce=d==="log"?cs(Lt[0],Lt[1],Q,K):Fo(Lt[0],Lt[1],Q,K),Ur=Math.max(2,Math.min(7,Math.round(Ze/zb))),wo=(h,k,S,F,z=!1)=>{const W=Math.min(h,k),D=Math.max(h,k),T=(D-W)*1e-6||1e-6,ne=at=>at>=W-T&&at<=D+T,se=at=>F==="log"?Jv(W,D,at):sr(W,D,at),$e=z?Math.max(2,Math.ceil(S*Hb)):2,rt=z?S+1:S;let nn;for(let at=S;at<=64;at*=2){const st=se(at).filter(ne);if(st.length<2)continue;if(st.length<$e){nn??=st;continue}if(st.length<=rt)return st;if(z){const ia=Math.ceil((st.length-1)/S);return st.filter((la,mc)=>mc%ia===0)}const pc=(st.length-1)/(S-1),gc=Array.from({length:S},(ia,la)=>st[Math.round(la*pc)]);return Array.from(new Set(gc))}return nn??[W,D]},Kt=r?[...r]:wo(Ct[0],Ct[1],Ur,c==="log"?"log":"linear",c!=="log"),An=Ee?wo(Lt[0],Lt[1],Ur,d==="log"?"log":"linear",d!=="log"):[],Xr=(h,k)=>h.length===0?k:Math.max(k,Math.min(Math.round(oe*Eb),Math.max(...h.map(S=>$s(l(S,h))))+Mb)),Rn=nt?y&&c!=="log"?bb(R,y,Kt):R:"",Gr=Rn.length<=Rb,Yr=Gr?Math.max(xt,Rn.length*Tb+4):xt,ko=re?ve:{left:Math.max(Xr(Kt,ve.left)+(nt?Yr:0),a??0),right:(Ee?Xr(An,ve.right):ve.right)+(ot?xt:0)},J=ko.left,$o=Ke.placement==="beside"?Ke.columnWidth:0,xe=oe-ko.right-$o,Le=xe-J,qr=oe-$o-xt/2,_t=Le>=Ob&&Ze>=Nb,de=$o>0?{x0:xe+(Ee?ko.right:0)+Ss,y0:K,x1:oe-Xb,y1:Q}:void 0,Vr=Z==="none"||de||X?[]:e.map((h,k)=>({x0:J+3,y0:K+6+k*Ue,x1:J+3+dn(h.label,Le-6),y1:K+6+k*Ue+13})),ie=Fo(t[0],t[1],J,xe),Kl=Math.max(2,Math.min(8,Math.round(Le/Db))),Zt=wo(t[0],t[1],Kl,"linear"),Zl=p.useMemo(()=>{const h=[],k=Zt.length-1;if(k<0)return h;const S=$s,F=6,z=D=>{const T=Zt[D],ne=i(T,t,Zt),se=ie(T),$e=S(ne),rt=D===0?"start":D===k?"end":"middle",nn=rt==="start"?se:rt==="end"?se-$e:se-$e/2;return{x:se,text:ne,anchor:rt,leftEdge:nn,rightEdge:nn+$e}},W=z(0);if(h.push({x:W.x,text:W.text,anchor:W.anchor}),k>=1){const D=z(k);if(D.leftEdge>=W.rightEdge+F){let T=W.rightEdge;for(let ne=1;ne<k;ne++){const se=z(ne);se.leftEdge>=T+F&&se.rightEdge<=D.leftEdge-F&&(h.push({x:se.x,text:se.text,anchor:se.anchor}),T=se.rightEdge)}h.push({x:D.x,text:D.text,anchor:D.anchor})}}return h},[Zt,t,ie,i]),Kr=(h,k,S)=>{const F=new Set,z=h.length;if(z===0||(F.add(0),z===1))return F;const W=16,D=k(h[0]),T=k(h[z-1]);if(Math.abs(T-D)<W)return F;if(!S){const se=Math.abs(k(h[1])-D),$e=Math.max(1,Math.ceil(W/Math.max(se,1e-6)));for(let rt=$e;rt<z;rt+=$e)F.add(rt);return F}let ne=D;for(let se=1;se<z-1;se++){const $e=k(h[se]);Math.abs($e-ne)>=W&&Math.abs(T-$e)>=W&&(F.add(se),ne=$e)}return F.add(z-1),F},Ql=Kr(Kt,Te,c==="log"),Jl=Kr(An,Ce,d==="log"),ft=p.useMemo(()=>e.filter(h=>h.data.x.length>0).map(h=>{const k=h.axis==="primary"?Te:Ce,S=h.type??"line";if(S==="band")return h.data.y2?{id:h.id,kind:"band",color:h.color,opacity:h.fillOpacity??Vb,d:$n(h.data.x,h.data.y,h.data.y2,ie,k,h.data.breaks)}:{id:h.id,kind:"noop"};if(S==="scatter"){const T=h.data.x.flatMap((ne,se)=>{const $e=h.data.y[se];return Number.isFinite(ne)&&Number.isFinite($e)?[{cx:ie(ne),cy:k($e)}]:[]});return{id:h.id,kind:"scatter",color:h.color,points:T}}const F=S==="step"?qv:ls,z=(h.data.bridges??[]).filter(T=>T.swing!==void 0&&T.to>=1&&T.to<h.data.x.length),W=(h.data.bridges??[]).filter(T=>T.swing===void 0&&Yv(h.data.x,h.data.y,T,ie,k)),D=[...new Set([...h.data.breaks??[],...W.map(T=>T.to),...z.map(T=>T.to)])].sort((T,ne)=>T-ne);return{id:h.id,kind:"stroked",color:h.color,dashed:h.dashed??!1,uncertainty:[...h.data.spread?[{d:$n(h.data.x,[...h.data.spread.lo],[...h.data.spread.hi],ie,k),kind:"spread"}].filter(T=>T.d!==""):[],...Kv(h.data.x,h.data.reckoned??[],ie,k),...Zv(h.data.bridges??[],ie,k),...Qv(h.data.x,z,ie,k)],segments:Vv(h.data.x,h.data.y,ie,k,F,D,h.data.spans,h.data.reckoned),modelled:W.map(T=>({basis:T.basis,d:ls([h.data.x[T.to-1],...T.t,h.data.x[T.to]],[h.data.y[T.to-1],...T.v,h.data.y[T.to]],ie,k)})),tail:h.data.x.length>0&&(h.data.reckoned??[]).some(T=>T.to>=h.data.x.length-1)?{cx:ie(h.data.x[h.data.x.length-1]),cy:k(h.data.y[h.data.y.length-1])}:null,observed:[...new Set([...W,...z].flatMap(T=>[T.to-1,T.to]))].filter(T=>Number.isFinite(h.data.y[T])).map(T=>({cx:ie(h.data.x[T]),cy:k(h.data.y[T])}))}}),[e,ie,Te,Ce]),jt=p.useMemo(()=>u?u.map(h=>{const k=h.axis??"primary",S=e.filter(z=>z.axis===k&&z.type!=="band"&&!z.dashed),F=h.kind==="limit"?S.some(z=>{const W=z.data.y.filter(T=>Number.isFinite(T));return(h.judgedBy==="any"?W:W.slice(-1)).some(T=>Ll(T,h.value,h.bad))}):h.kind==="target"&&S.some(z=>_b(z.data.y,h.value));return{id:h.id,label:h.label,spokenLabel:h.spokenLabel,value:h.value,kind:h.kind,passed:F,currency:io(h.reading,{drawsReckoning:!0}),tone:jb(h.kind,F),dashed:h.kind!=="marker",y:k==="primary"?Te(h.value):Ce(h.value)}}):[],[u,e,Te,Ce]),Qt=p.useMemo(()=>{const h=(k,S,F)=>Math.max(k,Math.min(F,S));return(u??[]).flatMap(k=>{if(k.kind!=="limit"||!Number.isFinite(k.value))return[];const S=k.axis??"primary",F=S==="primary"?Te:Ce,z=F(k.value),W=k.bad==="above"?-1:1,D=k.label||`the limit at ${l(k.value)}`;return e.filter(T=>T.axis===S&&T.data.x.length>0&&(T.type??"line")!=="band"&&!T.dashed).flatMap(T=>Xv({y:T.data.y,cx:T.data.x.map(ie),cy:T.data.y.map(F),limit:k.value,limitY:z,bad:k.bad,breaks:T.data.breaks,step:T.type==="step"||T.type==="scatter",minGapPx:vt}).slice(_t?0:-1).map(ne=>{const se=l(T.data.y[ne.index]),$e=i(T.data.x[ne.index],t);return{key:`${k.id}-${T.id}-${ne.index}`,color:T.color,x:h(J+vt/2+1,ne.x-Ms*(ne.entered?1:-1),xe-vt/2-1),y:h(K+vt/2+1,ne.y+W*Ms,Q-vt/2-1),text:ne.entered?ne.spells>1?`${T.label} went past ${D} ${ne.spells} times from ${$e}, first reading ${se}`:`${T.label} went past ${D} at ${$e}, reading ${se}`:`${T.label} was already past ${D} when this window began at ${$e}, reading ${se}`}}))})},[u,e,ie,Te,Ce,i,l,t,J,xe,K,Q,_t]),Re=(()=>{if(!Pe||V===null||re)return;if(de&&et){const z={x0:de.x0,y0:Q-V.h,x1:de.x0+V.w,y1:Q},W=K+(Z==="none"||X?0:e.length*Ue+6);return z.x1<=de.x1&&z.y0>=W?z:void 0}const h=vt/2,k=[...e.filter(z=>(z.type??"line")!=="band").flatMap(z=>{const W=z.axis==="primary"?Te:Ce,D=z.data.x.map(ie),T=z.data.y.map(W);return z.type==="scatter"?D.map((ne,se)=>({cx:[ne],cy:[T[se]]})):[{cx:D,cy:T}]}),...jt.map(z=>({cx:[J,xe],cy:[z.y,z.y]}))],S=[...Qt.map(z=>({x0:z.x-h,y0:z.y-h,x1:z.x+h,y1:z.y+h})),...Z==="none"||de||X?[]:e.map((z,W)=>({x0:J+3,y0:K+6+W*16,x1:J+3+Math.min(z.label.length*6+8,Le-6),y1:K+6+W*16+13}))],F=Fv({plot:{x0:J,y0:K,x1:xe,y1:Q},card:{width:V.w,height:V.h},traces:k,obstacles:S});return F?{x0:F.x,y0:F.y,x1:F.x+V.w,y1:F.y+V.h}:void 0})(),It=p.useMemo(()=>{if(!_t)return new Map;const h=vt/2;return gb({labels:jt.filter(k=>k.label).map(k=>({id:k.id,width:(k.label?.length??0)*ao+(k.currency.held?so:0),lineY:k.y})),plot:de??{x0:J,y0:K,x1:xe,y1:Q},obstacles:[...Re?[Re]:[],...Qt.map(k=>({x0:k.x-h,y0:k.y-h,x1:k.x+h,y1:k.y+h})),...Z==="none"||X?[]:e.map((k,S)=>({x0:de?de.x0:J+3,y0:K+6+S*Ue,x1:(de?de.x0:J+3)+dn(k.label,de?de.x1-de.x0:Le-6),y1:K+6+S*Ue+13}))],traces:(de?[]:e).filter(k=>(k.type??"line")!=="band").map(k=>({cx:k.data.x.map(ie),cy:k.data.y.map(k.axis==="primary"?Te:Ce)}))})},[_t,Re,de,jt,Qt,Z,X,e,ie,Te,Ce,J,xe,K,Q,Le]),ec=(()=>{const h=K+6;if(Z==="none"||X||e.length===0)return h;const k=de?de.x0:J+3,S=k+Math.max(...e.map(W=>dn(W.label,de?de.x1-de.x0:Le-6))),F=jt.flatMap(W=>{const D=It.get(W.id);if(!W.label||!D)return[];const T=W.label.length*ao+(W.currency.held?so:0),ne=D.anchor==="end"?D.x-T:D.x;return[{x0:ne,y0:D.y-9,x1:ne+T,y1:D.y+2}]});Re&&F.push(Re);const z=e.length*Ue-3;for(let W=h;W+z<=Q;W+=Ue){const D={x0:k,y0:W,x1:S,y1:W+z};if(!F.some(T=>D.x0<T.x1&&T.x0<D.x1&&D.y0<T.y1&&T.y0<D.y1))return W}return h})(),tc=e.flatMap(h=>{const k=ft.find(D=>D.id===h.id),S=[...k?.kind==="stroked"?k.modelled.map(D=>D.basis):[],...(h.data.bridges??[]).filter(D=>D.swing!==void 0).map(D=>D.basis)],F=h.data.reckoned??[];if(F.length===0&&S.length===0)return[];const W=[...new Set([...F.map(D=>D.basis),...S])].map(D=>`${h.label}: part of this trace is reckoned, ${Cv(D)}, not measured`);return(F.some(D=>D.bandLo&&D.bandHi)||(h.data.bridges??[]).some(D=>D.bandLo&&D.bandHi||D.swing))&&W.push(`${h.label}: ${Jb}`),W}),nc=jt.flatMap(h=>{const k=h.spokenLabel??h.label??h.id,S=[];return h.passed&&h.kind==="limit"&&S.push(`${k}: limit passed`),h.passed&&h.kind==="target"&&S.push(`${k}: target reached`),h.currency.held&&S.push(Wi(k,h.currency.caption)),h.label&&!It.get(h.id)&&S.length===0&&S.push(h.spokenLabel??h.label),S}),_o=[...tc,...nc],oc=[j??"Telemetry line chart",...hb(b??[]),..._o].join("; "),jo=p.useMemo(()=>e.filter(h=>h.data.x.length>0).map(h=>M==="value"?Bv(h):h),[e,M]),So=p.useMemo(()=>we?Wv(jo):[],[we,jo]),Jt=Math.min(t[0],t[1]),en=Math.max(t[0],t[1]),rc=M==="value"?(en-Jt)*Pb:void 0;function Zr(h){const k=jo.map(S=>{const F=Hv(S,h,rc),z=S.format??l,W=S.axis==="primary"?Te:Ce,D=(S.type??"line")==="band";return F===null?{id:S.id,label:S.label,color:S.color,value:null}:{id:S.id,label:S.label,color:S.color,value:D&&F.y2!==void 0?`${z(F.y)} to ${z(F.y2)}`:z(F.y),currency:F.currency==="measured"?void 0:F.currency,modelled:F.currency==="modelled",y:D?void 0:W(F.y)}});if(_t)for(const S of jt)S.kind!=="marker"&&k.push({id:`threshold-${S.id}`,label:S.kind,color:S.tone.label,value:S.label??l(S.value),detail:!0,currency:S.currency.held?S.currency.mark==="modelled"?"modelled":"held":void 0,modelled:S.currency.held&&S.currency.mark==="modelled"});return{heading:(E??i)(h,t),rows:k}}function Qr(h){const{heading:k,rows:S}=Zr(h);return[k,...S.map(F=>`${F.label} ${F.value??"no sample"}${F.currency?`, ${F.currency}`:""}`)].join("; ")}const Jr=e.filter(h=>(h.type??"line")!=="band").map(h=>({cx:h.data.x.map(ie),cy:h.data.y.map(h.axis==="primary"?Te:Ce)})),ea=Re?[...Jr,Ov(Re)]:Jr,ta=Pe&&!re&&V!==null&&V.w>0&&V.h>0&&!Re&&ze<G-1;p.useLayoutEffect(()=>{ta&&Ye({w:L,h:I,form:ze+1})},[ta,L,I,ze]);const ac=h=>{let k=h,S=Number.POSITIVE_INFINITY;for(const F of So)F<Jt||F>en||Math.abs(F-h)<S&&(S=Math.abs(F-h),k=F);return k},St=we&&q!==null&&q.at>=Jt&&q.at<=en?ac(q.at):null,Pt=St===null?null:Zr(St),tn=Pt!==null&&St!==null?wv({x:ie(St),plot:{x0:J,y0:K,x1:xe,y1:Q},heading:Pt.heading,rows:Pt.rows,avoid:Vr,traces:ea}):void 0,sc=Re!==void 0&&tn!==void 0&&tn.x0<Re.x1&&tn.x1>Re.x0&&tn.y0<Re.y1&&tn.y1>Re.y0;function ic(h){const k=h.currentTarget.getBoundingClientRect(),S=h.clientX-k.left;return S<J||S>xe?null:t[0]+(S-J)/(xe-J)*(t[1]-t[0])}function lc(h){const k=ic(h);if(k===null){le(S=>S?.source==="pointer"?null:S);return}le({at:k,source:"pointer"})}function cc(h){const k=So.filter(W=>W>=Jt&&W<=en),S={ArrowLeft:h.shiftKey?-10:-1,ArrowRight:h.shiftKey?10:1,Home:-k.length,End:k.length};if(h.key==="Escape"){if(q===null)return;h.preventDefault(),le(null),U("");return}const F=S[h.key];if(F===void 0)return;h.preventDefault();const z=is(k,St,F);z!==null&&(le({at:z,source:"keys"}),U(Qr(z)))}function dc(h){try{be(h.currentTarget.matches(":focus-visible"))}catch{be(!0)}if(q!==null)return;const k=is(So.filter(S=>S>=Jt&&S<=en),null,0);k!==null&&(le({at:k,source:"keys"}),U(Qr(k)))}function uc(){be(!1),le(h=>h?.source==="keys"?null:h),U("")}const hc=we?{tabIndex:0,onPointerMove:lc,onPointerLeave:()=>le(h=>h?.source==="pointer"?null:h),onKeyDown:cc,onFocus:dc,onBlur:uc}:{},Tn={scaleX:ie,scaleYPrimary:Te,scaleYSecondary:Ce,plotX0:J,plotX1:xe,plotY0:K,plotY1:Q,uid:Y,labels:_t},fc=pe&&b?Ux(b,Tn):()=>!1,Mo=`plot-layer-clip-${Y}`,na=`plot-trace-clip-${Y}`,oa=te&&!pe?Dv(te,ie,t,xe):[];if(Le<=0||Ze<=0)return s.jsx("svg",{width:Math.max(0,oe),height:Math.max(0,ce),role:"img","aria-label":"Chart too small to render",style:{display:"block"},children:s.jsx("title",{children:"Chart too small to render"})});const ra=s.jsxs("svg",{width:oe,height:ce,role:Qt.length>0||oa.length>0||we?"group":"img","aria-label":oc,"aria-describedby":we?`${Y}-crosshair-hint`:void 0,...hc,style:{fontFamily:"var(--font-family-mono)",overflow:"visible",display:"block",...we?{touchAction:"pan-y",outline:_e?"2px solid var(--color-focus)":"none",outlineOffset:2}:{}},children:[s.jsxs("defs",{children:[s.jsx("clipPath",{id:Mo,children:s.jsx("rect",{x:J,y:K,width:Le,height:Ze})}),s.jsx("clipPath",{id:na,children:s.jsx("rect",{x:J-Nn,y:K-Nn,width:Le+2*Nn,height:Ze+2*Nn})})]}),_o.length>0&&s.jsx("title",{children:_o.join("; ")}),s.jsx("rect",{"data-plot-area":"",x:J,y:K,width:Le,height:Ze,fill:"var(--color-surface-panel)"}),b&&b.length>0&&s.jsx("g",{clipPath:`url(#${Mo})`,children:s.jsx(Bo,{layers:b,frame:Tn,pass:"background"})}),!re&&Kt.map((h,k)=>{const S=Te(h);return s.jsxs(Cn.Fragment,{children:[s.jsx("line",{x1:J,y1:S,x2:xe,y2:S,stroke:"var(--color-border-subtle)",strokeWidth:1}),Ql.has(k)&&s.jsx("text",{x:J-4,y:S,textAnchor:"end",dominantBaseline:"middle",fill:"var(--color-text-faint)",fontSize:11,children:l(h,Kt)})]},`py-${k}`)}),!re&&An.map((h,k)=>Jl.has(k)?s.jsx("text",{x:xe+4,y:Ce(h),textAnchor:"start",dominantBaseline:"middle",fill:"var(--color-text-faint)",fontSize:11,children:l(h,An)},`sy-${k}`):null),!g&&!re&&Zt.map((h,k)=>s.jsx("line",{x1:ie(h),y1:K,x2:ie(h),y2:Q,stroke:"var(--color-border-subtle)",strokeWidth:1},`xg-${k}`)),!g&&!re&&Zl.map((h,k)=>s.jsx("text",{x:h.x,y:Q+14,textAnchor:h.anchor,fill:"var(--color-text-faint)",fontSize:11,children:h.text},`xl-${k}`)),tt&&s.jsx("text",{x:(J+xe)/2,y:ce-me-5,textAnchor:"middle",fill:"var(--color-text-muted)",fontSize:10,"data-axis-title":"x",children:Uo(A,Le)}),nt&&(Gr?s.jsx("text",{x:Yr/2,y:K+6,textAnchor:"middle",dominantBaseline:"central",fill:"var(--color-text-muted)",fontSize:10,"data-axis-title":"y",children:Rn}):s.jsx("text",{x:xt/2,y:(K+Q)/2,transform:`rotate(-90 ${xt/2} ${(K+Q)/2})`,textAnchor:"middle",dominantBaseline:"central",fill:"var(--color-text-muted)",fontSize:10,"data-axis-title":"y",children:Uo(Rn,Ze)})),ot&&s.jsx("text",{x:qr,y:(K+Q)/2,transform:`rotate(90 ${qr} ${(K+Q)/2})`,textAnchor:"middle",dominantBaseline:"central",fill:"var(--color-text-muted)",fontSize:10,"data-axis-title":"y2",children:Uo(P,Ze)}),pe&&Fb(J,xe,K,Q,x).filter(h=>!fc(h.x,h.y)).map(h=>s.jsx("circle",{cx:h.x,cy:h.y,r:1,fill:"var(--color-text-faint)",opacity:.35},h.key)),!re&&s.jsxs(s.Fragment,{children:[s.jsx("line",{x1:J,y1:K,x2:J,y2:Q,stroke:"var(--color-border-strong)",strokeWidth:1}),s.jsx("line",{x1:J,y1:Q,x2:xe,y2:Q,stroke:"var(--color-border-strong)",strokeWidth:1}),Ee&&s.jsx("line",{x1:xe,y1:K,x2:xe,y2:Q,stroke:"var(--color-border-strong)",strokeWidth:1})]}),s.jsxs("g",{clipPath:`url(#${na})`,children:[ft.filter(h=>h.kind==="band").map(h=>s.jsx("path",{d:h.d,fill:h.color,fillOpacity:h.opacity,stroke:"none"},h.id)),ft.filter(h=>h.kind==="stroked").flatMap(h=>h.uncertainty.map((k,S)=>s.jsx("path",{d:k.d,"data-band-kind":k.kind,fill:h.color,fillOpacity:k.kind==="spread"?Zb:Kb,stroke:k.kind==="bound"?h.color:"none",strokeOpacity:k.kind==="bound"?Qb:void 0,strokeWidth:k.kind==="bound"?1:void 0},`${h.id}-band-${S}`))),ft.filter(h=>h.kind==="stroked").flatMap(h=>h.segments.map((k,S)=>s.jsxs(Cn.Fragment,{children:[fe&&k.basis===void 0&&js(k.d,Q)&&s.jsx("path",{d:js(k.d,Q)??void 0,fill:h.color,fillOpacity:.12,stroke:"none"}),s.jsx("path",{d:k.d,"data-stream-status":k.status,"data-reckoning-basis":k.basis,stroke:h.color,strokeWidth:1.5,fill:"none",strokeLinejoin:"round",strokeLinecap:"round",strokeOpacity:k.basis!==void 0?Es:void 0,strokeDasharray:k.basis!==void 0?As:h.dashed?"4 3":void 0})]},`${h.id}-${S}`))),ft.filter(h=>h.kind==="stroked").flatMap(h=>h.modelled.map((k,S)=>s.jsx("path",{d:k.d,"data-reckoning-basis":k.basis,stroke:h.color,strokeWidth:1.5,fill:"none",strokeLinejoin:"round",strokeLinecap:"round",strokeOpacity:Es,strokeDasharray:As},`${h.id}-modelled-${S}`))),ft.map(h=>h.kind==="stroked"&&h.tail!==null?s.jsx(Tl,{kind:"modelled",x:h.tail.cx,y:h.tail.cy},`${h.id}-tail`):null),ft.filter(h=>h.kind==="stroked").flatMap(h=>h.observed.map((k,S)=>s.jsx("circle",{cx:k.cx,cy:k.cy,r:$b,fill:h.color,"data-observed-sample":""},`${h.id}-observed-${S}`))),ft.filter(h=>h.kind==="scatter").flatMap(h=>h.points.map((k,S)=>s.jsx("circle",{cx:k.cx,cy:k.cy,r:Wb,fill:h.color},`${h.id}-${S}`)))]}),e.map(h=>{if(!h.headMark)return null;const k=h.axis==="primary"?Te:Ce;let S=h.data.x.length-1;for(;S>=0&&!(Number.isFinite(h.data.x[S])&&Number.isFinite(h.data.y[S]));)S-=1;return S<0?null:s.jsx("circle",{cx:ie(h.data.x[S]),cy:k(h.data.y[S]),r:kb,fill:h.headMark==="dot"?h.color:"var(--color-surface-panel)",stroke:h.color,strokeWidth:h.headMark==="dot"?0:1.5,"data-head-mark":h.headMark},`${h.id}-head`)}),b&&b.length>0&&s.jsx("g",{clipPath:`url(#${Mo})`,children:s.jsx(Bo,{layers:b,frame:Tn,pass:"foreground"})}),jt.map(h=>s.jsxs(Cn.Fragment,{children:[s.jsx("line",{x1:J,y1:h.y,x2:fe&&h.kind==="marker"?J+24:xe,y2:h.y,stroke:h.tone.line,strokeWidth:1,strokeDasharray:h.dashed?"4 3":void 0,"data-threshold-kind":h.kind,"data-threshold-passed":h.passed||void 0}),fe&&h.kind==="marker"&&h.label&&s.jsx("text",{x:J+28,y:h.y+3.5,fill:h.tone.label,fontSize:10,children:h.label}),!(fe&&h.kind==="marker")&&h.label&&It.get(h.id)&&s.jsxs("text",{x:It.get(h.id)?.x,y:It.get(h.id)?.y,textAnchor:It.get(h.id)?.anchor,fill:h.tone.label,fontSize:10,children:[h.label,h.currency.held&&s.jsx(Qo,{size:10,kind:h.currency.mark??"held"})]})]},h.id)),s.jsx(Lv,{clusters:oa,plotY0:K,plotY1:Q}),Qt.map(h=>s.jsx(Uv,{x:h.x,y:h.y,size:vt,color:h.color,text:h.text},h.key)),Z!=="none"&&e.map((h,k)=>{const S=X?ke.positions[k]:void 0,F=S?ce-me+2+S.row*Ue:ec+k*Ue;if(!X&&F+13>Q)return null;const z=S?Dn+S.x:de?de.x0:J+3,W=X?oe-2*Dn:de?de.x1-de.x0:Le-6,D=dn(h.label,W),T=Math.max(1,Math.floor((D-8)/6)),ne=h.label.length>T?`${h.label.slice(0,Math.max(1,T-1))}...`:h.label;return s.jsxs(Cn.Fragment,{children:[s.jsx("rect",{x:z,y:F,width:D,height:13,rx:2,fill:"color-mix(in srgb, var(--color-scrim) 55%, transparent)"}),s.jsx("text",{x:z+3,y:F+10,fill:h.color,fontSize:10,children:ne})]},h.id)}),b&&b.length>0&&_t&&s.jsx(Bo,{layers:b,frame:Tn,pass:"caption"}),Pt!==null&&St!==null&&s.jsx(kv,{x:ie(St),plot:{x0:J,y0:K,x1:xe,y1:Q},heading:Pt.heading,rows:Pt.rows,avoid:Vr,traces:ea})]}),aa=Pe?s.jsx("div",{ref:ge,"data-plot-card":"",style:{position:"absolute",left:Re?.x0??0,top:Re?.y0??0,visibility:Re&&!sc?"visible":"hidden",pointerEvents:"none",width:"max-content",padding:"var(--gap-line) var(--gap-related)",background:"var(--color-surface-panel)",border:"var(--border-width-hairline) solid var(--color-border-strong)",borderRadius:3},children:typeof O=="function"?O({width:Le-_s*2,height:Ze-_s*2,form:ze}):O}):null,sa=N?s.jsx("div",{"data-plot-notice":"",style:{position:"absolute",left:J,top:K,width:Le,height:Ze,pointerEvents:"none"},children:N}):null;return we?s.jsxs(s.Fragment,{children:[ra,aa,sa,s.jsx(dt,{id:`${Y}-crosshair-hint`,children:"Use the arrow keys to read the values at each sample"}),s.jsx(dt,{role:"status","aria-live":"polite",children:_})]}):s.jsxs(s.Fragment,{children:[ra,aa,sa]})}function Rs(e,t,n,o=[]){if(t)return t;if(e.length===0&&o.length===0)return n==="log"?[1,10]:[0,1];let r=[...e.flatMap(e1),...o.filter(Number.isFinite)];if(n==="log"&&(r=r.filter(c=>c>0)),r.length===0)return n==="log"?[1,10]:[0,1];let a=r[0],i=r[0];for(const c of r)c<a&&(a=c),c>i&&(i=c);const l=Math.max(Math.max(Math.abs(a),Math.abs(i))*t1,n1);if(n==="linear"||n===void 0){if(a>0&&a<(i-a)*Bb&&(a=0),i===a){const c=Math.abs(a)>0?Math.abs(a)*.1:1;return[a-c,i+c]}if(i>a&&i-a<l){const c=(a+i)/2;return[c-l,c+l]}}return[a,i]}function a1(e,t){if(e===0)return"0";const n=Math.abs(e);if(n>=1e6){const o=t?Ho(t,1e6,1):1;return`${(e/1e6).toFixed(o)}M`}if(n>=1e3){const o=t?Ho(t,1e3,1):1;return`${(e/1e3).toFixed(o)}k`}if(Number.isInteger(e))return String(e);if(n<.01){const o=Math.floor(Math.log10(n)),r=e/10**o;return Math.abs(r-1)<1e-9?`1e${o}`:`${r.toFixed(1)}e${o}`}return e.toFixed(t?Ho(t,1,2):2)}const ql=p.createContext(null);function s1(e,t){const n=p.useContext(ql),o=n?.setFooter,r=n?.setDirty;p.useEffect(()=>(o?.(e),()=>o?.(null)),[o,e]),p.useEffect(()=>(r?.(t),()=>r?.(!1)),[r,t])}function ww(e){const{onSave:t,value:n,saved:o,saveLabel:r="Save",extra:a,disabled:i}=e,l=p.useRef(null);l.current===null&&(l.current={v:n});const c=!zt(n,l.current.v)&&!zt(n,o),d=p.useRef(t);d.current=t;const u=p.useMemo(()=>s.jsxs(s.Fragment,{children:[a,s.jsx(Zo,{variant:"primary",type:"button",onClick:()=>d.current(),disabled:i,children:r})]}),[a,i,r]);s1(u,c)}const Vl=p.createContext(null);let i1=0;function kw({children:e}){const[t,n]=p.useState([]),o=p.useCallback((i,l)=>{const c=`modal-${++i1}`;return n(d=>[...d,{id:c,title:l?.title,titleAdornment:l?.titleAdornment,headerActions:l?.headerActions,"aria-label":l?.["aria-label"],width:l?.width,expanded:l?.expanded,content:i}]),c},[]),r=p.useCallback(i=>{n(l=>l.filter(c=>c.id!==i))},[]),a=p.useMemo(()=>({open:o,close:r}),[o,r]);return s.jsxs(Vl.Provider,{value:a,children:[e,t.map((i,l)=>s.jsx(l1,{entry:i,isTop:l===t.length-1,onClose:()=>r(i.id)},i.id))]})}function $w(){const e=p.useContext(Vl);if(!e)throw new Error("useModal must be used inside <ModalProvider>");return e}const Ts='button:not(:disabled), [href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])';function l1({entry:e,isTop:t,onClose:n}){const o=p.useRef(null),[r,a]=p.useState(null),i=p.useRef(t);i.current=t,p.useEffect(()=>{const E=document.activeElement instanceof HTMLElement?document.activeElement:null;return()=>{if(E?.isConnected){document.documentElement.setAttribute(qo,"");try{E.focus()}finally{document.documentElement.removeAttribute(qo)}}}},[]);const l=p.useId(),c=p.useRef(!1),[d,u]=p.useState(null),[f,g]=p.useState(!1),[m,v]=p.useState(!1),x=p.useRef(null),b=p.useRef(f);b.current=f;const j=p.useRef(m);j.current=m;const $=p.useMemo(()=>({setFooter:u,setDirty:g}),[]),M=p.useCallback(()=>{if(b.current){v(!0);return}n()},[n]);return p.useEffect(()=>{function E(A){if(!(A.key!=="Escape"||!i.current)){if(j.current){A.stopPropagation(),v(!1);return}M()}}return document.addEventListener("keydown",E),()=>document.removeEventListener("keydown",E)},[M]),p.useEffect(()=>{m&&x.current?.focus()},[m]),p.useEffect(()=>{function E(A){const R=o.current;if(A.key!=="Tab"||!i.current||!R)return;const P=R.querySelectorAll(Ts),y=P[0],O=P[P.length-1];if(P.length===0){A.preventDefault();return}if(A.shiftKey){document.activeElement===y&&(A.preventDefault(),O?.focus());return}document.activeElement===O&&(A.preventDefault(),y?.focus())}return document.addEventListener("keydown",E),()=>document.removeEventListener("keydown",E)},[]),p.useEffect(()=>{m||Array.from(o.current?.querySelectorAll(Ts)??[]).find(E=>!E.matches('[role="img"]')&&!E.closest("[data-modal-adornment]"))?.focus()},[m]),s.jsx(s.Fragment,{children:Xs.createPortal(s.jsx(c1,{ref:a,[Jg]:"",onMouseDown:E=>{c.current=E.target===E.currentTarget},onMouseUp:E=>{c.current&&E.target===E.currentTarget&&M(),c.current=!1},children:s.jsxs(d1,{ref:o,role:"dialog","aria-modal":"true","aria-labelledby":e.title?l:void 0,"aria-label":e.title?void 0:e["aria-label"],$width:e.width,$expanded:e.expanded,children:[s.jsxs(u1,{children:[e.title&&s.jsxs(f1,{children:[s.jsx(g1,{id:l,children:e.title}),e.titleAdornment&&s.jsx(p1,{"data-modal-adornment":!0,children:e.titleAdornment})]}),s.jsxs(h1,{children:[e.headerActions&&s.jsx("span",{"data-modal-adornment":!0,children:e.headerActions}),s.jsx(jr,{onClick:M,"aria-label":"Close","data-tooltip":"",children:s.jsx(pi,{size:16})})]})]}),s.jsx(m1,{children:s.jsx(Jc,{children:s.jsx(ql.Provider,{value:$,children:s.jsx(Qg.Provider,{value:r,children:e.content})})})}),d&&!m&&s.jsx(Cs,{children:d}),m&&s.jsxs(Cs,{role:"alertdialog","aria-label":"Discard unsaved changes?",children:[s.jsx(v1,{children:"Discard unsaved changes?"}),s.jsx(Zo,{variant:"ghost",type:"button",onClick:()=>v(!1),children:"Keep editing"}),s.jsx(Zo,{variant:"primary",ref:x,type:"button",onClick:()=>{v(!1),n()},children:"Discard"})]})]})}),document.body)})}const c1=w.div`
  position: fixed;
  inset: 0;
  background: color-mix(in srgb, var(--color-shadow) 72%, transparent);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: var(--z-modal);
`,d1=w.div`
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
`,u1=w.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--inset-modal-bar);
  border-bottom: var(--border-width-hairline) solid var(--color-border-subtle);
  flex-shrink: 0;
`,h1=w.div`
  display: flex;
  margin-inline-start: auto;
  align-items: center;
  gap: var(--gap-related);
  flex-shrink: 0;
`,f1=w.div`
  display: flex;
  align-items: center;
  gap: var(--gap-related);
  min-width: 0;
`,p1=w.span`
  display: inline-flex;
  align-items: center;
`,g1=w.h2`
  margin: 0;
  ${Or}
`,m1=w(Nr)`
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
`,Cs=w.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: var(--gap-control-row);
  padding: var(--inset-modal-bar);
  border-top: var(--border-width-hairline) solid var(--color-border-subtle);
  flex-shrink: 0;
`,v1=w.span`
  margin-right: auto;
  font-size: var(--font-size-compact);
  color: var(--color-text-primary);
`;export{fw as $,yy as A,Kn as B,dy as C,oy as D,C1 as E,Gf as F,N1 as G,Cy as H,jr as I,H1 as J,kw as K,Z1 as L,hy as M,py as N,iy as O,uw as P,fy as Q,sy as R,Sy as S,jy as T,My as U,J1 as V,Nr as W,qy as X,Q1 as Y,gf as Z,gy as _,$y as a,jd as a$,Hy as a0,Vy as a1,dt as a2,zt as a3,T1 as a4,zx as a5,ho as a6,$w as a7,s1 as a8,ww as a9,ey as aA,Ko as aB,Iy as aC,Py as aD,U1 as aE,up as aF,X1 as aG,Qo as aH,Fy as aI,Oy as aJ,Ny as aK,G1 as aL,Wy as aM,ql as aN,B1 as aO,V1 as aP,lw as aQ,D1 as aR,kv as aS,ue as aT,_d as aU,vi as aV,Tl as aW,Lf as aX,z1 as aY,Ay as aZ,Ey as a_,bw as aa,kt as ab,Ea as ac,Se as ad,$d as ae,Cp as af,_y as ag,wy as ah,Jy as ai,pw as aj,xy as ak,ig as al,Pa as am,Ft as an,ry as ao,Eg as ap,Er as aq,P1 as ar,Jc as as,cy as at,ad as au,dw as av,sw as aw,O1 as ax,m0 as ay,hw as az,ky as b,Qy as b$,xr as b0,Fr as b1,ly as b2,qg as b3,gi as b4,q1 as b5,ji as b6,vn as b7,he as b8,pr as b9,Zy as bA,wv as bB,mw as bC,qs as bD,go as bE,Cv as bF,rw as bG,Wi as bH,Si as bI,Ti as bJ,L1 as bK,od as bL,uo as bM,gr as bN,cw as bO,aw as bP,ll as bQ,Y0 as bR,Sn as bS,yg as bT,xg as bU,Mr as bV,Ky as bW,yw as bX,xw as bY,mb as bZ,qt as b_,Xn as ba,Oe as bb,ld as bc,ew as bd,Ne as be,tx as bf,Jo as bg,Xt as bh,Zn as bi,er as bj,mr as bk,Ao as bl,vr as bm,md as bn,Rt as bo,tr as bp,Ki as bq,Qc as br,Ys as bs,F1 as bt,gw as bu,es as bv,ox as bw,vw as bx,iw as by,Rv as bz,K1 as c,I1 as c0,Md as c1,oi as c2,Nf as c3,Af as c4,Xd as c5,xn as c6,Mi as c7,nw as c8,ug as c9,Kp as ca,zy as cb,wr as cc,Dy as cd,Ef as ce,By as cf,ep as cg,$a as ch,jn as ci,Ed as cj,tw as ck,Aa as cl,Qi as cm,Qg as cn,Jg as co,Rd as cp,Ad as cq,ow as cr,Y1 as d,Zo as e,vy as f,by as g,my as h,pi as i,Uy as j,ay as k,Gy as l,Yf as m,Xy as n,Xg as o,Yy as p,o0 as q,Ly as r,Ty as s,ty as t,ny as u,Ry as v,uy as w,W1 as x,qf as y,mf as z};
