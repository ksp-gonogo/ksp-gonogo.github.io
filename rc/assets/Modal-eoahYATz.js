import{j as s}from"./ext-react-jsx-runtime-Cf8x2fCZ.js";import y,{css as C,createGlobalStyle as gc,keyframes as lr}from"./ext-styled-components-DeiMR9EC.js";import{r as p,R as Tn}from"./ext-react-C0MU9AHG.js";import{h as Cs,l as mc}from"./logger-2_QM1wvD.js";import{e5 as De,g3 as At,ev as Mt,g7 as Ls,e_ as ia,dQ as vc,eq as Is,af as xc}from"./provider-arc-CzGidZ1k.js";import{aW as bc}from"./ksp-enum-names-Dg6gKP0d.js";import{R as yc,d as Dn,F as wc,e as Ps,ag as kc,a5 as $c}from"./use-command-BLVsjM__.js";import{$ as _c,a0 as jc,T as $e,t as Sc,_ as Mc,r as so,N as Uo,d as Fs,a1 as Ec,a2 as Ac,c as Os,M as cr,q as dr,a3 as ur,a4 as Rc,a5 as Tc,a6 as Cc,a7 as Ns,a8 as Lc,a9 as Ic,aa as Ds,z as Pc,B as la,ab as Fc,ac as Oc,ad as Nc,ae as Dc,af as zc,V as Ht,G as Bc,i as zs,X as Hc,I as Bs,ag as Wc,S as Hs,ah as Ws,O as ca,f as da,s as Mo,A as nn,ai as ua,aj as Uc,ak as Xc,w as Gc}from"./contributionsRead-Ca5N_rHA.js";import{r as Us}from"./ext-react-dom-DVisZhm3.js";import"./use-transmissions-xvpdxGge.js";import"./provider-patches-0A7cK1-M.js";import{gridToPixels as Yc}from"./ext-ui-kit-grid-CYQFMmYG.js";const j1={colors:{text:{primary:"var(--color-text-primary)",muted:"var(--color-text-muted)",dim:"var(--color-text-dim)",faint:"var(--color-text-faint)",inverse:"var(--color-text-inverse)"},surface:{app:"var(--color-surface-app)",panel:"var(--color-surface-panel)",raised:"var(--color-surface-raised)",sunken:"var(--color-surface-sunken)"},border:{subtle:"var(--color-border-subtle)",strong:"var(--color-border-strong)"},accent:{fg:"var(--color-accent-fg)",bg:"var(--color-accent-bg)"},focus:"var(--color-focus)",palette:{go1:"var(--status-go-1)",go2:"var(--status-go-2)",go3:"var(--status-go-3)",go4:"var(--status-go-4)",nogo1:"var(--status-nogo-1)",nogo2:"var(--status-nogo-2)",nogo3:"var(--status-nogo-3)",warn1:"var(--status-warn-1)",warn2:"var(--status-warn-2)",warn3:"var(--status-warn-3)",warn4:"var(--status-warn-4)",info1:"var(--status-info-1)",onFill:"var(--status-on-fill)"},tag:{blueFg:"var(--color-tag-blue-fg)",blueBg:"var(--color-tag-blue-bg)",blueBorder:"var(--color-tag-blue-border)",purpleFg:"var(--color-tag-purple-fg)",purpleBg:"var(--color-tag-purple-bg)",purpleBorder:"var(--color-tag-purple-border)",yellowFg:"var(--color-tag-yellow-fg)",yellowBg:"var(--color-tag-yellow-bg)",yellowBorder:"var(--color-tag-yellow-border)",darkBrownBg:"var(--color-tag-dark-brown-bg)",darkBrownBorder:"var(--color-tag-dark-brown-border)",cyanFg:"var(--color-tag-cyan-fg)",orangeFg:"var(--color-tag-orange-fg)",redFg:"var(--color-tag-red-fg)"},marker:{prograde:"var(--color-marker-prograde)",normal:"var(--color-marker-normal)",radial:"var(--color-marker-radial)",maneuver:"var(--color-marker-maneuver)",target:"var(--color-marker-target)"},shadow:"var(--color-shadow)",scrim:"var(--color-scrim)",imagery:{ksc:"var(--color-imagery-ksc)",launchSite:"var(--color-imagery-launch-site)",contract:"var(--color-imagery-contract)",anomaly:"var(--color-imagery-anomaly)",other:"var(--color-imagery-other)"},highlight:"var(--color-highlight)",alarm:{set:"var(--color-alarm-set)",arm:"var(--color-alarm-arm)",fire:"var(--color-alarm-fire)",notice:"var(--color-alarm-notice)",offline:"var(--color-alarm-offline)",overlay:"var(--color-alarm-overlay)"},poll:{go:"var(--color-poll-go)",noGo:"var(--color-poll-no-go)",abort:"var(--color-poll-abort)",none:"var(--color-poll-none)"},diagram:{orbitBurn:"var(--color-diagram-orbit-burn)",orbitRetro:"var(--color-diagram-orbit-retro)",atmosphereOxygen:"var(--color-diagram-atmosphere-oxygen)",atmosphereInert:"var(--color-diagram-atmosphere-inert)",encounter:"var(--color-diagram-encounter)",flyby:"var(--color-diagram-flyby)",impact:"var(--color-diagram-impact)",depthAbove:"var(--color-diagram-depth-above)",depthLevel:"var(--color-diagram-depth-level)",depthBelow:"var(--color-diagram-depth-below)",dockingMisaligned:"var(--color-diagram-docking-misaligned)",signalLive:"var(--color-diagram-signal-live)",danger:"var(--color-diagram-danger)",power:"var(--color-diagram-power)"},data:["var(--color-data-1)","var(--color-data-2)","var(--color-data-3)","var(--color-data-4)","var(--color-data-5)","var(--color-data-6)","var(--color-data-7)","var(--color-data-8)","var(--color-data-9)","var(--color-data-10)","var(--color-data-11)","var(--color-data-12)","var(--color-data-13)","var(--color-data-14)","var(--color-data-15)","var(--color-data-16)","var(--color-data-17)","var(--color-data-18)","var(--color-data-19)","var(--color-data-20)","var(--color-data-21)","var(--color-data-22)","var(--color-data-23)","var(--color-data-24)"]},typography:{family:{mono:"var(--font-family-mono)"},size:{xs:"var(--font-size-xs)",sm:"var(--font-size-sm)",base:"var(--font-size-base)",lg:"var(--font-size-lg)"},microSize:"var(--font-size-2xs)",lineHeight:{flush:"var(--line-height-flush)",tight:"var(--line-height-tight)",body:"var(--line-height-body)",prose:"var(--line-height-prose)"},weight:{semibold:"var(--font-weight-semibold)",bold:"var(--font-weight-bold)"},iconSize:{control:"var(--icon-size-control)",standalone:"var(--icon-size-standalone)"}},radius:{regular:"var(--radius-regular)",floating:"var(--radius-floating)",displayFrame:"var(--radius-display-frame)",displayFrameAside:"var(--radius-display-frame-aside)",pill:"var(--radius-pill)",banner:"var(--radius-banner)"},space:{hair:"var(--space-hair)",2:"var(--space-2)",4:"var(--space-4)",6:"var(--space-6)",8:"var(--space-8)",10:"var(--space-10)",12:"var(--space-12)",16:"var(--space-16)",24:"var(--space-24)"},sizes:{controlHeight:"var(--control-height)",fab:"var(--fab-size)"},density:{related:{comfortable:"var(--gap-related-comfortable)",compact:"var(--gap-related-compact)",dense:"var(--gap-related-dense)",packed:"var(--gap-related-packed)"},section:{comfortable:"var(--gap-section-comfortable)",compact:"var(--gap-section-compact)"},panelGutter:"var(--gutter-panel)",screenGutter:"var(--gutter-screen)"},floating:{padding:"var(--inset-floating)"},borderWidth:{hairline:"var(--border-width-hairline)",strong:"var(--border-width-strong)"},motion:{standard:"var(--ease-standard)",emphasis:"var(--ease-emphasis)"}};function S1({children:e,layout:t="inline",...n}){return s.jsx(Vc,{$layout:t,...n,children:e})}const qc={inline:C``,fill:C`
    width: 100%;
    height: 100%;
    flex: 1;
    min-height: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: var(--inset-empty-state);
  `},Vc=y.div`
  color: var(--color-text-muted);
  font-size: var(--font-size-compact);
  letter-spacing: calc(0.04em * var(--tracking-scale));

  ${({$layout:e})=>qc[e]}
`,Oe={neutral:"var(--color-neutral-text)",info:"var(--color-info-text)",go:"var(--color-go-text)",caution:"var(--color-caution-text)",warn:"var(--color-warn-text)",nogo:"var(--color-nogo-text)",offline:"var(--color-offline-text)"},he={neutral:"var(--color-neutral-mark)",info:"var(--color-info-mark)",go:"var(--color-go-mark)",caution:"var(--color-caution-mark)",warn:"var(--color-warn-mark)",nogo:"var(--color-nogo-mark)",offline:"var(--color-offline-mark)"},Un={neutral:"var(--color-neutral-status)",info:"var(--color-info-status)",go:"var(--color-go-status)",caution:"var(--color-caution-status)",warn:"var(--color-warn-status)",nogo:"var(--color-nogo-status)",offline:"var(--color-offline-status)"},hr={neutral:"var(--color-neutral-on-status)",info:"var(--color-info-on-status)",go:"var(--color-go-on-status)",caution:"var(--color-caution-on-status)",warn:"var(--color-warn-on-status)",nogo:"var(--color-nogo-on-status)",offline:"var(--color-offline-on-status)"},mn={neutral:"neutral",info:"info",go:"nominal",caution:"caution",warn:"warning",nogo:"critical",offline:"offline"};function M1(e){return e==="neutral"?"var(--color-border-subtle)":he[e]}function E1(e){const t=hr[e];return`
  background: ${Un[e]};
  color: ${t};
  --color-neutral-text: ${t};
  --color-text-primary: ${t};
  --color-text-muted: ${t};
  --color-text-dim: ${t};
  --color-text-faint: ${t};
`}function Kc(){const e=jc();return{register:e.register,update:e.update,subscribe:e.subscribe,getActiveHandles:e.getSnapshot}}const io=_c(Kc),A1=io.Context;function Zc({children:e}){return s.jsx(io.Provider,{children:s.jsx(Qc,{children:e})})}function Qc({children:e}){const t=io.useStore();return s.jsx(yc.Provider,{value:t,children:e})}const fr=io.useStore,Jc=()=>()=>{},ed=[],ha=()=>ed;function td(){const e=fr();return p.useSyncExternalStore(e?e.subscribe:Jc,e?e.getActiveHandles:ha,e?e.getActiveHandles:ha)}const cn=new WeakMap,Xo=new WeakMap;function fa(e){for(const t of Xo.get(e)??[])t()}function nd(e){return cn.set(e,(cn.get(e)??0)+1),fa(e),()=>{cn.set(e,(cn.get(e)??1)-1),fa(e)}}function Xs(){const e=fr();return p.useSyncExternalStore(t=>{if(!e)return()=>{};const n=Xo.get(e)??new Set;return Xo.set(e,n),n.add(t),()=>n.delete(t)},()=>e!==null&&(cn.get(e)??0)>0,()=>!1)}const Dt={muted:"var(--color-text-muted)",faint:"var(--color-text-faint)"},od={color:Dt.faint,"--color-neutral-text":Dt.faint,"--color-text-primary":Dt.faint,"--color-text-muted":Dt.faint,"--color-text-dim":Dt.faint};function R1(){return Object.entries(od).map(([e,t])=>`${e}: ${t};`).join(`
`)}const rd={regular:C`
    font-weight: 400;
  `,semibold:C`
    font-weight: var(--font-weight-semibold);
  `},ad={xs:C`
    font-size: var(--font-size-compact);
  `,sm:C`
    font-size: var(--font-size-value);
  `,base:C`
    font-size: var(--font-size-prose);
  `,lg:C`
    font-size: var(--font-size-figure);
  `};function sd({tone:e="neutral",level:t,spaced:n=!1,size:o,weight:r,children:a,...l}){return s.jsx(id,{$color:e==="neutral"&&t!==void 0?Dt[t]:Oe[e],$spaced:n,$size:o,$weight:r,...l,children:a})}const id=y.span`
  font-variant-numeric: tabular-nums;
  color: ${({$color:e})=>e};
  ${({$size:e})=>e&&ad[e]}
  ${({$weight:e})=>e&&rd[e]}
  ${({$spaced:e})=>e&&"margin-left: var(--gap-lead-figure);"}
`,pa=e=>$e(e),ld=e=>e.isFinite()&&e.greaterThan(De("s",1))?$e(De("s",Math.round(e.in("s").valueOf())),{decimals:0}):$e(e),ft={contact:{"in-contact":()=>"In contact","loss-in":e=>`LOS in ${pa(e)}`,"back-in":e=>`No contact, back in ${pa(e)}`,none:e=>e==="unpowered"?"No contact, no electric charge aboard":"No contact"},delay:{held:e=>`${ld(e)} signal delay`,absent:()=>"no signal path"},arrival:{expected:"Expected to arrive","likely-lost":"Likely lost"},sends:{now:()=>"Sends now",held:(e,t)=>t===void 0?`Held until ${$e(e)}`:`Held until ${$e(e)}, arrives ${$e(t)}`}};function Gs(e){const{contact:t}=e,n=t.kind==="loss-in"||t.kind==="back-in"?ft.contact[t.kind](t.seconds):t.kind==="none"?ft.contact.none(t.reason):ft.contact[t.kind](),o=e.signalDelay===void 0?ft.delay.absent():ft.delay.held(e.signalDelay),r=e.sends==="now"&&e.arrival==="expected"?ft.sends.now():e.sends==="held"&&e.heldUntilUt!==void 0?ft.sends.held(e.heldUntilUt,e.arrivesUt):ft.arrival[e.arrival];return`${n} · ${o}
${r}`}function Ys(e){if(e!==void 0)return e.arrival==="likely-lost"?"at-risk":e.sends==="held"?"held":void 0}function pt(e,t){return $e({magnitude:e,unit:t})}function cd(e,t){const{limit:n,actual:o,unit:r}=t;if(n==null||o==null)return null;switch(e){case Mt.LimitReached:{const a=dd(t.quantity),l=`${pt(o,r)} of ${pt(n,r)}`;return t.facilityName?`the ${t.facilityName} holds ${l} ${a}`:`it holds ${l} ${a}`}case Mt.AlreadyAtMaximum:return`it is already at ${t.quantity||"level"} ${pt(o,r)} of ${pt(n,r)}`;case Mt.InsufficientFunds:return`it costs ${pt(Math.trunc(o),r)} and funds are ${pt(Math.trunc(n),r)}`;case Mt.InsufficientScience:return`it costs ${pt(o,r)} and science is ${pt(n,r)}`;default:return null}}function dd(e){return e.replace(/([a-z0-9])([A-Z])/g,"$1 $2").toLowerCase()}function ga(e){return e&&Ls(e)?.sentence||null}function ud(e){const t=e?.trim().replace(/\.$/,"");return t||null}function Et(e){return lo(e,"refused")}function Eo(e){return lo(e,"unavailable")}function ma(e){return lo(e,"likely to be refused")}function hd(e){return lo(e,null)}function lo(e,t){const n=At(e),o=(e.breach?cd(e.errorCode,e.breach):null)??ud(e.detail)??ga(e.reason)??ga(e.errorCode)??e.reason??e.errorCode;return t===null?n?`${n}: ${o}.`:`${o.charAt(0).toUpperCase()}${o.slice(1)}.`:n?`${n} ${t}: ${o}.`:`${t.charAt(0).toUpperCase()}${t.slice(1)}: ${o}.`}function pr(e){const n=At(e)||e.command||"The command";if(e.outcome==="refused"){const o=e.errorCode===void 0?"":fd(Et({errorCode:e.errorCode,reason:e.reason,command:e.command,args:e.args,label:e.label,breach:e.breach,detail:e.detail}));return o?`${n} was refused: ${o}`:`${n} was refused.`}if(e.outcome==="errored"){const o=e.error?.message?.trim().replace(/\.$/,"");return o?`${n} failed: ${o}.`:`${n} failed.`}return`${n} ran.`}function fd(e){const t=e.indexOf(": ");return t===-1?e:e.slice(t+2)}function gr(e){return`${At(e)||e.command||"The command"}: no reply. May have run.`}function pd(e){const t=e.inFlight.filter(n=>n.predictedPhase==="overdue"||n.predictedPhase==="lost");return{unconfirmed:t,hasUnconfirmed:t.length>0||(e.losses?.length??0)>0,hasFailure:(e.undelivered?.length??0)>0||(e.failures?.length??0)>0,dismiss:e.dismiss??(()=>{})}}function gd(e,t){const n=e===void 0||e.phase==="in-flight"||e.phase==="idle"?null:e.requestId,o=r=>(r.dispatchedAt??0)+(r.oneWaySeconds??0);return t.filter(r=>r.id!==n&&(r.predictedPhase==="awaiting-reply"||r.predictedPhase==="due")).sort((r,a)=>o(r)-o(a))}function qs(e,t,n,o){let r=e,a=!1;for(const l of gd(t,n)){if(l.args===void 0){if(typeof l.commandedValue=="number"){r=l.commandedValue!==0,a=!0;continue}typeof r=="boolean"&&(r=!r,a=!0);continue}const i=Go(l.args),c=i!==void 0?i:o?.(r,l.args);c!==void 0&&(a=!0,r=c)}return a?r:void 0}function md(e,t,n,o=void 0,r){return e?"sent":n.some(a=>a.held===!0)?"held":qs(o,t,n,r)===void 0?null:"modelled"}function vd(e,t,n,o=[],r){return t!=="modelled"?e:qs(e,n,o,r)??e}function xd(e,t){return e===void 0||e.phase==="idle"?!1:e.phase==="in-flight"?!0:e.phase!=="confirmed"&&e.phase!=="found"?!1:t.some(n=>n.id===e.requestId)}function Go(e){if(e===null||typeof e!="object")return;const t="state"in e?e.state:"enabled"in e?e.enabled:void 0;return typeof t=="boolean"?t:void 0}function Vs(e,t){switch(t){case"held":return`${e} held until contact returns`;case"sent":return`${e} sent, not yet received`;case"modelled":return`${e} shown as predicted: the command should have reached the craft, and its reply is on its way back`;default:return null}}function bd(e,t,n){if(t!=="held"&&t!=="modelled")return n;const o=Vs(e,t)??"";return{kind:t,caption:n===null?o:`${n.caption}. ${o}`}}const yd=5e3;function Ao(e){try{return JSON.stringify(e)??""}catch{return null}}const mr="Not connected to the mod. Nothing can be sent",wd=4e3,kd=8e3,$d=500,_d="its state has not been read yet",Wt="SENT",Ks="Refused",Zs="No reply",Qs="Found";function Js(e,t){return e.gateFor?e.gateFor(t):e.gate}function co({command:e,toggle:t,unavailable:n,advise:o}){const r=e.handle,a=e.members?void 0:Dn(e),l=e.options.label,[i,c]=p.useState("idle"),[d,u]=p.useState(null),[f,g]=p.useState(null),[m,v]=p.useState(!1),[x,b]=p.useState(0),[M,k]=p.useState(!1),S=p.useRef(null),E=r.streamDown===!0,R=Js(r,a),A=r.gateStopsPress===!0,L=t?.unavailable??n??(A&&o?Eo({errorCode:Mt.ModeUnavailable,detail:o,label:l,args:a}):null)??null,_=L===null&&t!==void 0&&(t.state===null||t.state===void 0)&&t.args(t.state)===void 0,O=L??(_?Eo({errorCode:Mt.ModeUnavailable,detail:_d,label:l,args:a}):null),I=R?.blocked===!0&&A||L!==null,W=(R?.blocked===!0&&!A||R?.advisory===!0)&&O===null,F=p.useRef(!0),D=p.useRef(0);p.useEffect(()=>(F.current=!0,()=>{F.current=!1}),[]);const Y=r.founds,te=p.useRef(null),fe=p.useRef(Y?.length??0);p.useEffect(()=>{const G=Y?.length??0,Se=G>fe.current;fe.current=G;const we=Y?.[G-1],Be=te.current;if(!Se||!we||Be===null)return;const tt=we.label!==void 0&&we.label!==""&&Be.label!==void 0&&we.label!==Be.label,nt=we.args!==void 0&&Be.args!==void 0&&JSON.stringify(we.args)!==JSON.stringify(Be.args);tt||nt||(te.current=null,g(we),u(null),c("found"))},[Y]),p.useEffect(()=>{if(i!=="armed")return;const G=setTimeout(()=>c("idle"),wd);return()=>clearTimeout(G)},[i]),p.useEffect(()=>{if(i!=="refused"&&i!=="lost"&&i!=="found")return;const G=setTimeout(()=>{c("idle"),u(null),te.current=null,g(null)},kd);return()=>clearTimeout(G)},[i]);const Z=p.useRef(null);p.useEffect(()=>{if(x===0)return;const G=setTimeout(()=>v(!1),$d);return()=>clearTimeout(G)},[x]);const pe=p.useCallback((G=e)=>{const Se=G.members?void 0:Dn(G),we=G.options.label,Be=D.current+1;D.current=Be,te.current=null,S.current=null,c("idle"),u(null),v(!0),b(xe=>xe+1),k(!0);const tt=(xe,ge)=>{Z.current?.seq===Be&&(Z.current=null),!(!F.current||D.current!==Be)&&(u(ge),c(xe),k(!1),xe!=="idle"&&v(!1))},nt=xe=>({errorCode:xe.errorCode,reason:xe.reason,command:xe.command,args:xe.args,label:xe.label??we,breach:xe.breach,detail:xe.detail}),ot=G.options;let ut;if(G.members){const xe=G.members.map(ge=>({...ge,options:{...ge.options,onRejected:K=>{ge.options.onRejected?.(K);const Q=ia(K);Q.kind==="refused"&&ge.options.onRefused?.(Et({...nt(Q),label:Q.label??ge.options.label}))}}}));ut=wc(xe,G.set??{}).then(ge=>ge.failed>0?Promise.reject(ge.firstError):void 0)}else ot.before?.(Se),ut=G.handle.dangerouslySendWithoutInput(Se,we||ot.topic?{label:we,topic:ot.topic}:void 0);ut.then(xe=>{tt("idle",null),ot.onConfirmed?.(xe)},xe=>{const ge=ia(xe);if(G.members||(ot.onRejected?.(xe),ge.kind==="refused"&&ot.onRefused?.(Et(nt(ge)))),ge.kind==="lost"){te.current={args:Se,label:we},tt("lost",null);return}if(ge.kind!=="refused"){tt("idle",null);return}tt("refused",nt(ge))})},[e]),{hasUnconfirmed:re,hasFailure:be}=pd(r),q=r.status,ie=M&&q?.phase==="in-flight"&&q.accepted!==!0&&(S.current===null||S.current===q.requestId),ke=m||ie;p.useEffect(()=>{M&&S.current===null&&q?.phase==="in-flight"&&(S.current=q.requestId),Z.current!==null&&q?.phase==="in-flight"&&q.accepted===!0&&S.current===q.requestId&&(Z.current=null)},[M,q]);const ve=t?r.inFlight.filter(t.rows??(()=>!0)):[],$=t?md(ke,q,ve,t.state,t.modelled):null,X=t?vd(t.state,$,q,ve,t.modelled):void 0,ee=vc(),ye=p.useRef(void 0),le=p.useRef(void 0),[Ye,ze]=p.useState(null),je=q?.phase==="confirmed"?q.requestId:null;p.useEffect(()=>{if(je===null)return;const G=setTimeout(()=>ze(je),yd);return()=>clearTimeout(G)},[je]);const He=p.useRef(null);t!==void 0&&$==="modelled"&&q!==void 0&&q.phase!=="idle"&&ye.current!==void 0&&X===ye.current&&(He.current=q.requestId);const Pe=p.useRef(null);q?.phase==="in-flight"&&ve.some(G=>G.id===q.requestId&&G.held===!0)&&(Pe.current=q.requestId);const V=(q?.phase==="confirmed"||q?.phase==="found"&&q.outcome==="ran")&&Pe.current===q.requestId&&ve.some(G=>G.id===q.requestId&&G.predictedPhase!=="overdue"&&G.predictedPhase!=="lost"),ce=t!==void 0&&$!=="modelled"&&ye.current!==void 0&&t.state===le.current&&(V||je!==null&&je!==Ye&&He.current===je)?ye.current:X,Ve=(xd(q,r.inFlight)||q?.phase==="confirmed"&&ye.current!==void 0&&t?.state===le.current)&&ye.current!==void 0?ye.current:ce,Me=p.useRef(Ve);Me.current=Ve;const qt=p.useCallback(G=>{if(E||I)return;if(t){const we=t.args(Me.current);if(we===void 0)return;ye.current=Go(we),le.current=t.state,ye.current!==void 0&&(Me.current=ye.current),pe({...e,args:we});return}if(i==="refused"||i==="lost"||i==="found"){u(null),g(null),te.current=null,c("idle");return}if(G){if(ke)return;if(i!=="armed"){kt.current=Ao(a),et.current=ee,c("armed");return}}const Se=Ao(a);Se!==null&&Z.current?.key===Se||(pe(),Z.current=Se===null?null:{key:Se,seq:D.current})},[i,ke,E,I,pe,a,t,e,ee]),kt=p.useRef(null),et=p.useRef(ee);p.useEffect(()=>{i==="armed"&&(Ao(a)!==kt.current||ee!==et.current)&&c("idle")},[i,a,ee]);const Ee=i==="refused"||i==="lost"||i==="found"?i:ke?"sent":I?"blocked":i,Ke=Ee==="blocked"||O!==null?null:W&&R?(R.advisory?hd:ma)({...R,label:R.label??l,args:R.args??a}):o?ma({errorCode:Mt.ModeUnavailable,detail:o,label:l,args:a}):null;return{phase:Ee,isSent:Ee==="sent",isArmed:Ee==="armed",isRefused:Ee==="refused",isLost:Ee==="lost",isFound:Ee==="found",isBlocked:Ee==="blocked",isOffline:E&&Ee!=="sent",isUnavailable:O!==null,isAdvised:Ke!==null,adviceText:Ke,command:e,refusalText:d?Et(d):O!==null?O:Ee==="blocked"&&R?Eo({...R,label:R.label??l,args:R.args??a}):null,foundText:f?pr(f):null,lossText:Ee==="lost"?gr({args:a,label:l}):null,pressWith:G=>{E||(ye.current=Go(Dn(G)),le.current=t?.state,pe(G))},toggleAsked:t?ye.current??null:null,toggleView:t?{shown:ce,on:typeof ce=="number"?ce>0:ce===!0,word:$==="sent"?t.sentWord??Wt:t.word(ce),reserve:[...t.words,t.sentWord??Wt],confirmation:$,unavailable:O,marking:bd(t.name,$,t.marking??null),sentence:Vs(t.name,$)}:null,hasUnconfirmed:re,hasFailure:be,press:qt}}function jd({command:e,unavailable:t,advise:n}){const o=co({command:{kind:"bound",handle:e.handle,args:void 0,options:e.options},unavailable:t,advise:n}),r=ti(o),a=o.isBlocked||o.isUnavailable||o.isOffline||t!=null;return ei(o,a,r,l=>{if(a)return;const i=e.toArgs(l);i!==void 0&&o.pressWith(Ps(e.handle,i,e.options))},t??null)}function Sd({command:e,unavailable:t,advise:n}){const o=co({command:e,unavailable:t,advise:n}),r=ti(o),a=o.isBlocked||o.isUnavailable||o.isOffline||t!=null;return ei(o,a,r,()=>{a||o.press(!1)},t??null)}function ei(e,t,n,o,r){const a=e.command.handle,l=e.isBlocked&&!e.isUnavailable,i=e.isSent?Wt:e.isRefused?Ks:e.isLost?Zs:e.isFound?Qs:null,c=a.sendStatus,d=c===void 0?void 0:Gs(c),u=e.foundText??e.refusalText??(e.isLost?e.lossText:null),f=u??(e.isSent?"Sent, not yet received":e.isOffline?mr:r??([e.adviceText,d].filter(Boolean).join(`
`)||void 0));return{control:e,send:o,word:i,tip:f??void 0,inert:t,edge:{"data-command-edge":l?"blocked":e.isLost||e.isRefused||e.hasUnconfirmed||e.hasFailure?"warn":void 0,"data-command-phase":e.phase,"data-stream":e.isOffline?"down":void 0,"data-predicted":l?void 0:Ys(c)??(e.isAdvised?"at-risk":void 0),"aria-disabled":t?!0:void 0},announce:n?null:u??(e.isSent?"Sent, not yet received":null)}}function ti(e){return Xs()&&e.command.handle.railed===!0}const ni=C`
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
`,Md=C`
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
`,Yt=C`
  &:focus-visible {
    outline: 2px solid var(--color-focus);
    outline-offset: 2px;
  }
`,_n=C`
  &:focus-visible {
    outline: 2px solid var(--color-focus);
    outline-offset: -2px;
  }
`,Ed=C`
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
`,ct=y.span`
  ${Ed}
`;function wt({children:e,"aria-label":t,visuallyHidden:n=!1,additionsOnly:o=!1,assertive:r=!1,as:a="span",className:l}){const c={role:n?void 0:r?"alert":"status","aria-live":r?"assertive":"polite","aria-atomic":o?"false":"true","aria-label":t,className:l,"data-live-region":""};return n?s.jsx(ct,{as:a,...c,children:e}):p.createElement(a,c,e)}const Yo="data-restoring-focus",Ad=120,Rd=48,Td=600,Cd=120,Ro=new Set,va=e=>e.toLowerCase().replace(/[^a-z0-9]+/g," ").trim();function jn(e){return oi(e,"below")}function oi(e,t){const[n,o]=p.useState(null),[r,a]=p.useState(!1),[l,i]=p.useState(!1),[c,d]=p.useState(!1),[u,f]=p.useState(!1),[g,m]=p.useState(!1),v=p.useRef(null),x=p.useRef(null),b=p.useRef(!1),M=p.useRef(!1),k=p.useRef(null),S=p.useRef(null),E=e!=null&&e!==""?e:null,R=n!==null&&(r||l||c||u||g),A=p.useCallback(()=>{k.current!==null&&clearTimeout(k.current),k.current=null,S.current!==null&&clearTimeout(S.current),S.current=null},[]),L=p.useCallback(()=>{A(),o(null),a(!1),i(!1),d(!1),f(!1),m(!1),b.current=!1},[A]);p.useEffect(()=>{const I=v.current;if(!R||I===null)return;const W={anchor:I,close:L};for(const F of Ro)if(F.anchor!==I&&(F.anchor.contains(I)&&F.close(),I.contains(F.anchor))){L();return}return Ro.add(W),()=>{Ro.delete(W)}},[R,L]),p.useEffect(()=>{if(!u)return;const I=()=>{const F=document.getSelection(),D=F!==null&&!F.isCollapsed&&x.current?.contains(F.anchorNode)===!0;!b.current&&!D&&f(!1)},W=()=>{b.current=!1,I()};return document.addEventListener("pointerup",W),document.addEventListener("selectionchange",I),()=>{document.removeEventListener("pointerup",W),document.removeEventListener("selectionchange",I)}},[u]),p.useEffect(()=>{if(!R)return;const I=W=>{const F=W.target;F instanceof Node&&(v.current?.contains(F)||x.current?.contains(F)||L())};return document.addEventListener("pointerdown",I,!0),()=>document.removeEventListener("pointerdown",I,!0)},[R,L]);const _=p.useCallback(()=>{A(),k.current=setTimeout(()=>{k.current=null,a(!1),d(!1)},Cd)},[A]);if(p.useEffect(()=>A,[A]),p.useEffect(()=>{E===null&&(M.current=!1,L())},[E,L]),p.useEffect(()=>{if(n!==null)return window.addEventListener("scroll",L,!0),window.addEventListener("resize",L),()=>{window.removeEventListener("scroll",L,!0),window.removeEventListener("resize",L)}},[n,L]),p.useEffect(()=>{if(!R||E===null)return;const I=W=>{W.key==="Escape"&&(W.stopPropagation(),L())};return document.addEventListener("keydown",I,!0),()=>document.removeEventListener("keydown",I,!0)},[R,E,L]),E===null)return{anchor:{},tip:null};const O=I=>{v.current=I;const W=I.getBoundingClientRect();o({top:W.bottom,left:W.left,above:t==="above"?W.top>=Rd:window.innerHeight-W.bottom<Ad,anchorTop:W.top})};return{anchor:{"data-tooltip":E,onPointerEnter:I=>{if(I.pointerType==="touch")return;A();const W=I.currentTarget;S.current=setTimeout(()=>{S.current=null,O(W),a(!0)},Td)},onPointerLeave:_,onPointerDown:I=>{M.current=!0,I.pointerType!=="touch"&&L()},onPointerUp:I=>{if(M.current=!1,I.pointerType==="touch"){if(g){L();return}O(I.currentTarget),m(!0)}},onFocus:I=>{M.current||document.documentElement.hasAttribute(Yo)||(O(I.currentTarget),i(!0))},onBlur:()=>{i(!1),!r&&!c&&!g&&o(null)}},tip:R?Us.createPortal(s.jsx(Ld,{ref:x,at:n,text:E,onPress:()=>{b.current=!0,f(!0)},onPointerEnter:()=>{A(),d(!0)},onPointerLeave:_}),document.body):null}}const Ld=p.forwardRef(function({at:t,text:n,onPress:o,onPointerEnter:r,onPointerLeave:a},l){const i=t.above?{bottom:window.innerHeight-t.anchorTop}:{top:t.top};return s.jsx(Pd,{ref:l,"aria-hidden":"true","data-tooltip-tip":"","data-above":t.above?"":void 0,onPointerEnter:r,onPointerLeave:a,onPointerDown:c=>{c.stopPropagation(),o()},onPointerUp:c=>c.stopPropagation(),onClick:c=>c.stopPropagation(),style:{...i,left:t.left,"--tip-left":`${t.left}px`},children:n})});function It(e,t){return(...n)=>{typeof e=="function"&&e(...n),t?.(...n)}}function _e({text:e,children:t,focusable:n=!1,announce:o=!0,placement:r="below"}){const{anchor:a,tip:l}=oi(e,r);if(e==null||e==="")return s.jsx(s.Fragment,{children:t});const i=t.props,c=i["aria-label"],d=!o||typeof c=="string"&&va(c).includes(va(e));return s.jsxs(s.Fragment,{children:[p.cloneElement(t,{"data-tooltip":e,onPointerEnter:It(i.onPointerEnter,a.onPointerEnter),onPointerLeave:It(i.onPointerLeave,a.onPointerLeave),onPointerDown:It(i.onPointerDown,a.onPointerDown),onPointerUp:It(i.onPointerUp,a.onPointerUp),onFocus:It(i.onFocus,a.onFocus),onBlur:It(i.onBlur,a.onBlur),"aria-description":d?i["aria-description"]:e,tabIndex:n?i.tabIndex??0:i.tabIndex}),l,n&&s.jsx(Id,{})]})}const Id=gc`
  [data-tooltip][tabindex]:not(button, a, input, select, textarea, summary):focus-visible {
    outline: 2px solid var(--color-focus);
    outline-offset: 2px;
  }
`,Pd=y.div`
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
`;function Fd(e){return e==="neutral"?"go":e}const Xn=e=>C`
  background: ${Un[e]};
  border-color: ${Un[e]};
  color: ${hr[e]};
`,Od=e=>C`
  border-color: ${he[e]};
  color: ${Oe[e]};
`,xa={default:C`
    background: var(--color-surface-raised);
    border-color: var(--color-border-strong);
    color: var(--color-text-primary);
  `,ghost:C`
    background: none;
    border-color: var(--color-border-strong);
    /* Clears 4.5:1 on the app background. */
    color: var(--color-text-muted);
  `},Nd=C`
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
`,Dd=C`
  @media (pointer: coarse) {
    padding: 0;
  }
`;function zd(e,t){return e==="text"?Nd:e==="primary"?Xn(t):t==="neutral"?xa[e]:C`
    ${xa[e]}
    ${Od(t)}
  `}const Bd=C`
  @media (hover: hover) {
    &:hover:not(:disabled):not([aria-disabled="true"]) {
      border-color: var(--color-text-faint);
      color: var(--color-text-primary);
    }
  }
`,Hd={sm:C`
    font-size: var(--font-size-caption);
    padding: var(--inset-control-small);
  `,md:C`
    font-size: var(--font-size-compact);
    padding: var(--inset-control);
  `},Wd=C`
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
`,ri=y.button`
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

  ${({$size:e})=>Hd[e]}
  ${({$variant:e,$tone:t})=>zd(e,t)}
  ${({$pressed:e,$tone:t})=>e?Xn(Fd(t)):""}

  ${({$variant:e,$pressed:t})=>e==="primary"||e==="text"||t?"":Bd}
  ${Yt}
  &[data-held-button] {
    position: relative;
  }

  ${Wd}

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

  ${({$variant:e})=>e==="text"?Dd:""}
`,vr=y.button`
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
    ${Xn("go")}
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
    ${Xn("go")}
  }
  ${Yt}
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
`;function ai(e){let t="";return p.Children.forEach(e,n=>{if(typeof n=="string"||typeof n=="number"){t+=String(n);return}p.isValidElement(n)&&(t+=ai(n.props.children))}),t.replace(/\s+/g," ").trim()}function si({label:e,children:t,disabledReason:n}){return Ud({label:e,children:t,disabledReason:n})}function Ud({label:e,children:t,disabledReason:n}){const o=e!==void 0&&e!==""&&e!==ai(t)?e:null;return n!==void 0&&n!==""?o===null?n:`${o}: ${n}`:o}function ii(e,t){return e===!0&&t!==void 0&&t!==""}function li(e){e.preventDefault(),e.stopPropagation()}function ci(e,t,n){return t===null||e.props["data-tooltip"]!==void 0?e:s.jsx(_e,{text:t,announce:n,children:e})}const T1=p.forwardRef(function(t,n){if(t.command)return s.jsx(Xd,{...t,command:t.command,ref:n});const{command:o,unavailable:r,...a}=t;return s.jsx(di,{...a,ref:n})}),Xd=p.forwardRef(function({command:t,unavailable:n,onClick:o,...r},a){const l=Sd({command:t,unavailable:n});return s.jsxs(s.Fragment,{children:[s.jsx(_e,{text:l.tip,children:s.jsx(di,{...r,...l.edge,ref:a,word:l.word,onClick:i=>{l.inert||(l.send(),o?.(i))}})}),s.jsx(wt,{visuallyHidden:!0,children:l.announce})]})}),di=p.forwardRef(function({label:t,icon:n,type:o,word:r,...a},l){return s.jsx(Gd,{ref:l,type:o??"button","aria-label":t,...a,children:s.jsx(ui,{label:t,icon:n,word:r})})}),Gd=y.button`
  ${Md}
`;function ui({label:e,icon:t,word:n}){const o=p.useRef(null),r=p.useRef(null),[a,l]=p.useState(!0);return p.useLayoutEffect(()=>{const i=o.current,c=r.current;if(!i||!c)return;const d=()=>{l(c.scrollWidth<=i.clientWidth)};if(d(),typeof ResizeObserver>"u")return;const u=new ResizeObserver(d);return u.observe(i),u.observe(c),()=>u.disconnect()},[]),s.jsxs(Yd,{ref:o,children:[s.jsx(qd,{ref:r,"aria-hidden":"true",children:e}),a?s.jsx(Vd,{"aria-hidden":"true",$hidden:!!n,children:e}):s.jsx(Zd,{"aria-hidden":"true","data-fit-label-icon":"",children:t}),a&&n?s.jsx(Kd,{"aria-hidden":"true",children:n}):null]})}const Yd=y.span`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  /* Shrinks to what the parent allows, so an overlong label is detected rather than overflowing its cell. */
  min-width: 0;
  width: 100%;
`,qd=y.span`
  position: absolute;
  left: 0;
  top: 0;
  visibility: hidden;
  pointer-events: none;
  white-space: nowrap;
`,Vd=y.span`
  /* nowrap, so a label that does not fit overflows and the measurement stays honest. */
  white-space: nowrap;
  ${({$hidden:e})=>e?"visibility: hidden;":""}
`,Kd=y.span`
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  white-space: nowrap;
  pointer-events: none;
  font-size: var(--font-size-caption);
  letter-spacing: calc(0.08em * var(--tracking-scale));
`,Zd=y.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
`;/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hi=(...e)=>e.filter((t,n,o)=>!!t&&t.trim()!==""&&o.indexOf(t)===n).join(" ").trim();/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qd=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jd=e=>e.replace(/^([A-Z])|[\s-_]+(\w)/g,(t,n,o)=>o?o.toUpperCase():n.toLowerCase());/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ba=e=>{const t=Jd(e);return t.charAt(0).toUpperCase()+t.slice(1)};/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var To={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eu=e=>{for(const t in e)if(t.startsWith("aria-")||t==="role"||t==="title")return!0;return!1},tu=p.createContext({}),nu=()=>p.useContext(tu),ou=p.forwardRef(({color:e,size:t,strokeWidth:n,absoluteStrokeWidth:o,className:r="",children:a,iconNode:l,...i},c)=>{const{size:d=24,strokeWidth:u=2,absoluteStrokeWidth:f=!1,color:g="currentColor",className:m=""}=nu()??{},v=o??f?Number(n??u)*24/Number(t??d):n??u;return p.createElement("svg",{ref:c,...To,width:t??d??To.width,height:t??d??To.height,stroke:e??g,strokeWidth:v,className:hi("lucide",m,r),...!a&&!eu(i)&&{"aria-hidden":"true"},...i},[...l.map(([x,b])=>p.createElement(x,b)),...Array.isArray(a)?a:[a]])});/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const B=(e,t)=>{const n=p.forwardRef(({className:o,...r},a)=>p.createElement(ou,{ref:a,iconNode:t,className:hi(`lucide-${Qd(ba(e))}`,`lucide-${e}`,o),...r}));return n.displayName=ba(e),n};/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ru=[["path",{d:"M12 17V3",key:"1cwfxf"}],["path",{d:"m6 11 6 6 6-6",key:"12ii2o"}],["path",{d:"M19 21H5",key:"150jfl"}]],au=B("arrow-down-to-line",ru);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const su=[["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"m19 12-7 7-7-7",key:"1idqje"}]],iu=B("arrow-down",su);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lu=[["path",{d:"M8 3 4 7l4 4",key:"9rb6wj"}],["path",{d:"M4 7h16",key:"6tx8e3"}],["path",{d:"m16 21 4-4-4-4",key:"siv7j2"}],["path",{d:"M20 17H4",key:"h6l3hr"}]],cu=B("arrow-left-right",lu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const du=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],uu=B("arrow-left",du);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hu=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],fu=B("arrow-right",hu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pu=[["path",{d:"M5 3h14",key:"7usisc"}],["path",{d:"m18 13-6-6-6 6",key:"1kf1n9"}],["path",{d:"M12 7v14",key:"1akyts"}]],gu=B("arrow-up-to-line",pu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mu=[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]],vu=B("arrow-up",mu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xu=[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0",key:"vwvbt9"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",key:"11g9vi"}]],bu=B("bell",xu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yu=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],wu=B("check",yu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ku=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],$u=B("chevron-down",ku);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _u=[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]],ju=B("chevron-left",_u);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Su=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],Mu=B("chevron-right",Su);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Eu=[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]],Au=B("chevron-up",Eu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ru=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M12 3v18",key:"108xh3"}]],Tu=B("columns-2",Ru);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cu=[["rect",{width:"14",height:"8",x:"5",y:"2",rx:"2",key:"wc9tft"}],["rect",{width:"20",height:"8",x:"2",y:"14",rx:"2",key:"w68u3i"}],["path",{d:"M6 18h2",key:"rwmk9e"}],["path",{d:"M12 18h6",key:"aqd8w3"}]],Lu=B("computer",Cu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Iu=[["path",{d:"M20 4v7a4 4 0 0 1-4 4H4",key:"6o5b7l"}],["path",{d:"m9 10-5 5 5 5",key:"1kshq7"}]],Pu=B("corner-down-left",Iu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fu=[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5V19A9 3 0 0 0 21 19V5",key:"1wlel7"}],["path",{d:"M3 12A9 3 0 0 0 21 12",key:"mv7ke4"}]],Ou=B("database",Fu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nu=[["circle",{cx:"12",cy:"12",r:"1",key:"41hilf"}],["circle",{cx:"19",cy:"12",r:"1",key:"1wjl8i"}],["circle",{cx:"5",cy:"12",r:"1",key:"1pcz8c"}]],Du=B("ellipsis",Nu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zu=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]],Bu=B("file-text",zu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hu=[["circle",{cx:"12",cy:"5",r:"1",key:"gxeob9"}],["circle",{cx:"19",cy:"5",r:"1",key:"w8mnmm"}],["circle",{cx:"5",cy:"5",r:"1",key:"lttvr7"}],["circle",{cx:"12",cy:"12",r:"1",key:"41hilf"}],["circle",{cx:"19",cy:"12",r:"1",key:"1wjl8i"}],["circle",{cx:"5",cy:"12",r:"1",key:"1pcz8c"}],["circle",{cx:"12",cy:"19",r:"1",key:"lyex9k"}],["circle",{cx:"19",cy:"19",r:"1",key:"shf9b7"}],["circle",{cx:"5",cy:"19",r:"1",key:"bfqh0e"}]],Wu=B("grip",Hu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uu=[["path",{d:"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5",key:"mvr1a0"}]],Xu=B("heart",Uu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gu=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}],["path",{d:"M12 7v5l4 2",key:"1fdv2h"}]],Yu=B("history",Gu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qu=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"r6nss1"}]],Vu=B("house",qu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ku=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]],Zu=B("info",Ku);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qu=[["path",{d:"M21 17a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-2Z",key:"jg2n2t"}],["path",{d:"M6 15v-2",key:"gd6mvg"}],["path",{d:"M12 15V9",key:"8c7uyn"}],["circle",{cx:"12",cy:"6",r:"3",key:"1gm2ql"}]],Ju=B("joystick",Qu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eh=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],th=B("layers",eh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nh=[["path",{d:"M16.8 11.2c.8-.9 1.2-2 1.2-3.2a6 6 0 0 0-9.3-5",key:"1fkcox"}],["path",{d:"m2 2 20 20",key:"1ooewy"}],["path",{d:"M6.3 6.3a4.67 4.67 0 0 0 1.2 5.2c.7.7 1.3 1.5 1.5 2.5",key:"10m8kw"}],["path",{d:"M9 18h6",key:"x1upvd"}],["path",{d:"M10 22h4",key:"ceow96"}]],oh=B("lightbulb-off",nh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rh=[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",key:"1gvzjb"}],["path",{d:"M9 18h6",key:"x1upvd"}],["path",{d:"M10 22h4",key:"ceow96"}]],ah=B("lightbulb",rh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sh=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]],ih=B("lock",sh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lh=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3",key:"1dcmit"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3",key:"1e4gt3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3",key:"wsl5sc"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3",key:"18trek"}]],ch=B("maximize",lh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dh=[["path",{d:"M4 5h16",key:"1tepv9"}],["path",{d:"M4 12h16",key:"1lakjw"}],["path",{d:"M4 19h16",key:"1djgab"}]],uh=B("menu",dh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hh=[["path",{d:"M6 18h8",key:"1borvv"}],["path",{d:"M3 22h18",key:"8prr45"}],["path",{d:"M14 22a7 7 0 1 0 0-14h-1",key:"1jwaiy"}],["path",{d:"M9 14h2",key:"197e7h"}],["path",{d:"M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z",key:"1bmzmy"}],["path",{d:"M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3",key:"1drr47"}]],fh=B("microscope",hh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ph=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3",key:"hohbtr"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3",key:"5jw1f3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3",key:"198tvr"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3",key:"ph8mxp"}]],gh=B("minimize",ph);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mh=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1",key:"kaeet6"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1",key:"1wsw3u"}]],vh=B("pause",mh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xh=[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",key:"1a8usu"}],["path",{d:"m15 5 4 4",key:"1mk7zo"}]],bh=B("pencil",xh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yh=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]],wh=B("play",yh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kh=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],$h=B("plus",kh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _h=[["path",{d:"M16.247 7.761a6 6 0 0 1 0 8.478",key:"1fwjs5"}],["path",{d:"M19.075 4.933a10 10 0 0 1 0 14.134",key:"ehdyv1"}],["path",{d:"M4.925 19.067a10 10 0 0 1 0-14.134",key:"1q22gi"}],["path",{d:"M7.753 16.239a6 6 0 0 1 0-8.478",key:"r2q7qm"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]],jh=B("radio",_h);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sh=[["rect",{width:"20",height:"12",x:"2",y:"6",rx:"2",key:"9lu3g6"}]],Mh=B("rectangle-horizontal",Sh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Eh=[["rect",{width:"12",height:"20",x:"6",y:"2",rx:"2",key:"1oxtiu"}]],Ah=B("rectangle-vertical",Eh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rh=[["path",{d:"M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5",key:"qeys4"}],["path",{d:"M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09",key:"u4xsad"}],["path",{d:"M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z",key:"676m9"}],["path",{d:"M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05",key:"92ym6u"}]],Th=B("rocket",Rh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ch=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],Lh=B("rotate-ccw",Ch);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ih=[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8",key:"1p45f6"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}]],Ph=B("rotate-cw",Ih);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fh=[["circle",{cx:"6",cy:"19",r:"3",key:"1kj8tv"}],["path",{d:"M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15",key:"1d8sl"}],["circle",{cx:"18",cy:"5",r:"3",key:"gq8acd"}]],Oh=B("route",Fh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nh=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M3 12h18",key:"1i2n21"}]],Dh=B("rows-2",Nh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zh=[["path",{d:"M4 10a7.31 7.31 0 0 0 10 10Z",key:"1fzpp3"}],["path",{d:"m9 15 3-3",key:"88sc13"}],["path",{d:"M17 13a6 6 0 0 0-6-6",key:"15cc6u"}],["path",{d:"M21 13A10 10 0 0 0 11 3",key:"11nf8s"}]],Bh=B("satellite-dish",zh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hh=[["path",{d:"m13.5 6.5-3.148-3.148a1.205 1.205 0 0 0-1.704 0L6.352 5.648a1.205 1.205 0 0 0 0 1.704L9.5 10.5",key:"dzhfyz"}],["path",{d:"M16.5 7.5 19 5",key:"1ltcjm"}],["path",{d:"m17.5 10.5 3.148 3.148a1.205 1.205 0 0 1 0 1.704l-2.296 2.296a1.205 1.205 0 0 1-1.704 0L13.5 14.5",key:"nfoymv"}],["path",{d:"M9 21a6 6 0 0 0-6-6",key:"1iajcf"}],["path",{d:"M9.352 10.648a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l4.296-4.296a1.205 1.205 0 0 0 0-1.704l-2.296-2.296a1.205 1.205 0 0 0-1.704 0z",key:"nv9zqy"}]],Wh=B("satellite",Hh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uh=[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",key:"1c8476"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",key:"1ydtos"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7",key:"t51u73"}]],Xh=B("save",Uh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gh=[["path",{d:"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915",key:"1i5ecw"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],Yh=B("settings",Gh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qh=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}]],Vh=B("square",qh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kh=[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]],Zh=B("star",Kh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qh=[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]],Jh=B("trash-2",Qh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ef=[["path",{d:"M9 14 4 9l5-5",key:"102s5s"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11",key:"f3b9sd"}]],tf=B("undo-2",ef);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nf=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]],of=B("volume-2",nf);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rf=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15",key:"1ewh16"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15",key:"5ykzw1"}]],af=B("volume-x",rf);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sf=[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z",key:"1ngwbx"}]],lf=B("wrench",sf);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cf=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],df=B("x",cf),uf="var(--icon-size-control)",hf={strokeWidth:1.8,"aria-hidden":!0};function H(e,t){const n=p.forwardRef(({label:o,size:r=uf,style:a,...l},i)=>{const c=typeof r=="number"?{size:r,style:a}:{style:{width:r,height:r,...a}},d=o?{role:"img","aria-label":o,"aria-hidden":!1}:{};return s.jsx(e,{...hf,...t,...d,...l,...c,ref:i})});return n.displayName=e.displayName??e.name,n}const C1=H(Wu),L1=H(Oh),I1=H(Th),P1=H(Du),F1=H(Ju),O1=H(Yu),N1=H(Vu),D1=H(Zu),z1=H(ih),B1=H(jh),H1=H(of),W1=H(af),U1=H(bu),X1=H(th),G1=H(Yh),Y1=H(Wh),q1=H(Bh),V1=H(ch),K1=H(gh),Z1=H(Ou),Q1=H(Lu),J1=H(Bu),ey=H($h,{strokeWidth:2.4}),fi=H(df),ty=H(bh),ny=H(Xh),oy=H(Jh),ry=H(wu),ff=H(Zh),ay=H(Xu),sy=H(uh),pf=H(fh),iy=H(wh),ly=H(vh),cy=H(Vh),dy=H(Au),uy=H($u),hy=H(ju),fy=H(Mu),py=H(uu),gy=H(cu),my=H(vu),vy=H(fu),xy=H(iu),by=H(gu),yy=H(au),wy=H(tf),ky=H(Ph),$y=H(Lh),_y=H(Tu),jy=H(Mh),Sy=H(Dh),My=H(Ah),pi=H(Pu),gf=B("space-helmet",[["path",{d:"M4 11a8 8 0 0 1 16 0v3a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z",key:"shell"}],["path",{d:"M10.5 8h3a3.5 3.5 0 0 1 0 7h-3a3.5 3.5 0 0 1 0-7z",key:"visor"}],["path",{d:"M8 19v2h8v-2",key:"neck"}]]),mf=B("space-helmet-visor-up",[["path",{d:"M4 11a8 8 0 0 1 16 0v3a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z",key:"shell"}],["path",{d:"M8 7.5C9.5 5 14.5 5 16 7.5",key:"visor"}],["circle",{cx:"12",cy:"12.5",r:"2",fill:"currentColor",key:"face"}],["path",{d:"M8 19v2h8v-2",key:"neck"}]]),Ey=H(gf),Ay=H(mf),Ry=H(lf),Ty=H(ah),Cy=H(oh),vn="@container (width < 8rem)",xr="max(0.075em, 1.25px)",ue={current:{shape:"ring",glyph:"○",color:"var(--color-elsewhere-mark)",cssVar:"--color-elsewhere-mark",fallback:"rgb(170 156 255)",hollowDomSize:"max(calc(0.3em + 2px), 6px)",canvasRadius:5},held:{shape:"square",glyph:"■",color:"var(--color-warn-mark)",cssVar:"--color-warn-mark",fallback:"rgb(217 161 59)",domSize:"max(0.3em, 4px)",hollowDomSize:"max(calc(0.3em + 2px), 6px)",canvasRadius:4},modelled:{shape:"triangle",glyph:"▲",color:"var(--color-modelled-mark)",cssVar:"--color-modelled-mark",fallback:"rgb(138 180 248)",domSize:"max(calc(0.3em + 1px), 5px)",hollowDomSize:"max(calc(0.3em + 3px), 7px)",canvasRadius:5}},qo=ue.held.domSize,Gn=ue.modelled.domSize,br="0.14em",Ly=Gn,Iy=ue.modelled.hollowDomSize,vf=C`
  &::after {
    content: "";
    display: inline-block;
    width: calc(${qo} + ${br});
  }
`,xf=C`
  &::after {
    content: "";
    display: inline-block;
    width: calc(${Gn} + ${br});
  }
`;function bf(e){return C`
    &::after {
      content: "";
      display: inline-block;
      width: calc(${ue[e].hollowDomSize} + ${br});
    }
  `}function gi(e,t=!1){return t?bf(e):e==="current"?null:e==="modelled"?xf:vf}const yf=y.span`
  position: absolute;
  right: 0;
  top: 0;
  width: ${qo};
  height: ${qo};
  background: ${ue.held.color};
`,wf=y.span`
  position: absolute;
  right: 0;
  top: 0;
  width: ${Gn};
  height: ${Gn};
  clip-path: polygon(50% 0, 100% 100%, 0 100%);
  background: ${ue.modelled.color};
`,yr=e=>C`
  position: absolute;
  right: 0;
  top: 0;
  width: ${ue[e].hollowDomSize};
  height: ${ue[e].hollowDomSize};
`,kf=y.span`
  ${yr("current")}
  border: ${xr} solid ${ue.current.color};
  border-radius: var(--radius-circle);
`,$f=y.span`
  ${yr("held")}
  border: ${xr} solid ${ue.held.color};
`,_f=y.span`
  ${yr("modelled")}
  --stroke: ${xr};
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
`,jf={current:kf,held:$f,modelled:_f};function mi({kind:e,elsewhere:t=!1}){if(e==="current"&&!t)return null;const n=t?jf[e]:e==="modelled"?wf:yf;return s.jsx(n,{"aria-hidden":"true","data-held-mark":"","data-reckoning-mark":e,"data-elsewhere":t?"":void 0})}const Sf=y.span`
  position: relative;
  white-space: nowrap;
  ${({$kind:e,$elsewhere:t})=>gi(e??"held",t)}
`;function Vo({caption:e,kind:t="held",elsewhere:n=!1,children:o,...r}){const{anchor:a,tip:l}=jn(e);return s.jsxs(Sf,{$kind:t,$elsewhere:n,...r,...a,children:[o,s.jsx(mi,{kind:t,elsewhere:n}),e!==null&&s.jsxs(ct,{"data-unit-currency":"",children:[", ",e]}),l]})}const Mf=y(Vo)`
  position: static;

  &::after {
    content: none;
  }

  & > [data-held-mark] {
    top: 3px;
    right: 3px;
  }
`,vi=p.forwardRef(function({variant:t="default",tone:n,size:o="md",pressed:r,predictedOutcome:a,disabledReason:l,marked:i,type:c="button",...d},u){const f=ii(d.disabled,l),g=si({label:d["aria-label"],children:d.children,disabledReason:f?l:void 0}),{disabled:m,onClick:v,children:x,...b}=d;return ci(s.jsx(ri,{ref:u,$variant:t,$tone:n??(t==="primary"?"go":"neutral"),$size:o,$pressed:r===!0,"aria-pressed":r,"data-predicted":a,"data-held-button":i?"":void 0,...b,disabled:f?void 0:m,...f?{"aria-disabled":!0}:{},onClick:f?li:v,type:c,children:i?s.jsx(Mf,{kind:i.kind,caption:i.caption,children:x}):x}),g,f)}),Ef=y.span`
  display: inline-grid;
  justify-items: center;
`,Af=y.span`
  grid-area: 1 / 1;
`,Rf=y.span`
  grid-area: 1 / 1;
  visibility: hidden;

  &::before {
    content: attr(data-word);
  }
`;function Tf({shown:e,reserve:t}){return s.jsxs(Ef,{children:[[...new Set(t)].map(n=>s.jsx(Rf,{"data-word":n,"aria-hidden":"true"},n)),s.jsx(Af,{children:e})]})}function Sn(e){return"press"in e&&typeof e.press=="function"}function Cf(e){return"kind"in e?e:Ps(e,void 0)}function Lf(e){const{command:t,unavailable:n,advise:o,...r}=e;return Sn(t)?s.jsx(wr,{...r,control:t}):s.jsx(xi,{...r,command:t,unavailable:n,advise:o})}function If(e){const{command:t,unavailable:n,advise:o,...r}=e;return Sn(t)?s.jsx(wr,{...r,glyph:!0,control:t}):s.jsx(xi,{...r,glyph:!0,command:t,unavailable:n,advise:o})}function xi({command:e,unavailable:t,advise:n,...o}){const r=co({command:Cf(e),unavailable:t,advise:n});return s.jsx(wr,{...o,control:r})}function wr({control:e,glyph:t=!1,children:n,confirmLabel:o,refusedLabel:r=Ks,lostLabel:a=Zs,foundLabel:l=Qs,confirmAriaLabel:i,sentAriaLabel:c,blockedAriaLabel:d,pressed:u,variant:f="default",tone:g="neutral",icon:m,confirmIcon:v,onPressReady:x,size:b="md",confirmTone:M="go",tip:k,"aria-label":S,...E}){const{phase:R,isSent:A,isArmed:L,isRefused:_,isLost:O,isFound:I,isBlocked:W,isUnavailable:F,isAdvised:D,adviceText:Y,isOffline:te,refusalText:fe,foundText:Z,lossText:pe,hasUnconfirmed:re,hasFailure:be,press:q,command:ie}=e,ke=ie.handle,ve=ie.members?void 0:Dn(ie),$=ie.options.label,X=o!==void 0,ee=$?`${$} sent, not yet received`:"Sent, not yet received";p.useEffect(()=>{if(x)return x(()=>q(X)),()=>x(null)},[x,q,X]);const le=t?A?s.jsx(pi,{"aria-hidden":"true"}):L?v??m??n:n:A?Wt:_?r:O?a:I?l:L?o:n,Ye=m!==void 0&&typeof le=="string",je=Ye?s.jsx(ui,{label:le,icon:L?v??m:m}):!t&&!Ye&&typeof le=="string"&&le!==n?s.jsx(Nf,{children:le}):le,He=[o,Wt,r,a,l],Pe=!t&&m===void 0&&typeof n=="string"&&He.every(G=>G===void 0||typeof G=="string"),V=He.filter(G=>G!==void 0).reduce((G,Se)=>Se.length>G.length?Se:G,Wt),ce=Xs()&&ke.railed===!0?null:_?fe:O?pe:I?Z:A?ee:null,qe=u===!0||L||_,Ve=Of({restTone:f==="primary"?g:"neutral",filled:qe,isRefused:_,isFound:I,isArmed:L,confirmTone:M,tone:g}),Me=W&&!F,qt=Me?t?"blocked":void 0:O||t&&(_||re||be)?"warn":void 0,kt=t?Bf:zf,et=ke.sendStatus,Ee=[k,Y,et===void 0?null:Gs(et)].filter(Boolean).join(`
`),Ke=te?[k,mr].filter(Boolean).join(`
`):Ee||void 0;return s.jsxs(s.Fragment,{children:[s.jsx(_e,{text:Z??fe??pe??(A?ee:Ke),children:s.jsx(kt,{type:"button","data-command-edge":qt,$tone:Ve,$variant:f,$fit:Ye,$size:b,$pressed:qe,$armed:L,$blocked:Me,"aria-pressed":u,"aria-disabled":W||te||void 0,"data-unconfirmed":re?"true":void 0,"data-failed":be?"true":void 0,"data-command-phase":R,"data-stream":te?"down":void 0,"data-predicted":Me?void 0:Ys(et)??(D?"at-risk":void 0),"data-gate":Me?"blocked":D?"advised":Js(ke,ve)?.undetermined?"undetermined":void 0,"aria-label":(_?fe??void 0:O?pe??void 0:I?Z??S:W?d??S:A?c??ee:L?i:S)??(Ye?le:void 0),onClick:()=>q(o!==void 0),"data-rest-label":Pe?n:void 0,"data-armed-label":Pe?V:void 0,...E,children:Pe?s.jsx(Df,{children:je}):je})}),s.jsx(wt,{visuallyHidden:!0,children:ce})]})}function Py(e){const{command:t,...n}=e;return Sn(t)?s.jsx(kr,{...n,control:t}):s.jsx(bi,{...n,command:t})}function Pf(e){const{command:t,...n}=e;return Sn(t)?s.jsx(kr,{...n,glyph:!0,control:t}):s.jsx(bi,{...n,glyph:!0,command:t})}function bi({command:e,state:t,name:n,unavailable:o,advise:r,children:a,sentWord:l,rows:i,modelled:c,marking:d,glyph:u,...f}){const g=v=>typeof a=="function"?a(v):typeof a=="string"?a:"",m=co({command:{kind:"bound",handle:e.handle,args:void 0,options:e.options},toggle:{state:t,name:n??"",word:g,words:[...new Set([g(!0),g(!1)])],sentWord:l,rows:i,modelled:c,marking:d,unavailable:o,args:v=>v==null?void 0:e.toArgs(!(typeof v=="number"?v>0:v))},advise:r});return s.jsx(kr,{...f,glyph:u,control:m})}function Ff(e,t){const{isOffline:n,isRefused:o,isLost:r,isBlocked:a,isUnavailable:l,isAdvised:i,adviceText:c,refusalText:d,lossText:u,toggleView:f,hasUnconfirmed:g,hasFailure:m}=e,v=f?.sentence??null,x=f?.confirmation==="held"||f?.confirmation==="modelled",b=n?mr:a&&!l||o?d:r?u:((x?null:v)??[t,c].filter(Boolean).join(`
`))||void 0,S=a&&!l?"blocked":o||r||g||m?"warn":void 0,E=(f?.unavailable??null)!==null||a,R=f?.unavailable??(a?d:null);return{markCarriesIt:x,toggleTip:b,edge:S,predicted:i?"at-risk":void 0,stream:n?"down":void 0,cannotPress:E,cannotPressReason:R}}function kr({control:e,glyph:t=!1,tone:n="go",size:o="md",icon:r,tip:a,"aria-label":l,...i}){const{phase:c,isOffline:d,isAdvised:u,toggleView:f,press:g}=e;if(!f)return null;const{marking:m,sentence:v}=f,{markCarriesIt:x,toggleTip:b,edge:M,cannotPress:k,cannotPressReason:S}=Ff(e,a);return s.jsxs(s.Fragment,{children:[s.jsx(_e,{text:b,children:t?s.jsx(vr,{type:"button","aria-pressed":f.on,"aria-disabled":k||void 0,"aria-label":l,"data-command-phase":c,"data-stream":d?"down":void 0,"data-command-edge":M,"data-predicted":u?"at-risk":void 0,onClick:()=>g(!1),...i,children:f.confirmation==="sent"?s.jsx(pi,{"aria-hidden":"true"}):r}):s.jsx(vi,{type:"button",size:o,tone:f.on?n:void 0,pressed:f.on,"aria-pressed":f.on,disabled:k||void 0,disabledReason:S??void 0,marked:m,"aria-label":l,"data-command-phase":c,"data-stream":d?"down":void 0,"data-command-edge":M,"data-predicted":u?"at-risk":void 0,onClick:()=>g(!1),...i,children:r!==void 0&&f.confirmation!=="sent"?r:s.jsx(Tf,{shown:f.word,reserve:f.reserve})})}),s.jsx(wt,{visuallyHidden:!0,children:x?"":v??""})]})}function Of(e){return e.filled?e.isRefused?"warn":e.isFound?"neutral":e.isArmed?e.confirmTone:e.tone:e.restTone}const yi=lr`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.65; }
`,Nf=y.span`
  display: block;
  min-width: 0;
  max-width: 100%;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;

  ${vn} {
    white-space: normal;
  }
`,Df=y.span`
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
`,zf=y(ri)`
  letter-spacing: calc(0.04em * var(--tracking-scale));

  /* Shrinks below its word so the word can be measured and give way to the icon. */
  ${({$fit:e})=>e?"min-width: 0;":""}

  ${({$armed:e})=>e&&C`
      @media (prefers-reduced-motion: no-preference) {
        animation: ${yi} 1s var(--ease-emphasis) infinite;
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
`,Bf=y(vr)`
  ${({$armed:e})=>e&&C`
      @media (prefers-reduced-motion: no-preference) {
        animation: ${yi} 1s var(--ease-emphasis) infinite;
      }
    `}
  ${({$blocked:e})=>e&&C`
      opacity: 0.5;
      cursor: help;
    `}
`,Ko=p.forwardRef(function(t,n){return t.command!==void 0?s.jsx(Lf,{...t}):s.jsx(vi,{ref:n,...t})}),Fy=y.button`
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
  ${Yt}
  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`,wi=p.forwardRef(function(t,n){const o=p.useId();if(t.command!==void 0){const{command:k}=t;if("kind"in k&&k.kind==="value"?!0:Sn(k)&&k.toggleView!==null){const{children:E,...R}=t;return s.jsx(Pf,{...R,icon:E})}return s.jsx(If,{...t})}const{pressed:r,disabledReason:a,mark:l,shortcut:i,command:c,...d}=t,u=ii(d.disabled,a),f=si({label:d["aria-label"],children:d.children,disabledReason:u?a:void 0}),g=f!==null&&i!==void 0&&!u?`${f} (${i})`:f,m=g!==null&&l&&!u?`${g}: ${l.label}`:g,{disabled:v,onClick:x,children:b,...M}=d;return ci(s.jsxs(vr,{ref:n,"aria-pressed":r,...M,disabled:u?void 0:v,...u?{"aria-disabled":!0}:{},...l?{"aria-describedby":o}:{},onClick:u?li:x,children:[b,l?s.jsxs(s.Fragment,{children:[s.jsx(Hf,{"data-kind":l.kind,"aria-hidden":"true"}),s.jsx(Wf,{id:o,children:l.label})]}):null]}),m,u)}),$r=p.forwardRef(function(t,n){return s.jsx(wi,{ref:n,...t})}),Oy=wi,Hf=y.span`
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
`,Wf=y.span`
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
`,Ny=y.div`
  display: flex;
  flex-direction: column;
  gap: ${({$boxed:e})=>e?"var(--gap-form-field-boxed)":"var(--gap-form-field)"};
  ${({$boxed:e})=>e?`
  background: var(--color-surface-panel);
  border: var(--border-width-hairline) solid var(--color-border-subtle);
  border-radius: var(--radius-regular);
  padding: var(--inset-form-box);
`:""}
`,Uf=y.div`
  display: flex;
  flex-direction: column;
  gap: var(--gap-field-label);
`,Dy=y.div`
  display: flex;
  align-items: center;
  gap: var(--gap-field-label-inline);
`,Xf=y.label`
  font-size: var(--font-size-caption);
  font-weight: var(--font-weight-bold);
  letter-spacing: calc(0.1em * var(--tracking-scale));
  text-transform: uppercase;
  color: var(--color-text-dim);
`,zy=y.span`
  font-size: var(--font-size-compact);
  color: var(--color-text-faint);
`,By=y.div`
  display: flex;
  gap: var(--gap-control-row);
  align-items: center;
`,_r=C`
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

  ${Yt}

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
`,Gf=y.input`
  ${_r}
  width: 100%;
  ${ni}
  &[data-command-phase] {
    /* Room for the word of a command inside the field, at its end. */
    padding-inline-end: 8ch;
  }
`,Hy=p.forwardRef(function(t,n){if(t.command)return s.jsx(Vf,{...t,command:t.command,forwardedRef:n});const{fit:o,...r}=t;return s.jsx(ki,{ref:n,$fit:o===!0,...r})}),ki=y.select`
  ${_r}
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
  ${ni}
  &[data-command-phase] {
    /* Room for the word inside the field, past the chevron. */
    padding-inline-end: calc(var(--inset-field-select-end) + 8ch);
  }

  @media (pointer: coarse) {
    padding-inline-end: var(--inset-field-select-end);
  }
`,Yf=y.span`
  position: absolute;
  inset-block: 0;
  inset-inline-end: var(--inset-field-select-end);
  display: flex;
  align-items: center;
  pointer-events: none;
  font-size: var(--font-size-caption);
  color: var(--color-text-muted);
  letter-spacing: calc(0.08em * var(--tracking-scale));
`,qf=y.div`
  position: relative;
  width: 100%;
`;function Vf({command:e,value:t,unavailable:n,forwardedRef:o,children:r,...a}){const l=jd({command:e,unavailable:n}),[i,c]=p.useState(null),d=l.control.isSent;return p.useEffect(()=>{d||c(null)},[d]),s.jsx(_e,{text:l.tip,children:s.jsxs(qf,{children:[s.jsx(ki,{...a,ref:o,value:i??t,...l.edge,onChange:u=>{l.inert||(c(u.target.value),l.send(u.target.value))},children:r}),s.jsx(Yf,{"aria-hidden":"true",children:l.word}),s.jsx(wt,{visuallyHidden:!0,children:l.announce})]})})}const Wy=y.textarea`
  ${_r}
  width: 100%;
  resize: vertical;
`;function $i(e){return/^(?:T[+−-]|[−-])/.exec(e)?.[0]??""}function _i({words:e,children:t}){return s.jsxs(s.Fragment,{children:[s.jsx("span",{"aria-hidden":"true",children:t}),s.jsx(ct,{"data-unit-word":"",children:e})]})}function jr(e){return{readsAsOne:(t,n)=>e(t)===e(n)}}function Uy(e={}){return jr(t=>$e(t,e))}const Kf=.01;function Xy({wraps:e=!1}={}){const t=n=>e?n-Math.floor(n):Math.min(1,Math.max(0,n));return{readsAsOne(n,o){const r=Math.abs(t(n)-t(o));return(e?Math.min(r,1-r):r)<=Kf}}}function ji(e,t,n){const o=Array.isArray(t)?t:[t];return e==null?o.length>0:o.some(r=>!n.readsAsOne(e,r))}function Sr({value:e,clock:t=!1,precise:n=!1}){const o=typeof e=="number"?void 0:e,r=b=>typeof b=="number"?b:b.magnitude,a=b=>Ac(r(b),{ms:n,sign:t}),l=o!=null&&"state"in o?o:void 0,i=Sc(l);if(l?.value!==void 0&&i!==void 0)return ji(l.value,i,jr(a))?s.jsx(Vo,{"data-held":"",kind:"modelled",caption:`${Mc}, last received ${a(l.value)}`,children:a(i)}):s.jsx(s.Fragment,{children:a(l.value)});const c=so(o,{drawsReckoning:!0}),{shown:d,held:u,mark:f,caption:g}=c,m=typeof e=="number"?e:d;if(m==null)return Uo;const v=a(m),x=Fs({...c,shown:m});if(!u){const b=Ec(r(m)),M=s.jsx("span",{"data-figure":x["data-figure"],children:v});return b===void 0?M:s.jsx(_e,{text:b,announce:!1,children:s.jsx("span",{children:s.jsx(_i,{words:`${$i(v)}${b}`,children:M})})})}return s.jsx(Vo,{...x,kind:f??"held",caption:g,children:v})}const ya={left:!1,right:!1};function Zf(e){const[t,n]=p.useState(ya),o=p.useRef(ya);return p.useEffect(()=>{if(!e)return;const r=()=>{const i=e.scrollLeft>1,c=e.scrollLeft+e.clientWidth<e.scrollWidth-1;o.current.left===i&&o.current.right===c||(o.current={left:i,right:c},n(o.current))};r(),e.addEventListener("scroll",r,{passive:!0});const a=typeof ResizeObserver>"u"?null:new ResizeObserver(r);a?.observe(e);for(const i of Array.from(e.children))a?.observe(i);const l=new MutationObserver(()=>{for(const i of Array.from(e.children))a?.observe(i);r()});return l.observe(e,{childList:!0}),()=>{e.removeEventListener("scroll",r),a?.disconnect(),l.disconnect()}},[e]),t}const wa=y.div`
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
`;function uo(e){const t=p.useRef(null),[n,o]=p.useState(e),[r,a]=p.useState(null);return p.useEffect(()=>{t.current!==r&&a(t.current)}),p.useEffect(()=>{if(!r||typeof ResizeObserver>"u")return;const l=new ResizeObserver(i=>{for(const c of i)c.contentRect.width>0&&c.contentRect.height>0&&o({w:Math.floor(c.contentRect.width),h:Math.floor(c.contentRect.height)})});return l.observe(r),()=>l.disconnect()},[r]),{ref:t,size:n}}const Qf='button:not(:disabled), [href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])';function Si(e){const t=e.closest("[data-panel-rail-frame], [data-command-list]");if(!t)return;const n=[...t.querySelectorAll("[data-dismiss]")],o=n.indexOf(e),r=n[o+1]??n[o-1];if(r&&r!==e){r.focus();return}const a=t.closest("[data-panel-rail-frame]"),l=a?a.parentElement?.querySelector("[data-panel-body]"):t.closest("[data-panel-body]");if(!l)return;const i=[...l.querySelectorAll(Qf)].find(c=>c!==e);if(i){i.focus();return}l.hasAttribute("tabindex")||l.setAttribute("tabindex","-1"),l.focus()}const xn=700;function Mr(e){const t=e.trim().split(/\s+/).filter(Boolean);return((t.length>1?t[t.length-1]:t[0]??"").replace(/[^a-zA-Z0-9]/g,"")||e).slice(0,4).toUpperCase()}const ho={"in-transit":1/6,"awaiting-reply":1/2,due:2/3,overdue:2/3,lost:2/3};function Mi(e){const t=e.reachEtaSeconds;if(e.hold&&t!==null&&t>0)return Jf(e.hold);const n=Ei(e);if(t===null||n===null)return ho[e.predictedPhase];const o=n-t,r=e.replyEtaSeconds===null?1/3:2/3;return Math.max(0,Math.min(r,o/(3*n)))}function ka(e){const t=Ei(e);return t===null?0:Math.max(0,(1-Mi(e))*3*t)}function Jf(e){return Math.max(0,Math.min(1,e.outbound))/3}function Ei(e){const t=e.reachEtaSeconds,n=e.replyEtaSeconds;return t!==null&&n!==null&&n>t?n-t:n===null&&e.oneWaySeconds!=null&&e.oneWaySeconds>0?e.oneWaySeconds:null}function Ai(e){return ep(e).map(t=>({id:t.id,label:t.label||t.command,etaSeconds:t.predictedPhase==="in-transit"?t.reachEtaSeconds:t.replyEtaSeconds,phase:t.predictedPhase,progress:t.settling==="confirmed"?1:Mi(t),glyph:t.glyph??Mr(t.label||t.command),...t.held?{held:!0}:{},...t.settling?{settling:t.settling,settleSeconds:t.settleSeconds??0}:{},...t.direction==="telemetry"?{flow:"inbound"}:{}}))}function ep(e){return e.some(t=>t.dispatchedAt!==void 0)?e.map((t,n)=>({item:t,index:n})).sort((t,n)=>(t.item.dispatchedAt??Number.NEGATIVE_INFINITY)-(n.item.dispatchedAt??Number.NEGATIVE_INFINITY)||t.index-n.index).map(({item:t})=>t):e}function Gy({oneWaySeconds:e,canQueue:t,alwaysBadge:n=!1}){return e===null||kc(e)!=="shown"?"none":n||$c({oneWaySeconds:De("s",e)})==="live"?"badge":t?"strip":"none"}const tp={"in-transit":"↑","awaiting-reply":"↓",due:"↓",overdue:"!",lost:"?"},np={"in-transit":"in transit","awaiting-reply":"awaiting reply",due:"due",overdue:"overdue",lost:"unconfirmed"};function bn(e){return e.waiting?"waiting for a path":np[e.phase]}function op(e){return e.flow==="inbound"&&e.phase==="in-transit"?"↓":tp[e.phase]}const fo=new Set(["overdue","lost"]),rp=180,ap=96;function Ri(e){return $e(De("s",Math.max(0,e)))}function sp(e){let t=null;for(const n of e)n.etaSeconds!==null&&(t===null||n.etaSeconds<t)&&(t=n.etaSeconds);return t}const ip=1;function Er(e){const t=bc(),n=p.useRef(t);n.current=t;const[o,r]=p.useState(e),a=p.useRef({eta:e,ut:Co(t)}),l=p.useRef(e);return p.useEffect(()=>{const i=a.current.eta;(i===null!=(e===null)||i!==null&&e!==null&&Math.abs(e-i)>=ip)&&(a.current={eta:e,ut:Co(n.current)},l.current=e,r(e))},[e]),p.useEffect(()=>{const i=setInterval(()=>{const{eta:c,ut:d}=a.current;if(c===null)return;const u=Co(n.current);if(u===void 0)return;if(d===void 0){a.current={eta:c,ut:u};return}if(u<d){const g=l.current??c;a.current={eta:g,ut:u};return}const f=Math.max(0,c-(u-d));l.current=f,r(f)},1e3);return()=>clearInterval(i)},[]),o}function Co(e){const t=e?.utNowEstimate();return t!==void 0&&Number.isFinite(t)?t:void 0}function lp({items:e,mode:t,density:n="auto",orientation:o="column","aria-label":r="In-flight commands",variant:a="inline",onDismiss:l}){const{ref:i,size:c}=uo({w:320,h:0}),d=a==="rail"||a==="expanded"?e:e.filter(f=>!f.settling);if(a==="rail")return d.length===0?null:s.jsx(cp,{items:d,"aria-label":r});if(a==="expanded")return d.length===0?null:s.jsx(yp,{items:d,"aria-label":r,onDismiss:l});const u=n!=="auto"?n:c.w>=rp?"full":c.w>=ap?"compact":"badge";return d.length===0?null:u==="badge"?s.jsx(dp,{ref:i,items:d,mode:t,"aria-label":r}):s.jsx(Ii,{ref:i,role:"list","aria-label":r,"data-mode":t,"data-density":u,$row:o==="row",children:d.map(f=>s.jsx(up,{item:f,$compact:u==="compact"},f.id))})}const bt=8,Ti=1/3;function cp({items:e,"aria-label":t}){const n=e.filter(o=>!o.settling);return s.jsx(hp,{role:"img","aria-label":`${t}: ${n.length} in flight`,children:e.map(o=>{const r=Math.max(0,Math.min(1,o.progress??ho[o.phase]));return s.jsx(Li,{...o.settling?{"data-role":"settling","data-settling":o.settling}:{"data-role":"glow","data-phase":o.phase,...o.held?{"data-held":""}:{}},$settling:o.settling,style:{"--dot-colour":Ci(o),"--dot-progress":r,"--settle-seconds":o.settleSeconds??0}},o.id)})})}const dp=function({ref:t,items:n,mode:o,"aria-label":r}){const a=Er(sp(n)),l=n.some(c=>fo.has(c.phase)),i=a===null?`${n.length} in flight`:`${n.length} in flight, next in ${Ri(a)}`;return s.jsx(_e,{text:n.map(c=>c.label).join(`
`),focusable:!0,children:s.jsx(Ii,{ref:t,role:"group","aria-label":`${r}: ${i}`,"data-mode":o,"data-density":"badge",$row:!1,children:s.jsxs(Pi,{$phase:l?"overdue":"in-transit",children:[s.jsx(Fi,{"aria-hidden":"true",$pulse:!l,children:"↑"}),s.jsxs(Oi,{children:[n.length,a!==null&&s.jsxs(s.Fragment,{children:[" · ",s.jsx(Sr,{value:Math.max(0,a)})]})]})]})})})};function up({item:e,$compact:t}){const n=Er(e.etaSeconds),o=fo.has(e.phase),r=n===null?`${e.label}, ${bn(e)}`:`${e.label}, ${Ri(n)}`;return s.jsxs(Pi,{$phase:e.phase,role:"listitem",...t?{"aria-label":r,title:r}:{},children:[s.jsx(Fi,{"aria-hidden":"true",$pulse:!o,$inherit:o,children:op(e)}),!t&&s.jsx(Ep,{children:e.label}),s.jsx(Oi,{children:n===null?bn(e):s.jsx(Sr,{value:Math.max(0,n)})})]})}const Yn=lr`
  from { opacity: 1; }
  to { opacity: 0; }
`,hp=y.div`
  position: relative;
  display: block;
  width: 100%;
  height: 16px;
  /* Clips the part of each dot above the strip, whatever box holds it. */
  overflow: hidden;
`,fp=14;function pp(e,t,n){const o=Math.min(fp,(n-bt)/Math.max(1,t)),r=Math.ceil(e/2)*(e%2===1?1:-1),a=n/2+r*o;return Math.max(0,Math.min(n-bt,a-bt/2))}function $a({items:e,height:t}){return s.jsx(vp,{role:"group","aria-label":"Commands on the rail",style:{height:t},children:e.map((n,o)=>{const r=Math.max(0,Math.min(1,n.progress??ho[n.phase]));return s.jsx(_e,{text:n.settling?null:`${n.label}, ${bn(n)}`,announce:!1,focusable:!n.settling,children:s.jsx(Li,{...n.settling?{"data-role":"settling","data-settling":n.settling,"aria-hidden":!0}:{role:"img","aria-label":`${n.label}, ${bn(n)}`,"data-role":"glow","data-phase":n.phase,...n.held?{"data-held":""}:{}},"data-lane":o,$settling:n.settling,$lane:!0,style:{"--dot-colour":Ci(n),"--dot-progress":r,"--settle-seconds":n.settleSeconds??0,"--lane-top":`${pp(o,e.length,t)}px`}})},n.id)})})}function Ci(e){return e.settling==="confirmed"?"var(--color-accent-fg)":e.held||e.settling==="failed"||fo.has(e.phase)?he.warn:"var(--color-accent-fg)"}const gp=e=>e==="confirmed"?C`
        transition: left var(--settle-time) var(--ease-linear);
        animation: ${Yn} ${xn}ms var(--ease-standard) var(--settle-time) forwards;
      `:e==="failed"?C`
          animation: ${Yn} ${xn}ms var(--ease-standard) forwards;
        `:null,mp=lr`
  from { top: ${-bt*(1-Ti)}px; }
  to { top: var(--lane-top); }
`,vp=y.div`
  position: relative;
  width: 100%;
  overflow: hidden;
`,Li=y.span`
  position: absolute;
  /* The settle time arrives as a bare count of seconds. */
  --settle-time: calc(var(--settle-seconds, 0) * 1000ms);
  top: ${-bt*(1-Ti)}px;
  /* The dot's own width is kept inside the strip, so it is whole at both ends. */
  left: calc((100% - ${bt}px) * var(--dot-progress));
  width: ${bt}px;
  height: ${bt}px;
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
    ${({$settling:e})=>gp(e)}
    ${({$lane:e,$settling:t})=>e&&!t&&C`
        animation: ${mp} var(--duration-base) var(--ease-entrance);
      `}
  }
`,xp=54,hn=5,bp=3,Ar=xp-8-hn,qn=60,_a={"in-transit":"var(--color-accent-fg)","awaiting-reply":"var(--color-accent-fg)",due:"var(--color-accent-fg)",overdue:he.warn,lost:he.warn};function yp({items:e,"aria-label":t,onDismiss:n}){const[o,r]=p.useState(null),a=Zf(o),l=a.left||a.right;return s.jsxs(kp,{"data-command-list":"",children:[s.jsx($p,{ref:r,role:"list","aria-label":t,...l?{tabIndex:0,"data-scrolls":""}:{},children:e.map(i=>s.jsx(wp,{item:i,onDismiss:n},i.id))}),s.jsx(wa,{$position:"left",$visible:a.left}),s.jsx(wa,{$position:"right",$visible:a.right})]})}function wp({item:e,onDismiss:t}){const n=e.glyph??Mr(e.label),o=e.settling==="confirmed"?_a["awaiting-reply"]:e.held||e.settling==="failed"?he.warn:_a[e.phase],r=Math.max(0,Math.min(1,(e.progress??ho[e.phase])*1.5)),a=fo.has(e.phase)&&!!t&&!e.settling,l=`${e.label}, ${bn(e)}`;return s.jsxs(_p,{role:"listitem","aria-label":l,...e.settling?{"data-settling":e.settling,"aria-hidden":!0}:{"data-phase":e.phase,...e.held?{"data-held":""}:{}},$settling:e.settling,style:{color:o,"--settle-seconds":e.settleSeconds??0},children:[s.jsx(_e,{text:a?`Dismiss ${e.label}`:l,announce:!1,children:s.jsxs(jp,{as:a?"button":"div",...a?{type:"button","data-dismiss":"",onClick:i=>{Si(i.currentTarget),t?.(e.id)},"aria-label":`Dismiss ${e.label}`}:{"aria-hidden":!0},children:[s.jsx("span",{className:"glyph","aria-hidden":"true",children:n}),a&&s.jsx("span",{className:"dismiss","aria-hidden":"true",children:"✕"})]})}),s.jsx(Sp,{children:s.jsx("span",{className:"fill",style:{"--fill-ratio":r}})})]})}const kp=y.div.attrs({role:"group"})`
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
    ${Ar}px + ${hn}px + (var(--queue-tile-inset) * 2)
  );
  border-radius: var(--queue-panel-radius);
  background: color-mix(in srgb, var(--color-surface-raised) 68%, transparent);
  backdrop-filter: blur(6px);
  overflow: hidden;
  /* Holds the overflow glows over the row's edges. */
  position: relative;
`,$p=y.div`
  display: flex;
  flex-direction: row;
  /* Centred on the cross axis so both margins match; the main axis fills from the start, so a short queue reads as started. */
  align-items: center;
  justify-content: flex-start;
  gap: ${bp}px;
  width: 100%;
  height: 100%;
  overflow-x: auto;
  overflow-y: hidden;
  /* Native scrollbar hidden: the edge glows show scroll state. */
  scrollbar-width: none;
  &::-webkit-scrollbar {
    display: none;
  }

  ${_n}
`,_p=y.div`
  /* The settle time arrives as a bare count of seconds. */
  --settle-time: calc(var(--settle-seconds, 0) * 1000ms);
  display: flex;
  flex: 0 0 auto;
  flex-direction: row;
  min-width: 0;
  min-height: 0;

  @media (prefers-reduced-motion: no-preference) {
    ${({$settling:e})=>e==="confirmed"?C`
            animation: ${Yn} ${xn}ms var(--ease-standard)
              var(--settle-time) forwards;
            .fill {
              transition:
                height var(--settle-time) var(--ease-linear),
                width var(--settle-time) var(--ease-linear);
            }
          `:e==="failed"?C`
              animation: ${Yn} ${xn}ms var(--ease-standard) forwards;
            `:null}
  }

  @container (min-width: ${qn}px) {
    flex-direction: column;
  }
`,jp=y.div`
  --s: ${Ar}px;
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

  @container (min-width: ${qn}px) {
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
`,Sp=y.div`
  --s: ${Ar}px;
  position: relative;
  flex: 0 0 ${hn}px;
  width: ${hn}px;
  height: var(--s);
  overflow: hidden;
  background: var(--color-surface-panel);
  border: var(--border-width-hairline) solid currentColor;
  border-radius: 0 var(--radius-regular) var(--radius-regular) 0;

  @container (min-width: ${qn}px) {
    width: var(--s);
    height: ${hn}px;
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
  @container (min-width: ${qn}px) {
    .fill {
      top: 0;
      bottom: 0;
      left: 0;
      right: auto;
      width: calc(var(--fill-ratio, 0) * 100%);
      height: auto;
    }
  }
`,Ii=y.div`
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
`,Mp={"in-transit":C`
    color: var(--color-text-primary);
  `,"awaiting-reply":C`
    color: var(--color-text-muted);
  `,due:C`
    color: var(--color-text-muted);
  `,overdue:C`
    color: ${Oe.warn};
  `,lost:C`
    color: ${Oe.warn};
  `},Pi=y.div`
  display: flex;
  align-items: baseline;
  gap: var(--gap-command-row);

  ${({$phase:e})=>Mp[e]}
`,Fi=y.span`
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
`,Ep=y.span`
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,Oi=y.span`
  flex: 0 0 auto;
`,Ap="Awaiting first signal";function Yy({expectedIn:e}){const t=e??0,n=Number.isFinite(t)&&t>0;return s.jsxs(s.Fragment,{children:[Ap,n&&Cs()&&s.jsx(Rp,{total:t})]})}function Rp({total:e}){return s.jsx(Tp,{seconds:Er(e)??0})}function Tp({seconds:e}){return e>0?s.jsxs(s.Fragment,{children:[" ",s.jsx(sd,{level:"muted",children:s.jsx(Sr,{value:Math.ceil(e)})})]}):null}const Rr=e=>C`
  --fit-box: ${e};
`,Cp=e=>C`
  --fit-mask: ${e};
`;function Ni(e){return e==="go"||e==="info"?"caution":e}function Vn({tone:e,size:t="md",live:n=!1,report:o,held:r,children:a,...l}){const i=Os(r),c=i===void 0?e:Ni(e),d=c===void 0||c==="neutral"?void 0:c,u=o?.label??(typeof a=="string"?a:"");cr(o?{id:o.id,severity:d??"go",label:u}:null);const f=n?{role:"status","aria-live":"polite"}:{},g=i===void 0?null:dr(i),m=Reflect.get(l,"data-tooltip")!==void 0,{anchor:v,tip:x}=jn(m?null:g);return s.jsxs(s.Fragment,{children:[s.jsxs(Fp,{$severity:d,$size:t,...f,...v,...l,children:[a,g!==null&&s.jsxs(s.Fragment,{children:[s.jsx(Op,{"aria-hidden":"true","data-held-mark":""}),s.jsxs(ct,{"data-unit-currency":"",children:[", ",g]})]})]}),x]})}const Lp=C`
  background: var(--color-surface-raised);
  border-color: var(--color-border-subtle);
  color: var(--color-text-muted);
`,Ip={go:C`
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
  `},Pp={sm:C`
    font-size: var(--font-size-caption);
    padding: var(--inset-chip);
  `,md:C`
    font-size: var(--font-size-compact);
    padding: var(--inset-chip-roomy);
  `},Fp=y.span`
  display: inline-block;
  position: relative;
  /* Sized by its own text, never stretched to a taller flex sibling. */
  align-self: center;
  ${Rr("badge")}
  border: var(--border-width-hairline) solid;
  font-weight: var(--font-weight-semibold);
  letter-spacing: calc(0.08em * var(--tracking-scale));
  text-transform: uppercase;
  white-space: nowrap;

  border-radius: var(--radius-pill);

  ${({$size:e})=>Pp[e]}
  ${({$severity:e})=>e===void 0?Lp:Ip[e]}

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
`,Op=y.span`
  position: absolute;
  top: 0;
  right: 0;
  width: ${ue.held.domSize};
  height: ${ue.held.domSize};
  transform: translate(45%, -45%);
  background: ${ue.held.color};
  box-shadow: 0 0 0 1px var(--color-surface-panel);
  pointer-events: none;
`,Np={},Dp={byKey:new Map,unaddressed:void 0,separate:!1};function ja(e,t){return e===void 0||t===void 0?e===t:e.format===t.format&&e.as===t.as&&e.decimals===t.decimals}function zp(e,t){if(e.separate!==t.separate||!ja(e.unaddressed,t.unaddressed)||e.byKey.size!==t.byKey.size)return!1;for(const[n,o]of e.byKey)if(!ja(o,t.byKey.get(n)))return!1;return!0}function Bp(e,t,n,o){const r=new Map;e!==void 0&&r.set(ur(e),n);for(const[a,l]of Object.entries(t??{}))l!==void 0&&r.set(Cc(a),l);return{byKey:r,unaddressed:e===void 0&&t===void 0?n:void 0,separate:o}}function Hp(e,t){return e===void 0||t===void 0?e===t:e.format===t.format&&e.as===t.as&&e.decimals===t.decimals&&e.durationUnits===t.durationUnits}function Wp(e,t){return e!==void 0&&e.reading===t.reading&&e.unit===t.unit&&e.position?.base===t.position?.base&&e.position?.rung===t.position?.rung}function Up(){const e=new Set,t=new Set;return{family:e,subscribe(n){return t.add(n),()=>{t.delete(n)}},sweep(n){const o=[...e].sort((a,l)=>a.depth-l.depth);let r=!1;for(const a of o)a.resettle(n)&&(r=!0);if(r)for(const a of t)a()}}}function Xp(e){const t=new Map,n=new Map,o=new Set,r=e?.root??Up();let a=Dp;const l=c=>{let d;for(const u of c){const f=u.position;f!==void 0&&(d===void 0||f.base>d.base)&&(d=f)}return d?.rung},i={root:r,depth:e===void 0?0:e.depth+1,hold(c,d,u){const f=t.get(c);if(u===void 0)f!==void 0&&(f.delete(d),f.size===0&&t.delete(c));else{if(Wp(f?.get(d),u))return;f===void 0?t.set(c,new Map([[d,u]])):f.set(d,u)}e===void 0?r.sweep(c):e.hold(c,d,u)},settled:c=>n.get(c),readsAsOneFigure:c=>o.has(c),setPolicy(c){if(!zp(a,c)){a=c;for(const d of t.keys())r.sweep(d)}},resettle(c){const d=[...t.get(c)?.values()??[]],u=e?.settled(c),f=a.byKey.get(c)??a.unaddressed??Np,g=f.format??u?.format??l(d),m=f.as??u?.as,v=a.separate?Ic(d,{format:g,as:m}):void 0,x=f.decimals??(a.separate?v:u?.decimals),b=f.decimals!==void 0?void 0:a.separate?v===void 0?void 0:Lc(v):u?.durationUnits,M=g===void 0&&m===void 0&&x===void 0&&b===void 0?void 0:{...g!==void 0&&{format:g},...m!==void 0&&{as:m},...x!==void 0&&{decimals:x},...b!==void 0&&{durationUnits:b}},k=a.separate&&Ns(d,{format:g,as:m,decimals:x,durationUnits:b}),S=k!==o.has(c);return k?o.add(c):o.delete(c),Hp(n.get(c),M)?S:(M===void 0?n.delete(c):n.set(c,M),!0)},attach(){r.family.add(i);for(const c of t.keys())r.sweep(c)},detach(){r.family.delete(i)}};return r.family.add(i),i}const Tr={root:{family:new Set,subscribe:()=>()=>{},sweep:()=>{}},depth:0,hold:()=>{},settled:()=>{},readsAsOneFigure:()=>!1,setPolicy:()=>{},resettle:()=>!1,attach:()=>{},detach:()=>{}},yn=p.createContext(Tr);function Gp(){return p.useContext(yn)!==Tr}function qy({children:e,of:t,pins:n,format:o,as:r,decimals:a,separate:l=!1}){const i=p.useContext(yn),[c]=p.useState(()=>Xp(i===Tr?void 0:i));return p.useLayoutEffect(()=>(c.attach(),()=>c.detach()),[c]),p.useLayoutEffect(()=>{c.setPolicy(Bp(t,n,{format:o,as:r,decimals:a},l))},[c,t,n,o,r,a,l]),s.jsx(yn.Provider,{value:c,children:e})}function Yp(e,t={}){const n=p.useContext(yn),o=p.useId(),r=Is(e),a=e?.unit,i=t.format!==void 0||t.as!==void 0||t.scale!==void 0&&t.scale!=="auto"||r===null?void 0:ur(a),c=i===void 0||r===null||a===void 0||Rc(a)===void 0?void 0:Tc(r,a),d=c?.base,u=c?.rung;return p.useLayoutEffect(()=>{if(!(i===void 0||r===null||a===void 0))return n.hold(i,o,{reading:r,unit:a,...d!==void 0&&u!==void 0&&{position:{base:d,rung:u}}}),()=>n.hold(i,o,void 0)},[n,o,i,r,a,d,u]),p.useSyncExternalStore(n.root.subscribe,()=>i===void 0?void 0:n.settled(i),()=>{})}function Vy(e,t={}){const n=p.useContext(yn),r=t.format!==void 0||t.as!==void 0||t.scale!==void 0&&t.scale!=="auto"||Is(e)===null||e===null||e===void 0?void 0:ur(e.unit);return p.useSyncExternalStore(n.root.subscribe,()=>r===void 0?!1:n.readsAsOneFigure(r),()=>!1)}const qp=zc,Vp={sci:pf,rep:ff},Di=y.span`
  /* Relative to the parent's font size with a floor; attached symbols keep full size, and icons take 0.9em so a thin stroke stays legible. */
  font-size: ${({$attached:e,$icon:t})=>e?"1em":t?"0.9em":"max(0.72em, 10px)"};
  /* No margin: the number-unit gap is a thin space character in the markup, so it survives copying. */
  /* "m/s" and "kg/m³" must never wrap mid-symbol. */
  white-space: nowrap;
  /* A unit must survive an uppercasing parent: m and M are metre and mega. */
  text-transform: none;
  /* A glyph centres on the digits beside it rather than sitting on their baseline; the offset is in em so it holds at every size. */
  ${({$icon:e})=>e?"display: inline-flex; align-items: center; vertical-align: -0.12em;":""}
`,Kp=y.span`
  white-space: nowrap;
  ${({$mark:e,$elsewhere:t})=>e!==null?C`
          position: relative;
          ${gi(e,t)}
        `:""}
`,Zp=y.span`
  color: var(--color-text-muted);
  white-space: nowrap;
`,Qp=y(ct)`
  user-select: none;
`,zi=y(ct)`
  user-select: none;
`,Jp=" ";function eg(e,t,n,o){if(t===void 0)return null;const r=g=>Ds(g.magnitude,g.unit,{...n,format:o}).value,a=(g,m)=>r(m.minus(g)),l=Ns([t.lo,t.hi],{...n,format:o});if(!ji(e,[t.lo,t.hi],jr(r)))return null;const i=a(t.lo,t.value),c=a(t.value,t.hi),d=g=>/^[-+\u2212]?[0.,\s]*$/.test(g);if(!l&&d(i)&&d(c))return null;const u=r(t.value)===r(e),f={...n,format:o};return{oneFigure:l,plusMinus:!l&&u&&i===c?c:null,lo:r(t.lo),hi:r(t.hi),loSaid:la(t.lo,f),hiSaid:la(t.hi,f),kind:t.kind}}function tg(e,t){const n=t===null?null:`with bands at ${t.loSaid} and ${t.hiSaid}`;return e===null?n:n===null?e:`${e}, ${n}`}function Lo({token:e,className:t,spaced:n}){const o=Fc(e,Oc(e));if(o==="")return null;const r=Nc(o),a=Dc(o),l=Vp[a?.head??o],i=qp.has(o),c=r!==void 0;return s.jsxs(s.Fragment,{children:[n&&!i?Jp:null,s.jsx(_e,{text:r,announce:!1,children:s.jsxs(Di,{$attached:i,$icon:l!==void 0,className:t,"data-unit":e,children:[l?s.jsxs(s.Fragment,{children:[s.jsx(l,{size:"1em"}),a&&s.jsxs("span",{"aria-hidden":"true",children:["/",a.rest]})]}):c?s.jsx("span",{"aria-hidden":"true",children:o}):o,c&&s.jsxs(zi,{"data-unit-word":"",children:[" ",r]})]})})]})}function Sa({value:e,children:t,className:n,hideUnitInGroup:o,reckoned:r,marked:a,elsewhere:l,...i}){const c=so(e,{drawsReckoning:r}),d=a!=null&&!c.held&&c.shown!=null?{...c,held:!0,mark:a.kind,caption:a.caption}:c,{shown:u,held:f,mark:g,band:m}=d,v=l!=null&&l!==""&&u!=null,x=g??(v?"current":null),b=v?[d.caption,l].filter(Boolean).join("; "):d.caption,M=Yp(u,i),k=Gp(),S=o===!0&&k,E=M===void 0?i:{...M,...i},R=Ds(u?.magnitude,u?.unit,E),A=u==null||m===null||!f?null:eg(u,xc(m,u.unit),E,R.rung),L=u==null?void 0:Pc(u),_=tg(b,A),{anchor:O,tip:I}=jn(L===void 0?_:_===null?L:`${L}, ${_}`);if(e!==void 0||t===void 0){const W=s.jsxs(s.Fragment,{children:[R.value,!S&&s.jsx(Lo,{token:R.symbol,spaced:!0})]});return s.jsxs(Kp,{className:n,$mark:x,$elsewhere:v,...Fs(d),...O,children:[L===void 0?W:s.jsx(_i,{words:`${$i(R.value)}${L}`,children:W}),A!==null&&s.jsxs(Zp,{"data-unit-band":"",children:[A.oneFigure?s.jsxs(s.Fragment,{children:[" (",s.jsx("span",{"aria-hidden":"true",children:"~"}),s.jsx(zi,{"data-unit-word":"",children:"approximately "}),A.lo]}):A.plusMinus===null?` (${A.lo} to ${A.hi}`:` ± ${A.plusMinus}`,!S&&s.jsx(Lo,{token:R.symbol,spaced:!0}),A.plusMinus===null?")":null]}),x!==null&&s.jsx(mi,{kind:x,elsewhere:v}),b!==null&&s.jsxs(Qp,{"data-unit-currency":"",children:[", ",b]}),I]})}return typeof t!="string"?s.jsx(Di,{$attached:!1,$icon:!1,className:n,children:t}):s.jsx(Lo,{token:t,className:n,spaced:!1})}const ng={between:"space-between",start:"flex-start",center:"center",end:"flex-end"},og={center:"center",start:"flex-start",baseline:"baseline"},rg=p.forwardRef(function({justify:t="between",align:n="center",gap:o,wrap:r=!1,children:a,...l},i){return s.jsx(ag,{ref:i,$justify:t,$align:n,$gap:o,$wrap:r,...l,children:a})}),ag=y.div`
  display: flex;
  align-items: ${({$align:e})=>og[e]};
  justify-content: ${({$justify:e})=>ng[e]};
  gap: ${({$gap:e})=>e?Ht[e]:"var(--gap-related)"};
  ${({$wrap:e})=>e?"flex-wrap: wrap;":""}
  min-width: 0;
`;function Kn(e){const t=Os(e.held);return t===void 0?{label:e.label,tone:e.tone,title:e.title}:{label:e.label,tone:Ni(e.tone),title:e.title??`${e.label}: ${dr(t)}`,held:t}}const sg=.72,ig=.76;function Zo({size:e,kind:t="held",figureSize:n}){return s.jsx("tspan",{dy:n===void 0?-e*.55:-(n*sg-e*ig),fontSize:e,fill:ue[t].color,"data-held-mark":"","data-reckoning-mark":t,children:ue[t].glyph})}function Ky({end:e,x1:t,y1:n,x2:o,y2:r}){return s.jsx("line",{"data-bound":e,x1:t,y1:n,x2:o,y2:r,stroke:"var(--color-text-primary)",strokeWidth:2,opacity:.62,pointerEvents:"none"})}function Bi(e,t){return t===null?e:`${e}, ${t}`}function lg(e){return e===null?{}:{"data-currency-in-name":""}}function Zy({x:e,y:t,size:n,children:o}){return s.jsx("text",{x:e,y:t,textAnchor:"middle",fontSize:n,fill:"var(--color-text-muted)",children:o})}function Ma(e,t){return t?.state!=="held"?e:{...t,value:e}}function xt(e){return e.kind==="continuous"?"ribbon":"dot"}function cg(e){return e.delivery==="acked"}function dg(e){return e.direction==="command"?"outbound":"inbound"}function Hi(e){return e.direction==="command"?"--color-accent-fg":"--color-info-mark"}function po(e){return`${e.direction}/${e.kind}/${e.delivery}`}const ug={"command/event/acked":"in-flight-row","command/discrete/acked":"in-flight-row","command/continuous/acked":"continuous-strip","telemetry/continuous/fire-and-forget":"continuous-strip","telemetry/event/fire-and-forget":"in-flight-row","telemetry/discrete/fire-and-forget":"in-flight-row"};function Cr(e){return ug[po(e)]??null}const Ea=new Set;function Wi(e,t){const n=po(e);if(Ea.has(n))return;Ea.add(n);const o=`Delay rail entry "${t}" is tagged ${n}, and no renderer draws that combination, so it will not appear on the rail. Declare a renderer for it in ui-kit's railTags.ts, or correct the entry's tags.`;Cs()?mc.error(o):console.error(o)}const Ui=16,Ut=Ui/2,Qo=5.5,hg=2,fg=e=>Number.isFinite(e)?e<0?0:e>1?1:e:0;function Lr(e,t,n){return t>0?Math.min(e.length-1,t)/t*n:0}function pg(e,t,n){const o=Math.min(e.length,t);return Math.min(Math.max(1,Math.ceil(n/hg)),Math.max(2,Math.round(o)))}function gg(e,t,n){if(e.length===0)return"";const o=Lr(e,t,n);if(!(o>0))return`M0.00,${Ut.toFixed(2)}`;const r=pg(e,t,o),a=o/n*(t/r),l=e.length-1,i=[];for(let c=0;c<=r;c++){const d=Math.min(c/r*o,o),u=Math.max(0,Math.round((c-.5)*a)),f=Math.min(l,Math.round((c+.5)*a));let g=0;for(let v=u;v<=Math.max(u,f);v++)g=Math.max(g,fg(e[l-Math.min(v,l)]));const m=(c%2===0?-1:1)*g*Qo;i.push(`${d.toFixed(2)},${(Ut+m).toFixed(2)}`)}return`M${i.join(" L")}`}const mg=.25;function vg(e,t,n){const o=Lr(e,t,n);if(!(o>0))return"";const r=e.length-1,a=Math.max(1,Math.min(Math.round(Math.min(e.length,t)),Math.ceil(o/mg))),l=o/n*(t/a),i=[],c=[];for(let d=0;d<a;d++){const u=Math.max(0,Math.round(d*l)),f=Math.min(r,Math.max(u,Math.round((d+1)*l)-1));let g=0,m=0;for(let k=u;k<=f;k++){const S=e[r-k];S&&(Number.isFinite(S.lo)&&(g=Math.min(g,Math.max(-1,S.lo))),Number.isFinite(S.hi)&&(m=Math.max(m,Math.min(1,S.hi))))}const v=d/a*o,x=(d+1)/a*o,b=(Ut-m*Qo).toFixed(2),M=(Ut-g*Qo).toFixed(2);i.push(`${v.toFixed(2)},${b}`,`${x.toFixed(2)},${b}`),c.unshift(`${x.toFixed(2)},${M}`,`${v.toFixed(2)},${M}`)}return`M${i.join(" L")} L${c.join(" L")} Z`}const Ir=.05;function wn(e){return typeof e=="number"&&Number.isFinite(e)&&e>0}const Aa=.02,Ra=1.5,xg=.25,Zn=["--color-data-1","--color-data-2","--color-data-3","--color-data-4"],go=100,dn=30,bg=1.5,Ie=2,yg=4,lt=dn-Ie-yg,Qe=(e,t,n)=>n+(t<=0?0:Math.min(1,e/t))*(go-n*2),on=e=>Ie+(1-Math.max(0,Math.min(1,e)))*lt,Xi=e=>e==="inline"?bg:0;function Qy(e="inline"){const t=Xi(e);return(go-t*2)/3}function Gi({tags:e,who:t}){return Wi(e,t),s.jsx("g",{"data-rail-unrepresented":po(e),"data-rail-entry":t})}function St(e){return e.map((t,n)=>`${n===0?"M":"L"}${t.x.toFixed(2)},${t.y.toFixed(2)}`).join(" ")}function Ta(e,t){if(e.length===0||e[0].age>=t)return e;const n=e.findIndex(c=>c.age>=t);if(n===-1)return[];const o=e[n-1],r=e[n],a=r.age-o.age||1,l=(t-o.age)/a,i=o.value+l*(r.value-o.value);return[{age:t,value:i},...e.slice(n)]}function Ca(e,t){if(e.length===0||e[e.length-1].age<=t)return e;const o=e.findIndex(d=>d.age>t),r=e.slice(0,o),a=e[o],l=r[r.length-1];if(!l)return[{age:t,value:a.value}];const i=a.age-l.age||1,c=(t-l.age)/i;return[...r,{age:t,value:l.value+c*(a.value-l.value)}]}const wg=.25;function fn(e,t){if(e.length===0)return null;const n=e[0],o=e[e.length-1];if(t<=n.age)return n.value;if(t>o.age)return null;if(t===o.age)return o.value;for(let r=1;r<e.length;r++){const a=e[r];if(t<=a.age){const l=e[r-1],i=(t-l.age)/(a.age-l.age||1);return l.value+i*(a.value-l.value)}}return o.value}function kg(e,t,n){const o=t.length>0&&t[t.length-1].age>=n-xg,r=e.map(i=>{if(fn(t,i.age)===null)return!1;let c=Number.POSITIVE_INFINITY,d=Number.NEGATIVE_INFINITY;const u=v=>{v!==null&&(c=Math.min(c,v),d=Math.max(d,v))},f=i.age-Ra,g=i.age+Ra;let m=fn(t,g);if(m===null){if(!o)return!1;m=t[t.length-1].value}u(fn(t,f)),u(m);for(const v of t)v.age>f&&v.age<g&&u(v.value);return i.value<c-Aa||i.value>d+Aa}),a=[];let l=0;for(let i=1;i<=r.length;i++)i<r.length&&r[i]===r[l]||(a.push({from:l,to:Math.min(i,r.length-1),off:r[l]}),l=i);return a}function $g({stream:e,span:t,index:n,padX:o,oneT:r,twoT:a}){const i=`var(${Zn[n%Zn.length]})`,c=p.useId(),d=`cds-ramp-${c}-${n}`,u=`cds-fill-${c}-${n}`,f=`cds-tail-${c}-${n}`,g=Cr(e.tags);if(g!=="continuous-strip")return g===null?s.jsx(Gi,{tags:e.tags,who:e.id}):null;const m=cg(e.tags),v=m?e.inTransit:Ca(e.inTransit,r),x=v.map(D=>({x:Qe(D.age,t,o),y:on(D.value)}));if(x.length===0)return null;const M=(m?[]:Ca(Ta(e.inTransit,r),r*(1+wg))).map(D=>({x:Qe(D.age,t,o),y:on(D.value)})),k=M.length>1&&M[M.length-1].x>M[0].x,S=`${St(x)} L${x[x.length-1].x.toFixed(2)},${(Ie+lt).toFixed(2)} L${x[0].x.toFixed(2)},${(Ie+lt).toFixed(2)} Z`,E=m?Ta(e.echo,a):[],R=E.map(D=>({x:Qe(D.age,t,o),y:on(D.value)})),A=E.map(D=>({x:Qe(D.age,t,o),y:on(fn(e.inTransit,D.age)??D.value)})),L=kg(E,e.inTransit,t),_=v[v.length-1].age,O=fn(E,_),I=E.filter(D=>D.age>_),W=(O===null||I.length===0?I:[{age:_,value:O},...I]).map(D=>({x:Qe(D.age,t,o),y:on(D.value)})),F=W.length>1?`${St(W)} L${W[W.length-1].x.toFixed(2)},${(Ie+lt).toFixed(2)} L${W[0].x.toFixed(2)},${(Ie+lt).toFixed(2)} Z`:null;return s.jsxs("g",{"data-stream-group":e.id,"data-return-leg":m,children:[s.jsxs("defs",{children:[s.jsxs("linearGradient",{id:d,gradientUnits:"userSpaceOnUse",x1:x[0].x,y1:"0",x2:Math.max(x[x.length-1].x,x[0].x+1),y2:"0",children:[s.jsx("stop",{offset:"0",stopColor:i,stopOpacity:"0.10"}),s.jsx("stop",{offset:"1",stopColor:i,stopOpacity:"0.40"})]}),s.jsxs("linearGradient",{id:u,x1:"0",y1:"0",x2:"0",y2:"1",children:[s.jsx("stop",{offset:"0",stopColor:i,stopOpacity:"0.22"}),s.jsx("stop",{offset:"1",stopColor:i,stopOpacity:"0"})]}),k&&s.jsxs("linearGradient",{id:f,gradientUnits:"userSpaceOnUse",x1:M[0].x,y1:"0",x2:M[M.length-1].x,y2:"0",children:[s.jsx("stop",{offset:"0",stopColor:i,stopOpacity:"0.40"}),s.jsx("stop",{offset:"1",stopColor:i,stopOpacity:"0"})]})]}),s.jsx("path",{"data-role":"area",d:S,fill:`url(#${u})`,stroke:"none"}),F&&s.jsx("path",{"data-role":"echo-area",d:F,fill:`url(#${u})`,stroke:"none"}),s.jsx("path",{"data-role":"commanded","data-stream":e.id,d:St(x),fill:"none",stroke:`url(#${d})`,strokeWidth:"0.8",strokeLinejoin:"round",strokeLinecap:"round"}),k&&s.jsx("path",{"data-role":"commanded-tail","data-stream":e.id,d:St(M),fill:"none",stroke:`url(#${f})`,strokeWidth:"0.8",strokeLinejoin:"round",strokeLinecap:"round"}),L.map(D=>D.off?s.jsxs(p.Fragment,{children:[s.jsx("path",{"data-role":"deviation-actual","data-stream":e.id,"data-deviation":"true",d:St(R.slice(D.from,D.to+1)),fill:"none",stroke:"var(--color-warn-mark)",strokeWidth:"1",strokeLinecap:"round"}),s.jsx("path",{"data-role":"deviation-expected","data-stream":e.id,d:St(A.slice(D.from,D.to+1)),fill:"none",stroke:i,strokeWidth:"0.8",strokeDasharray:"2 1.5"})]},D.from):D.to>D.from&&s.jsx("path",{"data-role":"echo","data-stream":e.id,d:St(R.slice(D.from,D.to+1)),fill:"none",stroke:i,strokeWidth:"0.8",strokeLinecap:"round"},D.from))]})}function _g({ribbon:e,padX:t}){const n=`cds-ribbon-fade-${p.useId()}`,o=e.tags,r=Cr(o);if(r!=="continuous-strip")return r===null?s.jsx(Gi,{tags:o,who:e.id}):null;const a=(go-t*2)/3,l=e.wave,i=l??e.amplitudes,c=e.spanSamples??i.length,d=l!==void 0?vg(l,c,a):"",u=l!==void 0?d:gg(e.amplitudes,c,a);if(u===""&&!(l!==void 0&&l.length>0))return null;const f=Math.max(Lr(l??e.amplitudes,c,a),1),g=`var(${Hi(o)})`,m=dg(o)==="outbound",v=m?0:2*a;return s.jsxs("g",{"data-ribbon-group":e.id,"data-ribbon-zone":v===0?"outgoing":"confirmed",transform:`translate(${t+v} ${Ie}) scale(1 ${lt/Ui})`,children:[s.jsx("defs",{children:s.jsxs("linearGradient",{id:n,gradientUnits:"userSpaceOnUse",x1:m?0:f,y1:"0",x2:m?f:0,y2:"0",children:[s.jsx("stop",{offset:"0",stopColor:g,stopOpacity:"0.9"}),s.jsx("stop",{offset:"1",stopColor:g,stopOpacity:"0.1"})]})}),l!==void 0?s.jsxs(s.Fragment,{children:[s.jsx("line",{"data-role":"ribbon-axis",x1:"0",x2:f,y1:Ut,y2:Ut,stroke:`url(#${n})`,strokeWidth:"1",vectorEffect:"non-scaling-stroke"}),d!==""&&s.jsx("path",{"data-role":"ribbon","data-ribbon":e.id,d,fill:`url(#${n})`,stroke:"none"})]}):s.jsx("path",{"data-role":"ribbon","data-ribbon":e.id,d:u,fill:"none",stroke:`url(#${n})`,strokeWidth:"1",strokeLinecap:"round",strokeLinejoin:"round",vectorEffect:"non-scaling-stroke"})]})}function jg({streams:e,ribbons:t=[],"aria-label":n="Controls in flight",variant:o="inline",delayReading:r}){const a=[...e,...t].find(i=>i.oneWaySeconds!==null),l=a?.oneWaySeconds??null;return!a||!wn(l)?null:s.jsx(Yi,{oneWay:l,streams:e,ribbons:t,ariaLabel:n,variant:o,delayReading:r})}function Yi({oneWay:e,streams:t=[],ribbons:n=[],ariaLabel:o="Controls in flight",variant:r,delayReading:a}){const l=`cds-divfade-${p.useId()}`,i=a?.state==="held",c=i?so(a??null).caption:null,{anchor:d,tip:u}=jn(c),f=e>=Ir;if(!f&&n.length===0)return null;const g=3*e,m=e,v=2*e,x=Xi(r),b=Qe(m,g,x),M=Qe(v,g,x),k=t.every(S=>S.inTransit.length===0&&S.echo.length===0)&&n.every(S=>S.amplitudes.length===0);return s.jsxs(Sg,{"data-oneway":e,"data-variant":r,$variant:r,...d,children:[s.jsxs(Mg,{$variant:r,$quiet:k,role:"img","aria-label":Bi(o,c),...lg(c),viewBox:`0 0 ${go} ${dn}`,preserveAspectRatio:"none",children:[s.jsx("defs",{children:s.jsxs("linearGradient",{id:l,gradientUnits:"userSpaceOnUse",x1:"0",y1:Ie,x2:"0",y2:Ie+lt,children:[s.jsx("stop",{offset:"0",stopColor:"var(--color-border-subtle)",stopOpacity:"0.9"}),s.jsx("stop",{offset:"1",stopColor:"var(--color-border-subtle)",stopOpacity:"0"})]})}),(f?t:[]).map((S,E)=>s.jsx($g,{stream:S,span:g,index:E,padX:x,oneT:m,twoT:v},S.id)),n.map(S=>s.jsx(_g,{ribbon:S,padX:x},S.id)),s.jsx("line",{"data-divider":"t",x1:b,x2:b,y1:Ie,y2:Ie+lt,stroke:`url(#${l})`,strokeWidth:"0.4"}),s.jsx("line",{"data-divider":"2t",x1:M,x2:M,y1:Ie,y2:Ie+lt,stroke:`url(#${l})`,strokeWidth:"0.4"}),r==="inline"&&s.jsxs("g",{"data-role":"hover-labels",children:[s.jsxs("text",{x:b,y:Ie-.4,textAnchor:"middle",fontSize:"2",children:[$e(De("s",e),{decimals:1}),i&&s.jsx(Zo,{size:1.2})]}),s.jsxs("text",{x:M,y:Ie-.4,textAnchor:"middle",fontSize:"2",children:[$e(De("s",2*e),{decimals:1}),i&&s.jsx(Zo,{size:1.2})]}),s.jsx("text",{x:Qe(e/2,g,x),y:dn-.6,textAnchor:"middle",fontSize:"2",children:"outgoing"}),s.jsx("text",{x:Qe(1.5*e,g,x),y:dn-.6,textAnchor:"middle",fontSize:"2",children:"echo"}),s.jsx("text",{x:Qe(2.5*e,g,x),y:dn-.6,textAnchor:"middle",fontSize:"2",children:"confirmed"})]})]}),r==="expanded"&&s.jsxs(s.Fragment,{children:[s.jsxs(Eg,{"aria-hidden":"true",children:[s.jsxs("span",{children:["outgoing ",s.jsx("b",{children:"0"})]}),s.jsxs("span",{children:["echo"," ",s.jsx("b",{children:s.jsx(Sa,{value:Ma(De("s",e),a),decimals:1})})]}),s.jsxs("span",{children:["confirmed"," ",s.jsx("b",{children:s.jsx(Sa,{value:Ma(De("s",2*e),a),decimals:1})})]})]}),s.jsxs(Ag,{"aria-hidden":"true",children:[(f?t:[]).map((S,E)=>s.jsxs("span",{children:[s.jsx("i",{style:{background:`var(${Zn[E%Zn.length]})`}}),S.label]},S.id)),n.map(S=>s.jsxs("span",{"data-role":"legend-ribbon",children:[s.jsx("i",{style:{background:`var(${Hi(S.tags)})`}}),S.label]},S.id)),f&&t.length>0&&s.jsxs("span",{"data-role":"legend-deviation",children:[s.jsx("i",{style:{background:"var(--color-warn-mark)"}}),"off-command"]})]})]}),u]})}const Sg=y.div`
  flex: 0 0 auto;
  width: 100%;
  ${({$variant:e})=>e==="expanded"&&"display: flex; flex-direction: column; gap: var(--gap-delay-stream);"}
`,Mg=y.svg`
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
`,Eg=y.div`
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
`,Ag=y.div`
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
`;function La({handle:e,handles:t,"aria-label":n,mode:o,density:r,orientation:a,variant:l="inline"}){const i=t??(e?[e]:[]),c=i.length===1?i[0]:null,d=c?Cr(c.tags):null;if(c&&d===null)return s.jsx(Rg,{tags:c.tags,who:c["aria-label"]});if(c&&d!=="in-flight-row"){const m=c,v=m.effectiveDelaySeconds;return wn(v)?s.jsx(jg,{streams:m.streams??[],ribbons:m.ribbons??[],delayReading:m.delayReading,"aria-label":n??m["aria-label"],variant:l}):null}const u=Ai(i.flatMap(m=>m.inFlight)),g=i.some(m=>m.dismiss)?m=>i.find(v=>v.inFlight.some(x=>x.id===m))?.dismiss?.(m):void 0;return s.jsx(lp,{items:u,"aria-label":n,mode:o,density:r,orientation:a,variant:l,onDismiss:g})}function Rg({tags:e,who:t}){return Wi(e,t??"unnamed handle"),s.jsx("span",{hidden:!0,"data-rail-unrepresented":po(e)})}function Jo(e){const n=At(e)||e.command||"The command",o=e.code===void 0?void 0:Ls(e.code);return o?.kind==="fault"?`${n}: failed, ${o.sentence}.`:`${n}: failed, with no verdict from the game.`}function er(e){return`${At(e)||e.command||"The command"}: never sent. Safe to re-send.`}function qi(e){return`${At(e)||e.command||"The command"}: ${e.warning}`}const Tg={refused:"Refused commands",lost:"Commands with no reply",undelivered:"Commands that were never sent",found:"Unconfirmed commands that answered",failed:"Commands that failed",warned:"Commands likely to be lost"},Cg={refused:"refusal",lost:"unconfirmed command",undelivered:"unsent command",found:"found command",failed:"failed command",warned:"warned command"};function Lg(e,t){return e.kind==="refused"?Et(e.entries[t]):e.kind==="found"?pr(e.entries[t]):e.kind==="failed"?Jo(e.entries[t]):e.kind==="warned"?qi(e.entries[t]):e.kind==="undelivered"?er(e.entries[t]):gr(e.entries[t])}function Ig(e){return e.entries.map((t,n)=>{const o=At(t);return{id:t.id,subject:o||t.command||"",sentence:Lg(e,n),dismissLabel:`Dismiss ${o||Cg[e.kind]}`,tags:t.tags}})}function Pt(e){const{kind:t,onDismiss:n,live:o=!0}=e,r=e["aria-label"]??Tg[t],a=t==="found"?"info":"warn";if(!o&&e.entries.length===0)return null;const l=Ig(e).map(i=>s.jsxs(Og,{role:o?void 0:"listitem",$tone:a,children:[xt(i.tags)==="ribbon"?s.jsx(Dg,{$tone:a,children:i.subject}):s.jsx(Ng,{"aria-hidden":"true",$tone:a,children:Mr(i.subject)}),s.jsx(zg,{children:i.sentence}),n&&s.jsx($r,{type:"button","data-dismiss":"",onClick:c=>{Si(c.currentTarget),n(i.id)},"aria-label":i.dismissLabel,children:"✕"})]},i.id));return o?s.jsx(Fg,{forwardedAs:"div","aria-label":r,"data-command-list":"",additionsOnly:!0,children:l}):s.jsx(Pg,{role:"list","aria-label":r,"data-command-list":"",children:l})}const Vi=C`
  display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: var(--gap-message-stack);
  /* Matches the queue container's inset, so the boxes line up with the tiles above. */
  margin: var(--outset-command-strip);
`,Pg=y.div`
  ${Vi}
`,Fg=y(wt)`
  ${Vi}
  &:empty {
    margin: 0;
  }
`,Og=y.div`
  display: flex;
  align-items: flex-start;
  gap: var(--gap-glyph-box);
  padding: var(--inset-surface);
  border: var(--border-width-hairline) solid ${({$tone:e})=>he[e]};
  border-radius: var(--radius-regular);
  background: ${({$tone:e})=>`color-mix(in srgb, ${he[e]} 18%, var(--color-surface-raised))`};
  color: var(--color-text-primary);
  text-align: left;
`,Ng=y.span`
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
`,Dg=y.span`
  flex: 0 0 auto;
  align-self: center;
  font-size: var(--font-size-compact);
  font-weight: var(--font-weight-bold);
  color: ${({$tone:e})=>Oe[e]};
`,zg=y.span`
  flex: 1 1 auto;
  min-width: 0;
  font-size: var(--font-size-compact);
  line-height: var(--line-height-body);
  /* Wraps, never truncates: the numbers are at the end of the sentence. */
  overflow-wrap: anywhere;
`;function Bt(e,t){if(e===t)return!0;if(e===null||t===null)return e===t;if(Array.isArray(e)||Array.isArray(t))return!Array.isArray(e)||!Array.isArray(t)||e.length!==t.length?!1:e.every((n,o)=>Bt(n,t[o]));if(e instanceof Date||t instanceof Date)return e instanceof Date&&t instanceof Date&&Object.is(e.getTime(),t.getTime());if(e instanceof Set||t instanceof Set){if(!(e instanceof Set)||!(t instanceof Set)||e.size!==t.size)return!1;const n=[...t];return[...e].every(o=>{const r=n.findIndex(a=>Bt(o,a));return r===-1?!1:(n.splice(r,1),!0)})}if(e instanceof Map||t instanceof Map){if(!(e instanceof Map)||!(t instanceof Map)||e.size!==t.size)return!1;for(const[n,o]of e)if(!t.has(n)||!Bt(o,t.get(n)))return!1;return!0}if(typeof e=="object"&&typeof t=="object"){const n=e,o=t,r=new Set;for(const a of Object.keys(n))n[a]!==void 0&&r.add(a);for(const a of Object.keys(o))o[a]!==void 0&&r.add(a);for(const a of r)if(!Bt(n[a],o[a]))return!1;return!0}return!1}function mo(e,t,n,o){const[r,a]=p.useState(o),l=p.useRef(t);l.current=t;const i=p.useRef(n);i.current=n;const c=p.useRef(r);return c.current=r,p.useEffect(()=>{if(!e)return;let d=c.current;const u=()=>{const v=l.current(e);i.current(d,v)||(d=v,a(v))};u(),e.addEventListener("scroll",u,{passive:!0});const f=new ResizeObserver(u);f.observe(e);for(const v of Array.from(e.children))f.observe(v);let g;const m=new MutationObserver(v=>{if(v.some(x=>x.type==="childList")){for(const x of Array.from(e.children))f.observe(x);u();return}g===void 0&&(g=requestAnimationFrame(()=>{g=void 0,u()}))});return m.observe(e,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["style"]}),()=>{e.removeEventListener("scroll",u),f.disconnect(),m.disconnect(),g!==void 0&&cancelAnimationFrame(g)}},[e]),r}function Bg(e){return e.scrollHeight>e.clientHeight||e.scrollWidth>e.clientWidth}function Ki(e){return mo(e,Bg,Object.is,!1)?0:void 0}function Hg({label:e,selected:t,count:n,onToggle:o}){return s.jsxs(Wg,{type:"button",$selected:t,onClick:o,"aria-pressed":t,children:[s.jsx("span",{children:e}),n!==void 0&&s.jsx(Ug,{children:n})]})}const Wg=y.button`
  ${Rr("chip")}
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

  ${Yt}

  @media (pointer: coarse) {
    min-height: var(--touch-target);
  }
`,Ug=y.span`
  font-variant-numeric: tabular-nums;
  font-size: var(--font-size-caption);
  opacity: 0.75;
`;function Xg({value:e,onChange:t,clearLabel:n="Clear search",className:o,...r}){const a=p.useRef(null);return s.jsxs(Gg,{className:o,children:[s.jsx(Yg,{...r,ref:a,type:"search",value:e,onChange:l=>t(l.target.value)}),e!==""&&s.jsx(qg,{children:s.jsx($r,{type:"button","aria-label":n,onClick:()=>{t(""),a.current?.focus()},children:s.jsx(fi,{size:"var(--icon-size-control)"})})})]})}const Gg=y.div`
  position: relative;
  display: flex;
  align-items: center;
`,Yg=y(Gf)`
  && {
    padding-right: var(--inset-field-clearable-end);
  }
`,qg=y.span`
  position: absolute;
  right: 0;
  display: inline-flex;
`;function Jy({segment:e="filters",label:t="Search",placeholder:n="Filter..."}={}){const o=Bc(e),r=[...new Set(o)],[a,l]=p.useState(()=>new Set),[i,c]=p.useState(""),d=p.useId(),u=v=>{l(x=>{const b=new Set(x);return b.has(v)?b.delete(v):b.add(v),b})},f=[...a,i].filter(v=>v.length>0).map(v=>v.toLowerCase()),g=s.jsxs(zs,{gap:"related-packed",children:[s.jsxs(Uf,{children:[s.jsx(Xf,{htmlFor:d,children:t}),s.jsx(Xg,{id:d,value:i,placeholder:n,onChange:c})]}),r.length>0&&s.jsx(rg,{justify:"start",gap:"related-packed",wrap:!0,role:"group","aria-label":"Filters",children:r.map(v=>s.jsx(Hg,{label:v,selected:a.has(v),onToggle:()=>u(v)},v))})]}),m={matches:v=>{const x=v.toLowerCase();return f.every(b=>x.includes(b))},active:f.length>0};return Zi.set(m,g),m}const Zi=new WeakMap;function Qi(e){return Zi.get(e)??null}function ew({filter:e,children:t,fill:n=!1}){return s.jsxs(zs,{gap:"related-dense",fill:n,children:[Qi(e),t]})}const Vg=p.createContext(null),Kg="data-floating-layer",Zg={accent:"var(--color-accent-fg)",warn:"var(--color-warn-mark)"},Qg=24,Jg=96;function e0({children:e,padded:t,caption:n,footer:o,strip:r,shape:a="rounded",edgeCue:l,...i}){const c=a==="circle",d=!c||l===void 0?[]:[l].flat(),u=!c&&r!==void 0&&r!==null&&r!==!1;return s.jsxs(t0,{$padded:t&&!u,$stacked:u,$circle:c,$cued:d.length>0,"data-shape":c?"circle":void 0,...i,children:[u?s.jsxs(s.Fragment,{children:[s.jsx(i0,{$padded:t,children:e}),s.jsx(l0,{"data-framed-display-strip":"",children:r})]}):c&&l!==void 0?s.jsx(n0,{children:e}):e,d.length>0&&s.jsx(s0,{cues:d}),n!=null&&s.jsx(el,{children:n}),o!=null&&s.jsx(c0,{children:o})]})}const t0=y.div`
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
`,n0=y.div`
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
`,We=12,Ia=1,o0=3,Ji=1,r0=100*Ji/200,Pa=e=>e*Math.PI/180;function a0(e,t=r0){const n=Math.min(Math.max(e.span??90,1),359),o=Math.min(Math.max(Number.isFinite(e.grow)?e.grow:0,0),1),r=50,l=50+(Ia+(o0-Ia)*o)*t,i=Pa(e.angle-n/2),c=Pa(e.angle+n/2),d=(f,g)=>`${(50+f*Math.cos(g)).toFixed(3)} ${(50-f*Math.sin(g)).toFixed(3)}`,u=n>180?1:0;return`M${d(r,i)}A${r} ${r} 0 ${u} 0 ${d(r,c)}L${d(l,c)}A${l} ${l} 0 ${u} 1 ${d(l,i)}Z`}function s0({cues:e}){const{ref:t,size:n}=uo({w:100+2*We,h:100+2*We}),o=(100+2*We)/Math.max(n.w,1),r=Ji*o;return s.jsx("div",{ref:t,"aria-hidden":"true",style:{position:"absolute",left:`${-We}%`,top:`${-We}%`,width:`${100+2*We}%`,height:`${100+2*We}%`,pointerEvents:"none"},children:s.jsx("svg",{"aria-hidden":"true","data-edge-cues":"",viewBox:`${-We} ${-We} ${100+2*We} ${100+2*We}`,style:{display:"block",width:"100%",height:"100%",overflow:"visible"},children:e.map(a=>s.jsx("path",{"data-edge-cue":"",d:a0(a,r),fill:Zg[a.tone]},`${a.angle}-${a.tone}`))})})}const i0=y.div`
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
`,l0=y.div`
  flex: 3 1 0;
  display: flex;
  min-height: ${Qg}px;
  max-height: ${Jg}px;
  min-width: 0;
  overflow: hidden;
`,el=y.div`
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
`,c0=y(el)`
  top: auto;
  bottom: var(--offset-frame-footer-bottom);
  left: var(--offset-frame-footer-left);
`,Fa={width:160,height:72},d0=2.5,u0=420;function tw({width:e,height:t,plotHasData:n}){return!n&&e>=Fa.width&&t>=Fa.height?"center":e>=u0&&e>=t*d0?"beside":"inline"}const h0={overlay:C`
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
  `};function f0({placement:e,role:t="status",children:n,...o}){return s.jsx(p0,{$placement:e,role:t,...o,children:n})}const p0=y.div`
  font-size: var(--font-size-compact);
  color: var(--color-text-faint);
  /* No surface token is translucent, so this scrim stays a raw value. */
  background: color-mix(in srgb, var(--color-scrim) 70%, transparent);
  padding: var(--inset-notice-pill);
  border-radius: ${Hc.regular};
  pointer-events: none;

  ${({$placement:e})=>h0[e]}
`,Qn=8;function tl(e){const t=[{cols:1,rows:e}];for(let n=2;n<=e;n++){const o=Math.ceil(e/n);o<(t.at(-1)?.rows??e)&&t.push({cols:n,rows:o})}return t}function nl(e){return e===0?"0px":`(${e}px + var(--gap-related))`}const ol=(e,t)=>`calc(${e} * ${t} + ${(e-1)*Qn}px)`,g0=(e,t,n)=>`calc(${e} * (${t} + ${n+Qn}px) + ${(e-1)*Qn}px)`;function m0(e,t,n,o,r){const a=nl(n),l=tl(e).slice(1).map(({cols:c,rows:d})=>`
  @container grid-squares-width (width >= ${ol(c,t)}) {
    --cell: calc((100cqw - ${c-1} * ${o}) / ${c});
    --rows: ${d};
  }`).join(""),i=c=>`calc(var(--rows) * (${c} + ${a}) + (var(--rows) - 1) * ${o})`;return r!==void 0?`
  --cell: 100cqw;
  --rows: ${e};
  ${l}
  min-height: var(--grid-squares-height, ${i(r)});
`:`
  --cell: 100cqw;
  --rows: ${e};
  ${l}
  min-height: var(--grid-squares-height, clamp(${i(`min(var(--cell), ${t}, 100cqh - ${a})`)}, 100cqh, ${i("var(--cell)")}));
`}function v0(e,t,n,o){const r=tl(e),a=o!==void 0;return r.slice(1).map(({cols:l,rows:i},c)=>`
  @container grid-squares (aspect-ratio >= ${(.88*l/r[c].rows).toFixed(2)}) and ((width >= ${ol(l,t)}) or (height < ${g0(a?i:r[c].rows,o??t,n)})) {
    --cols: ${l};
    --rows: ${i};
  }`).join("")}function x0(e,t){const n=`
  & > * > * {
    --grid-square-heading: ${e===0?"0px":`calc${nl(e)}`};
  }`;return e===0||t===void 0?n:`${n}
  @container (width < ${t}px) or (height < ${t+e+Qn}px) {
    & > * > * {
      --grid-square-heading: 0px;
    }
    & > * [data-grid-square-heading] {
      display: none;
    }
  }`}function Oa({unconfirmed:e,failed:t,answered:n,tiny:o}){const r=[{count:e,word:o?"no reply":"unconfirmed"},{count:t,word:"failed"},{count:n,word:"answered"}].filter(l=>l.count>0);if(o)return r.map(l=>`${l.count} ${l.word}`).join(", ");const a=l=>l===1?"command":"commands";if(r.length>1){const l=r[r.length-1];return`${r.map(i=>`${i.count} ${i.word}`).join(", ")} ${a(l.count)}`}return t>0?`${t} ${a(t)} failed`:e>0?`${e} ${a(e)} unconfirmed`:n>0?`${n} answered`:""}function b0(e){const t=new Set;return e.map(n=>{const o=n.inFlight.filter(r=>t.has(r.id)?!1:(t.add(r.id),!0));return o.length===n.inFlight.length?n:{...n,inFlight:o}})}function rn(e){const t=new Set;return e.filter(n=>t.has(n.id)?!1:(t.add(n.id),!0))}function y0(e){const t=new Map;for(const n of e)for(const o of n.warnings??[]){const r=`${o.command}\0${o.label}\0${o.warning}`;t.has(r)||t.set(r,{...o,id:r,tags:n.tags})}return[...t.values()]}const w0=360,k0=.7;function $0(e){const n=e?.closest("[data-panel-body]")?.clientHeight??0;return n>0?n:null}const Na=new Map,_0=new Set(["overdue","lost"]);function j0(e){const t=new Set,n=new Set;for(const o of e){for(const r of o.refusals??[])t.add(r.id);for(const r of o.failures??[])t.add(r.id);for(const r of o.undelivered??[])t.add(r.id);for(const r of o.founds??[])(r.outcome==="ran"?n:t).add(r.id)}return{failed:t,ran:n}}function S0(e){const t=new Map;for(const d of e)for(const u of d.inFlight)u.settling||t.set(u.id,{handleId:d.id,row:u});const{failed:n,ran:o}=j0(e),[r,a]=p.useState({last:Na,settling:Na}),l=[...r.last].filter(([d])=>!t.has(d));if(l.length>0||t.size!==r.last.size||[...t].some(([d,u])=>r.last.get(d)?.row!==u.row)){const d=l.map(([u,f])=>{const g=n.has(u)||_0.has(f.row.predictedPhase)&&!o.has(u)?"failed":"confirmed",m=g==="confirmed"?ka(f.row):0;return[u,{...f,row:{...f.row,settling:g,settleSeconds:m}}]});a({last:t,settling:d.length===0?r.settling:new Map([...r.settling,...d])})}const c=p.useRef(new Map);return p.useEffect(()=>{const d=c.current;for(const[u,f]of r.settling){if(d.has(u))continue;const g=setTimeout(()=>{d.delete(u),a(m=>{const v=new Map(m.settling);return v.delete(u),{...m,settling:v}})},(f.row.settleSeconds??0)*1e3+xn);d.set(u,g)}},[r.settling]),p.useEffect(()=>{const d=c.current;return()=>{for(const u of d.values())clearTimeout(u)}},[]),r.settling.size===0?e:e.map(d=>{const u=[...r.settling.values()].filter(f=>f.handleId===d.id&&!t.has(f.row.id)).map(f=>f.row.settling==="confirmed"&&n.has(f.row.id)?{...f.row,settling:"failed",settleSeconds:0}:f.row.settling==="failed"&&o.has(f.row.id)?{...f.row,settling:"confirmed",settleSeconds:ka(f.row)}:f.row);return u.length===0?d:{...d,inFlight:[...d.inFlight,...u]}})}function M0(e){if(xt(e.tags)==="ribbon"){const t=e.effectiveDelaySeconds,n=e.ribbons?.length??0,o=e.streams?.length??0;return wn(t)?n>0||(t??0)>=Ir&&o>0:!1}return e.inFlight.length>0}function rl({tiny:e}={}){const t=td(),n=fr();p.useEffect(()=>n?nd(n):void 0,[n]);const o=b0(S0(t)).filter(M0),r=y0(t),a=rn(t.flatMap($=>($.refusals??[]).map(X=>({...X,tags:$.tags})))),l=rn(t.flatMap($=>($.losses??[]).map(X=>({...X,tags:$.tags})))),i=rn(t.flatMap($=>($.founds??[]).map(X=>({...X,tags:$.tags})))),c=rn(t.flatMap($=>($.undelivered??[]).map(X=>({...X,tags:$.tags})))),d=rn(t.flatMap($=>($.failures??[]).map(X=>({...X,tags:$.tags})))),u=a.length+c.length+d.length,f=o.length>0||u>0||l.length>0||i.length>0||r.length>0,[g,m]=p.useState(!1),[v,x]=p.useState(!1),[b,M]=p.useState(!1),k=g||v&&!b;p.useEffect(()=>{f||(m(!1),x(!1),M(!1))},[f]);const S=p.useId(),E=p.useRef(null),[R,A]=p.useState(null);p.useLayoutEffect(()=>{if(!k){A(null);return}const $=()=>A($0(E.current));$();const X=E.current?.closest("[data-panel-body]");if(!X||typeof ResizeObserver>"u")return;const ee=new ResizeObserver($);return ee.observe(X),()=>ee.disconnect()},[k]);const L=R!==null&&R<w0,_=k&&(!g||L),O=[...o.filter($=>xt($.tags)==="ribbon"),...o.filter($=>xt($.tags)!=="ribbon")],I=o.some($=>xt($.tags)==="ribbon"),W=O.filter($=>xt($.tags)!=="ribbon"),F=o.find($=>wn($.effectiveDelaySeconds))?.effectiveDelaySeconds??null,D=k&&!I&&wn(F)&&F>=Ir,Y=Ai(o.filter($=>xt($.tags)!=="ribbon").flatMap($=>$.inFlight)),fe=t.some($=>$.dismiss&&($.refusals?.length??0)>0)?$=>{for(const X of t)X.refusals?.some(ee=>ee.id===$)&&X.dismiss?.($)}:void 0,pe=t.some($=>$.dismiss&&($.losses?.length??0)>0)?$=>t.find(X=>X.losses?.some(ee=>ee.id===$))?.dismiss?.($):void 0,be=t.some($=>$.dismiss&&($.undelivered?.length??0)>0)?$=>t.find(X=>X.undelivered?.some(ee=>ee.id===$))?.dismiss?.($):void 0,ie=t.some($=>$.dismiss&&($.failures?.length??0)>0)?$=>{for(const X of t)X.failures?.some(ee=>ee.id===$)&&X.dismiss?.($)}:void 0,ve=t.some($=>$.dismiss&&($.founds?.length??0)>0)?$=>{for(const X of t)X.founds?.some(ee=>ee.id===$)&&X.dismiss?.($)}:void 0;return s.jsxs(E0,{ref:E,"data-panel-rail-frame":"","data-overlays":_||void 0,style:_&&R!==null?{"--panel-rail-overlay-height":`${Math.floor(R*k0)}px`}:void 0,$tiny:e,$hasContent:f,onMouseEnter:()=>{M(!1),x(!0)},onMouseLeave:()=>x(!1),children:[t.length>0&&s.jsxs(wt,{visuallyHidden:!0,additionsOnly:!0,children:[a.map($=>s.jsxs("span",{children:[Et($)," "]},`refusal:${$.id}`)),l.map($=>s.jsxs("span",{children:[gr($)," "]},`loss:${$.id}`)),c.map($=>s.jsxs("span",{children:[er($)," "]},`undelivered:${$.id}`)),d.map($=>s.jsxs("span",{children:[Jo($)," "]},`failure:${$.id}`)),i.map($=>s.jsxs("span",{children:[pr($)," "]},`found:${$.id}`)),r.map($=>s.jsx("span",{children:qi($)},`warning:${$.id}`))]}),f?s.jsxs("div",{"data-panel-rail-opening":"",children:[s.jsxs(R0,{"data-panel-rail":"","data-grown":k,"data-pinned":g,"data-suppress-hover":b,onKeyDown:$=>{$.key==="Escape"&&g&&($.stopPropagation(),m(!1),M(!0))},children:[k&&Y.length>0&&!I&&!D&&s.jsx(Da,{children:s.jsx($a,{items:Y,height:L0})}),s.jsx(_e,{text:!k&&u>0?[...a.map(Et),...c.map(er),...d.map(Jo)].join(" "):!k&&Y.length>0?`In flight: ${Y.filter($=>!$.settling).map($=>$.label).join(", ")}`:null,children:s.jsx(T0,{type:"button","aria-expanded":g,"aria-controls":S,"aria-label":"Signal-delay detail",onClick:()=>{m($=>{const X=!$;return X||M(!0),X})},children:s.jsx(O0,{"aria-hidden":"true",hidden:!k,children:"▲"})})}),s.jsxs(I0,{id:S,"data-panel-rail-detail":"",children:[D&&F!==null&&s.jsx(Yi,{oneWay:F,variant:"expanded",ariaLabel:"Delay detail"}),O.filter($=>!k||xt($.tags)==="ribbon").map($=>s.jsx(La,{handle:$,variant:k?"expanded":"rail","aria-label":$["aria-label"]??(k?"Delay detail":void 0)},$.id)),k&&W.length>0&&s.jsx(La,{handles:W,variant:"expanded","aria-label":"Commands in flight"},"queue"),!k&&(u>0||l.length>0||i.length>0||r.length>0)&&s.jsxs(P0,{children:[(u>0||l.length>0)&&s.jsx(za,{children:Oa({unconfirmed:l.length,failed:u,answered:i.length,tiny:e===!0})}),r.length>0&&s.jsx(za,{children:r.length===1?"1 warning":`${r.length} warnings`}),i.length>0&&u===0&&l.length===0&&s.jsx(F0,{children:Oa({unconfirmed:0,failed:0,answered:i.length,tiny:e===!0})})]})]}),k&&Y.length>0&&(I||D)&&s.jsx(Da,{"data-over-graph":"true",children:s.jsx($a,{items:Y,height:C0})})]}),k&&r.length>0&&s.jsx(Pt,{kind:"warned",entries:r,live:!1}),k&&a.length>0&&s.jsx(Pt,{kind:"refused",entries:a,onDismiss:fe,live:!1}),k&&l.length>0&&s.jsx(Pt,{kind:"lost",entries:l,onDismiss:pe,live:!1}),k&&c.length>0&&s.jsx(Pt,{kind:"undelivered",entries:c,onDismiss:be,live:!1}),k&&d.length>0&&s.jsx(Pt,{kind:"failed",entries:d,onDismiss:ie,live:!1}),k&&i.length>0&&s.jsx(Pt,{kind:"found",entries:i,onDismiss:ve,live:!1})]}):null]})}const E0=y.div`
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
`,A0=C`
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
`,R0=y.div`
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
    ${A0}
  }
`,T0=y.button`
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

  ${_n}

  &[aria-expanded="true"] {
    pointer-events: none;
  }

`,C0=86,L0=40,Da=y.div`
  pointer-events: none;

  &[data-over-graph="true"] {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
  }
`,I0=y.div`
  display: contents;
`,za=y.span`
  color: ${Oe.warn};
`,P0=y.span`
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
`,F0=y.span`
  color: var(--color-info-text);
`,O0=y.span`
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
`,al=p.createContext(null);function nw({badges:e,children:t}){return s.jsx(al.Provider,{value:e,children:t})}function N0(){return p.useContext(al)}function tr({severity:e,count:t=1,label:n,hidden:o}){const r=t>1;return s.jsx(D0,{"data-panel-status-dot":"","data-severity":e,hidden:o,role:"img","aria-label":n??(r?`${t} ${mn[e]}`:mn[e]),$mark:he[e],$digits:r?String(t).length:1,children:r&&s.jsx(z0,{$fill:Un[e],$ink:hr[e],children:s.jsx(B0,{"aria-hidden":"true",children:s.jsx("text",{x:"50%",y:"50%",dy:"0.365em",textAnchor:"middle",children:t})})})})}const Ba="8px",D0=y.span`
  position: relative;
  flex: 0 0 auto;
  display: inline-flex;
  &[hidden] {
    display: none;
  }
  align-items: center;
  justify-content: center;
  /* One fixed diameter whether or not a count is shown; the count is out of flow, so it cannot affect this box's size. */
  height: ${Ba};
  /* The count's own size, so the width below can be counted in its digits. Digits this size are six pixels tall, which centre in the eight-pixel dot on whole pixels; at seven they are five, and one engine places the baseline half a pixel above or below the middle. */
  font-size: 8px;
  /* More than one digit grows the dot sideways into a pill, keeping its height and its place on the title's line. */
  width: ${({$digits:e})=>e>1?`calc(${e}ch + 4px)`:Ba};
  border-radius: ${({$digits:e})=>e>1?"var(--radius-pill)":"var(--radius-circle)"};
  background: ${({$mark:e})=>e};
  /* A rim in a lighter tint of the dot's own fill plus a glow bloom, so the dot reads as a lit indicator. */
  box-shadow:
    0 0 0 1px color-mix(in srgb, ${({$mark:e})=>e} 78%, white),
    0 0 4px 1px ${({$mark:e})=>e};
`,z0=y.span`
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
`,B0=y.svg`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  fill: currentColor;
`,H0=()=>()=>{},Ha=()=>Wc;function sl(){const e=Bs();return p.useSyncExternalStore(e?e.subscribe:H0,e?e.getBreakdown:Ha,e?e.getBreakdown:Ha)}const W0=()=>()=>{},Wa=()=>null;function U0(){const e=Bs();return p.useSyncExternalStore(e?e.subscribe:W0,e?e.getSummary:Wa,e?e.getSummary:Wa)}const Pr=C`
  font-size: var(--font-size-value);
  font-weight: var(--font-weight-semibold);
  letter-spacing: calc(0.15em * var(--tracking-scale));
  text-transform: uppercase;
  color: var(--color-text-dim);
`,X0=12;function G0(e,t){if(!e||typeof document>"u")return 0;const n=e.cloneNode(!0);n.textContent=t,n.style.position="fixed",n.style.visibility="hidden",n.style.pointerEvents="none",n.style.left="-99999px",n.style.top="-99999px",n.style.width="max-content",n.style.maxWidth="none",document.body.appendChild(n);const o=n.getBoundingClientRect().width;return document.body.removeChild(n),o}function Y0(e,t,n){if(t<=0||n.length===0||n[0]<=0)return 0;for(let o=0;o<n.length;o++){const r=o<e?t-X0:t;if(n[o]<=r)return o}return n.length-1}function q0(e,t,n){const[o,r]=p.useState(0),a=p.useRef(o);a.current=o;const l=[t,...n].join(`
`),i=p.useCallback(()=>{const c=e.current,d=l.split(`
`);if(!c||d.length<2){a.current!==0&&(a.current=0,r(0));return}const u=d.map(g=>G0(c,g)),f=Y0(a.current,c.clientWidth,u);f!==a.current&&(a.current=f,r(f))},[e,l]);return p.useLayoutEffect(()=>{i()},[i]),p.useEffect(()=>{const c=e.current;if(!c||typeof ResizeObserver>"u")return;const d=new ResizeObserver(()=>i());return d.observe(c),()=>d.disconnect()},[e,i]),{index:o,compacted:o>0}}const V0=24;function K0(e,t,n,o,r=!0){if(t<=0||n<=0)return e;const a=o!==void 0&&o>0&&o!==n;return e&&!a&&r?!(t>n+V0):n>t}function Io(e,t={},n,o){const r=e?.parentNode;if(!e||!r)return 0;const a=e.cloneNode(!0);n!==void 0&&(a.textContent=n),Object.assign(a.style,{position:"absolute",visibility:"hidden",pointerEvents:"none",top:"0",left:"0",width:"max-content",minWidth:"0",maxWidth:"none",...t}),a.setAttribute("aria-hidden","true"),o?.(a),r.insertBefore(a,e.nextSibling);const l=a.getBoundingClientRect().width;return r.removeChild(a),l}const Z0={flexDirection:"row",flexWrap:"nowrap",padding:"0",border:"0"},il='[data-panel-status-dot][data-severity="neutral"]';function Q0(e){e.querySelector(il)?.removeAttribute("hidden")}function gt(e){return Number.parseFloat(e)||0}function J0(e,t,n,o,r){const[a,l]=p.useState(!1),[i,c]=p.useState(!0),d=p.useRef(a);d.current=a;const u=p.useRef(void 0),f=p.useRef(void 0),g=p.useRef(!1),m=p.useRef(o);m.current=o;const v=p.useCallback(()=>{const b=e.current;if(!b)return;const M=getComputedStyle(b),k=b.getBoundingClientRect().width-gt(M.paddingLeft)-gt(M.paddingRight),S=Io(t.current,{},m.current),E=Io(n.current,Z0),R=n.current?.closest("[data-panel-aside-expand]")?.parentElement,A=R?getComputedStyle(R):null,L=S===0||E===0?S+E:S+gt(M.columnGap)+gt(A?.paddingLeft??"")+gt(A?.paddingRight??"")+E,_=r?.current??null;if(_?.querySelector(il)&&k>0){const F=Io(_,{display:"inline-flex"},void 0,Q0);F>0&&c(S===0||S+gt(M.columnGap)+gt(A?.paddingLeft??"")+gt(A?.paddingRight??"")+F<=k)}const O=d.current,I=k>0&&f.current!==void 0&&k<f.current;O&&I&&(g.current=!0);const W=K0(O,k,L,u.current,g.current);W!==O&&(g.current=W&&I),k>0&&(f.current=k),L>0&&(u.current=L),W!==d.current&&(d.current=W,l(W))},[e,t,n,r]),x=p.useRef({title:null,aside:null,observer:null});return p.useLayoutEffect(()=>{const b=t.current,M=n.current,k=x.current;if(k.observer===null||k.title!==b||k.aside!==M){k.observer?.disconnect(),k.title=b,k.aside=M,k.observer=typeof MutationObserver>"u"?null:new MutationObserver(()=>v());for(const E of[b,M])E&&k.observer?.observe(E,{subtree:!0,childList:!0,characterData:!0,attributes:!0});const S=r?.current;S&&k.observer?.observe(S,{subtree:!0,childList:!0,characterData:!0}),v();return}k.observer.takeRecords().length>0&&v()}),p.useEffect(()=>{const b=x.current;return()=>{b.observer?.disconnect(),b.observer=null}},[]),p.useEffect(()=>{const b=e.current;if(!b||typeof ResizeObserver>"u")return;const M=new ResizeObserver(()=>v());return M.observe(b),n.current&&M.observe(n.current),()=>M.disconnect()},[e,n,v]),{collapsed:a,neutralDotFits:i}}const ll=p.createContext("full"),em=ll.Provider;function ow(){return p.useContext(ll)}const vo=p.createContext(null);function cl({children:e}){const[t,n]=p.useState(null),o=p.useMemo(()=>({scroller:t,registerScroller:n}),[t]);return s.jsx(vo.Provider,{value:o,children:e})}function tm({children:e}){return s.jsx(cl,{children:e})}const dl=`
  & > [${Ws}] {
    flex: 1 1 auto;
    min-height: var(--size-section-fill-floor);
  }
`,Jn=y.div`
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
  ${({$hoverTitle:e})=>e?_n:""}
  /* A hand-composed panel can put sections straight in here, so this box owns the leftover height. */
  ${dl}
`,nm=y.h3`
  margin: 0;
  /* No top inset: PanelHeader__Row carries it, so the header pays for it once. */
  padding: var(--inset-panel-header);
  ${Pr}
  /* Flush, so the all-caps glyphs centre on the box the row aligns the aside against. */
  line-height: var(--line-height-flush);
  /* One line always: a wrapped title would push the aside down. */
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`,ul=p.forwardRef(function({compact:t,children:n,...o},r){const a=p.useRef(null),l=typeof n=="string"?n:"",i=t===void 0||l===""?om:typeof t=="string"?[t]:t,{index:c,compacted:d}=q0(a,l,i);return s.jsx(_e,{text:d?l:void 0,children:s.jsx(nm,{...o,ref:u=>{if(a.current=u,typeof r=="function"){r(u);return}r&&(r.current=u)},"aria-label":d?l:void 0,children:c===0?n:i[c-1]})})}),om=[],rm=y.div`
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
`,am=y.div`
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
`,sm=y.span`
  display: flex;
  flex: 0 0 0;
  width: 0;
  overflow: hidden;
  visibility: hidden;
  & > *::before {
    content: "\\00a0";
  }
`,im=y.div`
  display: flex;
  align-items: center;
  gap: var(--gap-panel-aside);
  /* Never grows or wraps: an aside that stops fitting collapses to the dots. */
  justify-content: flex-end;
  flex-shrink: 0;
  /* Mirrors PanelTitle's inset so the badges line up with the title. No left inset: the title's own and the row's gap already part the two. */
  padding: var(--inset-panel-header);
  padding-left: 0;
`,lm=y.details`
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
    ${Yt}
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

  ${({$collapsed:e})=>e&&C`
      & > summary {
        display: inline-flex;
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
`,Ua=y.div`
  display: flex;
  align-items: center;
  gap: var(--gap-panel-aside);

  &[data-panel-aside-group="readouts"] {
    border-left: var(--border-width-hairline) solid var(--color-border-subtle);
    padding-left: var(--gap-panel-aside);
  }
`;function cm({controls:e,readouts:t}){return e===null||t===null?s.jsxs(s.Fragment,{children:[e,t]}):s.jsxs(s.Fragment,{children:[s.jsx(Ua,{"data-panel-aside-group":"controls",children:e}),s.jsx(Ua,{"data-panel-aside-group":"readouts",children:t})]})}const dm=120,hl=p.createContext([]);function fl(e){const t=e.map(n=>n.labels.length===0?`${n.count} ${mn[n.severity]}`:`${mn[n.severity]}: ${n.labels.join(", ")}`);return t.length===0?null:t.join(`
`)}function pl({title:e,compactTitle:t,aside:n,toolbar:o,...r}){const a=sl(),l=p.useRef(null),i=p.useRef(null),c=p.useRef(null),d=p.useRef(null),u=p.useRef(null),{collapsed:f,neutralDotFits:g}=J0(l,i,c,typeof e=="string"?e:void 0,u),[m,v]=p.useState(!1),[x,b]=p.useState(!1),M=p.useRef(null),k=p.useCallback(()=>{M.current!==null&&clearTimeout(M.current),M.current=null},[]);p.useEffect(()=>{f||(v(!1),b(!1))},[f]),p.useEffect(()=>k,[k]);const S=f&&(m||x);p.useEffect(()=>{if(!S)return;const _=I=>{I.key==="Escape"&&d.current?.contains(document.activeElement)&&(I.stopPropagation(),k(),b(!1),v(!1),u.current?.focus())},O=I=>{d.current?.contains(I.target)||(k(),b(!1),v(!1))};return document.addEventListener("keydown",_,!0),document.addEventListener("pointerdown",O,!0),()=>{document.removeEventListener("keydown",_,!0),document.removeEventListener("pointerdown",O,!0)}},[S,k]);const E=p.useContext(hl),R=f&&[fl(a),...E].filter(Boolean).join(`
`)||null,{anchor:A,tip:L}=jn(S?null:R);return s.jsxs(rm,{ref:l,"data-panel-header":"",...r,children:[s.jsxs(am,{children:[e!==void 0&&s.jsx(ul,{ref:i,compact:t,children:e}),s.jsx(sm,{"aria-hidden":"true",children:s.jsx(Vn,{children:null})})]}),n!==void 0&&s.jsx(im,{children:s.jsxs(lm,{ref:d,"data-panel-aside-expand":"","data-hovering":f&&x?"":void 0,$collapsed:f,open:f?m:!0,onToggle:_=>{f&&(v(_.currentTarget.open),_.currentTarget.open||b(!1))},onPointerEnter:_=>{!f||_.pointerType==="touch"||(k(),b(!0))},onPointerLeave:_=>{_.pointerType!=="touch"&&(k(),M.current=setTimeout(()=>{M.current=null,b(!1)},dm))},children:[s.jsxs("summary",{ref:u,"data-tooltip":A["data-tooltip"],onPointerDown:A.onPointerDown,onPointerUp:A.onPointerUp,onFocus:A.onFocus,onBlur:A.onBlur,"aria-description":R??void 0,"aria-label":a.length===0&&E.length===0?"Panel status and controls":`${[...a.map(_=>`${_.count} ${mn[_.severity]}`),...E].join(", ")}. Panel status and controls`,children:[a.map(_=>s.jsx(tr,{severity:_.severity,count:_.count},_.severity)),E.length>0?s.jsx(tr,{severity:"neutral",count:E.length,label:E.join(", "),hidden:!g}):null,s.jsx("span",{"data-panel-aside-chevron":"","aria-hidden":"true"})]}),L,s.jsx(em,{value:f?"collapsed":"full",children:s.jsx("div",{"data-panel-aside-full":"",ref:c,children:n})})]})}),o!==void 0&&s.jsx(gl,{children:o})]})}const gl=y.div`
  ${Rr("panel-toolbar")}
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
`,ml="44px",Xa="32px",vl=`scroll-padding-block: ${ml};`,um=y.div`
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
  ${vl}
  ${_n}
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
  ${({$loneFrame:e})=>e?`@container (width < ${hm}) {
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
  ${vn} {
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
          ${vn} {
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
  ${dl}
  /* A lone drawing is the whole body, so nothing squeezes it and it keeps giving room back. */
  ${({$loneFrame:e})=>e?`& > [${Ws}] {
           min-height: 0;
         }`:""}
`,hm="25rem";function xl({children:e,fitToSize:t,loneFrame:n,hoverTitle:o,...r}){const l=p.useContext(vo)?.registerScroller,[i,c]=p.useState(null),d=p.useCallback(f=>{l?.(f),c(f)},[l]),u=Ki(i);return s.jsx(um,{ref:d,tabIndex:u,"data-panel-body":"",$fitToSize:t,$loneFrame:n,"data-panel-lone-frame":n?"":void 0,$hoverTitle:o,...r,children:e})}const fm="13rem",bl=y.div`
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
  & > [${Uc}] {
    grid-column: 1 / -1;
  }
  /* A grid opened only to carry the augment slot, with nothing bound, takes no gap above it: a filling section reaches the body's bottom inset. */
  &:empty {
    display: none;
  }
`,pm=y.div`
  align-self: stretch;
  display: flex;
  flex-direction: column;
  gap: var(--gap-panel-sections);
  /* The same space above as between two sections of the grid */
  margin-top: calc(var(--gap-panel-sections) - var(--gap-tiny-content));
  &:empty {
    display: none;
  }
`;function gm({children:e,hoverTitle:t}){const n=p.useRef(null),o=p.useRef(null),{fits:r,extraShown:a}=xm(n,o);return s.jsx(mm,{ref:n,$fits:r,"data-panel-fit-body":"","data-fit-extra-hidden":a?void 0:"",children:s.jsx(vm,{ref:o,$fits:r,$hoverTitle:t,"data-panel-fit-shifted":r&&t?"":void 0,children:e})})}const mm=y.div`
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
`,vm=y.div`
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
          ${vn} {
            & > ${bl} {
              max-width: 100%;
              min-width: 0;
            }
          }
        `}
  /* A query container, so a tiny presentation sizes its headline in cqw against the tile rather than the viewport. */
  container-type: inline-size;
`;function xm(e,t){const[n,o]=p.useState({fits:!0,extraShown:!0}),r=p.useRef(0);return p.useLayoutEffect(()=>{const a=e.current,l=t.current;if(!a||!l)return;const i=()=>{const f=a.clientHeight,g=Ga(l,!1),m=Ga(l,!0);m>g&&(r.current=m-g);const v={fits:Ya(g,f),extraShown:Ya(g+r.current,f)};o(x=>x.fits===v.fits&&x.extraShown===v.extraShown?x:v)};if(i(),typeof ResizeObserver>"u")return;const c=new ResizeObserver(i),d=()=>{c.observe(a),c.observe(l);for(const f of Array.from(l.children))c.observe(f)};d();const u=new MutationObserver(()=>{d(),i()});return u.observe(l,{childList:!0}),()=>{c.disconnect(),u.disconnect()}},[e,t]),n}function Ga(e,t){const n=Array.from(e.children).filter(o=>(t||!o.hasAttribute("data-fit-extra"))&&o.getClientRects().length>0).map(o=>o.getBoundingClientRect());return n.length===0?e.scrollHeight:Math.max(...n.map(o=>o.bottom))-Math.min(...n.map(o=>o.top))}function Ya(e,t){return e<=t}const bm=y.div`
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
`,ym=y.div`
  flex: 1;
  min-height: 0;
  overflow: auto;
  padding-inline: var(--bleed-inline);
  ${vl}
  ${_n}
  /* The glow indicators show scroll state, so the native bar is hidden. */
  scrollbar-width: none;
  -ms-overflow-style: none;
  &::-webkit-scrollbar {
    width: 0;
    height: 0;
    display: none;
  }
`,eo=y.div`
  position: absolute;
  /* Flush with the scroller's edges: the body's inset is inside the scroller, so nothing pads this. */
  left: 0;
  right: 0;
  ${({$position:e})=>e==="top"?"top: 0;":"bottom: 0;"}
  /* The box both layers fade within; each sets its own reach in its gradient stops. */
  height: ${ml};
  /* The audit reads the mask depth from the gradient stops, not from this height. */
  ${Cp("panel-scroll-glow")}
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
      black ${Xa},
      black calc(100% - ${Xa}),
      transparent
    );
  }
  /* Widget-internal stacking, off the app-global z ladder so it never lifts over dashboard chrome. */
  z-index: 1;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,Fr=p.forwardRef(function({children:t,framed:n,maxHeight:o,...r},a){const l=p.useRef(null),[i,c]=p.useState(null),d=p.useCallback(g=>{l.current=g,c(g)},[]);p.useImperativeHandle(a,()=>l.current);const u=mo(i,Nr,Dr,Or),f=Ki(i);return s.jsxs(bm,{...r,$framed:n,$maxHeight:o,children:[s.jsx(ym,{ref:d,tabIndex:f,"data-scroll-area-inner":"",children:t}),s.jsx(eo,{$position:"top",$visible:u.top}),s.jsx(eo,{$position:"bottom",$visible:u.bottom})]})});function wm(e){const t=Number.parseFloat(e);if(Number.isFinite(t)){if(e.endsWith("px"))return t;if(e.endsWith("rem")){const n=typeof document>"u"?16:Number.parseFloat(getComputedStyle(document.documentElement).fontSize||"16");return t*(Number.isFinite(n)?n:16)}}}const qa="14rem",km=5,$m="45%",_m=`min(${Yc(1,km).pxH}px, ${$m})`;function Va(e,t){return e==="start"?`minmax(0, ${t}) minmax(0, 1fr)`:`minmax(0, 1fr) minmax(0, ${t})`}const jm=y.div`
  flex: 1;
  min-height: 0;
  min-width: 0;
  display: grid;
  gap: 0;
  /* Every track is minmax(0, ...), or a sidebar with its own ScrollArea floors at its content and is clipped instead of scrolling. */
  ${({$axis:e,$side:t,$size:n})=>e==="inline"?`grid-template-columns: ${Va(t,n)};
         grid-template-rows: minmax(0, 1fr);`:`grid-template-columns: minmax(0, 1fr);
         grid-template-rows: ${Va(t,n)};`}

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
`;function Sm({side:e="end",size:t,placement:n="auto",railBand:o,children:r,...a}){const{ref:l,size:i}=uo({w:1,h:1}),c=wm(t??qa),d=i.w<=1||c===void 0||i.w>=c*2,u=n==="below"?"block":(n==="beside"||i.w>=i.h)&&d?"inline":"block",f=t??(u==="inline"?qa:_m);return s.jsx(jm,{ref:l,"data-panel-split":u,$axis:u,$side:e,$size:f,$railBand:o,...a,children:r})}const Mm=y(Fr)`
  /* Longhands, because jsdom drops a shorthand made of var() calls. */
  & > [data-scroll-area-inner] {
    padding-top: var(--inset-panel-top);
    padding-right: var(--gutter-panel);
    padding-bottom: var(--inset-panel-bottom);
    padding-left: var(--gutter-panel);
  }
`,Em=y.div`
  display: flex;
  flex-direction: column;
  /* Grid items floor at min-content, which would let the ScrollArea grow the track instead of scrolling. */
  min-width: 0;
  min-height: 0;
`;function yl({children:e,...t}){return s.jsx(Em,{"data-panel-sidebar":"",...t,children:s.jsx(Mm,{children:e})})}const Or={top:!1,bottom:!1};function Nr(e){return{top:e.scrollTop>1,bottom:e.scrollTop+e.clientHeight<e.scrollHeight-1}}function Dr(e,t){return e.top===t.top&&e.bottom===t.bottom}const Am=y.div`
  position: relative;
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
`;function wl({children:e,railBandAbove:t,...n}){const o=p.useContext(vo),r=o?.scroller??null;p.useEffect(()=>{},[o]);const a=mo(r,Nr,Dr,Or);return s.jsxs(Am,{...n,children:[e,s.jsx(eo,{$position:"top",$visible:a.top&&!t}),s.jsx(eo,{$position:"bottom",$visible:a.bottom})]})}function Rm(e,t){if(e===void 0||e.length===0)return t??[];if(t===null||t.length===0)return e;const n=new Set(e.map(o=>o.id));return[...e,...t.filter(o=>!n.has(o.id))]}const rw=["sections","actions"],an=Object.freeze({});function Tm({summary:e}){const t=p.useRef(e.severity),[n,o]=p.useState(0);p.useEffect(()=>{t.current!==e.severity&&(t.current=e.severity,o(a=>a+1))},[e.severity]);const r=fl(sl());return s.jsx(Cm,{$pulse:n,children:s.jsx(_e,{text:r,focusable:!0,children:s.jsx(Vn,{tone:e.severity,size:"sm",children:e.label})})})}const Cm=y.span`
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
`,kl=y.div`
  flex-shrink: 0;
  border-top: var(--border-width-hairline) solid var(--color-border-subtle);
  padding: var(--inset-panel-footer);
  background: var(--color-surface-panel);
`,Lm=y.div`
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
`;function Im({children:e}){const t=p.useContext(vo),n=mo(t?.scroller??null,Nr,Dr,Or);return s.jsx(Lm,{"data-panel-sticky-top":"","data-panel-glow-top":n.top?"":void 0,children:e})}function Pm({render:e}){const{ref:t,size:n}=uo({w:0,h:0});return s.jsx(Fm,{ref:t,"data-panel-trend":"",children:n.w>0&&n.h>0&&e(n)})}const Fm=y.div`
  flex: 0 0 var(--size-panel-trend);
  height: var(--size-panel-trend);
  min-width: 0;
  overflow: hidden;
`,Om=y.div`
  flex: 1 1 100%;
  min-width: 0;
`,Nm=y(pl)`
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
`,Dm=y.div`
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
`,zm=y(ct)`
  margin: 0;
  ${Pr}
  font-size: var(--font-size-caption);
  line-height: var(--line-height-flush);
  max-width: 100%;
  text-overflow: ellipsis;
  ${Jn}:hover &,
  ${Jn}:focus & {
    position: static;
    width: auto;
    height: auto;
    clip: auto;
    background: var(--color-surface-raised);
    border: var(--border-width-hairline) solid var(--color-border-strong);
    border-radius: var(--radius-pill);
    padding: var(--inset-chip);
  }
`;function to(e){return e.held===void 0?e.label:`${e.label}: ${dr(e.held)}`}function Bm(e){let t=null;for(const n of e){const o=Kn(n),{tone:r}=o;r===void 0||r==="neutral"||(t===null||ua(r)>ua(t.severity))&&(t={severity:r,label:to(o)})}return t}function Ka({badges:e}){return s.jsx(s.Fragment,{children:e.map(t=>s.jsx(Hm,{entry:t},t.id))})}function Hm({entry:e}){const t=Kn(e),{tone:n}=t;return cr(n===void 0||n==="neutral"?null:{id:e.id,severity:n,label:to(t)}),null}function Wm({summary:e,announcement:t}){return s.jsxs(s.Fragment,{children:[s.jsx(_e,{text:e.label,focusable:!0,children:s.jsx(Um,{children:s.jsx(tr,{severity:e.severity})})}),s.jsx(wt,{visuallyHidden:!0,assertive:!0,children:t})]})}const Um=y.span`
  display: inline-flex;
  align-items: center;
  padding: var(--inset-chip);
`,Xm=y.div`
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: var(--gap-panel-aside);
  pointer-events: auto;
`;function Gm(e){return e.hoverTitle?s.jsx(Ym,{...e}):s.jsx($l,{...e,hoverTitleId:void 0})}function Ym(e){const t=p.useId();return s.jsx($l,{...e,hoverTitleId:t})}function $l({panelTitle:e,compactTitle:t,panelAside:n,panelBadges:o,panelStatus:r,panelToolbar:a,panelFilter:l,panelFooter:i,panelTrend:c,inactive:d,fitToSize:u,hoverTitle:f,hoverTitleId:g,panelSidebar:m,sidebarSide:v,sidebarSize:x,sidebarPlacement:b,sections:M,sectionMinWidth:k=fm,children:S,...E}){const R=N0(),A=ca("actions"),L=ca("sections"),_=Rm(o,R),O=_.map(Kn).filter(V=>V.tone===void 0||V.tone==="neutral").map(V=>to(V)).join("\0"),I=p.useMemo(()=>O===""?[]:O.split("\0"),[O]),W=_.length===0?null:_.map(V=>{const oe=Kn(V),{label:ce,tone:qe,title:Ve}=oe;return s.jsx(_e,{text:Ve,focusable:!0,children:s.jsx(Vn,{tone:qe,held:oe.held,report:qe===void 0||qe==="neutral"?void 0:{id:V.id,label:to(oe)},children:ce})},V.id)}),F=l===void 0?a:s.jsxs(s.Fragment,{children:[a,s.jsx(Om,{children:Qi(l)})]}),D=r??null,Y=D!==null&&D!=="none"&&D!=="live"?D:null;cr(Y?{id:"stream",severity:Mo(Y),label:da(Y)??""}:null);const te=U0(),fe=te!==null&&_.some(V=>V.id===te.id),Z=Y===null?null:da(Y),pe=fe?null:te!==null?s.jsx(Tm,{summary:te}):Y===null||Z===null?null:s.jsx(_e,{text:`Telemetry stream: ${Z}`,focusable:!0,children:s.jsx(Vn,{tone:Mo(Y),size:"sm",children:Z})}),re=te?.label??Z,be=re===null||re===""?"":typeof e=="string"?`${e}: ${re}`:`Status: ${re}`,q=n===void 0&&pe===null&&W===null&&!A?void 0:s.jsx(cm,{controls:n===void 0&&!A?null:s.jsxs(s.Fragment,{children:[n,A&&s.jsx(nn,{segment:"actions",props:an})]}),readouts:W===null&&pe===null?null:s.jsxs(s.Fragment,{children:[W,pe]})}),ie=te??Bm(_)??(Y===null||Z===null?null:{severity:Mo(Y),label:Z}),ke=ie?.severity!=="nogo"?void 0:typeof e=="string"?`${e}: ${ie.label}`:`Status: ${ie.label}`,ve=n===void 0&&ie===null&&!A?_.length===0?void 0:s.jsx(Ka,{badges:_}):s.jsxs(s.Fragment,{children:[n,A&&s.jsx(nn,{segment:"actions",props:an}),s.jsx(Ka,{badges:_}),ie!==null&&s.jsx(Wm,{summary:ie,announcement:ke})]}),$=d!==void 0,X=$?[]:p.Children.toArray(M),ee=X.length>0,ye=S===void 0&&!L&&!u&&X.length===1&&qm(X[0]),le=[];for(const V of X){const oe=!u&&p.isValidElement(V)&&V.props.fill===!0,ce=le.at(-1);!oe&&ce!==void 0&&!ce.fill?ce.nodes.push(V):le.push({fill:oe,nodes:[V]})}ee&&!le.some(V=>!V.fill)&&le.push({fill:!1,nodes:[]});const Ye=le.reduce((V,oe,ce)=>oe.fill?V:ce,-1),ze=V=>Math.max(1,V.filter(oe=>!(p.isValidElement(oe)&&oe.props.full===!0)).length),je=[];for(const V of le){const oe=je.length;if(V.fill){je.push(V.nodes[0]);continue}je.push(s.jsxs(bl,{$min:k,$columns:ze(V.nodes),children:[V.nodes,oe===Ye&&!u&&s.jsx(nn,{segment:"sections",props:an})]},`sections-${oe}`))}const He=$?s.jsx(Xc,{reason:d}):ee?s.jsxs(s.Fragment,{children:[S,je,u&&L&&s.jsx(pm,{"data-fit-extra":"",children:s.jsx(nn,{segment:"sections",props:an})})]}):S,Pe=s.jsxs(xl,{fitToSize:u,loneFrame:ye,hoverTitle:f,children:[s.jsxs(Im,{children:[s.jsx(rl,{tiny:f}),!f&&s.jsx(hl.Provider,{value:I,children:s.jsx(Nm,{title:e,compactTitle:t,aside:q,toolbar:F})})]}),u?s.jsx(gm,{hoverTitle:f,children:He}):He,!ee&&!$&&s.jsx(nn,{segment:"sections",props:an})]});return s.jsx(tm,{children:s.jsxs(Jn,{$railTravels:!0,$hoverTitle:f,...f?{tabIndex:0,role:"group","aria-labelledby":g,"data-tiny-panel":""}:{},...E,children:[s.jsx(wl,{railBandAbove:!0,children:m===void 0||$?Pe:s.jsxs(Sm,{side:v,size:x,placement:b,railBand:!0,children:[Pe,s.jsx(yl,{children:m})]})}),!$&&c!==void 0&&s.jsx(Pm,{render:c}),!$&&i!==void 0&&s.jsx(kl,{children:i}),f&&s.jsxs(Dm,{"data-panel-hover-title":"",children:[s.jsx(zm,{as:"h3",id:g,children:e}),ve!==void 0&&s.jsx(Xm,{children:ve})]}),s.jsx(wt,{visuallyHidden:!0,children:f&&ke!==void 0?"":be})]})})}function qm(e){if(!p.isValidElement(e)||e.type!==Hs||e.props.fill!==!0)return!1;let t=e.props.children;for(;;){const n=p.Children.toArray(t).filter(r=>!(p.isValidElement(r)&&r.type===f0));if(n.length!==1)return!1;const[o]=n;if(!p.isValidElement(o))return!1;if(o.type===e0)return!0;if(o.type!==p.Fragment&&typeof o.type!="string")return!1;t=o.props.children}}const aw=Object.assign(Gm,{Context:cl,Delay:rl,Container:Jn,Header:pl,Toolbar:gl,Footer:kl,Title:ul,Glow:wl,Body:xl,Section:Hs,Sidebar:yl}),Vm={center:"center",start:"start",baseline:"baseline",stretch:"stretch"};function sw({cols:e,minColWidth:t,fit:n=!1,gap:o="related-dense",rowGap:r,align:a="center",squares:l=!1,squareHeadingPx:i=0,squareHeadingMinPx:c,minRowHeight:d,children:u,...f}){const{justify:g="stretch",...m}=f;if(l){const x=p.Children.toArray(u).length,b=t??"120px",M=s.jsx(nv,{$count:x,$min:b,$headingPx:i,$gap:Ht[o],$rowMin:d,children:s.jsx(ov,{$count:x,$min:b,$headingPx:i,$gap:Ht[o],$rowMin:d,$headingMin:c,"data-grid-squares":"",children:u})});return s.jsx(ev,{$rowMin:d,...m,children:d===void 0?M:s.jsx(tv,{children:M})})}const v=e===_l?Jm:Sl;return s.jsx(v,{$cols:e,$minColWidth:t,$fit:n,$gap:o,$rowGap:r,$align:a,$justify:g,...m,children:u})}const _l="auto 1fr",Km=8,Zm=C`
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
  ${vn} {
    &[data-grid-stacked] > * {
      overflow-wrap: normal;
    }
  }
`,no=new Set,jl=new WeakMap;function Qm(){const e=[...no].filter(r=>r.isConnected);no.clear();const t=e.map(r=>{r.removeAttribute("data-grid-stacked");const a=r.getAttribute("style");return r.style.flex="none",r.style.width="min-content",a}),n=e.map(r=>r.offsetWidth);e.forEach((r,a)=>{const l=t[a];l===null?r.removeAttribute("style"):r.setAttribute("style",l)});const o=e.map(r=>r.clientWidth);e.forEach((r,a)=>{jl.set(r,o[a]),n[a]>o[a]+Km&&r.setAttribute("data-grid-stacked","")})}function Za(e){no.size===0&&queueMicrotask(Qm),no.add(e)}function Jm(e){const t=p.useRef(null),n=p.useRef(void 0);return p.useLayoutEffect(()=>{const o=t.current;if(!o)return;const r=`${o.className}
${o.innerHTML}`;r!==n.current&&(n.current=r,Za(o))}),p.useLayoutEffect(()=>{const o=t.current;if(!o||typeof ResizeObserver>"u")return;let r=0;const a=new ResizeObserver(()=>{cancelAnimationFrame(r),r=requestAnimationFrame(()=>{o.clientWidth!==jl.get(o)&&Za(o)})});return a.observe(o),()=>{cancelAnimationFrame(r),a.disconnect()}},[]),s.jsx(Sl,{ref:t,...e})}const Sl=y.div`
  display: grid;
  align-items: ${({$align:e})=>Vm[e]};
  justify-items: ${({$justify:e})=>e};
  gap: ${({$gap:e,$rowGap:t})=>t?`${Ht[t]} ${Ht[e]}`:Ht[e]};
  grid-template-columns: ${({$cols:e,$minColWidth:t,$fit:n})=>e||(t?`repeat(${n?"auto-fit":"auto-fill"}, minmax(min(${t}, 100%), 1fr))`:"1fr")};
  ${({$cols:e})=>e===_l?Zm:""}
`,ev=y.div`
  container: grid-squares-width / inline-size;
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  flex-direction: column;
  ${({$rowMin:e})=>e&&`
  flex-basis: 0;
  min-height: ${e};
`}
`,tv=y(Fr)`
  & > [data-scroll-area-inner] {
    display: flex;
    flex-direction: column;
  }
`,nv=y.div`
  container: grid-squares / size;
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  ${({$count:e,$min:t,$headingPx:n,$gap:o,$rowMin:r})=>m0(e,t,n,o,r)}
`,ov=y.div`
  --cols: 1;
  --rows: ${({$count:e})=>e};
  display: grid;
  flex: 1 1 0;
  min-height: 0;
  grid-template-columns: repeat(var(--cols), minmax(0, 1fr));
  grid-template-rows: repeat(var(--rows), minmax(0, 1fr));
  gap: ${({$gap:e})=>e};
  ${({$count:e,$min:t,$headingPx:n,$rowMin:o})=>v0(e,t,n,o)}
  & > * {
    container-type: size;
    min-width: 0;
    min-height: 0;
  }
  ${({$headingPx:e,$headingMin:t})=>x0(e,t)}
`,rv={telemetry:{bg:"var(--color-go-status)",fg:"var(--color-accent-fg)",border:"var(--color-go-status)"},control:{bg:"var(--color-tag-dark-brown-bg)",fg:"var(--color-tag-yellow-fg)",border:"var(--color-tag-dark-brown-border)"},system:{bg:"var(--color-tag-blue-bg)",fg:"var(--color-tag-blue-fg)",border:"var(--color-tag-blue-border)"},kos:{bg:"var(--color-tag-purple-bg)",fg:"var(--color-tag-purple-fg)",border:"var(--color-tag-blue-border)"}},av={bg:"var(--color-surface-panel)",fg:"var(--color-text-dim)",border:"var(--color-border-subtle)"};function sv(e){return rv[e]??av}function iw({label:e,symbol:t,name:n=!1,...o}){const r=sv(e);return s.jsxs(iv,{$bg:r.bg,$fg:r.fg,$border:r.border,$symbol:t!==void 0,$name:n,...o,children:[t!==void 0&&s.jsx(lv,{$name:n,"aria-hidden":"true",children:s.jsx(cv,{children:t})}),t!==void 0?s.jsx(dv,{$name:n,children:e}):e]})}const iv=y.span`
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
`,lv=y.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  ${({$name:e})=>e?C`padding: 0 var(--gap-glyph);`:C`padding: var(--inset-chip);`}
  background: currentColor;
`,cv=y.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1.3em;
  font-weight: 800;
  line-height: var(--line-height-flush);
  color: var(--color-surface-panel);
`,dv=y.span`
  ${({$name:e})=>e?C`padding: 0 var(--gap-glyph) 0 var(--gap-glyph-tray);`:C`padding: var(--inset-chip);`}
`,Ml=p.createContext(void 0);function lw({marks:e,children:t}){return s.jsx(Ml.Provider,{value:e,children:t})}function uv(){return p.useContext(Ml)}const El=.89,zr=.45;function Al({kind:e,x:t,y:n,scale:o=1,ghost:r=!1}){const a=ue[e],l=a.canvasRadius*o,i={fill:a.color,opacity:r?zr:void 0,"data-reckoning-mark":e,"aria-hidden":!0};if(e==="held"){const d=l*El;return s.jsx("rect",{x:t-d,y:n-d,width:2*d,height:2*d,...i})}const c=`${t},${n-l} ${t+l},${n+l*.8} ${t-l},${n+l*.8}`;return s.jsx("polygon",{points:c,...i})}function Rl(e,t,n){return getComputedStyle(e).getPropertyValue(t).trim()||n}function Qa(e,t,n,o,r,{ghost:a=!1,scale:l=1}={}){const i=ue[n],c=i.canvasRadius*l;if(t.save(),t.globalAlpha=a?zr:1,t.fillStyle=Rl(e,i.cssVar,i.fallback),t.beginPath(),n==="held"){const d=c*El;t.rect(o-d,r-d,2*d,2*d)}else t.moveTo(o,r-c),t.lineTo(o+c,r+c*.8),t.lineTo(o-c,r+c*.8),t.closePath();t.fill(),t.restore()}function cw(e,t,{held:n,modelled:o},r={}){n!==void 0&&o!==void 0&&(t.save(),t.globalAlpha=zr,t.strokeStyle=Rl(e,ue.modelled.cssVar,ue.modelled.fallback),t.lineWidth=1,t.setLineDash([2,3]),t.beginPath(),t.moveTo(n.x,n.y),t.lineTo(o.x,o.y),t.stroke(),t.restore()),n!==void 0&&Qa(e,t,"held",n.x,n.y,{...r,ghost:o!==void 0}),o!==void 0&&Qa(e,t,"modelled",o.x,o.y,r)}const oo=14,Ge=4,Xe=6,hv=6,Ja=12,Fe=6,pn=8,Cn=4.5,nr=4,fv=12,pv=190,gv=80;function un(e,t){return t<1?"":e.length<=t?e:`${e.slice(0,Math.max(1,t-1))}…`}function mv(e,t,n,o){const r=o??e,a=r.x1-r.x0,l=e.y1-e.y0,i=a>=pv&&l>=gv,c=i||o!==void 0,d=i||o?n:n.filter(A=>!A.detail),u=a-Fe*2-Ge*2-pn-nr,f=o!==void 0,g=Math.floor(u/Xe),m=A=>un(A.value??Uo,g-(A.currency?A.currency.length+2:0)),v=A=>{const L=A.value??Uo;if(f)return un(A.label,g);if(i)return`${A.label} ${L}`;const _=Math.floor((u-L.length*Xe)/Xe)-1-(A.modelled?2:0),O=un(A.label,Math.min(_,fv));if(O!=="")return`${O} ${L}`;const I=Math.floor(u/Xe)-(A.modelled?2:0);return un(L,I)},x=A=>(i||f)&&A.currency?A.currency:"",b=A=>x(A)?hv+x(A).length*Xe+(A.modelled?Ja:0):A.modelled?Ja:0,M=i?0:pn+nr,k=Math.floor((a-Fe*2-Ge*2)/Xe),S=Math.max(...d.map(A=>f?M+Math.max(v(A).length*Xe,m(A).length*Xe+b(A)):M+v(A).length*Xe+b(A)),c?Math.min(t.length,k)*Xe:0),E=c?1:0,R=(d.length*(f?2:1)+E)*oo+Ge*2;return{full:i,named:c,headingChars:k,stacked:f,rows:d,text:v,valueText:m,currencyText:x,cardW:f?a:Math.min(S+Ge*2,a-Fe*2),cardH:R,headRows:E,fits:R<=l-Fe*2}}function vv(e,t,n,o,r){const a=(l,i)=>l>=t&&l<=t+o&&i>=n&&i<=n+r;for(let l=1;l<e.cx.length;l++){const[i,c,d,u]=[e.cx[l-1],e.cy[l-1],e.cx[l],e.cy[l]];if(![i,c,d,u].every(Number.isFinite))continue;const f=Math.max(1,Math.ceil(Math.hypot(d-i,u-c)/oo));for(let g=0;g<=f;g++)if(a(i+(d-i)*g/f,c+(u-c)*g/f))return!0}return!1}function Br({x:e,plot:t,heading:n,rows:o,column:r,avoid:a=[],traces:l=[]}){const i=mv(t,n,o,r),{rows:c,cardW:d,cardH:u,fits:f}=i,g=t.y0+Fe,m=c.flatMap(_=>_.y===void 0||_.y===null?[]:[_.y]),v=(_,O)=>m.every(I=>e+Cn<_||e-Cn>_+d||I+Cn<O||I-Cn>O+u),x=t.x1-e-Fe,b=x>=d||x>=e-t.x0,M=_=>Math.max(t.x0+Fe,Math.min(t.x1-Fe-d,_)),k=b?[e+Fe,e-Fe-d]:[e-Fe-d,e+Fe],S=[g,t.y1-Fe-u].flatMap(_=>k.map(O=>({cardX:M(O),cardY:_}))),E=(_,O)=>l.every(I=>!vv(I,_,O,d,u)),R=(_,O)=>a.every(I=>_+d<I.x0||_>I.x1||O+u<I.y0||O>I.y1),A=S.find(_=>v(_.cardX,_.cardY)&&E(_.cardX,_.cardY)&&R(_.cardX,_.cardY))??S.find(_=>v(_.cardX,_.cardY)&&R(_.cardX,_.cardY))??S.find(_=>v(_.cardX,_.cardY)&&E(_.cardX,_.cardY))??S.find(_=>v(_.cardX,_.cardY)),L=f?r?{cardX:r.x0,cardY:r.y0+Fe}:A:void 0;return{layout:i,place:L}}function dw(e){return Br(e).place!==void 0}function xv(e){const{layout:t,place:n}=Br(e);if(n!==void 0)return{x0:n.cardX,y0:n.cardY,x1:n.cardX+t.cardW,y1:n.cardY+t.cardH}}function bv({x:e,plot:t,heading:n,rows:o,column:r,avoid:a,traces:l}){const{layout:i,place:c}=Br({x:e,plot:t,heading:n,rows:o,column:r,avoid:a,traces:l}),{full:d,named:u,headingChars:f,stacked:g,rows:m,text:v,valueText:x,currencyText:b,cardW:M,cardH:k,headRows:S}=i,E=c!==void 0,R=c?.cardX??0,A=c?.cardY??0,L=_=>_+Ge+(d?0:pn+nr);return s.jsxs("g",{pointerEvents:"none","data-plot-crosshair":"",children:[s.jsx("line",{x1:e,y1:t.y0,x2:e,y2:t.y1,stroke:"var(--color-text-primary)",strokeWidth:1,opacity:.7}),m.map(_=>_.y===void 0||_.y===null?null:s.jsx("circle",{cx:e,cy:_.y,r:3.5,fill:_.color,stroke:"var(--color-text-primary)",strokeWidth:1},_.id)),E&&s.jsxs("g",{"data-plot-crosshair-card":"",children:[s.jsx("rect",{x:R,y:A,width:M,height:k,rx:3,fill:"var(--color-surface-panel)",stroke:"var(--color-border-strong)"}),u&&s.jsx("text",{x:R+Ge,y:A+Ge+10,fill:"var(--color-text-muted)",fontSize:10,children:un(n,f)}),m.map((_,O)=>{const I=g?2:1,W=A+Ge+(O*I+S)*oo+10,F=W+(g?oo:0);return s.jsxs("g",{"data-plot-crosshair-row":_.id,children:[!d&&s.jsx("rect",{x:R+Ge,y:W-8,width:pn,height:pn,fill:_.color,"data-plot-crosshair-swatch":""}),s.jsx("text",{x:L(R),y:W,fill:_.value===null||g?"var(--color-text-faint)":_.color,fontSize:10,style:{whiteSpace:"pre"},children:v(_)}),g&&s.jsx("text",{x:L(R),y:F,fill:_.value===null?"var(--color-text-faint)":_.color,fontSize:10,style:{whiteSpace:"pre"},children:x(_)}),_.modelled&&s.jsx(Al,{kind:"modelled",x:R+M-Ge-b(_).length*Xe-(b(_)?8:4),y:F-3}),b(_)&&s.jsx("text",{x:R+M-Ge,y:F,textAnchor:"end",fill:"var(--color-text-faint)",fontSize:10,children:b(_)})]},_.id)})]})]})}const es=720,yv=110,wv=200,ts=56,kv=20,$v=112,_v=260,jv=.4,Sv=300;function Mv({width:e,height:t,contentWidth:n,legendHeight:o=0,cardHeight:r=0}){const a=Math.max($v,Math.ceil(n));if((t>e||e<es)&&t>=wv)return{placement:"below"};if(e<es||t<yv||a>Math.min(_v,e*jv)||e-a<Sv)return{placement:"overlay"};const i=t>=ts+o+r;return!i&&t<ts+kv+r?{placement:"overlay"}:{placement:"beside",columnWidth:a,legendBelow:!i}}const Ev={combination:"computed from several readings of the same moment","kepler-propagation":"propagated forward on two-body motion","linear-dead-reckoning":"carried forward at the last observed velocity","live-run":"flown forward from the latest readings with the controls as they are","powered-integration":"integrated forward through the burn","rate-integration":"integrated forward at the last observed rate"};function Av(e){return Ev[e]}const ns=4;function Rv({clusters:e,plotY0:t,plotY1:n}){return s.jsx(s.Fragment,{children:e.map(o=>{const r=Math.min(o.from,o.lines[0]-ns),a=Math.max(o.to,o.lines[o.lines.length-1]+ns);return s.jsx(_e,{text:o.name,focusable:!0,children:s.jsxs("g",{role:"img","aria-label":o.name,"data-chart-mark":"",children:[s.jsx("title",{}),s.jsx("rect",{x:r,y:t,width:a-r,height:n-t,fill:"transparent"}),o.lines.map((l,i)=>s.jsx("line",{x1:l,y1:t,x2:l,y2:n,stroke:"var(--color-text-muted)",strokeWidth:1},i)),s.jsx("text",{x:o.from,y:n-4,fill:"var(--color-text-primary)",stroke:"var(--color-surface-panel)",strokeWidth:3,paintOrder:"stroke",fontSize:10,children:o.label})]})},o.id)})})}const Ft=4,Ln=3,or=6;function Tv(e,t){return e.x0<t.x1&&e.x1>t.x0&&e.y0<t.y1&&e.y1>t.y0}function Cv(e,t){const n=(o,r)=>o>=t.x0&&o<=t.x1&&r>=t.y0&&r<=t.y1;if(e.cx.length===1)return Number.isFinite(e.cx[0])&&n(e.cx[0],e.cy[0]);for(let o=1;o<e.cx.length;o++){const[r,a,l,i]=[e.cx[o-1],e.cy[o-1],e.cx[o],e.cy[o]];if(![r,a,l,i].every(Number.isFinite))continue;const c=Math.max(1,Math.ceil(Math.hypot(l-r,i-a)/or));for(let d=0;d<=c;d++)if(n(r+(l-r)*d/c,a+(i-a)*d/c))return!0}return!1}function Lv({plot:e,card:t,traces:n,obstacles:o}){if(t.width<=0||t.height<=0||t.width>e.x1-e.x0-Ft*2||t.height>e.y1-e.y0-Ft*2)return;const r=e.x0+Ft,a=e.x1-Ft-t.width,l=e.y0+Ft,i=e.y1-Ft-t.height;return[{x:a,y:l},{x:r,y:i},{x:a,y:i},{x:r,y:l}].find(d=>{const u={x0:d.x-Ln,y0:d.y-Ln,x1:d.x+t.width+Ln,y1:d.y+t.height+Ln};return!n.some(f=>Cv(f,u))&&!o.some(f=>Tv(u,f))})}function Iv(e){const t=[],n=[];let o=!0;for(let r=e.y0;r<=e.y1+or;r+=or){const a=Math.min(r,e.y1);t.push(o?e.x0:e.x1,o?e.x1:e.x0),n.push(a,a),o=!o}return{cx:t,cy:n}}const Pv=6,rr=3;function os(e,t){const n=e.map(c=>c.mark.label).join(", "),o=n.length*Pv,r=e[0].px,a=e[e.length-1].px,l=r+rr,i=l+o<=t?l:a-rr-o;return{id:e.map(c=>c.mark.id).join(" "),lines:e.map(c=>c.px),label:n,name:e.map(c=>c.mark.name).join("; "),from:i,to:i+o}}function Fv(e,t,n,o){const r=Math.min(...n),a=Math.max(...n),l=e.filter(c=>c.x>=r&&c.x<=a).map(c=>({mark:c,px:t(c.x)})).sort((c,d)=>c.px-d.px),i=[];for(const c of l){let d=[c],u=os(d,o),f=i[i.length-1];for(;f&&u.from<f.cluster.to+rr;)i.pop(),d=[...f.run,...d],u=os(d,o),f=i[i.length-1];i.push({run:d,cluster:u})}return i.map(c=>c.cluster)}function Ov(e,t){return e?.includes(t)??!1}function rs(e,t){const{reckoned:n,spans:o}=e.data;return n?.some(r=>t>=r.from&&t<=r.to)?"modelled":o?.some(r=>t>=r.from&&t<=r.to&&r.status==="recorded")?"recorded":"measured"}function Nv(e){const{x:t,y:n,y2:o}=e.data;let r=!0;for(let l=0;l<t.length;l++)if(!Number.isFinite(t[l])||l>0&&t[l]<t[l-1]){r=!1;break}if(r)return e;const a=t.map((l,i)=>i).filter(l=>Number.isFinite(t[l])).sort((l,i)=>t[l]-t[i]||l-i);return{...e,data:{x:a.map(l=>t[l]),y:a.map(l=>n[l]),...o?{y2:a.map(l=>o[l])}:{}}}}function Dv(e,t,n){const o=e.data.x,r=e.data.y,a=Math.min(o.length,r.length);if(a===0||t<o[0]||t>o[a-1])return null;let l=0,i=a-1;for(;l<i;){const v=l+i>>1;o[v]<t?l=v+1:i=v}const c=l,d=Math.max(0,c-1);if(o[c]!==t&&c>0&&Ov(e.data.breaks,c))return null;const u=t-o[d]<=o[c]-t?d:c;if(n!==void 0&&Math.abs(o[u]-t)>n)return null;const f=o[c]-o[d];if(e.readBetween&&f>0&&o[c]!==t){const v=r[d]+(r[c]-r[d])*(t-o[d])/f;return Number.isFinite(v)?{index:u,x:t,y:v,currency:rs(e,u)}:null}const g=r[u];if(!Number.isFinite(g))return null;const m=e.data.y2?.[u];return{index:u,x:o[u],y:g,...m!==void 0&&Number.isFinite(m)?{y2:m}:{},currency:rs(e,u)}}function zv(e){const t=new Set;for(const n of e)if(!((n.type??"line")==="band"&&!n.data.y2))for(const o of n.data.x)Number.isFinite(o)&&t.add(o);return[...t].sort((n,o)=>n-o)}function as(e,t,n){if(e.length===0)return null;if(t===null)return e[e.length-1];let o=0,r=e.length-1;for(;o<r;){const l=o+r>>1;e[l]<t?o=l+1:r=l}let a=o+n;return e[o]!==t&&n>0&&(a-=1),e[Math.max(0,Math.min(e.length-1,a))]}function Bv({x:e,y:t,size:n,color:o,text:r}){const a=n/2,l=`M 0 ${-a} L ${a} ${a*.8} L ${-a} ${a*.8} Z`,i=`M -0.9 ${-a*.42} H 0.9 V ${a*.2} H -0.9 Z`,c=`M -0.9 ${a*.4} H 0.9 V ${a*.64} H -0.9 Z`;return s.jsx(_e,{text:r,focusable:!0,children:s.jsxs("g",{role:"img","aria-label":r,"data-limit-crossing":"",transform:`translate(${e} ${t})`,children:[s.jsx("title",{}),s.jsx("circle",{r:12,fill:"transparent"}),s.jsx("path",{d:`${l} ${i} ${c}`,fillRule:"evenodd",fill:"var(--color-warn-mark)"}),s.jsx("path",{d:l,fill:"none",stroke:o,strokeWidth:1.5,strokeLinejoin:"round"})]})})}function Tl(e,t,n){return n==="above"?e>=t:e<=t}function Hv({y:e,cx:t,cy:n,limit:o,limitY:r,bad:a,breaks:l=[],step:i=!1,minGapPx:c}){const d=(b,M,k)=>{if(!M)return{index:b,x:t[b],y:n[b],entered:!1};if(k===null)return{index:b,x:t[b],y:r,entered:!0};const S=n[b]-n[k],E=S===0?1:(r-n[k])/S;return{index:b,x:t[k]+(t[b]-t[k])*E,y:r,entered:!0}},u=new Set(l),f=[];let g=null,m=!1,v=!1,x=Number.NEGATIVE_INFINITY;for(let b=0;b<e.length;b++){if(!Number.isFinite(e[b])){g=null;continue}const M=Tl(e[b],o,a);if(M&&!v){const k=d(b,m,i||u.has(b)?null:g),S=f[f.length-1];S!==void 0&&k.x-x<c?S.spells++:f.push({...k,spells:1}),x=k.x}v=M,m=!0,g=b}return f}const Wv=1;function Uv(e,t,n,o,r){const a=n.to;if(a<1||a>=e.length)return!1;const l=o(e[a-1]),i=o(e[a]),c=r(t[a-1]),d=r(t[a]);return i>l?n.t.some((u,f)=>{const g=o(u),m=c+(d-c)*(g-l)/(i-l);return Math.abs(r(n.v[f])-m)>Wv}):!1}function Po(e,t,n,o){const r=t-e;if(r===0){const a=(n+o)/2;return()=>a}return a=>n+(a-e)/r*(o-n)}function ar(e,t,n=5){if(e===t)return Array.from({length:n},()=>e);const r=(t-e)/(n-1),a=10**Math.floor(Math.log10(r)),i=([1,2,2.5,5,10].find(g=>g*a>=r)??10)*a,c=Math.ceil(e/i)*i,d=[];for(let g=0;d.length<n;g++){const m=c+g*i;if(m>t+i*.01)break;d.push(m)}if(d.length>=2)return d;const u=Math.floor(e/i)*i,f=Math.ceil(t/i)*i;return f>u?[u,f]:[u,u+i]}function Cl(e,t){const n=Math.floor(e/1e3);if(t>=36e5){const a=Math.floor(n/3600),l=Math.floor(n%3600/60),i=n%60;return`${a}:${String(l).padStart(2,"0")}:${String(i).padStart(2,"0")}`}const o=Math.floor(n/60),r=n%60;return`${o}:${String(r).padStart(2,"0")}`}function ss(e,t,n,o,r=[]){if(e.length===0)return"";const a=[];let l=!1;for(let i=0;i<e.length;i++){if(!xo(e[i],t[i])){l=!1;continue}const c=n(e[i]).toFixed(2),d=o(t[i]).toFixed(2),u=!l||r.includes(i);a.push(`${u?"M":"L"}${c},${d}`),l=!0,u&&Ll(e,t,i,r)&&a.push(`L${c},${d}`)}return a.join(" ")}function xo(e,t){return Number.isFinite(e)&&Number.isFinite(t)}function Ll(e,t,n,o){return n+1>=e.length||o.includes(n+1)||!xo(e[n+1],t[n+1])}function Xv(e,t,n,o,r=[]){if(e.length===0)return"";const a=[];let l=null;for(let i=0;i<e.length;i++){if(!xo(e[i],t[i])){l=null;continue}const c=n(e[i]).toFixed(2),d=o(t[i]).toFixed(2);if(l===null||r.includes(i)){a.push(`M${c},${d}`),Ll(e,t,i,r)&&a.push(`L${c},${d}`),l=d;continue}a.push(`H${c}`),d!==l&&a.push(`V${d}`),l=d}return a.join(" ")}function Gv(e,t,n,o,r,a=[],l=[],i=[]){if(e.length===0)return[];if(l.length===0&&i.length===0)return[{d:r(e,t,n,o,a)}];function c(x,b){const M=new Array(e.length);for(const k of x){const S=Math.min(e.length-1,k.to);for(let E=Math.max(0,k.from);E<=S;E++)M[E]=b(k)}return M}const d=c(l,x=>x.status),u=c(i,x=>x.basis),f=new Set(a),g=[];let m=0;const v=(x,b)=>{const M=x>0&&!f.has(x)?x-1:x,k=R=>R.slice(M,b+1),S=[];for(const R of a)R>M&&R<=b&&S.push(R-M);const E=r(k(e),k(t),n,o,S);E!==""&&g.push({status:d[x],basis:u[x],d:E})};for(let x=1;x<=e.length;x++)(x===e.length||d[x]!==d[m]||u[x]!==u[m])&&(v(m,x-1),m=x);return g}function kn(e,t,n,o,r,a=[]){if(e.length===0)return"";const l=Math.min(e.length,t.length,n.length),i=[[]];for(let d=0;d<l;d++)a.includes(d)&&i[i.length-1].length>0&&i.push([]),xo(e[d],t[d])&&Number.isFinite(n[d])&&i[i.length-1].push(d);const c=[];for(const d of i)if(d.length!==0){d.forEach((u,f)=>{const g=o(e[u]).toFixed(2),m=r(n[u]).toFixed(2);c.push(`${f===0?"M":"L"}${g},${m}`)});for(let u=d.length-1;u>=0;u--){const f=d[u],g=o(e[f]).toFixed(2),m=r(t[f]).toFixed(2);c.push(`L${g},${m}`)}c.push("Z")}return c.join(" ")}function Yv(e,t,n,o){const r=[];for(const a of t){const{bandLo:l,bandHi:i,bandKind:c}=a;if(!l||!i||c===void 0)continue;const d=[];for(let f=a.from;f<=a.to&&f<e.length;f++)d.push(e[f]);const u=kn(d,l,i,n,o);u!==""&&r.push({d:u,kind:c})}return r}function qv(e,t,n){const o=[];for(const r of e){const{bandLo:a,bandHi:l,bandKind:i}=r;if(!a||!l||i===void 0)continue;const c=kn([...r.t],[...a],[...l],t,n);c!==""&&o.push({d:c,kind:i})}return o}function Vv(e,t,n,o){const r=[],a=t.filter(({to:i,swing:c})=>c&&i>=1&&i<e.length).sort((i,c)=>i.to-c.to);for(const{to:i,swing:c}of a){if(!c)continue;let d=r.at(-1);(!d||d.to!==i-1)&&(d={x:[],lo:[],hi:[],to:i},r.push(d)),d.x.push(e[i-1],e[i]),d.lo.push(c.lo,c.lo),d.hi.push(c.hi,c.hi),d.to=i}const l=[];for(const i of r){const c=kn(i.x,i.lo,i.hi,n,o);c!==""&&l.push({d:c,kind:"bound"})}return l}function is(e,t,n,o){if(e===t){const d=(n+o)/2;return()=>d}const r=e>0?e:1e-9,a=t>r?t:r*10,l=Math.log10(r),c=Math.log10(a)-l;if(c===0){const d=(n+o)/2;return()=>d}return d=>{const u=d>0?d:r;return n+(Math.log10(u)-l)/c*(o-n)}}function Kv(e,t,n=5){if(!(e>0)||!(t>0)||t<=e)return ar(e,t,n);const o=Math.log10(e),r=Math.log10(t);if(r-o<1)return ar(e,t,n);const l=Math.ceil(o),i=Math.floor(r),c=Math.max(1,Math.ceil((i-l+1)/n)),d=[];for(let u=l;u<=i;u+=c)d.push(10**u);return d.length>0?d:[e,t]}const Fo=.86,ls=[[0,-1.15],[1.05,.8],[-1.05,.8]],cs=.3,Ne={cssVar:"--color-accent-fg",color:"var(--color-accent-fg)",fallback:"rgb(0 255 136)",lost:{cssVar:"--color-nogo-mark",color:"var(--color-nogo-mark)",fallback:"rgb(255 77 77)"},squareHalf:Fo,triangle:ls,outlineWidth:cs,keylineWidth:.2,reach:Math.max(Math.hypot(Fo,Fo),...ls.map(([e,t])=>Math.hypot(e,t)))+cs/2},Zv={"aria-hidden":!0};function Il(e,t,n,o){const r=Ne.squareHalf;return(e==="modelled"?Ne.triangle:[[-r,-r],[r,-r],[r,r],[-r,r]]).map(([l,i])=>[t+l*o,n+i*o])}const Pl=[{ring:"light",color:"rgb(250 250 250)",widths:2},{ring:"dark",color:"rgb(5 5 5)",widths:1}];function Fl(e,t,n){const o=e==="current"?0:Ne.outlineWidth;return t*(o+2*n*Ne.keylineWidth)}function Qv({x:e,y:t,r:n,state:o="current",keyline:r=!1}){const a=o==="current"?"":Il(o,0,0,n).map(([l,i])=>`${l},${i}`).join(" ");return s.jsxs("g",{"data-vessel-mark":o,transform:`translate(${e} ${t})`,...Zv,children:[r&&Pl.map(({ring:l,color:i,widths:c})=>{const d={"data-vessel-keyline":l,fill:"none",stroke:i,strokeWidth:Fl(o,n,c),strokeLinejoin:"round"};return o==="current"?s.jsx("circle",{r:n,...d},l):s.jsx("polygon",{points:a,...d},l)}),o==="current"?s.jsx("circle",{r:n,fill:Ne.color}):s.jsx("polygon",{points:a,fill:o==="lost"?"none":ue[o].color,stroke:o==="lost"?Ne.lost.color:Ne.color,strokeWidth:n*Ne.outlineWidth,strokeLinejoin:"round"})]})}function zn(e,t,n){return getComputedStyle(e).getPropertyValue(t).trim()||n}function Ol(e,t,n,o,r){if(e.beginPath(),t==="current"){e.arc(n,o,r,0,Math.PI*2);return}Il(t,n,o,r).forEach(([a,l],i)=>{i===0?e.moveTo(a,l):e.lineTo(a,l)}),e.closePath()}function Jv(e,t,n,o,r){e.save(),e.lineJoin="round";for(const{color:a,widths:l}of Pl)Ol(e,t,n,o,r),e.strokeStyle=a,e.lineWidth=Fl(t,r,l),e.stroke();e.restore()}function ex(e,t,n,o,r,a=4,{keyline:l=!1}={}){l&&Jv(t,n,o,r,a);const i=zn(e,Ne.cssVar,Ne.fallback);if(t.save(),Ol(t,n,o,r,a),n==="current")t.fillStyle=i,t.fill();else{if(n!=="lost"){const c=ue[n];t.fillStyle=zn(e,c.cssVar,c.fallback),t.fill()}t.strokeStyle=n==="lost"?zn(e,Ne.lost.cssVar,Ne.lost.fallback):i,t.lineWidth=a*Ne.outlineWidth,t.lineJoin="round",t.stroke()}t.restore()}function uw(e,t,n,o=4,r={}){const{held:a,modelled:l}=n;a!==void 0&&l!==void 0&&(t.save(),t.globalAlpha=.45,t.strokeStyle=zn(e,ue.modelled.cssVar,ue.modelled.fallback),t.lineWidth=1,t.setLineDash([2,3]),t.beginPath(),t.moveTo(a.x,a.y),t.lineTo(l.x,l.y),t.stroke(),t.restore());for(const i of["lost","held","current","modelled"]){const c=n[i];c!==void 0&&ex(e,t,i,c.x,c.y,o,r)}}const Xt=56;function Nl(e,t,n,o){const r=Math.max(0,Math.min(t-1,Math.floor(n))),a=Math.max(0,Math.min(t-1,Math.floor(o))),l=Math.min(t-1,r+1),i=Math.min(t-1,a+1),c=Math.max(0,Math.min(1,n-r)),d=Math.max(0,Math.min(1,o-a)),u=e[a*t+r]+(e[a*t+l]-e[a*t+r])*c,f=e[i*t+r]+(e[i*t+l]-e[i*t+r])*c;return u+(f-u)*d}const ds=400,tx=16,nx=8,us=.06,ox=3.3,rx=.6,ax=60,sx=40,hs=[6,12],fs=[48,96],In=2;function Oo(e,t,n){const o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)}function ps(e,t){const n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)}function gs(e,t){const n=t/e,o=e<=t?.07:.09,r=ox**Math.exp(-((e-t)**2)/(2*o**2*t**2));return n**5*Math.exp(-1.25*n**4)*r}function Dl(e,t,n){if(!(e>0)||!(t>0)||!(n>0)||!Number.isFinite(e+t+n))return[];const o=Math.sqrt(n*2*Math.PI/ds),r=gs(o,o),a=[];for(let l=-In;l<=tx*In;l++){const i=ds/2**(l/In),c=i/e,d=Oo(hs[0],hs[1],c)*(1-Oo(fs[0],fs[1],c))*(1-Oo(t,2*t,i));if(d<=.001)continue;const u=2*Math.PI/i,f=Math.sqrt(n*u),g=Math.sqrt(Math.min(1,gs(f,o)/r)),m=(f>=o?us:us*g)/Math.sqrt(In),v=(ax+(ps(l,1)-.5)*2*sx)*Math.PI/180;a.push({kx:u*Math.sin(v),ky:u*Math.cos(v),k:u,amplitude:m/u,omega:f,phase:ps(l,2)*2*Math.PI,weight:d})}return a.slice(0,nx)}function ix(e,t,n,o){let r=0;for(const a of e)r+=a.weight*a.amplitude*Math.cos(a.kx*t+a.ky*n-a.omega*o+a.phase);return r}const Bn=zl(-.25,.3,.92),lx=2.6,cx=zl(Bn[0],Bn[1],Bn[2]+1),dx=.8,ux=3,hx=.95,fx=.35,px=235,gx=.5,mx=.35;function zl(e,t,n){const o=Math.hypot(e,t,n);return[e/o,t/o,n/o]}function vx(e,t,n,o){const{east0:r,north0:a,dx:l,dy:i,seconds:c,colour:d,waves:u,isSea:f}=o,[g,m,v]=Bn,[x,b,M]=cx,k=u.length,S=new Float64Array(k*t),E=new Float64Array(k*t),R=new Float64Array(k*n),A=new Float64Array(k*n);for(let F=0;F<k;F++){const D=u[F];for(let Y=0;Y<t;Y++){const te=D.kx*(r+(Y+.5)*l);S[F*t+Y]=Math.cos(te),E[F*t+Y]=Math.sin(te)}for(let Y=0;Y<n;Y++){const te=D.ky*(a-(Y+.5)*i)-D.omega*c+D.phase;R[F*n+Y]=Math.cos(te),A[F*n+Y]=Math.sin(te)}}const L=new Float64Array(k),_=new Float64Array(k),O=u.map(F=>F.kx*F.weight*F.amplitude),I=u.map(F=>F.ky*F.weight*F.amplitude),W=u.map(F=>rx*F.k*F.weight*F.amplitude);for(let F=0;F<n;F++)for(let D=0;D<t;D++){const Y=(F*t+D)*4;if(f&&!f(D,F)){e[Y+3]=0;continue}let te=0,fe=0,Z=1;for(let $=0;$<k;$++){const X=S[$*t+D],ee=E[$*t+D],ye=R[$*n+F],le=A[$*n+F];L[$]=X*ye-ee*le,_[$]=ee*ye+X*le}for(let $=0;$<k;$++){const X=k>1?1+dx*L[($+ux)%k]:1;te-=O[$]*L[$]*X,fe-=I[$]*L[$]*X,Z-=W[$]*_[$]*X}const pe=1/Math.sqrt(te*te+fe*fe+Z*Z),re=(te*g+fe*m+Z*v)*pe-v,be=1+lx*re;let q=0;const ie=(te*x+fe*b+Z*M)*pe;if(ie>hx){let $=ie;for(let X=0;X<7;X++)$*=$;q=255*fx*$}const ke=Math.max(0,be-1)*mx,ve=Math.min(1,be)*gx;e[Y]=d.r*ve+(255-d.r*ve)*ke+q,e[Y+1]=d.g*ve+(255-d.g*ve)*ke+q,e[Y+2]=d.b*ve+(255-d.b*ve)*ke+q,e[Y+3]=px}}function ms(e){const t=n=>{const o=n/255;return o<=.04045?o/12.92:((o+.055)/1.055)**2.4};return .2126*t(e.r)+.7152*t(e.g)+.0722*t(e.b)}function xx(e,t){const n=ms(t),o=Math.max(e.r,e.g,e.b,1),r=c=>({r:Math.min(255,e.r*c),g:Math.min(255,e.g*c),b:Math.min(255,e.b*c)});let a=0,l=255/o;for(let c=0;c<32;c++){const d=(a+l)/2;ms(r(d))<n?a=d:l=d}const i=r((a+l)/2);return{r:Math.round(i.r),g:Math.round(i.g),b:Math.round(i.b)}}const bx=192,yx=30,wx="--color-info-mark",kx=.42;function $x(e,t){const n=e.view==="plan",o=t.scaleX,r=t.scaleYPrimary,a=1/(o(1)-o(0)),l=1/(r(1)-r(0)),i=M=>(M-o(0))*a,c=M=>(M-r(0))*l,d=Math.min(o(e.bounds.x0),o(e.bounds.x1)),u=Math.max(o(e.bounds.x0),o(e.bounds.x1)),f=Math.min(r(e.bounds.y0),r(e.bounds.y1)),g=Math.max(r(e.bounds.y0),r(e.bounds.y1)),m=n?d:Math.max(t.plotX0,d),v=n?u:Math.min(t.plotX1,u),x=n?f:Math.max(t.plotY0,f),b=n?g:Math.min(t.plotY1,g);return n&&(u<t.plotX0||d>t.plotX1||g<t.plotY0||f>t.plotY1)||!(v-m>=1&&b-x>=1)||!Number.isFinite(a+l)?null:{left:m,top:x,width:v-m,height:b-x,x0:i(m),x1:i(v),y0:c(b),y1:c(x)}}function vs(e,t){if(!t)return null;e.fillStyle=t;const n=/^#([0-9a-f]{6})$/i.exec(String(e.fillStyle));if(!n)return null;const o=Number.parseInt(n[1],16);return{r:o>>16&255,g:o>>8&255,b:o&255}}function _x(e,t,n){const o=vs(t,getComputedStyle(e).getPropertyValue(wx).trim());if(!o)return null;const r=n?vs(t,n):null;return r?xx(r,o):o}function jx(e,t,n,o,r,a){const l=Xt,i=(n.x1-n.x0)/l,c=(n.y1-n.y0)/l,d=t.sea,u=o.scaleYPrimary(t.bounds.y0)<o.scaleYPrimary(t.bounds.y1),f=d&&d.size>1&&d.heights.length>=d.size*d.size?(m,v)=>{const x=u?v:l-1-v;return Nl(d.heights,d.size,m/(l-1)*(d.size-1),x/(l-1)*(d.size-1))<0}:void 0,g=e.createImageData(l,l);vx(g.data,l,l,{east0:t.origin.east+n.x0,north0:t.origin.north+n.y1,dx:i,dy:c,seconds:r,colour:a,waves:Dl(Math.max(i,c),n.x1-n.x0,t.gravity),isSea:f}),e.putImageData(g,0,0)}function Sx(e,t,n,o,r){const{width:a,height:l}=e.canvas,i=Mx(t,n,a),c=i.length>1?(i[i.length-1]-i[0])/(i.length-1):n.x1-n.x0,d=Dl(c,n.x1-n.x0,t.gravity),u=(t.bearingDeg??90)*Math.PI/180,f=v=>(v-n.x0)/(n.x1-n.x0)*a,g=v=>(n.y1-v)/(n.y1-n.y0)*l;e.clearRect(0,0,a,l),e.beginPath(),i.forEach((v,x)=>{const b=ix(d,t.origin.east+v*Math.sin(u),t.origin.north+v*Math.cos(u),o);x===0?e.moveTo(f(v),g(b)):e.lineTo(f(v),g(b))});const m=`${r.r}, ${r.g}, ${r.b}`;e.strokeStyle=`rgba(${m}, 0.9)`,e.lineWidth=1,e.stroke(),e.lineTo(f(i[i.length-1]),l),e.lineTo(f(i[0]),l),e.closePath(),e.fillStyle=`rgba(${m}, ${kx})`,e.fill()}function Mx(e,t,n){const o=(e.samples??[]).filter(r=>r>t.x0&&r<t.x1);return e.samples&&e.samples.length>1?[t.x0,...o,t.x1]:Array.from({length:n+1},(r,a)=>t.x0+a/n*(t.x1-t.x0))}function Ex({layer:e,frame:t}){const n=$x(e,t),o=p.useRef(null),r=p.useRef(null);r.current=n?{layer:e,at:n,frame:t}:null;const a=n?e.view==="plan"?Xt:Math.max(1,Math.min(bx,Math.round(n.width))):0,l=n?e.view==="plan"?Xt:Math.max(1,Math.round(n.height*a/n.width)):0,i=e.tint;return p.useEffect(()=>{const c=o.current,d=c?.getContext("2d")??null;if(!c||!d||a===0||l===0)return;const u=_x(c,d,i);if(!u)return;const f=()=>{const k=r.current;if(!k)return;const S=Date.now()/1e3;k.layer.view==="plan"?jx(d,k.layer,k.at,k.frame,S,u):Sx(d,k.layer,k.at,S,u)};if(f(),typeof window.matchMedia!="function"||window.matchMedia("(prefers-reduced-motion: reduce)").matches||typeof requestAnimationFrame!="function")return;let m=!0;const v=typeof IntersectionObserver=="function"?new IntersectionObserver(k=>{m=k.some(S=>S.isIntersecting)}):null;v?.observe(c);let x=Number.NEGATIVE_INFINITY,b=0;const M=k=>{b=requestAnimationFrame(M),!(!m||document.hidden||k-x<1e3/yx)&&(x=k,f())};return b=requestAnimationFrame(M),()=>{cancelAnimationFrame(b),v?.disconnect()}},[a,l,i]),n?s.jsx("g",{"aria-hidden":"true","data-plot-layer":e.id,"data-plot-layer-kind":"water",children:s.jsx("foreignObject",{x:n.left,y:n.top,width:n.width,height:n.height,children:s.jsx("canvas",{ref:o,width:a,height:l,style:{display:"block",width:"100%",height:"100%",imageRendering:e.view==="plan"?"pixelated":"auto"}})})}):null}const Ax={faint:.45,normal:.85,bright:1},Rx=1.5,Tx=5,Cx=.9,sn=7,zt=6,No=10,Gt=9,it=12,Bl=6.2,Hn=4,Lx=9,sr=13,Ix=.1,gn={paintOrder:"stroke",strokeWidth:3,strokeLinejoin:"round"},Do=5,Px=.5,Fx=.5;function yt(e){return he[e.tone??"neutral"]}function $n(e){return Oe[e.tone??"neutral"]}function Je(e){return Ax[e.emphasis??"normal"]}function dt(e,t){return t.axis==="secondary"?e.scaleYSecondary:e.scaleYPrimary}function Ox(e){const t=e.axis==="secondary"?"secondary":"primary";switch(e.kind){case"series":return{xs:e.points.map(n=>n.x),ys:e.points.map(n=>n.y),axis:t};case"region":return{xs:[...e.boundary,...e.boundaryHigh??[]].map(n=>n.x),ys:[...e.boundary,...e.boundaryHigh??[]].map(n=>n.y),axis:t};case"rule":return e.along==="y"?{xs:[],ys:[e.value],axis:t}:{xs:[e.value],ys:[],axis:t};case"marker":case"annotation":return{xs:[e.at.x],ys:[e.at.y],axis:t};default:return{xs:[],ys:[],axis:t}}}const bo=5.8,Ot=11,xs=4;function Nx(e,t){const n=t.text.length*bo,{frame:o}=t,r=t.anchorX+t.gap,a=r+n<=o.plotX1-4?"start":"end",l=a==="start"?r:t.anchorX-t.gap,i=a==="start"?l:l-n,c=i+n,d=f=>e.some(g=>i<g.x1&&c>g.x0&&f-Ot<g.y1&&f+2>g.y0);let u=t.anchorY+3;for(let f=0;f<xs&&d(u);f++)u+=Ot;if(d(u)){u=t.anchorY+3;for(let f=0;f<xs&&d(u);f++)u-=Ot}return u=Math.min(Math.max(u,o.plotY0+Ot),o.plotY1-Ot),e.push({x0:i,x1:c,y0:u-Ot,y1:u+2}),{x:l,y:u,anchor:a}}function Dx(e){return e.map((t,n)=>`${n===0?"M":"L"}${t.x.toFixed(2)},${t.y.toFixed(2)}`).join(" ")}function zx(e){if(e.length===0)return"";const t=[`M${e[0].x.toFixed(2)},${e[0].y.toFixed(2)}`];for(let n=1;n<e.length;n++)t.push(`H${e[n].x.toFixed(2)}`,`V${e[n].y.toFixed(2)}`);return t.join(" ")}function Hl(e,t,n){if(e.length===0)return[];const o=e[0],r=e[e.length-1],a=[...e];if(t==="right"||t==="left"){const l=t==="right"?n.plotX1:n.plotX0;a.push({x:l,y:r.y},{x:l,y:o.y})}else{const l=t==="above"?n.plotY0:n.plotY1;a.push({x:r.x,y:l},{x:o.x,y:l})}return a}function Bx(e,t){const n=[];for(const o of e){if(o.kind==="relief"||o.kind==="water"){const l=dt(t,o),{x0:i,y0:c,x1:d,y1:u}=o.bounds;n.push([{x:t.scaleX(i),y:l(c)},{x:t.scaleX(d),y:l(c)},{x:t.scaleX(d),y:l(u)},{x:t.scaleX(i),y:l(u)}]);continue}if(o.kind!=="region"||o.hatched)continue;const r=dt(t,o),a=o.boundary.map(l=>({x:t.scaleX(l.x),y:r(l.y)}));if(!(a.length<2))if(o.side==="between"){if(!o.boundaryHigh)continue;n.push([...a,...o.boundaryHigh.map(l=>({x:t.scaleX(l.x),y:r(l.y)})).reverse()])}else n.push(Hl(a,o.side,t))}return(o,r)=>n.some(a=>{let l=!1;for(let i=0,c=a.length-1;i<a.length;c=i++){const d=a[i],u=a[c];d.y>r!=u.y>r&&o<(u.x-d.x)*(r-d.y)/(u.y-d.y)+d.x&&(l=!l)}return l})}function Hx({layer:e,frame:t}){if(e.stops.length===0)return null;const n=dt(t,e),o=e.along==="y"?t.plotY1-t.plotY0:t.plotX1-t.plotX0;if(o<=0)return null;const r=e.along==="y"?t.plotY0:t.plotX0,a=e.along==="y"?n:t.scaleX,l=e.maxOpacity??Fx,i=e.tint??yt(e),c=e.blur!==void 0?Math.ceil(e.blur*3):0,d=`plot-field-${e.id}-${t.uid}`,u=`plot-field-blur-${e.id}-${t.uid}`,f=e.along==="y"?t.plotY1:t.plotX1,g=e.stops.map(m=>({offset:(a(m.at)-r)/o*100,intensity:Math.max(0,Math.min(1,m.intensity))})).sort((m,v)=>m.offset-v.offset);return s.jsxs(s.Fragment,{children:[s.jsxs("defs",{children:[s.jsx("linearGradient",{id:d,gradientUnits:"userSpaceOnUse",x1:t.plotX0,y1:t.plotY0,x2:e.along==="x"?f:t.plotX0,y2:e.along==="y"?f:t.plotY0,children:g.map((m,v)=>s.jsx("stop",{offset:`${m.offset.toFixed(2)}%`,stopColor:i,stopOpacity:l*m.intensity},v))}),e.blur!==void 0&&s.jsx("filter",{id:u,children:s.jsx("feGaussianBlur",{stdDeviation:e.blur})})]}),s.jsx("rect",{"data-plot-layer":e.id,"data-plot-layer-kind":"field",x:t.plotX0-c,y:t.plotY0-c,width:t.plotX1-t.plotX0+2*c,height:t.plotY1-t.plotY0+2*c,fill:`url(#${d})`,filter:e.blur!==void 0?`url(#${u})`:void 0})]})}const Wx=6,Nt=[[0,[26,32,40]],[.35,[36,52,56]],[.6,[58,70,66]],[.8,[90,90,74]],[1,[132,130,116]]];function Ux(e){const t=Math.max(0,Math.min(1,e));for(let n=1;n<Nt.length;n++)if(t<=Nt[n][0]){const[o,r]=Nt[n-1],[a,l]=Nt[n],i=a>o?(t-o)/(a-o):0;return[Math.round(r[0]+(l[0]-r[0])*i),Math.round(r[1]+(l[1]-r[1])*i),Math.round(r[2]+(l[2]-r[2])*i)]}return Nt[Nt.length-1][1]}const Xx=[150,156,160],Gx=[200,80,70];function Yx(e,t){if(t===3)return Xx;if(t!==1&&t!==2)return e;const n=.3*e[0]+.59*e[1]+.11*e[2],o=(a,l,i)=>a+(i-a)*l,r=e.map(a=>o(o(a,.5,n),.06,235));return t===1?r:r.map((a,l)=>o(a,.3,Gx[l]))}function qx(e,t){const n=2*(t-1),o=(e%n+n)%n;return o<t?o:n-o}function Vx(e,t,n,o,r,a,l){const i=e[a*n+l],c=r?qx(i,o):i,[d,u,f]=Yx(Ux(c/(o-1)),t[a*n+l]),g=l>0?e[a*n+l-1]:i,m=a>0?e[(a-1)*n+l]:i,v=g!==i||m!==i?.5:1;return`rgb(${Math.round(d*v)}, ${Math.round(u*v)}, ${Math.round(f*v)})`}function Kx(e,t){const{bounds:n}=e,o=dt(t,e),r=t.scaleX(n.x0),a=t.scaleX(n.x1),l=o(n.y0),i=o(n.y1),c=Math.abs(a-r)/Xt,d=Math.abs(i-l)/Xt;return!(c>0)||!(d>0)?null:{left:Math.min(r,a),top:Math.min(l,i),cellW:c,cellH:d,flipRows:l<i}}function Zx(e,t){const{size:n,values:o}=e;if(!t||n<2||o.length<n*n)return null;const{left:r,top:a,cellW:l,cellH:i,flipRows:c}=t;let d=Number.POSITIVE_INFINITY,u=Number.NEGATIVE_INFINITY;for(let E=0;E<n*n;E++){const R=o[E];if(!Number.isFinite(R))return null;R<d&&(d=R),R>u&&(u=R)}const f=u-d,g=e.bandMetres!=null&&e.bandMetres>0?e.bandMetres:null,m=e.veil,v=Math.max(2,e.bands??Wx),x=Xt,b=new Int16Array(x*x),M=new Uint8Array(x*x),k=m!=null&&m.length>=n*n;for(let E=0;E<x;E++)for(let R=0;R<x;R++){const A=R/(x-1)*(n-1),L=E/(x-1)*(n-1);k&&(M[E*x+R]=m[Math.round(L)*n+Math.round(A)]??0);const _=Nl(o,n,A,L);if(g!=null){b[E*x+R]=Math.floor(_/g);continue}const O=f>0?(_-d)/f:.5;b[E*x+R]=Math.max(0,Math.min(v-1,Math.floor(O*v)))}const S=[];for(let E=0;E<x;E++){const R=c?E:x-1-E;let A=0,L="";for(let _=0;_<=x;_++){const O=_<x?Vx(b,M,x,v,g!=null,E,_):"";if(_===0){L=O;continue}O===L&&_<x||(S.push(s.jsx("rect",{x:r+A*l,y:a+R*i,width:(_-A)*l+.5,height:i+.5,fill:L},`${E}-${A}`)),A=_,L=O)}}return S}function Qx({layer:e,frame:t}){const n=Kx(e,t),{values:o,size:r,veil:a,bandMetres:l,bands:i}=e,{left:c,top:d,cellW:u,cellH:f,flipRows:g}=n??{},m=p.useMemo(()=>Zx(e,n),[o,r,a,l,i,c,d,u,f,g]);return m?s.jsx("g",{"data-plot-layer":e.id,"data-plot-layer-kind":"relief",shapeRendering:"crispEdges",opacity:Je(e),"aria-hidden":"true",children:m}):null}function Jx({layer:e,frame:t}){const n=p.useId(),o=dt(t,e),r=d=>({x:t.scaleX(d.x),y:o(d.y)}),a=e.boundary.map(r);if(a.length<2)return null;const l=e.side==="between"?[...a,...(e.boundaryHigh??[]).map(r).reverse()]:Hl(a,e.side,t);if(e.side==="between"&&!e.boundaryHigh)return null;const i=e.side==="right"?t.plotX1-4:e.side==="left"?t.plotX0+11:a[a.length-1].x,c=(t.plotY0+t.plotY1)/2;return s.jsxs(s.Fragment,{children:[e.hatched&&s.jsx("defs",{children:s.jsx("pattern",{id:n,width:Do,height:Do,patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)",children:s.jsx("line",{x1:0,y1:0,x2:0,y2:Do,stroke:yt(e),strokeWidth:1,strokeOpacity:e.opacity??Px})})}),s.jsx("polygon",{"data-plot-layer":e.id,"data-plot-layer-kind":"region","data-hatched":e.hatched?"":void 0,points:l.map(d=>`${d.x.toFixed(2)},${d.y.toFixed(2)}`).join(" "),fill:e.hatched?`url(#${n})`:yt(e),fillOpacity:e.hatched?void 0:e.opacity??Ix}),t.labels&&e.label&&s.jsx("text",{x:i,y:c,transform:`rotate(-90 ${i} ${c})`,textAnchor:"middle",fontSize:Lx,letterSpacing:"0.14em",fill:"var(--color-text-muted)",stroke:"var(--color-surface-raised)",...gn,children:e.label})]})}function eb({layer:e,frame:t}){const n=dt(t,e),o=e.points.map(a=>({x:t.scaleX(a.x),y:n(a.y)}));if(o.length===0)return null;const r=Rx*(e.weight??1);if(e.style==="scatter"){const a=e.radius===void 0?r:Math.abs(t.scaleX(e.radius)-t.scaleX(0));return s.jsx("g",{"data-plot-layer":e.id,"data-plot-layer-kind":"series",fill:yt(e),opacity:Je(e),children:o.map((l,i)=>s.jsx("circle",{cx:l.x,cy:l.y,r:a},i))})}return s.jsx("path",{"data-plot-layer":e.id,"data-plot-layer-kind":"series",d:e.style==="step"?zx(o):Dx(o),fill:"none",stroke:yt(e),strokeOpacity:Je(e),strokeWidth:r,strokeLinecap:"round",strokeLinejoin:"round",strokeDasharray:e.dashed?"5 3.5":void 0})}function tb({layer:e,frame:t}){const n=dt(t,e),o=e.dashed??!0,r=yt(e),a=e.along==="y",l=a?n(e.value):t.scaleX(e.value),i=!a&&l+3+(e.label?.length??0)*bo>t.plotX1,c=i?l-3:l+3;return s.jsxs(s.Fragment,{children:[s.jsx("line",{"data-plot-layer":e.id,"data-plot-layer-kind":"rule",x1:a?t.plotX0:l,x2:a?t.plotX1:l,y1:a?l:t.plotY0,y2:a?l:t.plotY1,stroke:r,strokeOpacity:Je(e),strokeWidth:1,strokeDasharray:o?"4 3":void 0}),t.labels&&e.label&&s.jsx("text",{"data-rule-label":"",x:a?t.plotX1-4:c,y:a?l-3:t.plotY0+10,textAnchor:a||i?"end":"start",fill:$n(e),fontSize:Gt,children:e.label})]})}function nb({layer:e,frame:t,placed:n}){const o=dt(t,e),r=t.scaleX(e.at.x),a=o(e.at.y),l=e.across??"x",i=yt(e),c=t.labels&&e.label?Nx(n,{anchorX:r,anchorY:a,gap:sn+3,text:e.label,frame:t}):null;return s.jsxs(s.Fragment,{children:[s.jsx("line",{"data-plot-layer":e.id,"data-plot-layer-kind":"annotation",x1:l==="x"?r-sn:r,x2:l==="x"?r+sn:r,y1:l==="x"?a:a-sn,y2:l==="x"?a:a+sn,stroke:i,strokeOpacity:Je(e),strokeWidth:1.75,strokeLinecap:"round"}),c&&e.label&&s.jsx("text",{x:c.x,y:c.y,textAnchor:c.anchor,fontSize:Gt,letterSpacing:"0.05em",fill:$n(e),fillOpacity:Je(e),children:e.label})]})}function ob({layer:e,frame:t}){const n=dt(t,e),o=t.scaleX(e.at.x),r=n(e.at.y)+(e.offsetPx??0),a=Tx*(e.scale??1),l=yt(e),i=e.shape??"dot",c={"data-plot-layer":e.id,"data-plot-layer-kind":"marker",opacity:Je(e)},d=i==="none"?null:i==="vessel"?s.jsx("g",{...c,children:s.jsx(Qv,{state:e.markState??"current",x:o,y:r,r:a*Cx,keyline:!0})}):i==="dot"?s.jsx("circle",{...c,cx:o,cy:r,r:a,fill:l,stroke:"var(--color-surface-raised)",strokeWidth:1.5}):i==="ring"?s.jsx("circle",{...c,cx:o,cy:r,r:a,fill:"none",stroke:l,strokeWidth:1.5}):i==="cross"?s.jsx("path",{...c,d:`M${o-a},${r} L${o+a},${r} M${o},${r-a} L${o},${r+a}`,stroke:l,strokeWidth:1.5,strokeLinecap:"round"}):i==="chevron-up"||i==="chevron-down"?s.jsx("polyline",{...c,points:i==="chevron-up"?`${o-a},${r+a*.5} ${o},${r-a*.5} ${o+a},${r+a*.5}`:`${o-a},${r-a*.5} ${o},${r+a*.5} ${o+a},${r-a*.5}`,fill:"none",stroke:l,strokeWidth:1.25,strokeLinecap:"round",strokeLinejoin:"round"}):null,u=(e.label?.length??0)*bo/2+3,f=i==="none"?Math.min(Math.max(o,t.plotX0+u),t.plotX1-u):o+a+3,g=i==="none"?Math.min(Math.max(r+3,t.plotY0+Gt+3),t.plotY1-4):r+3;return s.jsxs(s.Fragment,{children:[d,t.labels&&e.label&&s.jsx("text",{x:f,y:g,textAnchor:i==="none"?"middle":void 0,fontSize:Gt,fill:$n(e),fillOpacity:Je(e),stroke:"var(--color-surface-raised)",...gn,children:e.label})]})}function rb(e,t){const n=[];for(const o of e.split(" ")){const r=n[n.length-1];r===void 0||r.length+1+o.length>t?n.push(o):n[n.length-1]=`${r} ${o}`}return n}function Wl(e,t,n){const o=t.plotX1-t.plotX0-zt-(n.left?sr:0)-(n.right?sr:0)-Hn;return rb(e,Math.floor(o/Bl))}function ab({layer:e,frame:t,row:n,taken:o,edges:r}){if(e.anchor==="left-edge"||e.anchor==="right-edge"){const x=e.anchor==="left-edge"?t.plotX0+zt+n*it:t.plotX1-zt-n*it,b=t.plotY1-34;return s.jsx("text",{"data-plot-layer":e.id,"data-plot-layer-kind":"caption",x,y:b,transform:`rotate(-90 ${x} ${b})`,fontSize:Gt,letterSpacing:"0.14em",fill:$n(e),fillOpacity:Je(e),stroke:"var(--color-surface-raised)",...gn,children:e.text})}const a=e.anchor.startsWith("top"),l=e.anchor.endsWith("right"),i=x=>zt+(x?sr:0),c=l?t.plotX1-i(r.right):t.plotX0+i(r.left),d=Wl(e.text,t,r),u=d.length+(e.caption?1:0),f=a?t.plotY0+zt+No+o:t.plotY1-zt-o-(d.length-1)*it,g=f-it,m=Math.max(Math.max(...d.map(x=>x.length))*Bl,(e.caption?.length??0)*bo)+2*Hn,v=(a?f:f-(e.caption?it:0))-No-1;return s.jsxs("g",{"data-plot-layer":e.id,"data-plot-layer-kind":"caption",textAnchor:l?"end":"start",children:[s.jsx("rect",{x:l?c-m+Hn:c-Hn,y:v,width:m,height:u*it+1,rx:3,fill:"var(--color-surface-raised)",fillOpacity:.8}),e.caption&&s.jsx("text",{x:c,y:a?f:g,fontSize:Gt,letterSpacing:"0.05em",fill:"var(--color-text-faint)",stroke:"var(--color-surface-raised)",...gn,children:e.caption}),s.jsx("text",{x:c,y:e.caption&&a?f+it:f,fontSize:No,fontWeight:700,fill:$n(e),fillOpacity:Je(e),stroke:"var(--color-surface-raised)",...gn,children:d.length===1?e.text:d.map((x,b)=>s.jsx("tspan",{x:c,dy:b===0?0:it,children:b<d.length-1?`${x} `:x},b))})]})}const bs={relief:-1,field:0,region:1,water:1.5,series:2,rule:3,annotation:4,marker:5,caption:6},sb={relief:"background",water:"background",field:"background",region:"background",series:"foreground",rule:"foreground",annotation:"foreground",marker:"foreground",caption:"caption"};function zo({layers:e,frame:t,pass:n}){const o=e.map((i,c)=>({layer:i,index:c})).filter(({layer:i})=>sb[i.kind]===n).sort((i,c)=>bs[i.layer.kind]-bs[c.layer.kind]||(i.layer.z??0)-(c.layer.z??0)||i.index-c.index),r=new Map,a=[],l={left:e.some(i=>i.kind==="caption"&&i.anchor==="left-edge"||i.kind==="region"&&i.side==="left"&&!!i.label),right:e.some(i=>i.kind==="caption"&&i.anchor==="right-edge"||i.kind==="region"&&i.side==="right"&&!!i.label)};return s.jsx(s.Fragment,{children:o.map(({layer:i,index:c})=>{const d=`${i.id}-${c}`;switch(i.kind){case"relief":return s.jsx(Qx,{layer:i,frame:t},d);case"water":return s.jsx(Ex,{layer:i,frame:t},d);case"field":return s.jsx(Hx,{layer:i,frame:t},d);case"region":return s.jsx(Jx,{layer:i,frame:t},d);case"series":return s.jsx(eb,{layer:i,frame:t},d);case"rule":return s.jsx(tb,{layer:i,frame:t},d);case"annotation":return s.jsx(nb,{layer:i,frame:t,placed:a},d);case"marker":return s.jsx(ob,{layer:i,frame:t},d);case"caption":{const{row:u,taken:f}=r.get(i.anchor)??{row:0,taken:0},g=Wl(i.text,t,l).length+(i.caption?1:0);return r.set(i.anchor,{row:u+1,taken:f+g*it+2}),s.jsx(ab,{layer:i,frame:t,row:u,taken:f,edges:l},d)}default:return null}})})}function ib(e){return e.map(t=>t.description).filter(t=>typeof t=="string"&&t.length>0)}const ys=11,Pn=3,Fn=4,ws=(e,t)=>e.x0<t.x1&&t.x0<e.x1&&e.y0<t.y1&&t.y0<e.y1;function lb(e,t,n,o,r){let a=0,l=1;const i=n-e,c=o-t,d=[[-i,e-r.x0],[i,r.x1-e],[-c,t-r.y0],[c,r.y1-t]];for(const[u,f]of d){if(u===0&&f<0)return!1;if(u!==0){const g=f/u;u<0?a=Math.max(a,g):l=Math.min(l,g)}}return a<=l}function cb(e,t){for(let n=1;n<e.cx.length;n++){const o=[e.cx[n-1],e.cy[n-1],e.cx[n],e.cy[n]];if(o.every(Number.isFinite)&&lb(o[0],o[1],o[2],o[3],t))return!0}return!1}function db({labels:e,plot:t,obstacles:n,traces:o}){const r=[],a=new Map;for(const l of e){const i={y0:l.lineY-Pn-ys,y1:l.lineY-Pn},c={y0:l.lineY+Pn,y1:l.lineY+Pn+ys},d={x0:t.x1-Fn-l.width,x1:t.x1-Fn},u={x0:t.x0+Fn,x1:t.x0+Fn+l.width},f=[{...d,...i,anchor:"end"},{...d,...c,anchor:"end"},{...u,...i,anchor:"start"},{...u,...c,anchor:"start"}];let g=null;for(const m of f){if(!(m.x0>=t.x0&&m.x1<=t.x1&&m.y0>=t.y0&&m.y1<=t.y1)||r.some(b=>ws(m,b)))continue;const x=2*n.filter(b=>ws(m,b)).length+o.filter(b=>cb(b,m)).length;(g===null||x<g.cost)&&(g={spot:m,cost:x})}if(g===null){a.set(l.id,null);continue}r.push(g.spot),a.set(l.id,{x:g.spot.anchor==="end"?g.spot.x1:g.spot.x0,y:g.spot.y1-2,anchor:g.spot.anchor})}return a}function ub(e,t,n,o="linear"){const r=n&&gb(t,n)?0:t;if(n&&o==="log")return $e(De(e,r),{decimals:ir(e,r).decimals});if(!n)return $e(De(e,r),{decimals:0});const a=hb(e,n)?e:void 0;return $e(De(e,r),{decimals:mb(e,r,n,a),...a?{format:a}:{}})}function hb(e,t){const n=t.map(o=>$e(De(e,o),{decimals:Wn}));return n.some((o,r)=>r>0&&o===n[r-1])}function fb(e,t){const n=new Set(t.map(o=>ub(e,o,t).replace(/^[\d.,\s-]+/,"")));return n.size===1?[...n][0]:void 0}function pb(e,t,n){const o=fb(t,n);if(o===void 0)return e;const r=Gc({magnitude:0,unit:t},{format:t}).symbol,a=` (${r})`;return r!==""&&e.endsWith(a)?`${e.slice(0,-a.length)} (${o})`:e}function gb(e,t){const n=t.length>1?Math.abs(t[1]-t[0]):0;return n>0&&Math.abs(e)<n*1e-6}const Wn=3;function Ul(e){return{figure:Number.parseFloat(e.replace(/[^\d.-]/g,"")),unit:e.replace(/[\d.,\s-]/g,"")}}function ir(e,t,n){const o=a=>Ul($e(De(e,t),{decimals:a,...n?{format:n}:{}})),r=o(Wn);for(let a=0;a<Wn;a++)if(o(a).figure===r.figure)return{decimals:a,unit:r.unit};return{decimals:Wn,unit:r.unit}}function mb(e,t,n,o){const r=ir(e,t,o);let a=r.decimals;for(const l of n){const i=ir(e,l,o);i.unit===r.unit&&(a=Math.max(a,i.decimals))}return a}function hw(e){const t=Ul($e(e,{decimals:3})),n=Math.abs(t.figure),o=Number.isFinite(n)&&n>0?Math.max(0,2-Math.floor(Math.log10(n))):0;return $e(e,{decimals:o})}function Bo(e,t,n){for(let o=n;o<6;o++){const r=e.map(a=>(a/t).toFixed(o));if(r.every((a,l)=>l===0||a!==r[l-1]))return o}return 6}const vb=4,On=2,xb=2.5;function bb(e,t){if(e.length===0)return!1;const n=e[e.length-1]-t;return n===0?!0:e.length===1?!1:Math.sign(e[0]-t)!==Math.sign(n)}function yb(e,t){return e==="marker"?{line:"var(--color-text-primary)",label:"var(--color-text-primary)"}:t?e==="limit"?{line:"var(--color-warn-mark)",label:"var(--color-warn-text)"}:{line:"var(--color-go-mark)",label:"var(--color-go-text)"}:{line:"var(--color-text-faint)",label:"var(--color-text-faint)"}}const wb=(e,t)=>Cl(e-t[0],t[1]-t[0]),fw=(e,t)=>Cl((e-t[0])*1e3,(t[1]-t[0])*1e3),Ho={top:10,bottom:28,left:50};function Xl(e,t,n){const o=(a,l,i)=>Math.max(a,Math.min(i,l)),r=o(30,Math.round(e*.18),Ho.left);return{top:Ho.top,right:n?r:o(14,Math.round(e*.07),20),bottom:t<150?20:Ho.bottom,left:r}}const ks=e=>e.length*6.5+6,kb=4,$b=.4,_b=26,vt=14,jb=3,Sb=6,Mb=160,Ue=16,Nn=4,Eb=6,ln=(e,t)=>Math.min(e.length*6+8,t);function Ab(e,t){const n=[];let o=0,r=0;for(const a of e)r>0&&r+a>t&&(o+=1,r=0),n.push({row:o,x:r}),r+=a+Eb;return{rows:e.length===0?0:o+1,positions:n}}const $s=4,Rb=.03;function Wo(e,t){const n=Math.max(0,Math.floor(t/6));if(e.length<=n)return e;const o=e.lastIndexOf(" (");if(o>0&&e.length-o+4<=n){const r=n-(e.length-o)-3;return`${e.slice(0,r)}...${e.slice(o)}`}return n<4?"":`${e.slice(0,n-3)}...`}function _s(e,t){const n=e.split(/(?=M)/).filter(r=>r.length>0),o=[];for(const r of n){const a=[...r.matchAll(/[ML](-?[\d.]+),(-?[\d.]+)/g)];if(a.length<2)continue;const l=a[0],i=a[a.length-1];o.push(`${r.trim()} L${i[1]},${t} L${l[1]},${t} Z`)}return o.length>0?o.join(" "):null}function Tb(e,t,n,o,r=1){const a=[],l=_b*Math.max(.5,Math.min(2,r));for(let i=e+l/2;i<t;i+=l)for(let c=n+l/2;c<o;c+=l)a.push({key:`sg-${Math.round(i)}-${Math.round(c)}`,x:i,y:c});return a}const Cb=120,Lb=90,Ib=70,Pb=35,Fb=.02,Ob=.6,Nb=2,Db=12,js=8,zb=2,mt=14,ro=6,ao=12,Bb=16,Hb=12,Wb=200,Ss=10,Ub=.2,Ms=.6,Es="5 3",Xb=.15,Gb=.25,Yb=.45,qb="the value is inside the shaded region";function Vb(e){const t=[...e.data.y];(e.type??"line")==="band"&&e.data.y2&&t.push(...e.data.y2);for(const n of e.data.reckoned??[])n.bandLo&&n.bandHi&&t.push(...n.bandLo,...n.bandHi);e.data.spread&&t.push(...e.data.spread.lo,...e.data.spread.hi);for(const n of e.data.bridges??[])t.push(...n.v),n.swing&&t.push(n.swing.lo,n.swing.hi),n.bandLo&&n.bandHi&&t.push(...n.bandLo,...n.bandHi);return t.filter(Number.isFinite)}const Kb=1e-5,Zb=1e-9;function Qb({series:e,thresholds:t,yTickFormat:n}){const o=a=>a*ro,r=[];for(const a of e)r.push(o(a.label.length)+8);for(const a of t){if(a.kind==="marker"&&!a.label)continue;const l=a.label??n(a.value);r.push(o(l.length)+ao+8)}return Math.max(0,...r)+Db}function Jb({width:e,height:t,hasSecondary:n,series:o,thresholds:r}){const a=r.filter(u=>u.label);if(o.length===0||a.length===0)return!1;const l=Math.max(...o.map(u=>u.label.length*6+8)),i=Math.max(...a.map(u=>(u.label?.length??0)*ro+ao)),c=Xl(e,t,n),d=e-c.left-c.right-vt-Bb;return l+i+Hb>d}function pw({series:e,xDomain:t,yDomainPrimary:n,yDomainSecondary:o,yTickValues:r,yGutter:a,xTickFormat:l=wb,yTickFormat:i=e1,yScalePrimary:c="linear",yScaleSecondary:d="linear",thresholds:u,legend:f="overlay",hideXAxis:g=!1,density:m="chart",spatial:v=!1,gridScale:x=1,layers:b,"aria-label":M,crosshair:k=!1,xKind:S="time",xReadFormat:E,xAxisLabel:R,yAxisLabel:A,ySecondaryAxisLabel:L,yTickUnit:_,card:O,cardForms:I=1,plotNotice:W,width:F,height:D}){const Y=p.useId(),te=uv(),fe=m==="compact",Z=fe?"none":f,pe=v,re=pe||fe,be=k&&!re&&e.some(h=>h.data.x.length>0),[q,ie]=p.useState(null),[ke,ve]=p.useState(!1),[$,X]=p.useState(""),[ee,ye]=p.useState(null),[le,Ye]=p.useState(null),ze=le?.w===F&&le.h===D?le.form:0,[je,He]=p.useState(null),Pe=O!=null,V=je?.form===ze?je:null;p.useLayoutEffect(()=>{if(!ee){He(null);return}const h=()=>He(j=>{const P={w:ee.offsetWidth,h:ee.offsetHeight,form:ze};return j?.w===P.w&&j?.h===P.h&&j?.form===P.form?j:P});h();const w=new ResizeObserver(h);return w.observe(ee),()=>w.disconnect()},[ee,ze]);const oe=F,ce=D,qe=e.filter(h=>h.axis==="primary"&&h.data.x.length>0),Ve=e.filter(h=>h.axis==="secondary"&&h.data.x.length>0),Me=Ve.length>0,qt=Z!=="none"&&e.length>0||(u??[]).some(h=>h.label),kt=Qb({series:e,thresholds:u??[],yTickFormat:i}),et=Pe&&V!==null&&V.w+js<=Math.max(112,Math.ceil(kt)),Ee=re||!qt?{placement:"overlay"}:Mv({width:oe,height:ce,contentWidth:kt,legendHeight:Z==="none"?0:e.length*Ue+6,cardHeight:et&&V!==null?V.h:0}),Ke=Ee.placement==="overlay"&&!re&&Z!=="none"&&ce>=Wb&&Jb({width:oe,height:ce,hasSecondary:Me,series:e,thresholds:u??[]})?{placement:"below"}:Ee,G=Z!=="none"&&(Ke.placement==="below"||Ke.placement==="beside"&&Ke.legendBelow),Se=G?Ab(e.map(h=>ln(h.label,oe-2*Nn)),oe-2*Nn):{rows:0,positions:[]},we=Se.rows===0?0:Se.rows*Ue+4,Be=oe>=Mb,tt=!re&&!g&&!!R,nt=!re&&Be&&!!A,ot=!re&&Be&&Me&&!!L,ut=pe?0:1,xe=re?{top:ut,right:ut,bottom:ut,left:ut}:Xl(oe,ce,Me),ge={...xe,bottom:xe.bottom+(tt?vt:0)+we},K=ge.top,Q=ce-ge.bottom,Ze=Q-K,Mn=p.useMemo(()=>{const h={primary:[],secondary:[]};for(const w of b??[]){const j=Ox(w);h[j.axis].push(...j.ys)}return h},[b]),Rt=p.useMemo(()=>As(qe,n,c,Mn.primary),[qe,n,c,Mn]),Tt=p.useMemo(()=>As(Ve,o,d,Mn.secondary),[Ve,o,d,Mn]),Te=c==="log"?is(Rt[0],Rt[1],Q,K):Po(Rt[0],Rt[1],Q,K),Ce=d==="log"?is(Tt[0],Tt[1],Q,K):Po(Tt[0],Tt[1],Q,K),Hr=Math.max(2,Math.min(7,Math.round(Ze/Pb))),yo=(h,w,j,P,z=!1)=>{const U=Math.min(h,w),N=Math.max(h,w),T=(N-U)*1e-6||1e-6,ne=at=>at>=U-T&&at<=N+T,ae=at=>P==="log"?Kv(U,N,at):ar(U,N,at),Re=z?Math.max(2,Math.ceil(j*Ob)):2,rt=z?j+1:j;let tn;for(let at=j;at<=64;at*=2){const st=ae(at).filter(ne);if(st.length<2)continue;if(st.length<Re){tn??=st;continue}if(st.length<=rt)return st;if(z){const aa=Math.ceil((st.length-1)/j);return st.filter((sa,pc)=>pc%aa===0)}const hc=(st.length-1)/(j-1),fc=Array.from({length:j},(aa,sa)=>st[Math.round(sa*hc)]);return Array.from(new Set(fc))}return tn??[U,N]},Vt=r?[...r]:yo(Rt[0],Rt[1],Hr,c==="log"?"log":"linear",c!=="log"),En=Me?yo(Tt[0],Tt[1],Hr,d==="log"?"log":"linear",d!=="log"):[],Wr=(h,w)=>h.length===0?w:Math.max(w,Math.min(Math.round(oe*$b),Math.max(...h.map(j=>ks(i(j,h))))+kb)),An=nt?_&&c!=="log"?pb(A,_,Vt):A:"",Ur=An.length<=jb,Xr=Ur?Math.max(vt,An.length*Sb+4):vt,wo=re?ge:{left:Math.max(Wr(Vt,ge.left)+(nt?Xr:0),a??0),right:(Me?Wr(En,ge.right):ge.right)+(ot?vt:0)},J=wo.left,ko=Ke.placement==="beside"?Ke.columnWidth:0,me=oe-wo.right-ko,Le=me-J,Gr=oe-ko-vt/2,$t=Le>=Cb&&Ze>=Lb,de=ko>0?{x0:me+(Me?wo.right:0)+js,y0:K,x1:oe-zb,y1:Q}:void 0,Yr=Z==="none"||de||G?[]:e.map((h,w)=>({x0:J+3,y0:K+6+w*Ue,x1:J+3+ln(h.label,Le-6),y1:K+6+w*Ue+13})),se=Po(t[0],t[1],J,me),ql=Math.max(2,Math.min(8,Math.round(Le/Ib))),Kt=yo(t[0],t[1],ql,"linear"),Vl=p.useMemo(()=>{const h=[],w=Kt.length-1;if(w<0)return h;const j=ks,P=6,z=N=>{const T=Kt[N],ne=l(T,t,Kt),ae=se(T),Re=j(ne),rt=N===0?"start":N===w?"end":"middle",tn=rt==="start"?ae:rt==="end"?ae-Re:ae-Re/2;return{x:ae,text:ne,anchor:rt,leftEdge:tn,rightEdge:tn+Re}},U=z(0);if(h.push({x:U.x,text:U.text,anchor:U.anchor}),w>=1){const N=z(w);if(N.leftEdge>=U.rightEdge+P){let T=U.rightEdge;for(let ne=1;ne<w;ne++){const ae=z(ne);ae.leftEdge>=T+P&&ae.rightEdge<=N.leftEdge-P&&(h.push({x:ae.x,text:ae.text,anchor:ae.anchor}),T=ae.rightEdge)}h.push({x:N.x,text:N.text,anchor:N.anchor})}}return h},[Kt,t,se,l]),qr=(h,w,j)=>{const P=new Set,z=h.length;if(z===0||(P.add(0),z===1))return P;const U=16,N=w(h[0]),T=w(h[z-1]);if(Math.abs(T-N)<U)return P;if(!j){const ae=Math.abs(w(h[1])-N),Re=Math.max(1,Math.ceil(U/Math.max(ae,1e-6)));for(let rt=Re;rt<z;rt+=Re)P.add(rt);return P}let ne=N;for(let ae=1;ae<z-1;ae++){const Re=w(h[ae]);Math.abs(Re-ne)>=U&&Math.abs(T-Re)>=U&&(P.add(ae),ne=Re)}return P.add(z-1),P},Kl=qr(Vt,Te,c==="log"),Zl=qr(En,Ce,d==="log"),ht=p.useMemo(()=>e.filter(h=>h.data.x.length>0).map(h=>{const w=h.axis==="primary"?Te:Ce,j=h.type??"line";if(j==="band")return h.data.y2?{id:h.id,kind:"band",color:h.color,opacity:h.fillOpacity??Ub,d:kn(h.data.x,h.data.y,h.data.y2,se,w,h.data.breaks)}:{id:h.id,kind:"noop"};if(j==="scatter"){const T=h.data.x.map((ne,ae)=>({cx:se(ne),cy:w(h.data.y[ae])}));return{id:h.id,kind:"scatter",color:h.color,points:T}}const P=j==="step"?Xv:ss,z=(h.data.bridges??[]).filter(T=>T.swing!==void 0&&T.to>=1&&T.to<h.data.x.length),U=(h.data.bridges??[]).filter(T=>T.swing===void 0&&Uv(h.data.x,h.data.y,T,se,w)),N=[...new Set([...h.data.breaks??[],...U.map(T=>T.to),...z.map(T=>T.to)])].sort((T,ne)=>T-ne);return{id:h.id,kind:"stroked",color:h.color,dashed:h.dashed??!1,uncertainty:[...h.data.spread?[{d:kn(h.data.x,[...h.data.spread.lo],[...h.data.spread.hi],se,w),kind:"spread"}].filter(T=>T.d!==""):[],...Yv(h.data.x,h.data.reckoned??[],se,w),...qv(h.data.bridges??[],se,w),...Vv(h.data.x,z,se,w)],segments:Gv(h.data.x,h.data.y,se,w,P,N,h.data.spans,h.data.reckoned),modelled:U.map(T=>({basis:T.basis,d:ss([h.data.x[T.to-1],...T.t,h.data.x[T.to]],[h.data.y[T.to-1],...T.v,h.data.y[T.to]],se,w)})),tail:h.data.x.length>0&&(h.data.reckoned??[]).some(T=>T.to>=h.data.x.length-1)?{cx:se(h.data.x[h.data.x.length-1]),cy:w(h.data.y[h.data.y.length-1])}:null,observed:[...new Set([...U,...z].flatMap(T=>[T.to-1,T.to]))].filter(T=>Number.isFinite(h.data.y[T])).map(T=>({cx:se(h.data.x[T]),cy:w(h.data.y[T])}))}}),[e,se,Te,Ce]),_t=p.useMemo(()=>u?u.map(h=>{const w=h.axis??"primary",j=e.filter(z=>z.axis===w&&z.type!=="band"&&!z.dashed),P=h.kind==="limit"?j.some(z=>{const U=z.data.y.filter(T=>Number.isFinite(T));return(h.judgedBy==="any"?U:U.slice(-1)).some(T=>Tl(T,h.value,h.bad))}):h.kind==="target"&&j.some(z=>bb(z.data.y,h.value));return{id:h.id,label:h.label,spokenLabel:h.spokenLabel,value:h.value,kind:h.kind,passed:P,currency:so(h.reading,{drawsReckoning:!0}),tone:yb(h.kind,P),dashed:h.kind!=="marker",y:w==="primary"?Te(h.value):Ce(h.value)}}):[],[u,e,Te,Ce]),Zt=p.useMemo(()=>{const h=(w,j,P)=>Math.max(w,Math.min(P,j));return(u??[]).flatMap(w=>{if(w.kind!=="limit"||!Number.isFinite(w.value))return[];const j=w.axis??"primary",P=j==="primary"?Te:Ce,z=P(w.value),U=w.bad==="above"?-1:1,N=w.label||`the limit at ${i(w.value)}`;return e.filter(T=>T.axis===j&&T.data.x.length>0&&(T.type??"line")!=="band"&&!T.dashed).flatMap(T=>Hv({y:T.data.y,cx:T.data.x.map(se),cy:T.data.y.map(P),limit:w.value,limitY:z,bad:w.bad,breaks:T.data.breaks,step:T.type==="step"||T.type==="scatter",minGapPx:mt}).slice($t?0:-1).map(ne=>{const ae=i(T.data.y[ne.index]),Re=l(T.data.x[ne.index],t);return{key:`${w.id}-${T.id}-${ne.index}`,color:T.color,x:h(J+mt/2+1,ne.x-Ss*(ne.entered?1:-1),me-mt/2-1),y:h(K+mt/2+1,ne.y+U*Ss,Q-mt/2-1),text:ne.entered?ne.spells>1?`${T.label} went past ${N} ${ne.spells} times from ${Re}, first reading ${ae}`:`${T.label} went past ${N} at ${Re}, reading ${ae}`:`${T.label} was already past ${N} when this window began at ${Re}, reading ${ae}`}}))})},[u,e,se,Te,Ce,l,i,t,J,me,K,Q,$t]),Ae=(()=>{if(!Pe||V===null||re)return;if(de&&et){const z={x0:de.x0,y0:Q-V.h,x1:de.x0+V.w,y1:Q},U=K+(Z==="none"||G?0:e.length*Ue+6);return z.x1<=de.x1&&z.y0>=U?z:void 0}const h=mt/2,w=[...e.filter(z=>(z.type??"line")!=="band").flatMap(z=>{const U=z.axis==="primary"?Te:Ce,N=z.data.x.map(se),T=z.data.y.map(U);return z.type==="scatter"?N.map((ne,ae)=>({cx:[ne],cy:[T[ae]]})):[{cx:N,cy:T}]}),..._t.map(z=>({cx:[J,me],cy:[z.y,z.y]}))],j=[...Zt.map(z=>({x0:z.x-h,y0:z.y-h,x1:z.x+h,y1:z.y+h})),...Z==="none"||de||G?[]:e.map((z,U)=>({x0:J+3,y0:K+6+U*16,x1:J+3+Math.min(z.label.length*6+8,Le-6),y1:K+6+U*16+13}))],P=Lv({plot:{x0:J,y0:K,x1:me,y1:Q},card:{width:V.w,height:V.h},traces:w,obstacles:j});return P?{x0:P.x,y0:P.y,x1:P.x+V.w,y1:P.y+V.h}:void 0})(),Ct=p.useMemo(()=>{if(!$t)return new Map;const h=mt/2;return db({labels:_t.filter(w=>w.label).map(w=>({id:w.id,width:(w.label?.length??0)*ro+(w.currency.held?ao:0),lineY:w.y})),plot:de??{x0:J,y0:K,x1:me,y1:Q},obstacles:[...Ae?[Ae]:[],...Zt.map(w=>({x0:w.x-h,y0:w.y-h,x1:w.x+h,y1:w.y+h})),...Z==="none"||G?[]:e.map((w,j)=>({x0:de?de.x0:J+3,y0:K+6+j*Ue,x1:(de?de.x0:J+3)+ln(w.label,de?de.x1-de.x0:Le-6),y1:K+6+j*Ue+13}))],traces:(de?[]:e).filter(w=>(w.type??"line")!=="band").map(w=>({cx:w.data.x.map(se),cy:w.data.y.map(w.axis==="primary"?Te:Ce)}))})},[$t,Ae,de,_t,Zt,Z,G,e,se,Te,Ce,J,me,K,Q,Le]),Ql=(()=>{const h=K+6;if(Z==="none"||G||e.length===0)return h;const w=de?de.x0:J+3,j=w+Math.max(...e.map(U=>ln(U.label,de?de.x1-de.x0:Le-6))),P=_t.flatMap(U=>{const N=Ct.get(U.id);if(!U.label||!N)return[];const T=U.label.length*ro+(U.currency.held?ao:0),ne=N.anchor==="end"?N.x-T:N.x;return[{x0:ne,y0:N.y-9,x1:ne+T,y1:N.y+2}]});Ae&&P.push(Ae);const z=e.length*Ue-3;for(let U=h;U+z<=Q;U+=Ue){const N={x0:w,y0:U,x1:j,y1:U+z};if(!P.some(T=>N.x0<T.x1&&T.x0<N.x1&&N.y0<T.y1&&T.y0<N.y1))return U}return h})(),Jl=e.flatMap(h=>{const w=ht.find(N=>N.id===h.id),j=[...w?.kind==="stroked"?w.modelled.map(N=>N.basis):[],...(h.data.bridges??[]).filter(N=>N.swing!==void 0).map(N=>N.basis)],P=h.data.reckoned??[];if(P.length===0&&j.length===0)return[];const U=[...new Set([...P.map(N=>N.basis),...j])].map(N=>`${h.label}: part of this trace is reckoned, ${Av(N)}, not measured`);return(P.some(N=>N.bandLo&&N.bandHi)||(h.data.bridges??[]).some(N=>N.bandLo&&N.bandHi||N.swing))&&U.push(`${h.label}: ${qb}`),U}),ec=_t.flatMap(h=>{const w=h.spokenLabel??h.label??h.id,j=[];return h.passed&&h.kind==="limit"&&j.push(`${w}: limit passed`),h.passed&&h.kind==="target"&&j.push(`${w}: target reached`),h.currency.held&&j.push(Bi(w,h.currency.caption)),h.label&&!Ct.get(h.id)&&j.length===0&&j.push(h.spokenLabel??h.label),j}),$o=[...Jl,...ec],tc=[M??"Telemetry line chart",...ib(b??[]),...$o].join("; "),_o=p.useMemo(()=>e.filter(h=>h.data.x.length>0).map(h=>S==="value"?Nv(h):h),[e,S]),jo=p.useMemo(()=>be?zv(_o):[],[be,_o]),Qt=Math.min(t[0],t[1]),Jt=Math.max(t[0],t[1]),nc=S==="value"?(Jt-Qt)*Rb:void 0;function Vr(h){const w=_o.map(j=>{const P=Dv(j,h,nc),z=j.format??i,U=j.axis==="primary"?Te:Ce,N=(j.type??"line")==="band";return P===null?{id:j.id,label:j.label,color:j.color,value:null}:{id:j.id,label:j.label,color:j.color,value:N&&P.y2!==void 0?`${z(P.y)} to ${z(P.y2)}`:z(P.y),currency:P.currency==="measured"?void 0:P.currency,modelled:P.currency==="modelled",y:N?void 0:U(P.y)}});if($t)for(const j of _t)j.kind!=="marker"&&w.push({id:`threshold-${j.id}`,label:j.kind,color:j.tone.label,value:j.label??i(j.value),detail:!0,currency:j.currency.held?j.currency.mark==="modelled"?"modelled":"held":void 0,modelled:j.currency.held&&j.currency.mark==="modelled"});return{heading:(E??l)(h,t),rows:w}}function Kr(h){const{heading:w,rows:j}=Vr(h);return[w,...j.map(P=>`${P.label} ${P.value??"no sample"}${P.currency?`, ${P.currency}`:""}`)].join("; ")}const Zr=e.filter(h=>(h.type??"line")!=="band").map(h=>({cx:h.data.x.map(se),cy:h.data.y.map(h.axis==="primary"?Te:Ce)})),Qr=Ae?[...Zr,Iv(Ae)]:Zr,Jr=Pe&&!re&&V!==null&&V.w>0&&V.h>0&&!Ae&&ze<I-1;p.useLayoutEffect(()=>{Jr&&Ye({w:F,h:D,form:ze+1})},[Jr,F,D,ze]);const oc=h=>{let w=h,j=Number.POSITIVE_INFINITY;for(const P of jo)P<Qt||P>Jt||Math.abs(P-h)<j&&(j=Math.abs(P-h),w=P);return w},jt=be&&q!==null&&q.at>=Qt&&q.at<=Jt?oc(q.at):null,Lt=jt===null?null:Vr(jt),en=Lt!==null&&jt!==null?xv({x:se(jt),plot:{x0:J,y0:K,x1:me,y1:Q},heading:Lt.heading,rows:Lt.rows,avoid:Yr,traces:Qr}):void 0,rc=Ae!==void 0&&en!==void 0&&en.x0<Ae.x1&&en.x1>Ae.x0&&en.y0<Ae.y1&&en.y1>Ae.y0;function ac(h){const w=h.currentTarget.getBoundingClientRect(),j=h.clientX-w.left;return j<J||j>me?null:t[0]+(j-J)/(me-J)*(t[1]-t[0])}function sc(h){const w=ac(h);if(w===null){ie(j=>j?.source==="pointer"?null:j);return}ie({at:w,source:"pointer"})}function ic(h){const w=jo.filter(U=>U>=Qt&&U<=Jt),j={ArrowLeft:h.shiftKey?-10:-1,ArrowRight:h.shiftKey?10:1,Home:-w.length,End:w.length};if(h.key==="Escape"){if(q===null)return;h.preventDefault(),ie(null),X("");return}const P=j[h.key];if(P===void 0)return;h.preventDefault();const z=as(w,jt,P);z!==null&&(ie({at:z,source:"keys"}),X(Kr(z)))}function lc(h){try{ve(h.currentTarget.matches(":focus-visible"))}catch{ve(!0)}if(q!==null)return;const w=as(jo.filter(j=>j>=Qt&&j<=Jt),null,0);w!==null&&(ie({at:w,source:"keys"}),X(Kr(w)))}function cc(){ve(!1),ie(h=>h?.source==="keys"?null:h),X("")}const dc=be?{tabIndex:0,onPointerMove:sc,onPointerLeave:()=>ie(h=>h?.source==="pointer"?null:h),onKeyDown:ic,onFocus:lc,onBlur:cc}:{},Rn={scaleX:se,scaleYPrimary:Te,scaleYSecondary:Ce,plotX0:J,plotX1:me,plotY0:K,plotY1:Q,uid:Y,labels:$t},uc=pe&&b?Bx(b,Rn):()=>!1,So=`plot-layer-clip-${Y}`,ea=`plot-trace-clip-${Y}`,ta=te&&!pe?Fv(te,se,t,me):[];if(Le<=0||Ze<=0)return s.jsx("svg",{width:Math.max(0,oe),height:Math.max(0,ce),role:"img","aria-label":"Chart too small to render",style:{display:"block"},children:s.jsx("title",{children:"Chart too small to render"})});const na=s.jsxs("svg",{width:oe,height:ce,role:Zt.length>0||ta.length>0||be?"group":"img","aria-label":tc,"aria-describedby":be?`${Y}-crosshair-hint`:void 0,...dc,style:{fontFamily:"var(--font-family-mono)",overflow:"visible",display:"block",...be?{touchAction:"pan-y",outline:ke?"2px solid var(--color-focus)":"none",outlineOffset:2}:{}},children:[s.jsxs("defs",{children:[s.jsx("clipPath",{id:So,children:s.jsx("rect",{x:J,y:K,width:Le,height:Ze})}),s.jsx("clipPath",{id:ea,children:s.jsx("rect",{x:J-On,y:K-On,width:Le+2*On,height:Ze+2*On})})]}),$o.length>0&&s.jsx("title",{children:$o.join("; ")}),s.jsx("rect",{"data-plot-area":"",x:J,y:K,width:Le,height:Ze,fill:"var(--color-surface-panel)"}),b&&b.length>0&&s.jsx("g",{clipPath:`url(#${So})`,children:s.jsx(zo,{layers:b,frame:Rn,pass:"background"})}),!re&&Vt.map((h,w)=>{const j=Te(h);return s.jsxs(Tn.Fragment,{children:[s.jsx("line",{x1:J,y1:j,x2:me,y2:j,stroke:"var(--color-border-subtle)",strokeWidth:1}),Kl.has(w)&&s.jsx("text",{x:J-4,y:j,textAnchor:"end",dominantBaseline:"middle",fill:"var(--color-text-faint)",fontSize:11,children:i(h,Vt)})]},`py-${w}`)}),!re&&En.map((h,w)=>Zl.has(w)?s.jsx("text",{x:me+4,y:Ce(h),textAnchor:"start",dominantBaseline:"middle",fill:"var(--color-text-faint)",fontSize:11,children:i(h,En)},`sy-${w}`):null),!g&&!re&&Kt.map((h,w)=>s.jsx("line",{x1:se(h),y1:K,x2:se(h),y2:Q,stroke:"var(--color-border-subtle)",strokeWidth:1},`xg-${w}`)),!g&&!re&&Vl.map((h,w)=>s.jsx("text",{x:h.x,y:Q+14,textAnchor:h.anchor,fill:"var(--color-text-faint)",fontSize:11,children:h.text},`xl-${w}`)),tt&&s.jsx("text",{x:(J+me)/2,y:ce-we-5,textAnchor:"middle",fill:"var(--color-text-muted)",fontSize:10,"data-axis-title":"x",children:Wo(R,Le)}),nt&&(Ur?s.jsx("text",{x:Xr/2,y:K+6,textAnchor:"middle",dominantBaseline:"central",fill:"var(--color-text-muted)",fontSize:10,"data-axis-title":"y",children:An}):s.jsx("text",{x:vt/2,y:(K+Q)/2,transform:`rotate(-90 ${vt/2} ${(K+Q)/2})`,textAnchor:"middle",dominantBaseline:"central",fill:"var(--color-text-muted)",fontSize:10,"data-axis-title":"y",children:Wo(An,Ze)})),ot&&s.jsx("text",{x:Gr,y:(K+Q)/2,transform:`rotate(90 ${Gr} ${(K+Q)/2})`,textAnchor:"middle",dominantBaseline:"central",fill:"var(--color-text-muted)",fontSize:10,"data-axis-title":"y2",children:Wo(L,Ze)}),pe&&Tb(J,me,K,Q,x).filter(h=>!uc(h.x,h.y)).map(h=>s.jsx("circle",{cx:h.x,cy:h.y,r:1,fill:"var(--color-text-faint)",opacity:.35},h.key)),!re&&s.jsxs(s.Fragment,{children:[s.jsx("line",{x1:J,y1:K,x2:J,y2:Q,stroke:"var(--color-border-strong)",strokeWidth:1}),s.jsx("line",{x1:J,y1:Q,x2:me,y2:Q,stroke:"var(--color-border-strong)",strokeWidth:1}),Me&&s.jsx("line",{x1:me,y1:K,x2:me,y2:Q,stroke:"var(--color-border-strong)",strokeWidth:1})]}),s.jsxs("g",{clipPath:`url(#${ea})`,children:[ht.filter(h=>h.kind==="band").map(h=>s.jsx("path",{d:h.d,fill:h.color,fillOpacity:h.opacity,stroke:"none"},h.id)),ht.filter(h=>h.kind==="stroked").flatMap(h=>h.uncertainty.map((w,j)=>s.jsx("path",{d:w.d,"data-band-kind":w.kind,fill:h.color,fillOpacity:w.kind==="spread"?Gb:Xb,stroke:w.kind==="bound"?h.color:"none",strokeOpacity:w.kind==="bound"?Yb:void 0,strokeWidth:w.kind==="bound"?1:void 0},`${h.id}-band-${j}`))),ht.filter(h=>h.kind==="stroked").flatMap(h=>h.segments.map((w,j)=>s.jsxs(Tn.Fragment,{children:[fe&&w.basis===void 0&&_s(w.d,Q)&&s.jsx("path",{d:_s(w.d,Q)??void 0,fill:h.color,fillOpacity:.12,stroke:"none"}),s.jsx("path",{d:w.d,"data-stream-status":w.status,"data-reckoning-basis":w.basis,stroke:h.color,strokeWidth:1.5,fill:"none",strokeLinejoin:"round",strokeLinecap:"round",strokeOpacity:w.basis!==void 0?Ms:void 0,strokeDasharray:w.basis!==void 0?Es:h.dashed?"4 3":void 0})]},`${h.id}-${j}`))),ht.filter(h=>h.kind==="stroked").flatMap(h=>h.modelled.map((w,j)=>s.jsx("path",{d:w.d,"data-reckoning-basis":w.basis,stroke:h.color,strokeWidth:1.5,fill:"none",strokeLinejoin:"round",strokeLinecap:"round",strokeOpacity:Ms,strokeDasharray:Es},`${h.id}-modelled-${j}`))),ht.map(h=>h.kind==="stroked"&&h.tail!==null?s.jsx(Al,{kind:"modelled",x:h.tail.cx,y:h.tail.cy},`${h.id}-tail`):null),ht.filter(h=>h.kind==="stroked").flatMap(h=>h.observed.map((w,j)=>s.jsx("circle",{cx:w.cx,cy:w.cy,r:xb,fill:h.color,"data-observed-sample":""},`${h.id}-observed-${j}`))),ht.filter(h=>h.kind==="scatter").flatMap(h=>h.points.map((w,j)=>s.jsx("circle",{cx:w.cx,cy:w.cy,r:Nb,fill:h.color},`${h.id}-${j}`)))]}),e.map(h=>{if(!h.headMark)return null;const w=h.axis==="primary"?Te:Ce;let j=h.data.x.length-1;for(;j>=0&&!(Number.isFinite(h.data.x[j])&&Number.isFinite(h.data.y[j]));)j-=1;return j<0?null:s.jsx("circle",{cx:se(h.data.x[j]),cy:w(h.data.y[j]),r:vb,fill:h.headMark==="dot"?h.color:"var(--color-surface-panel)",stroke:h.color,strokeWidth:h.headMark==="dot"?0:1.5,"data-head-mark":h.headMark},`${h.id}-head`)}),b&&b.length>0&&s.jsx("g",{clipPath:`url(#${So})`,children:s.jsx(zo,{layers:b,frame:Rn,pass:"foreground"})}),_t.map(h=>s.jsxs(Tn.Fragment,{children:[s.jsx("line",{x1:J,y1:h.y,x2:fe&&h.kind==="marker"?J+24:me,y2:h.y,stroke:h.tone.line,strokeWidth:1,strokeDasharray:h.dashed?"4 3":void 0,"data-threshold-kind":h.kind,"data-threshold-passed":h.passed||void 0}),fe&&h.kind==="marker"&&h.label&&s.jsx("text",{x:J+28,y:h.y+3.5,fill:h.tone.label,fontSize:10,children:h.label}),!(fe&&h.kind==="marker")&&h.label&&Ct.get(h.id)&&s.jsxs("text",{x:Ct.get(h.id)?.x,y:Ct.get(h.id)?.y,textAnchor:Ct.get(h.id)?.anchor,fill:h.tone.label,fontSize:10,children:[h.label,h.currency.held&&s.jsx(Zo,{size:10,kind:h.currency.mark??"held"})]})]},h.id)),s.jsx(Rv,{clusters:ta,plotY0:K,plotY1:Q}),Zt.map(h=>s.jsx(Bv,{x:h.x,y:h.y,size:mt,color:h.color,text:h.text},h.key)),Z!=="none"&&e.map((h,w)=>{const j=G?Se.positions[w]:void 0,P=j?ce-we+2+j.row*Ue:Ql+w*Ue;if(!G&&P+13>Q)return null;const z=j?Nn+j.x:de?de.x0:J+3,U=G?oe-2*Nn:de?de.x1-de.x0:Le-6,N=ln(h.label,U),T=Math.max(1,Math.floor((N-8)/6)),ne=h.label.length>T?`${h.label.slice(0,Math.max(1,T-1))}...`:h.label;return s.jsxs(Tn.Fragment,{children:[s.jsx("rect",{x:z,y:P,width:N,height:13,rx:2,fill:"color-mix(in srgb, var(--color-scrim) 55%, transparent)"}),s.jsx("text",{x:z+3,y:P+10,fill:h.color,fontSize:10,children:ne})]},h.id)}),b&&b.length>0&&$t&&s.jsx(zo,{layers:b,frame:Rn,pass:"caption"}),Lt!==null&&jt!==null&&s.jsx(bv,{x:se(jt),plot:{x0:J,y0:K,x1:me,y1:Q},heading:Lt.heading,rows:Lt.rows,avoid:Yr,traces:Qr})]}),oa=Pe?s.jsx("div",{ref:ye,"data-plot-card":"",style:{position:"absolute",left:Ae?.x0??0,top:Ae?.y0??0,visibility:Ae&&!rc?"visible":"hidden",pointerEvents:"none",width:"max-content",padding:"var(--gap-line) var(--gap-related)",background:"var(--color-surface-panel)",border:"var(--border-width-hairline) solid var(--color-border-strong)",borderRadius:3},children:typeof O=="function"?O({width:Le-$s*2,height:Ze-$s*2,form:ze}):O}):null,ra=W?s.jsx("div",{"data-plot-notice":"",style:{position:"absolute",left:J,top:K,width:Le,height:Ze,pointerEvents:"none"},children:W}):null;return be?s.jsxs(s.Fragment,{children:[na,oa,ra,s.jsx(ct,{id:`${Y}-crosshair-hint`,children:"Use the arrow keys to read the values at each sample"}),s.jsx(ct,{role:"status","aria-live":"polite",children:$})]}):s.jsxs(s.Fragment,{children:[na,oa,ra]})}function As(e,t,n,o=[]){if(t)return t;if(e.length===0&&o.length===0)return n==="log"?[1,10]:[0,1];let r=[...e.flatMap(Vb),...o.filter(Number.isFinite)];if(n==="log"&&(r=r.filter(c=>c>0)),r.length===0)return n==="log"?[1,10]:[0,1];let a=r[0],l=r[0];for(const c of r)c<a&&(a=c),c>l&&(l=c);const i=Math.max(Math.max(Math.abs(a),Math.abs(l))*Kb,Zb);if(n==="linear"||n===void 0){if(a>0&&a<(l-a)*Fb&&(a=0),l===a){const c=Math.abs(a)>0?Math.abs(a)*.1:1;return[a-c,l+c]}if(l>a&&l-a<i){const c=(a+l)/2;return[c-i,c+i]}}return[a,l]}function e1(e,t){if(e===0)return"0";const n=Math.abs(e);if(n>=1e6){const o=t?Bo(t,1e6,1):1;return`${(e/1e6).toFixed(o)}M`}if(n>=1e3){const o=t?Bo(t,1e3,1):1;return`${(e/1e3).toFixed(o)}k`}if(Number.isInteger(e))return String(e);if(n<.01){const o=Math.floor(Math.log10(n)),r=e/10**o;return Math.abs(r-1)<1e-9?`1e${o}`:`${r.toFixed(1)}e${o}`}return e.toFixed(t?Bo(t,1,2):2)}const Gl=p.createContext(null);function t1(e,t){const n=p.useContext(Gl),o=n?.setFooter,r=n?.setDirty;p.useEffect(()=>(o?.(e),()=>o?.(null)),[o,e]),p.useEffect(()=>(r?.(t),()=>r?.(!1)),[r,t])}function gw(e){const{onSave:t,value:n,saved:o,saveLabel:r="Save",extra:a,disabled:l}=e,i=p.useRef(null);i.current===null&&(i.current={v:n});const c=!Bt(n,i.current.v)&&!Bt(n,o),d=p.useRef(t);d.current=t;const u=p.useMemo(()=>s.jsxs(s.Fragment,{children:[a,s.jsx(Ko,{variant:"primary",type:"button",onClick:()=>d.current(),disabled:l,children:r})]}),[a,l,r]);t1(u,c)}const Yl=p.createContext(null);let n1=0;function mw({children:e}){const[t,n]=p.useState([]),o=p.useCallback((l,i)=>{const c=`modal-${++n1}`;return n(d=>[...d,{id:c,title:i?.title,titleAdornment:i?.titleAdornment,headerActions:i?.headerActions,"aria-label":i?.["aria-label"],width:i?.width,expanded:i?.expanded,content:l}]),c},[]),r=p.useCallback(l=>{n(i=>i.filter(c=>c.id!==l))},[]),a=p.useMemo(()=>({open:o,close:r}),[o,r]);return s.jsxs(Yl.Provider,{value:a,children:[e,t.map((l,i)=>s.jsx(o1,{entry:l,isTop:i===t.length-1,onClose:()=>r(l.id)},l.id))]})}function vw(){const e=p.useContext(Yl);if(!e)throw new Error("useModal must be used inside <ModalProvider>");return e}const Rs='button:not(:disabled), [href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])';function o1({entry:e,isTop:t,onClose:n}){const o=p.useRef(null),[r,a]=p.useState(null),l=p.useRef(t);l.current=t,p.useEffect(()=>{const E=document.activeElement instanceof HTMLElement?document.activeElement:null;return()=>{if(E?.isConnected){document.documentElement.setAttribute(Yo,"");try{E.focus()}finally{document.documentElement.removeAttribute(Yo)}}}},[]);const i=p.useId(),c=p.useRef(!1),[d,u]=p.useState(null),[f,g]=p.useState(!1),[m,v]=p.useState(!1),x=p.useRef(null),b=p.useRef(f);b.current=f;const M=p.useRef(m);M.current=m;const k=p.useMemo(()=>({setFooter:u,setDirty:g}),[]),S=p.useCallback(()=>{if(b.current){v(!0);return}n()},[n]);return p.useEffect(()=>{function E(R){if(!(R.key!=="Escape"||!l.current)){if(M.current){R.stopPropagation(),v(!1);return}S()}}return document.addEventListener("keydown",E),()=>document.removeEventListener("keydown",E)},[S]),p.useEffect(()=>{m&&x.current?.focus()},[m]),p.useEffect(()=>{function E(R){const A=o.current;if(R.key!=="Tab"||!l.current||!A)return;const L=A.querySelectorAll(Rs),_=L[0],O=L[L.length-1];if(L.length===0){R.preventDefault();return}if(R.shiftKey){document.activeElement===_&&(R.preventDefault(),O?.focus());return}document.activeElement===O&&(R.preventDefault(),_?.focus())}return document.addEventListener("keydown",E),()=>document.removeEventListener("keydown",E)},[]),p.useEffect(()=>{m||Array.from(o.current?.querySelectorAll(Rs)??[]).find(E=>!E.matches('[role="img"]')&&!E.closest("[data-modal-adornment]"))?.focus()},[m]),s.jsx(s.Fragment,{children:Us.createPortal(s.jsx(r1,{ref:a,[Kg]:"",onMouseDown:E=>{c.current=E.target===E.currentTarget},onMouseUp:E=>{c.current&&E.target===E.currentTarget&&S(),c.current=!1},children:s.jsxs(a1,{ref:o,role:"dialog","aria-modal":"true","aria-labelledby":e.title?i:void 0,"aria-label":e.title?void 0:e["aria-label"],$width:e.width,$expanded:e.expanded,children:[s.jsxs(s1,{children:[e.title&&s.jsxs(l1,{children:[s.jsx(d1,{id:i,children:e.title}),e.titleAdornment&&s.jsx(c1,{"data-modal-adornment":!0,children:e.titleAdornment})]}),s.jsxs(i1,{children:[e.headerActions&&s.jsx("span",{"data-modal-adornment":!0,children:e.headerActions}),s.jsx($r,{onClick:S,"aria-label":"Close","data-tooltip":"",children:s.jsx(fi,{size:16})})]})]}),s.jsx(u1,{children:s.jsx(Zc,{children:s.jsx(Gl.Provider,{value:k,children:s.jsx(Vg.Provider,{value:r,children:e.content})})})}),d&&!m&&s.jsx(Ts,{children:d}),m&&s.jsxs(Ts,{role:"alertdialog","aria-label":"Discard unsaved changes?",children:[s.jsx(h1,{children:"Discard unsaved changes?"}),s.jsx(Ko,{variant:"ghost",type:"button",onClick:()=>v(!1),children:"Keep editing"}),s.jsx(Ko,{variant:"primary",ref:x,type:"button",onClick:()=>{v(!1),n()},children:"Discard"})]})]})}),document.body)})}const r1=y.div`
  position: fixed;
  inset: 0;
  background: color-mix(in srgb, var(--color-shadow) 72%, transparent);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: var(--z-modal);
`,a1=y.div`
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
`,s1=y.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--inset-modal-bar);
  border-bottom: var(--border-width-hairline) solid var(--color-border-subtle);
  flex-shrink: 0;
`,i1=y.div`
  display: flex;
  margin-inline-start: auto;
  align-items: center;
  gap: var(--gap-related);
  flex-shrink: 0;
`,l1=y.div`
  display: flex;
  align-items: center;
  gap: var(--gap-related);
  min-width: 0;
`,c1=y.span`
  display: inline-flex;
  align-items: center;
`,d1=y.h2`
  margin: 0;
  ${Pr}
`,u1=y(Fr)`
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
`,Ts=y.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: var(--gap-control-row);
  padding: var(--inset-modal-bar);
  border-top: var(--border-width-hairline) solid var(--color-border-subtle);
  flex-shrink: 0;
`,h1=y.span`
  margin-right: auto;
  font-size: var(--font-size-compact);
  color: var(--color-text-primary);
`;export{iw as $,py as A,Vn as B,ry as C,Z1 as D,S1 as E,Uf as F,C1 as G,Sy as H,$r as I,F1 as J,mw as K,X1 as L,sy as M,ly as N,ty as O,aw as P,iy as Q,ey as R,yy as S,by as T,wy as U,Y1 as V,Fr as W,Hy as X,G1 as Y,ff as Z,cy as _,vy as a,Ir as a$,Fy as a0,Wy as a1,ct as a2,Bt as a3,j1 as a4,Ox as a5,uo as a6,vw as a7,t1 as a8,gw as a9,Ey as aA,Ay as aB,N1 as aC,lp as aD,D1 as aE,Zo as aF,Ry as aG,Ty as aH,Cy as aI,z1 as aJ,Oy as aK,Gl as aL,P1 as aM,W1 as aN,nw as aO,L1 as aP,bv as aQ,ue as aR,kd as aS,mi as aT,Al as aU,Tf as aV,I1 as aW,$y as aX,ky as aY,$d as aZ,mr as a_,fw as aa,wt as ab,wd as ac,Ap as ad,xy as ae,gy as af,Yy as ag,lw as ah,hy as ai,rg as aj,La as ak,Pt as al,Q1 as am,jg as an,Sr as ao,A1 as ap,Zc as aq,oy as ar,od as as,rw as at,ew as au,T1 as av,f0 as aw,sw as ax,q1 as ay,Vo as az,my as b,Gy as b$,ny as b0,Xg as b1,pi as b2,H1 as b3,_i as b4,mn as b5,he as b6,hr as b7,Un as b8,Oe as b9,Xy as bA,xv as bB,dw as bC,Ys as bD,po as bE,Av as bF,Qy as bG,Bi as bH,ji as bI,Ai as bJ,M1 as bK,td as bL,co as bM,fr as bN,ow as bO,Jy as bP,sl as bQ,U0 as bR,jn as bS,vg as bT,gg as bU,jr as bV,Uy as bW,pw as bX,hw as bY,ub as bZ,Yt as b_,sd as ba,_e as bb,Sa as bc,qy as bd,Ne as be,Qv as bf,Qo as bg,Ut as bh,Kn as bi,Jo as bj,pr as bk,Eo as bl,gr as bm,pd as bn,Et as bo,er as bp,qi as bq,Kc as br,Gs as bs,R1 as bt,cw as bu,Qa as bv,ex as bw,uw as bx,tw as by,Mv as bz,U1 as c,E1 as c0,jd as c1,ni as c2,Ff as c3,Mf as c4,Wd as c5,vn as c6,Ky as c7,lg as c8,Yp as c9,Iy as ca,br as cb,Ly as cc,Sf as cd,Py as ce,Zf as cf,wa as cg,_n as ch,Sd as ci,Vy as cj,Ma as ck,Ki as cl,Vg as cm,Kg as cn,Ed as co,Md as cp,Zy as cq,B1 as d,Ko as e,uy as f,fy as g,dy as h,fi as i,Ny as j,J1 as k,zy as l,Xf as m,Dy as n,Hg as o,By as p,e0 as q,My as r,jy as s,V1 as t,K1 as u,_y as v,ay as w,O1 as x,Gf as y,pf as z};
