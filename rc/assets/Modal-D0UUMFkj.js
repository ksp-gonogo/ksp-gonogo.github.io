import{j as s}from"./ext-react-jsx-runtime-Cf8x2fCZ.js";import k,{css as I,createGlobalStyle as lc,keyframes as ir}from"./ext-styled-components-DAuodqsN.js";import{r as p,R as Rn}from"./ext-react-C0MU9AHG.js";import{h as Cs,l as cc}from"./logger-2_QM1wvD.js";import{e3 as De,g1 as At,et as Mt,g5 as Is,eT as ca,dO as dc,gq as un,gx as Un,eo as Ls,af as uc}from"./context-B7D28d51.js";import{aW as hc}from"./ksp-enum-names-C-6h3k_2.js";import{R as fc,d as zn,F as pc,e as Ps,ae as gc,a5 as mc}from"./use-command-BATjuY6F.js";import{Q as vc,T as xc,H as $e,l as Gt,U as lr,N as Xn,V as bc,X as yc,B as cr,Y as dr,Z as wc,_ as kc,$ as $c,a0 as Fs,a1 as _c,a2 as jc,n as Sc,p as da,a3 as Mc,a4 as Ec,a5 as Ac,a6 as Rc,a7 as Tc,J as Bt,v as Cc,e as Os,K as Ic,x as Ns,a8 as Lc,S as Ds,a9 as zs,E as ua,f as ha,s as Mo,A as Tn,aa as fa,ab as Pc,ac as Fc,q as Oc}from"./contributionsRead-BDsLkSsU.js";import{r as Bs}from"./ext-react-dom-DVisZhm3.js";import"./use-transmissions-B-oD3KwL.js";import"./provider-patches-CSrGSECl.js";import{gridToPixels as Nc}from"./ext-ui-kit-grid-CYQFMmYG.js";const b1={colors:{text:{primary:"var(--color-text-primary)",muted:"var(--color-text-muted)",dim:"var(--color-text-dim)",faint:"var(--color-text-faint)",inverse:"var(--color-text-inverse)"},surface:{app:"var(--color-surface-app)",panel:"var(--color-surface-panel)",raised:"var(--color-surface-raised)",sunken:"var(--color-surface-sunken)"},border:{subtle:"var(--color-border-subtle)",strong:"var(--color-border-strong)"},accent:{fg:"var(--color-accent-fg)",bg:"var(--color-accent-bg)"},focus:"var(--color-focus)",palette:{go1:"var(--status-go-1)",go2:"var(--status-go-2)",go3:"var(--status-go-3)",go4:"var(--status-go-4)",nogo1:"var(--status-nogo-1)",nogo2:"var(--status-nogo-2)",nogo3:"var(--status-nogo-3)",warn1:"var(--status-warn-1)",warn2:"var(--status-warn-2)",warn3:"var(--status-warn-3)",warn4:"var(--status-warn-4)",info1:"var(--status-info-1)",onFill:"var(--status-on-fill)"},tag:{blueFg:"var(--color-tag-blue-fg)",blueBg:"var(--color-tag-blue-bg)",blueBorder:"var(--color-tag-blue-border)",purpleFg:"var(--color-tag-purple-fg)",purpleBg:"var(--color-tag-purple-bg)",purpleBorder:"var(--color-tag-purple-border)",yellowFg:"var(--color-tag-yellow-fg)",yellowBg:"var(--color-tag-yellow-bg)",yellowBorder:"var(--color-tag-yellow-border)",darkBrownBg:"var(--color-tag-dark-brown-bg)",darkBrownBorder:"var(--color-tag-dark-brown-border)",cyanFg:"var(--color-tag-cyan-fg)",orangeFg:"var(--color-tag-orange-fg)",redFg:"var(--color-tag-red-fg)"},marker:{prograde:"var(--color-marker-prograde)",normal:"var(--color-marker-normal)",radial:"var(--color-marker-radial)",maneuver:"var(--color-marker-maneuver)",target:"var(--color-marker-target)"},shadow:"var(--color-shadow)",scrim:"var(--color-scrim)",imagery:{ksc:"var(--color-imagery-ksc)",launchSite:"var(--color-imagery-launch-site)",contract:"var(--color-imagery-contract)",anomaly:"var(--color-imagery-anomaly)",other:"var(--color-imagery-other)"},highlight:"var(--color-highlight)",alarm:{set:"var(--color-alarm-set)",arm:"var(--color-alarm-arm)",fire:"var(--color-alarm-fire)",notice:"var(--color-alarm-notice)",offline:"var(--color-alarm-offline)",overlay:"var(--color-alarm-overlay)"},poll:{go:"var(--color-poll-go)",noGo:"var(--color-poll-no-go)",abort:"var(--color-poll-abort)",none:"var(--color-poll-none)"},diagram:{orbitBurn:"var(--color-diagram-orbit-burn)",orbitRetro:"var(--color-diagram-orbit-retro)",atmosphereOxygen:"var(--color-diagram-atmosphere-oxygen)",atmosphereInert:"var(--color-diagram-atmosphere-inert)",encounter:"var(--color-diagram-encounter)",flyby:"var(--color-diagram-flyby)",impact:"var(--color-diagram-impact)",depthAbove:"var(--color-diagram-depth-above)",depthLevel:"var(--color-diagram-depth-level)",depthBelow:"var(--color-diagram-depth-below)",dockingMisaligned:"var(--color-diagram-docking-misaligned)",signalLive:"var(--color-diagram-signal-live)",danger:"var(--color-diagram-danger)",power:"var(--color-diagram-power)"},data:["var(--color-data-1)","var(--color-data-2)","var(--color-data-3)","var(--color-data-4)","var(--color-data-5)","var(--color-data-6)","var(--color-data-7)","var(--color-data-8)","var(--color-data-9)","var(--color-data-10)","var(--color-data-11)","var(--color-data-12)","var(--color-data-13)","var(--color-data-14)","var(--color-data-15)","var(--color-data-16)","var(--color-data-17)","var(--color-data-18)","var(--color-data-19)","var(--color-data-20)","var(--color-data-21)","var(--color-data-22)","var(--color-data-23)","var(--color-data-24)"]},typography:{family:{mono:"var(--font-family-mono)"},size:{xs:"var(--font-size-xs)",sm:"var(--font-size-sm)",base:"var(--font-size-base)",lg:"var(--font-size-lg)"},microSize:"var(--font-size-2xs)",lineHeight:{flush:"var(--line-height-flush)",tight:"var(--line-height-tight)",body:"var(--line-height-body)",prose:"var(--line-height-prose)"},weight:{semibold:"var(--font-weight-semibold)",bold:"var(--font-weight-bold)"},iconSize:{control:"var(--icon-size-control)",standalone:"var(--icon-size-standalone)"}},radius:{regular:"var(--radius-regular)",floating:"var(--radius-floating)",displayFrame:"var(--radius-display-frame)",displayFrameAside:"var(--radius-display-frame-aside)",pill:"var(--radius-pill)",banner:"var(--radius-banner)"},space:{hair:"var(--space-hair)",2:"var(--space-2)",4:"var(--space-4)",6:"var(--space-6)",8:"var(--space-8)",10:"var(--space-10)",12:"var(--space-12)",16:"var(--space-16)",24:"var(--space-24)"},sizes:{controlHeight:"var(--control-height)",fab:"var(--fab-size)"},density:{related:{comfortable:"var(--gap-related-comfortable)",compact:"var(--gap-related-compact)",dense:"var(--gap-related-dense)",packed:"var(--gap-related-packed)"},section:{comfortable:"var(--gap-section-comfortable)",compact:"var(--gap-section-compact)"},panelGutter:"var(--gutter-panel)",screenGutter:"var(--gutter-screen)"},floating:{padding:"var(--inset-floating)"},borderWidth:{hairline:"var(--border-width-hairline)",strong:"var(--border-width-strong)"},motion:{standard:"var(--ease-standard)",emphasis:"var(--ease-emphasis)"}};function y1({children:e,layout:t="inline",...n}){return s.jsx(zc,{$layout:t,...n,children:e})}const Dc={inline:I``,fill:I`
    width: 100%;
    height: 100%;
    flex: 1;
    min-height: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: var(--inset-empty-state);
  `},zc=k.div`
  color: var(--color-text-muted);
  font-size: var(--font-size-compact);
  letter-spacing: calc(0.04em * var(--tracking-scale));

  ${({$layout:e})=>Dc[e]}
`,Oe={neutral:"var(--color-neutral-text)",info:"var(--color-info-text)",go:"var(--color-go-text)",caution:"var(--color-caution-text)",warn:"var(--color-warn-text)",nogo:"var(--color-nogo-text)",offline:"var(--color-offline-text)"},ue={neutral:"var(--color-neutral-mark)",info:"var(--color-info-mark)",go:"var(--color-go-mark)",caution:"var(--color-caution-mark)",warn:"var(--color-warn-mark)",nogo:"var(--color-nogo-mark)",offline:"var(--color-offline-mark)"},Gn={neutral:"var(--color-neutral-status)",info:"var(--color-info-status)",go:"var(--color-go-status)",caution:"var(--color-caution-status)",warn:"var(--color-warn-status)",nogo:"var(--color-nogo-status)",offline:"var(--color-offline-status)"},ur={neutral:"var(--color-neutral-on-status)",info:"var(--color-info-on-status)",go:"var(--color-go-on-status)",caution:"var(--color-caution-on-status)",warn:"var(--color-warn-on-status)",nogo:"var(--color-nogo-on-status)",offline:"var(--color-offline-on-status)"},mn={neutral:"neutral",info:"info",go:"nominal",caution:"caution",warn:"warning",nogo:"critical",offline:"offline"};function w1(e){return e==="neutral"?"var(--color-border-subtle)":ue[e]}function k1(e){const t=ur[e];return`
  background: ${Gn[e]};
  color: ${t};
  --color-neutral-text: ${t};
  --color-text-primary: ${t};
  --color-text-muted: ${t};
  --color-text-dim: ${t};
  --color-text-faint: ${t};
`}function Bc(){const e=xc();return{register:e.register,update:e.update,subscribe:e.subscribe,getActiveHandles:e.getSnapshot}}const io=vc(Bc),$1=io.Context;function Hc({children:e}){return s.jsx(io.Provider,{children:s.jsx(Wc,{children:e})})}function Wc({children:e}){const t=io.useStore();return s.jsx(fc.Provider,{value:t,children:e})}const hr=io.useStore,Uc=()=>()=>{},Xc=[],pa=()=>Xc;function Gc(){const e=hr();return p.useSyncExternalStore(e?e.subscribe:Uc,e?e.getActiveHandles:pa,e?e.getActiveHandles:pa)}const ln=new WeakMap,Xo=new WeakMap;function ga(e){for(const t of Xo.get(e)??[])t()}function Yc(e){return ln.set(e,(ln.get(e)??0)+1),ga(e),()=>{ln.set(e,(ln.get(e)??1)-1),ga(e)}}function Hs(){const e=hr();return p.useSyncExternalStore(t=>{if(!e)return()=>{};const n=Xo.get(e)??new Set;return Xo.set(e,n),n.add(t),()=>n.delete(t)},()=>e!==null&&(ln.get(e)??0)>0,()=>!1)}const Dt={muted:"var(--color-text-muted)",faint:"var(--color-text-faint)"},qc={color:Dt.faint,"--color-neutral-text":Dt.faint,"--color-text-primary":Dt.faint,"--color-text-muted":Dt.faint,"--color-text-dim":Dt.faint};function _1(){return Object.entries(qc).map(([e,t])=>`${e}: ${t};`).join(`
`)}const Vc={regular:I`
    font-weight: 400;
  `,semibold:I`
    font-weight: var(--font-weight-semibold);
  `},Kc={xs:I`
    font-size: var(--font-size-compact);
  `,sm:I`
    font-size: var(--font-size-value);
  `,base:I`
    font-size: var(--font-size-prose);
  `,lg:I`
    font-size: var(--font-size-figure);
  `};function Zc({tone:e="neutral",level:t,spaced:n=!1,size:o,weight:r,children:a,...l}){return s.jsx(Qc,{$color:e==="neutral"&&t!==void 0?Dt[t]:Oe[e],$spaced:n,$size:o,$weight:r,...l,children:a})}const Qc=k.span`
  font-variant-numeric: tabular-nums;
  color: ${({$color:e})=>e};
  ${({$size:e})=>e&&Kc[e]}
  ${({$weight:e})=>e&&Vc[e]}
  ${({$spaced:e})=>e&&"margin-left: var(--gap-lead-figure);"}
`,ma=e=>$e(e),Jc=e=>e.isFinite()&&e.greaterThan(De("s",1))?$e(De("s",Math.round(e.in("s").valueOf())),{decimals:0}):$e(e),ht={contact:{"in-contact":()=>"In contact","loss-in":e=>`LOS in ${ma(e)}`,"back-in":e=>`No contact, back in ${ma(e)}`,none:e=>e==="unpowered"?"No contact, no electric charge aboard":"No contact"},delay:{held:e=>`${Jc(e)} signal delay`,absent:()=>"no signal path"},arrival:{expected:"Expected to arrive","likely-lost":"Likely lost"},sends:{now:()=>"Sends now",held:(e,t)=>t===void 0?`Held until ${$e(e)}`:`Held until ${$e(e)}, arrives ${$e(t)}`}};function Ws(e){const{contact:t}=e,n=t.kind==="loss-in"||t.kind==="back-in"?ht.contact[t.kind](t.seconds):t.kind==="none"?ht.contact.none(t.reason):ht.contact[t.kind](),o=e.signalDelay===void 0?ht.delay.absent():ht.delay.held(e.signalDelay),r=e.sends==="now"&&e.arrival==="expected"?ht.sends.now():e.sends==="held"&&e.heldUntilUt!==void 0?ht.sends.held(e.heldUntilUt,e.arrivesUt):ht.arrival[e.arrival];return`${n} · ${o}
${r}`}function Us(e){if(e!==void 0)return e.arrival==="likely-lost"?"at-risk":e.sends==="held"?"held":void 0}function ft(e,t){return $e({magnitude:e,unit:t})}function ed(e,t){const{limit:n,actual:o,unit:r}=t;if(n==null||o==null)return null;switch(e){case Mt.LimitReached:{const a=td(t.quantity),l=`${ft(o,r)} of ${ft(n,r)}`;return t.facilityName?`the ${t.facilityName} holds ${l} ${a}`:`it holds ${l} ${a}`}case Mt.AlreadyAtMaximum:return`it is already at ${t.quantity||"level"} ${ft(o,r)} of ${ft(n,r)}`;case Mt.InsufficientFunds:return`it costs ${ft(Math.trunc(o),r)} and funds are ${ft(Math.trunc(n),r)}`;case Mt.InsufficientScience:return`it costs ${ft(o,r)} and science is ${ft(n,r)}`;default:return null}}function td(e){return e.replace(/([a-z0-9])([A-Z])/g,"$1 $2").toLowerCase()}function va(e){return e&&Is(e)?.sentence||null}function nd(e){const t=e?.trim().replace(/\.$/,"");return t||null}function Et(e){return lo(e,"refused")}function Eo(e){return lo(e,"unavailable")}function xa(e){return lo(e,"likely to be refused")}function od(e){return lo(e,null)}function lo(e,t){const n=At(e),o=(e.breach?ed(e.errorCode,e.breach):null)??nd(e.detail)??va(e.reason)??va(e.errorCode)??e.reason??e.errorCode;return t===null?n?`${n}: ${o}.`:`${o.charAt(0).toUpperCase()}${o.slice(1)}.`:n?`${n} ${t}: ${o}.`:`${t.charAt(0).toUpperCase()}${t.slice(1)}: ${o}.`}function fr(e){const n=At(e)||e.command||"The command";if(e.outcome==="refused"){const o=e.errorCode===void 0?"":rd(Et({errorCode:e.errorCode,reason:e.reason,command:e.command,args:e.args,label:e.label,breach:e.breach,detail:e.detail}));return o?`${n} was refused: ${o}`:`${n} was refused.`}if(e.outcome==="errored"){const o=e.error?.message?.trim().replace(/\.$/,"");return o?`${n} failed: ${o}.`:`${n} failed.`}return`${n} ran.`}function rd(e){const t=e.indexOf(": ");return t===-1?e:e.slice(t+2)}function pr(e){return`${At(e)||e.command||"The command"}: no reply. May have run.`}function ad(e){const t=e.inFlight.filter(n=>n.predictedPhase==="overdue"||n.predictedPhase==="lost");return{unconfirmed:t,hasUnconfirmed:t.length>0||(e.losses?.length??0)>0,hasFailure:(e.undelivered?.length??0)>0||(e.failures?.length??0)>0,dismiss:e.dismiss??(()=>{})}}function sd(e,t){const n=e===void 0||e.phase==="in-flight"||e.phase==="idle"?null:e.requestId,o=r=>(r.dispatchedAt??0)+(r.oneWaySeconds??0);return t.filter(r=>r.id!==n&&(r.predictedPhase==="awaiting-reply"||r.predictedPhase==="due")).sort((r,a)=>o(r)-o(a))}function Xs(e,t,n,o){let r=e,a=!1;for(const l of sd(t,n)){if(l.args===void 0){if(typeof l.commandedValue=="number"){r=l.commandedValue!==0,a=!0;continue}typeof r=="boolean"&&(r=!r,a=!0);continue}const i=Go(l.args),c=i!==void 0?i:o?.(r,l.args);c!==void 0&&(a=!0,r=c)}return a?r:void 0}function id(e,t,n,o=void 0,r){return e?"sent":n.some(a=>a.held===!0)?"held":Xs(o,t,n,r)===void 0?null:"modelled"}function ld(e,t,n,o=[],r){return t!=="modelled"?e:Xs(e,n,o,r)??e}function cd(e,t){return e===void 0||e.phase==="idle"?!1:e.phase==="in-flight"?!0:e.phase!=="confirmed"&&e.phase!=="found"?!1:t.some(n=>n.id===e.requestId)}function Go(e){if(e===null||typeof e!="object")return;const t="state"in e?e.state:"enabled"in e?e.enabled:void 0;return typeof t=="boolean"?t:void 0}function Gs(e,t){switch(t){case"held":return`${e} held until contact returns`;case"sent":return`${e} sent, not yet received`;case"modelled":return`${e} shown as predicted: the command should have reached the craft, and its reply is on its way back`;default:return null}}function dd(e,t,n){if(t!=="held"&&t!=="modelled")return n;const o=Gs(e,t)??"";return{kind:t,caption:n===null?o:`${n.caption}. ${o}`}}const ud=5e3;function Ao(e){try{return JSON.stringify(e)??""}catch{return null}}const gr="Not connected to the mod. Nothing can be sent",hd=4e3,fd=8e3,pd=500,gd="its state has not been read yet",Ht="SENT",Ys="Refused",qs="No reply",Vs="Found";function Ks(e,t){return e.gateFor?e.gateFor(t):e.gate}function co({command:e,toggle:t,unavailable:n,advise:o}){const r=e.handle,a=e.members?void 0:zn(e),l=e.options.label,[i,c]=p.useState("idle"),[d,u]=p.useState(null),[f,g]=p.useState(null),[m,v]=p.useState(!1),[x,b]=p.useState(0),[E,$]=p.useState(!1),S=p.useRef(null),M=r.streamDown===!0,R=Ks(r,a),A=r.gateStopsPress===!0,O=t?.unavailable??n??(A&&o?Eo({errorCode:Mt.ModeUnavailable,detail:o,label:l,args:a}):null)??null,y=O===null&&t!==void 0&&(t.state===null||t.state===void 0)&&t.args(t.state)===void 0,z=O??(y?Eo({errorCode:Mt.ModeUnavailable,detail:gd,label:l,args:a}):null),G=R?.blocked===!0&&A||O!==null,N=(R?.blocked===!0&&!A||R?.advisory===!0)&&z===null,L=p.useRef(!0),T=p.useRef(0);p.useEffect(()=>(L.current=!0,()=>{L.current=!1}),[]);const V=r.founds,te=p.useRef(null),ge=p.useRef(V?.length??0);p.useEffect(()=>{const X=V?.length??0,Se=X>ge.current;ge.current=X;const ye=V?.[X-1],Be=te.current;if(!Se||!ye||Be===null)return;const tt=ye.label!==void 0&&ye.label!==""&&Be.label!==void 0&&ye.label!==Be.label,nt=ye.args!==void 0&&Be.args!==void 0&&JSON.stringify(ye.args)!==JSON.stringify(Be.args);tt||nt||(te.current=null,g(ye),u(null),c("found"))},[V]),p.useEffect(()=>{if(i!=="armed")return;const X=setTimeout(()=>c("idle"),hd);return()=>clearTimeout(X)},[i]),p.useEffect(()=>{if(i!=="refused"&&i!=="lost"&&i!=="found")return;const X=setTimeout(()=>{c("idle"),u(null),te.current=null,g(null)},fd);return()=>clearTimeout(X)},[i]);const Q=p.useRef(null);p.useEffect(()=>{if(x===0)return;const X=setTimeout(()=>v(!1),pd);return()=>clearTimeout(X)},[x]);const me=p.useCallback((X=e)=>{const Se=X.members?void 0:zn(X),ye=X.options.label,Be=T.current+1;T.current=Be,te.current=null,S.current=null,c("idle"),u(null),v(!0),b(xe=>xe+1),$(!0);const tt=(xe,fe)=>{Q.current?.seq===Be&&(Q.current=null),!(!L.current||T.current!==Be)&&(u(fe),c(xe),$(!1),xe!=="idle"&&v(!1))},nt=xe=>({errorCode:xe.errorCode,reason:xe.reason,command:xe.command,args:xe.args,label:xe.label??ye,breach:xe.breach,detail:xe.detail}),ot=X.options;let dt;if(X.members){const xe=X.members.map(fe=>({...fe,options:{...fe.options,onRejected:K=>{fe.options.onRejected?.(K);const J=ca(K);J.kind==="refused"&&fe.options.onRefused?.(Et({...nt(J),label:J.label??fe.options.label}))}}}));dt=pc(xe,X.set??{}).then(fe=>fe.failed>0?Promise.reject(fe.firstError):void 0)}else ot.before?.(Se),dt=X.handle.dangerouslySendWithoutInput(Se,ye||ot.topic?{label:ye,topic:ot.topic}:void 0);dt.then(xe=>{tt("idle",null),ot.onConfirmed?.(xe)},xe=>{const fe=ca(xe);if(X.members||(ot.onRejected?.(xe),fe.kind==="refused"&&ot.onRefused?.(Et(nt(fe)))),fe.kind==="lost"){te.current={args:Se,label:ye},tt("lost",null);return}if(fe.kind!=="refused"){tt("idle",null);return}tt("refused",nt(fe))})},[e]),{hasUnconfirmed:re,hasFailure:we}=ad(r),Y=r.status,de=E&&Y?.phase==="in-flight"&&Y.accepted!==!0&&(S.current===null||S.current===Y.requestId),ke=m||de;p.useEffect(()=>{E&&S.current===null&&Y?.phase==="in-flight"&&(S.current=Y.requestId),Q.current!==null&&Y?.phase==="in-flight"&&Y.accepted===!0&&S.current===Y.requestId&&(Q.current=null)},[E,Y]);const j=t?r.inFlight.filter(t.rows??(()=>!0)):[],P=t?id(ke,Y,j,t.state,t.modelled):null,Z=t?ld(t.state,P,Y,j,t.modelled):void 0,ve=dc(),be=p.useRef(void 0),ie=p.useRef(void 0),[Ye,ze]=p.useState(null),je=Y?.phase==="confirmed"?Y.requestId:null;p.useEffect(()=>{if(je===null)return;const X=setTimeout(()=>ze(je),ud);return()=>clearTimeout(X)},[je]);const He=p.useRef(null);t!==void 0&&P==="modelled"&&Y!==void 0&&Y.phase!=="idle"&&be.current!==void 0&&Z===be.current&&(He.current=Y.requestId);const Pe=p.useRef(null);Y?.phase==="in-flight"&&j.some(X=>X.id===Y.requestId&&X.held===!0)&&(Pe.current=Y.requestId);const q=(Y?.phase==="confirmed"||Y?.phase==="found"&&Y.outcome==="ran")&&Pe.current===Y.requestId&&j.some(X=>X.id===Y.requestId&&X.predictedPhase!=="overdue"&&X.predictedPhase!=="lost"),le=t!==void 0&&P!=="modelled"&&be.current!==void 0&&t.state===ie.current&&(q||je!==null&&je!==Ye&&He.current===je)?be.current:Z,Ve=(cd(Y,r.inFlight)||Y?.phase==="confirmed"&&be.current!==void 0&&t?.state===ie.current)&&be.current!==void 0?be.current:le,Me=p.useRef(Ve);Me.current=Ve;const qt=p.useCallback(X=>{if(M||G)return;if(t){const ye=t.args(Me.current);if(ye===void 0)return;be.current=Go(ye),ie.current=t.state,be.current!==void 0&&(Me.current=be.current),me({...e,args:ye});return}if(i==="refused"||i==="lost"||i==="found"){u(null),g(null),te.current=null,c("idle");return}if(X){if(ke)return;if(i!=="armed"){kt.current=Ao(a),et.current=ve,c("armed");return}}const Se=Ao(a);Se!==null&&Q.current?.key===Se||(me(),Q.current=Se===null?null:{key:Se,seq:T.current})},[i,ke,M,G,me,a,t,e,ve]),kt=p.useRef(null),et=p.useRef(ve);p.useEffect(()=>{i==="armed"&&(Ao(a)!==kt.current||ve!==et.current)&&c("idle")},[i,a,ve]);const Ee=i==="refused"||i==="lost"||i==="found"?i:ke?"sent":G?"blocked":i,Ke=Ee==="blocked"||z!==null?null:N&&R?(R.advisory?od:xa)({...R,label:R.label??l,args:R.args??a}):o?xa({errorCode:Mt.ModeUnavailable,detail:o,label:l,args:a}):null;return{phase:Ee,isSent:Ee==="sent",isArmed:Ee==="armed",isRefused:Ee==="refused",isLost:Ee==="lost",isFound:Ee==="found",isBlocked:Ee==="blocked",isOffline:M&&Ee!=="sent",isUnavailable:z!==null,isAdvised:Ke!==null,adviceText:Ke,command:e,refusalText:d?Et(d):z!==null?z:Ee==="blocked"&&R?Eo({...R,label:R.label??l,args:R.args??a}):null,foundText:f?fr(f):null,lossText:Ee==="lost"?pr({args:a,label:l}):null,pressWith:X=>{M||(be.current=Go(zn(X)),ie.current=t?.state,me(X))},toggleAsked:t?be.current??null:null,toggleView:t?{shown:le,on:typeof le=="number"?le>0:le===!0,word:P==="sent"?t.sentWord??Ht:t.word(le),reserve:[...t.words,t.sentWord??Ht],confirmation:P,unavailable:z,marking:dd(t.name,P,t.marking??null),sentence:Gs(t.name,P)}:null,hasUnconfirmed:re,hasFailure:we,press:qt}}function md({command:e,unavailable:t,advise:n}){const o=co({command:{kind:"bound",handle:e.handle,args:void 0,options:e.options},unavailable:t,advise:n}),r=Qs(o),a=o.isBlocked||o.isUnavailable||o.isOffline||t!=null;return Zs(o,a,r,l=>{if(a)return;const i=e.toArgs(l);i!==void 0&&o.pressWith(Ps(e.handle,i,e.options))},t??null)}function vd({command:e,unavailable:t,advise:n}){const o=co({command:e,unavailable:t,advise:n}),r=Qs(o),a=o.isBlocked||o.isUnavailable||o.isOffline||t!=null;return Zs(o,a,r,()=>{a||o.press(!1)},t??null)}function Zs(e,t,n,o,r){const a=e.command.handle,l=e.isBlocked&&!e.isUnavailable,i=e.isSent?Ht:e.isRefused?Ys:e.isLost?qs:e.isFound?Vs:null,c=a.sendStatus,d=c===void 0?void 0:Ws(c),u=e.foundText??e.refusalText??(e.isLost?e.lossText:null),f=u??(e.isSent?"Sent, not yet received":e.isOffline?gr:r??([e.adviceText,d].filter(Boolean).join(`
`)||void 0));return{control:e,send:o,word:i,tip:f??void 0,inert:t,edge:{"data-command-edge":l?"blocked":e.isLost||e.isRefused||e.hasUnconfirmed||e.hasFailure?"warn":void 0,"data-command-phase":e.phase,"data-stream":e.isOffline?"down":void 0,"data-predicted":l?void 0:Us(c)??(e.isAdvised?"at-risk":void 0),"aria-disabled":t?!0:void 0},announce:n?null:u??(e.isSent?"Sent, not yet received":null)}}function Qs(e){return Hs()&&e.command.handle.railed===!0}const Js=I`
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
`,xd=I`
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
`,Yt=I`
  &:focus-visible {
    outline: 2px solid var(--color-focus);
    outline-offset: 2px;
  }
`,$n=I`
  &:focus-visible {
    outline: 2px solid var(--color-focus);
    outline-offset: -2px;
  }
`,bd=I`
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
`,lt=k.span`
  ${bd}
`;function wt({children:e,"aria-label":t,visuallyHidden:n=!1,additionsOnly:o=!1,assertive:r=!1,as:a="span",className:l}){const c={role:n?void 0:r?"alert":"status","aria-live":r?"assertive":"polite","aria-atomic":o?"false":"true","aria-label":t,className:l,"data-live-region":""};return n?s.jsx(lt,{as:a,...c,children:e}):p.createElement(a,c,e)}const Yo="data-restoring-focus",yd=120,wd=48,kd=600,$d=120,Ro=new Set,ba=e=>e.toLowerCase().replace(/[^a-z0-9]+/g," ").trim();function _n(e){return ei(e,"below")}function ei(e,t){const[n,o]=p.useState(null),[r,a]=p.useState(!1),[l,i]=p.useState(!1),[c,d]=p.useState(!1),[u,f]=p.useState(!1),[g,m]=p.useState(!1),v=p.useRef(null),x=p.useRef(null),b=p.useRef(null),E=p.useRef(!1),$=p.useRef(!1),S=p.useRef(null),M=p.useRef(null),R=e!=null&&e!==""?e:null,A=n!==null&&(r||l||c||u||g),O=p.useCallback(()=>{S.current!==null&&clearTimeout(S.current),S.current=null,M.current!==null&&clearTimeout(M.current),M.current=null},[]),y=p.useCallback(()=>{O(),o(null),a(!1),i(!1),d(!1),f(!1),m(!1),E.current=!1},[O]);p.useEffect(()=>{const N=x.current;if(!A||N===null)return;const L={anchor:N,close:y};for(const T of Ro)if(T.anchor!==N&&(T.anchor.contains(N)&&T.close(),N.contains(T.anchor))){y();return}return Ro.add(L),()=>{Ro.delete(L)}},[A,y]),p.useEffect(()=>{if(!u)return;const N=()=>{const T=document.getSelection(),V=T!==null&&!T.isCollapsed&&b.current?.contains(T.anchorNode)===!0;!E.current&&!V&&f(!1)},L=()=>{E.current=!1,N()};return document.addEventListener("pointerup",L),document.addEventListener("selectionchange",N),()=>{document.removeEventListener("pointerup",L),document.removeEventListener("selectionchange",N)}},[u]),p.useEffect(()=>{if(!g)return;const N=L=>{const T=L.target;T instanceof Node&&(v.current?.contains(T)||b.current?.contains(T)||y())};return document.addEventListener("pointerdown",N,!0),()=>document.removeEventListener("pointerdown",N,!0)},[g,y]);const z=p.useCallback(()=>{O(),S.current=setTimeout(()=>{S.current=null,a(!1),d(!1)},$d)},[O]);if(p.useEffect(()=>O,[O]),p.useEffect(()=>{if(n!==null)return window.addEventListener("scroll",y,!0),window.addEventListener("resize",y),()=>{window.removeEventListener("scroll",y,!0),window.removeEventListener("resize",y)}},[n,y]),p.useEffect(()=>{if(!A||R===null)return;const N=L=>{L.key==="Escape"&&(L.stopPropagation(),y())};return document.addEventListener("keydown",N,!0),()=>document.removeEventListener("keydown",N,!0)},[A,R,y]),R===null)return{anchor:{},tip:null};const G=N=>{x.current=N;const L=N.getBoundingClientRect();o({top:L.bottom,left:L.left,above:t==="above"?L.top>=wd:window.innerHeight-L.bottom<yd,anchorTop:L.top})};return{anchor:{"data-tooltip":R,onPointerEnter:N=>{if(N.pointerType==="touch")return;O();const L=N.currentTarget;M.current=setTimeout(()=>{M.current=null,G(L),a(!0)},kd)},onPointerLeave:z,onPointerDown:N=>{$.current=!0,N.pointerType!=="touch"&&y()},onPointerUp:N=>{if($.current=!1,N.pointerType==="touch"){if(g){y();return}v.current=N.currentTarget,G(N.currentTarget),m(!0)}},onFocus:N=>{$.current||document.documentElement.hasAttribute(Yo)||(G(N.currentTarget),i(!0))},onBlur:()=>{i(!1),!r&&!c&&!g&&o(null)}},tip:A?Bs.createPortal(s.jsx(_d,{ref:b,at:n,text:R,onPress:()=>{E.current=!0,f(!0)},onPointerEnter:()=>{O(),d(!0)},onPointerLeave:z}),document.body):null}}const _d=p.forwardRef(function({at:t,text:n,onPress:o,onPointerEnter:r,onPointerLeave:a},l){const i=t.above?{bottom:window.innerHeight-t.anchorTop}:{top:t.top};return s.jsx(Sd,{ref:l,"aria-hidden":"true","data-tooltip-tip":"","data-above":t.above?"":void 0,onPointerEnter:r,onPointerLeave:a,onPointerDown:c=>{c.stopPropagation(),o()},onPointerUp:c=>c.stopPropagation(),onClick:c=>c.stopPropagation(),style:{...i,left:t.left,"--tip-left":`${t.left}px`},children:n})});function Lt(e,t){return(...n)=>{typeof e=="function"&&e(...n),t?.(...n)}}function _e({text:e,children:t,focusable:n=!1,announce:o=!0,placement:r="below"}){const{anchor:a,tip:l}=ei(e,r);if(e==null||e==="")return s.jsx(s.Fragment,{children:t});const i=t.props,c=i["aria-label"],d=!o||typeof c=="string"&&ba(c).includes(ba(e));return s.jsxs(s.Fragment,{children:[p.cloneElement(t,{"data-tooltip":e,onPointerEnter:Lt(i.onPointerEnter,a.onPointerEnter),onPointerLeave:Lt(i.onPointerLeave,a.onPointerLeave),onPointerDown:Lt(i.onPointerDown,a.onPointerDown),onPointerUp:Lt(i.onPointerUp,a.onPointerUp),onFocus:Lt(i.onFocus,a.onFocus),onBlur:Lt(i.onBlur,a.onBlur),"aria-description":d?i["aria-description"]:e,tabIndex:n?i.tabIndex??0:i.tabIndex}),l,n&&s.jsx(jd,{})]})}const jd=lc`
  [data-tooltip][tabindex]:not(button, a, input, select, textarea, summary):focus-visible {
    outline: 2px solid var(--color-focus);
    outline-offset: 2px;
  }
`,Sd=k.div`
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
`;function Md(e){return e==="neutral"?"go":e}const Yn=e=>I`
  background: ${Gn[e]};
  border-color: ${Gn[e]};
  color: ${ur[e]};
`,Ed=e=>I`
  border-color: ${ue[e]};
  color: ${Oe[e]};
`,ya={default:I`
    background: var(--color-surface-raised);
    border-color: var(--color-border-strong);
    color: var(--color-text-primary);
  `,ghost:I`
    background: none;
    border-color: var(--color-border-strong);
    /* Clears 4.5:1 on the app background. */
    color: var(--color-text-muted);
  `},Ad=I`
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
`,Rd=I`
  @media (pointer: coarse) {
    padding: 0;
  }
`;function Td(e,t){return e==="text"?Ad:e==="primary"?Yn(t):t==="neutral"?ya[e]:I`
    ${ya[e]}
    ${Ed(t)}
  `}const Cd=I`
  @media (hover: hover) {
    &:hover:not(:disabled):not([aria-disabled="true"]) {
      border-color: var(--color-text-faint);
      color: var(--color-text-primary);
    }
  }
`,Id={sm:I`
    font-size: var(--font-size-caption);
    padding: var(--inset-control-small);
  `,md:I`
    font-size: var(--font-size-compact);
    padding: var(--inset-control);
  `},Ld=I`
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
`,ti=k.button`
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

  ${({$size:e})=>Id[e]}
  ${({$variant:e,$tone:t})=>Td(e,t)}
  ${({$pressed:e,$tone:t})=>e?Yn(Md(t)):""}

  ${({$variant:e,$pressed:t})=>e==="primary"||e==="text"||t?"":Cd}
  ${Yt}
  &[data-held-button] {
    position: relative;
  }

  ${Ld}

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

  ${({$variant:e})=>e==="text"?Rd:""}
`,mr=k.button`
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
    ${Yn("go")}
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
    ${Yn("go")}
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
`;function ni(e){let t="";return p.Children.forEach(e,n=>{if(typeof n=="string"||typeof n=="number"){t+=String(n);return}p.isValidElement(n)&&(t+=ni(n.props.children))}),t.replace(/\s+/g," ").trim()}function oi({label:e,children:t,disabledReason:n}){return Pd({label:e,children:t,disabledReason:n})}function Pd({label:e,children:t,disabledReason:n}){const o=e!==void 0&&e!==""&&e!==ni(t)?e:null;return n!==void 0&&n!==""?o===null?n:`${o}: ${n}`:o}function ri(e,t){return e===!0&&t!==void 0&&t!==""}function ai(e){e.preventDefault(),e.stopPropagation()}function si(e,t,n){return t===null||e.props["data-tooltip"]!==void 0?e:s.jsx(_e,{text:t,announce:n,children:e})}const j1=p.forwardRef(function(t,n){if(t.command)return s.jsx(Fd,{...t,command:t.command,ref:n});const{command:o,unavailable:r,...a}=t;return s.jsx(ii,{...a,ref:n})}),Fd=p.forwardRef(function({command:t,unavailable:n,onClick:o,...r},a){const l=vd({command:t,unavailable:n});return s.jsxs(s.Fragment,{children:[s.jsx(_e,{text:l.tip,children:s.jsx(ii,{...r,...l.edge,ref:a,word:l.word,onClick:i=>{l.inert||(l.send(),o?.(i))}})}),s.jsx(wt,{visuallyHidden:!0,children:l.announce})]})}),ii=p.forwardRef(function({label:t,icon:n,type:o,word:r,...a},l){return s.jsx(Od,{ref:l,type:o??"button","aria-label":t,...a,children:s.jsx(li,{label:t,icon:n,word:r})})}),Od=k.button`
  ${xd}
`;function li({label:e,icon:t,word:n}){const o=p.useRef(null),r=p.useRef(null),[a,l]=p.useState(!0);return p.useLayoutEffect(()=>{const i=o.current,c=r.current;if(!i||!c)return;const d=()=>{l(c.scrollWidth<=i.clientWidth)};if(d(),typeof ResizeObserver>"u")return;const u=new ResizeObserver(d);return u.observe(i),u.observe(c),()=>u.disconnect()},[]),s.jsxs(Nd,{ref:o,children:[s.jsx(Dd,{ref:r,"aria-hidden":"true",children:e}),a?s.jsx(zd,{"aria-hidden":"true",$hidden:!!n,children:e}):s.jsx(Hd,{"aria-hidden":"true","data-fit-label-icon":"",children:t}),a&&n?s.jsx(Bd,{"aria-hidden":"true",children:n}):null]})}const Nd=k.span`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  /* Shrinks to what the parent allows, so an overlong label is detected rather than overflowing its cell. */
  min-width: 0;
  width: 100%;
`,Dd=k.span`
  position: absolute;
  left: 0;
  top: 0;
  visibility: hidden;
  pointer-events: none;
  white-space: nowrap;
`,zd=k.span`
  /* nowrap, so a label that does not fit overflows and the measurement stays honest. */
  white-space: nowrap;
  ${({$hidden:e})=>e?"visibility: hidden;":""}
`,Bd=k.span`
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  white-space: nowrap;
  pointer-events: none;
  font-size: var(--font-size-caption);
  letter-spacing: calc(0.08em * var(--tracking-scale));
`,Hd=k.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
`;/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ci=(...e)=>e.filter((t,n,o)=>!!t&&t.trim()!==""&&o.indexOf(t)===n).join(" ").trim();/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wd=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ud=e=>e.replace(/^([A-Z])|[\s-_]+(\w)/g,(t,n,o)=>o?o.toUpperCase():n.toLowerCase());/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wa=e=>{const t=Ud(e);return t.charAt(0).toUpperCase()+t.slice(1)};/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var To={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xd=e=>{for(const t in e)if(t.startsWith("aria-")||t==="role"||t==="title")return!0;return!1},Gd=p.createContext({}),Yd=()=>p.useContext(Gd),qd=p.forwardRef(({color:e,size:t,strokeWidth:n,absoluteStrokeWidth:o,className:r="",children:a,iconNode:l,...i},c)=>{const{size:d=24,strokeWidth:u=2,absoluteStrokeWidth:f=!1,color:g="currentColor",className:m=""}=Yd()??{},v=o??f?Number(n??u)*24/Number(t??d):n??u;return p.createElement("svg",{ref:c,...To,width:t??d??To.width,height:t??d??To.height,stroke:e??g,strokeWidth:v,className:ci("lucide",m,r),...!a&&!Xd(i)&&{"aria-hidden":"true"},...i},[...l.map(([x,b])=>p.createElement(x,b)),...Array.isArray(a)?a:[a]])});/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const H=(e,t)=>{const n=p.forwardRef(({className:o,...r},a)=>p.createElement(qd,{ref:a,iconNode:t,className:ci(`lucide-${Wd(wa(e))}`,`lucide-${e}`,o),...r}));return n.displayName=wa(e),n};/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vd=[["path",{d:"M12 17V3",key:"1cwfxf"}],["path",{d:"m6 11 6 6 6-6",key:"12ii2o"}],["path",{d:"M19 21H5",key:"150jfl"}]],Kd=H("arrow-down-to-line",Vd);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zd=[["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"m19 12-7 7-7-7",key:"1idqje"}]],Qd=H("arrow-down",Zd);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jd=[["path",{d:"M8 3 4 7l4 4",key:"9rb6wj"}],["path",{d:"M4 7h16",key:"6tx8e3"}],["path",{d:"m16 21 4-4-4-4",key:"siv7j2"}],["path",{d:"M20 17H4",key:"h6l3hr"}]],eu=H("arrow-left-right",Jd);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tu=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],nu=H("arrow-left",tu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ou=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],ru=H("arrow-right",ou);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const au=[["path",{d:"M5 3h14",key:"7usisc"}],["path",{d:"m18 13-6-6-6 6",key:"1kf1n9"}],["path",{d:"M12 7v14",key:"1akyts"}]],su=H("arrow-up-to-line",au);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iu=[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]],lu=H("arrow-up",iu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cu=[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0",key:"vwvbt9"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",key:"11g9vi"}]],du=H("bell",cu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uu=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],hu=H("check",uu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fu=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],pu=H("chevron-down",fu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gu=[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]],mu=H("chevron-left",gu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vu=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],xu=H("chevron-right",vu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bu=[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]],yu=H("chevron-up",bu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wu=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M12 3v18",key:"108xh3"}]],ku=H("columns-2",wu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $u=[["rect",{width:"14",height:"8",x:"5",y:"2",rx:"2",key:"wc9tft"}],["rect",{width:"20",height:"8",x:"2",y:"14",rx:"2",key:"w68u3i"}],["path",{d:"M6 18h2",key:"rwmk9e"}],["path",{d:"M12 18h6",key:"aqd8w3"}]],_u=H("computer",$u);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ju=[["path",{d:"M20 4v7a4 4 0 0 1-4 4H4",key:"6o5b7l"}],["path",{d:"m9 10-5 5 5 5",key:"1kshq7"}]],Su=H("corner-down-left",ju);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mu=[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5V19A9 3 0 0 0 21 19V5",key:"1wlel7"}],["path",{d:"M3 12A9 3 0 0 0 21 12",key:"mv7ke4"}]],Eu=H("database",Mu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Au=[["circle",{cx:"12",cy:"12",r:"1",key:"41hilf"}],["circle",{cx:"19",cy:"12",r:"1",key:"1wjl8i"}],["circle",{cx:"5",cy:"12",r:"1",key:"1pcz8c"}]],Ru=H("ellipsis",Au);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tu=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]],Cu=H("file-text",Tu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Iu=[["circle",{cx:"12",cy:"5",r:"1",key:"gxeob9"}],["circle",{cx:"19",cy:"5",r:"1",key:"w8mnmm"}],["circle",{cx:"5",cy:"5",r:"1",key:"lttvr7"}],["circle",{cx:"12",cy:"12",r:"1",key:"41hilf"}],["circle",{cx:"19",cy:"12",r:"1",key:"1wjl8i"}],["circle",{cx:"5",cy:"12",r:"1",key:"1pcz8c"}],["circle",{cx:"12",cy:"19",r:"1",key:"lyex9k"}],["circle",{cx:"19",cy:"19",r:"1",key:"shf9b7"}],["circle",{cx:"5",cy:"19",r:"1",key:"bfqh0e"}]],Lu=H("grip",Iu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pu=[["path",{d:"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5",key:"mvr1a0"}]],Fu=H("heart",Pu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ou=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}],["path",{d:"M12 7v5l4 2",key:"1fdv2h"}]],Nu=H("history",Ou);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Du=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"r6nss1"}]],zu=H("house",Du);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bu=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]],Hu=H("info",Bu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wu=[["path",{d:"M21 17a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-2Z",key:"jg2n2t"}],["path",{d:"M6 15v-2",key:"gd6mvg"}],["path",{d:"M12 15V9",key:"8c7uyn"}],["circle",{cx:"12",cy:"6",r:"3",key:"1gm2ql"}]],Uu=H("joystick",Wu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xu=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],Gu=H("layers",Xu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yu=[["path",{d:"M16.8 11.2c.8-.9 1.2-2 1.2-3.2a6 6 0 0 0-9.3-5",key:"1fkcox"}],["path",{d:"m2 2 20 20",key:"1ooewy"}],["path",{d:"M6.3 6.3a4.67 4.67 0 0 0 1.2 5.2c.7.7 1.3 1.5 1.5 2.5",key:"10m8kw"}],["path",{d:"M9 18h6",key:"x1upvd"}],["path",{d:"M10 22h4",key:"ceow96"}]],qu=H("lightbulb-off",Yu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vu=[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",key:"1gvzjb"}],["path",{d:"M9 18h6",key:"x1upvd"}],["path",{d:"M10 22h4",key:"ceow96"}]],Ku=H("lightbulb",Vu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zu=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]],Qu=H("lock",Zu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ju=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3",key:"1dcmit"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3",key:"1e4gt3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3",key:"wsl5sc"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3",key:"18trek"}]],eh=H("maximize",Ju);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const th=[["path",{d:"M4 5h16",key:"1tepv9"}],["path",{d:"M4 12h16",key:"1lakjw"}],["path",{d:"M4 19h16",key:"1djgab"}]],nh=H("menu",th);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oh=[["path",{d:"M6 18h8",key:"1borvv"}],["path",{d:"M3 22h18",key:"8prr45"}],["path",{d:"M14 22a7 7 0 1 0 0-14h-1",key:"1jwaiy"}],["path",{d:"M9 14h2",key:"197e7h"}],["path",{d:"M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z",key:"1bmzmy"}],["path",{d:"M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3",key:"1drr47"}]],rh=H("microscope",oh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ah=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3",key:"hohbtr"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3",key:"5jw1f3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3",key:"198tvr"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3",key:"ph8mxp"}]],sh=H("minimize",ah);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ih=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1",key:"kaeet6"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1",key:"1wsw3u"}]],lh=H("pause",ih);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ch=[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",key:"1a8usu"}],["path",{d:"m15 5 4 4",key:"1mk7zo"}]],dh=H("pencil",ch);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uh=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]],hh=H("play",uh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fh=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],ph=H("plus",fh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gh=[["path",{d:"M16.247 7.761a6 6 0 0 1 0 8.478",key:"1fwjs5"}],["path",{d:"M19.075 4.933a10 10 0 0 1 0 14.134",key:"ehdyv1"}],["path",{d:"M4.925 19.067a10 10 0 0 1 0-14.134",key:"1q22gi"}],["path",{d:"M7.753 16.239a6 6 0 0 1 0-8.478",key:"r2q7qm"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]],mh=H("radio",gh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vh=[["rect",{width:"20",height:"12",x:"2",y:"6",rx:"2",key:"9lu3g6"}]],xh=H("rectangle-horizontal",vh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bh=[["rect",{width:"12",height:"20",x:"6",y:"2",rx:"2",key:"1oxtiu"}]],yh=H("rectangle-vertical",bh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wh=[["path",{d:"M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5",key:"qeys4"}],["path",{d:"M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09",key:"u4xsad"}],["path",{d:"M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z",key:"676m9"}],["path",{d:"M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05",key:"92ym6u"}]],kh=H("rocket",wh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $h=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],_h=H("rotate-ccw",$h);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jh=[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8",key:"1p45f6"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}]],Sh=H("rotate-cw",jh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mh=[["circle",{cx:"6",cy:"19",r:"3",key:"1kj8tv"}],["path",{d:"M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15",key:"1d8sl"}],["circle",{cx:"18",cy:"5",r:"3",key:"gq8acd"}]],Eh=H("route",Mh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ah=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M3 12h18",key:"1i2n21"}]],Rh=H("rows-2",Ah);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Th=[["path",{d:"M4 10a7.31 7.31 0 0 0 10 10Z",key:"1fzpp3"}],["path",{d:"m9 15 3-3",key:"88sc13"}],["path",{d:"M17 13a6 6 0 0 0-6-6",key:"15cc6u"}],["path",{d:"M21 13A10 10 0 0 0 11 3",key:"11nf8s"}]],Ch=H("satellite-dish",Th);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ih=[["path",{d:"m13.5 6.5-3.148-3.148a1.205 1.205 0 0 0-1.704 0L6.352 5.648a1.205 1.205 0 0 0 0 1.704L9.5 10.5",key:"dzhfyz"}],["path",{d:"M16.5 7.5 19 5",key:"1ltcjm"}],["path",{d:"m17.5 10.5 3.148 3.148a1.205 1.205 0 0 1 0 1.704l-2.296 2.296a1.205 1.205 0 0 1-1.704 0L13.5 14.5",key:"nfoymv"}],["path",{d:"M9 21a6 6 0 0 0-6-6",key:"1iajcf"}],["path",{d:"M9.352 10.648a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l4.296-4.296a1.205 1.205 0 0 0 0-1.704l-2.296-2.296a1.205 1.205 0 0 0-1.704 0z",key:"nv9zqy"}]],Lh=H("satellite",Ih);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ph=[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",key:"1c8476"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",key:"1ydtos"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7",key:"t51u73"}]],Fh=H("save",Ph);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Oh=[["path",{d:"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915",key:"1i5ecw"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],Nh=H("settings",Oh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dh=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}]],zh=H("square",Dh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bh=[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]],Hh=H("star",Bh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wh=[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]],Uh=H("trash-2",Wh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xh=[["path",{d:"M9 14 4 9l5-5",key:"102s5s"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11",key:"f3b9sd"}]],Gh=H("undo-2",Xh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yh=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]],qh=H("volume-2",Yh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vh=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15",key:"1ewh16"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15",key:"5ykzw1"}]],Kh=H("volume-x",Vh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zh=[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z",key:"1ngwbx"}]],Qh=H("wrench",Zh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jh=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],ef=H("x",Jh),tf="var(--icon-size-control)",nf={strokeWidth:1.8,"aria-hidden":!0};function W(e,t){const n=p.forwardRef(({label:o,size:r=tf,style:a,...l},i)=>{const c=typeof r=="number"?{size:r,style:a}:{style:{width:r,height:r,...a}},d=o?{role:"img","aria-label":o,"aria-hidden":!1}:{};return s.jsx(e,{...nf,...t,...d,...l,...c,ref:i})});return n.displayName=e.displayName??e.name,n}const S1=W(Lu),M1=W(Eh),E1=W(kh),A1=W(Ru),R1=W(Uu),T1=W(Nu),C1=W(zu),I1=W(Hu),L1=W(Qu),P1=W(mh),F1=W(qh),O1=W(Kh),N1=W(du),D1=W(Gu),z1=W(Nh),B1=W(Lh),H1=W(Ch),W1=W(eh),U1=W(sh),X1=W(Eu),G1=W(_u),Y1=W(Cu),q1=W(ph,{strokeWidth:2.4}),di=W(ef),V1=W(dh),K1=W(Fh),Z1=W(Uh),Q1=W(hu),of=W(Hh),J1=W(Fu),ey=W(nh),rf=W(rh),ty=W(hh),ny=W(lh),oy=W(zh),ry=W(yu),ay=W(pu),sy=W(mu),iy=W(xu),ly=W(nu),cy=W(eu),dy=W(lu),uy=W(ru),hy=W(Qd),fy=W(su),py=W(Kd),gy=W(Gh),my=W(Sh),vy=W(_h),xy=W(ku),by=W(xh),yy=W(Rh),wy=W(yh),ui=W(Su),af=H("space-helmet",[["path",{d:"M4 11a8 8 0 0 1 16 0v3a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z",key:"shell"}],["path",{d:"M10.5 8h3a3.5 3.5 0 0 1 0 7h-3a3.5 3.5 0 0 1 0-7z",key:"visor"}],["path",{d:"M8 19v2h8v-2",key:"neck"}]]),sf=H("space-helmet-visor-up",[["path",{d:"M4 11a8 8 0 0 1 16 0v3a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z",key:"shell"}],["path",{d:"M8 7.5C9.5 5 14.5 5 16 7.5",key:"visor"}],["circle",{cx:"12",cy:"12.5",r:"2",fill:"currentColor",key:"face"}],["path",{d:"M8 19v2h8v-2",key:"neck"}]]),ky=W(af),$y=W(sf),_y=W(Qh),jy=W(Ku),Sy=W(qu),vr="max(0.075em, 1.25px)",he={current:{shape:"ring",glyph:"○",color:"var(--color-elsewhere-mark)",cssVar:"--color-elsewhere-mark",fallback:"rgb(170 156 255)",hollowDomSize:"max(calc(0.3em + 2px), 6px)",canvasRadius:5},held:{shape:"square",glyph:"■",color:"var(--color-warn-mark)",cssVar:"--color-warn-mark",fallback:"rgb(217 161 59)",domSize:"max(0.3em, 4px)",hollowDomSize:"max(calc(0.3em + 2px), 6px)",canvasRadius:4},modelled:{shape:"triangle",glyph:"▲",color:"var(--color-modelled-mark)",cssVar:"--color-modelled-mark",fallback:"rgb(138 180 248)",domSize:"max(calc(0.3em + 1px), 5px)",hollowDomSize:"max(calc(0.3em + 3px), 7px)",canvasRadius:5}},qo=he.held.domSize,qn=he.modelled.domSize,xr="0.14em",My=qn,Ey=he.modelled.hollowDomSize,lf=I`
  &::after {
    content: "";
    display: inline-block;
    width: calc(${qo} + ${xr});
  }
`,cf=I`
  &::after {
    content: "";
    display: inline-block;
    width: calc(${qn} + ${xr});
  }
`;function df(e){return I`
    &::after {
      content: "";
      display: inline-block;
      width: calc(${he[e].hollowDomSize} + ${xr});
    }
  `}function hi(e,t=!1){return t?df(e):e==="current"?null:e==="modelled"?cf:lf}const uf=k.span`
  position: absolute;
  right: 0;
  top: 0;
  width: ${qo};
  height: ${qo};
  background: ${he.held.color};
`,hf=k.span`
  position: absolute;
  right: 0;
  top: 0;
  width: ${qn};
  height: ${qn};
  clip-path: polygon(50% 0, 100% 100%, 0 100%);
  background: ${he.modelled.color};
`,br=e=>I`
  position: absolute;
  right: 0;
  top: 0;
  width: ${he[e].hollowDomSize};
  height: ${he[e].hollowDomSize};
`,ff=k.span`
  ${br("current")}
  border: ${vr} solid ${he.current.color};
  border-radius: var(--radius-circle);
`,pf=k.span`
  ${br("held")}
  border: ${vr} solid ${he.held.color};
`,gf=k.span`
  ${br("modelled")}
  --stroke: ${vr};
  background: ${he.modelled.color};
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
`,mf={current:ff,held:pf,modelled:gf};function fi({kind:e,elsewhere:t=!1}){if(e==="current"&&!t)return null;const n=t?mf[e]:e==="modelled"?hf:uf;return s.jsx(n,{"aria-hidden":"true","data-held-mark":"","data-reckoning-mark":e,"data-elsewhere":t?"":void 0})}const vf=k.span`
  position: relative;
  white-space: nowrap;
  ${({$kind:e,$elsewhere:t})=>hi(e??"held",t)}
`;function Vo({caption:e,kind:t="held",elsewhere:n=!1,children:o,...r}){const{anchor:a,tip:l}=_n(e);return s.jsxs(vf,{$kind:t,$elsewhere:n,...r,...a,children:[o,s.jsx(fi,{kind:t,elsewhere:n}),e!==null&&s.jsxs(lt,{"data-unit-currency":"",children:[", ",e]}),l]})}const xf=k(Vo)`
  position: static;

  &::after {
    content: none;
  }

  & > [data-held-mark] {
    top: 3px;
    right: 3px;
  }
`,pi=p.forwardRef(function({variant:t="default",tone:n,size:o="md",pressed:r,predictedOutcome:a,disabledReason:l,marked:i,type:c="button",...d},u){const f=ri(d.disabled,l),g=oi({label:d["aria-label"],children:d.children,disabledReason:f?l:void 0}),{disabled:m,onClick:v,children:x,...b}=d;return si(s.jsx(ti,{ref:u,$variant:t,$tone:n??(t==="primary"?"go":"neutral"),$size:o,$pressed:r===!0,"aria-pressed":r,"data-predicted":a,"data-held-button":i?"":void 0,...b,disabled:f?void 0:m,...f?{"aria-disabled":!0}:{},onClick:f?ai:v,type:c,children:i?s.jsx(xf,{kind:i.kind,caption:i.caption,children:x}):x}),g,f)}),bf=k.span`
  display: inline-grid;
  justify-items: center;
`,yf=k.span`
  grid-area: 1 / 1;
`,wf=k.span`
  grid-area: 1 / 1;
  visibility: hidden;

  &::before {
    content: attr(data-word);
  }
`;function kf({shown:e,reserve:t}){return s.jsxs(bf,{children:[[...new Set(t)].map(n=>s.jsx(wf,{"data-word":n,"aria-hidden":"true"},n)),s.jsx(yf,{children:e})]})}function jn(e){return"press"in e&&typeof e.press=="function"}function $f(e){return"kind"in e?e:Ps(e,void 0)}function _f(e){const{command:t,unavailable:n,advise:o,...r}=e;return jn(t)?s.jsx(yr,{...r,control:t}):s.jsx(gi,{...r,command:t,unavailable:n,advise:o})}function jf(e){const{command:t,unavailable:n,advise:o,...r}=e;return jn(t)?s.jsx(yr,{...r,glyph:!0,control:t}):s.jsx(gi,{...r,glyph:!0,command:t,unavailable:n,advise:o})}function gi({command:e,unavailable:t,advise:n,...o}){const r=co({command:$f(e),unavailable:t,advise:n});return s.jsx(yr,{...o,control:r})}function yr({control:e,glyph:t=!1,children:n,confirmLabel:o,refusedLabel:r=Ys,lostLabel:a=qs,foundLabel:l=Vs,confirmAriaLabel:i,sentAriaLabel:c,blockedAriaLabel:d,pressed:u,variant:f="default",tone:g="neutral",icon:m,confirmIcon:v,onPressReady:x,size:b="md",confirmTone:E="go",tip:$,"aria-label":S,...M}){const{phase:R,isSent:A,isArmed:O,isRefused:y,isLost:z,isFound:G,isBlocked:N,isUnavailable:L,isAdvised:T,adviceText:V,isOffline:te,refusalText:ge,foundText:Q,lossText:me,hasUnconfirmed:re,hasFailure:we,press:Y,command:de}=e,ke=de.handle,j=de.members?void 0:zn(de),P=de.options.label,Z=o!==void 0,ve=P?`${P} sent, not yet received`:"Sent, not yet received";p.useEffect(()=>{if(x)return x(()=>Y(Z)),()=>x(null)},[x,Y,Z]);const ie=t?A?s.jsx(ui,{"aria-hidden":"true"}):O?v??m??n:n:A?Ht:y?r:z?a:G?l:O?o:n,Ye=m!==void 0&&typeof ie=="string",je=Ye?s.jsx(li,{label:ie,icon:O?v??m:m}):!t&&!Ye&&typeof ie=="string"&&ie!==n?s.jsx(Af,{children:ie}):ie,He=[o,Ht,r,a,l],Pe=!t&&m===void 0&&typeof n=="string"&&He.every(X=>X===void 0||typeof X=="string"),q=He.filter(X=>X!==void 0).reduce((X,Se)=>Se.length>X.length?Se:X,Ht),le=Hs()&&ke.railed===!0?null:y?ge:z?me:G?Q:A?ve:null,qe=u===!0||O||y,Ve=Ef({restTone:f==="primary"?g:"neutral",filled:qe,isRefused:y,isFound:G,isArmed:O,confirmTone:E,tone:g}),Me=N&&!L,qt=Me?t?"blocked":void 0:z||t&&(y||re||we)?"warn":void 0,kt=t?Cf:Tf,et=ke.sendStatus,Ee=[$,V,et===void 0?null:Ws(et)].filter(Boolean).join(`
`),Ke=te?[$,gr].filter(Boolean).join(`
`):Ee||void 0;return s.jsxs(s.Fragment,{children:[s.jsx(_e,{text:Q??ge??me??(A?ve:Ke),children:s.jsx(kt,{type:"button","data-command-edge":qt,$tone:Ve,$variant:f,$fit:Ye,$size:b,$pressed:qe,$armed:O,$blocked:Me,"aria-pressed":u,"aria-disabled":N||te||void 0,"data-unconfirmed":re?"true":void 0,"data-failed":we?"true":void 0,"data-command-phase":R,"data-stream":te?"down":void 0,"data-predicted":Me?void 0:Us(et)??(T?"at-risk":void 0),"data-gate":Me?"blocked":T?"advised":Ks(ke,j)?.undetermined?"undetermined":void 0,"aria-label":(y?ge??void 0:z?me??void 0:G?Q??S:N?d??S:A?c??ve:O?i:S)??(Ye?ie:void 0),onClick:()=>Y(o!==void 0),"data-rest-label":Pe?n:void 0,"data-armed-label":Pe?q:void 0,...M,children:Pe?s.jsx(Rf,{children:je}):je})}),s.jsx(wt,{visuallyHidden:!0,children:le})]})}function Ay(e){const{command:t,...n}=e;return jn(t)?s.jsx(wr,{...n,control:t}):s.jsx(mi,{...n,command:t})}function Sf(e){const{command:t,...n}=e;return jn(t)?s.jsx(wr,{...n,glyph:!0,control:t}):s.jsx(mi,{...n,glyph:!0,command:t})}function mi({command:e,state:t,name:n,unavailable:o,advise:r,children:a,sentWord:l,rows:i,modelled:c,marking:d,glyph:u,...f}){const g=v=>typeof a=="function"?a(v):typeof a=="string"?a:"",m=co({command:{kind:"bound",handle:e.handle,args:void 0,options:e.options},toggle:{state:t,name:n??"",word:g,words:[...new Set([g(!0),g(!1)])],sentWord:l,rows:i,modelled:c,marking:d,unavailable:o,args:v=>v==null?void 0:e.toArgs(!(typeof v=="number"?v>0:v))},advise:r});return s.jsx(wr,{...f,glyph:u,control:m})}function Mf(e,t){const{isOffline:n,isRefused:o,isLost:r,isBlocked:a,isUnavailable:l,isAdvised:i,adviceText:c,refusalText:d,lossText:u,toggleView:f,hasUnconfirmed:g,hasFailure:m}=e,v=f?.sentence??null,x=f?.confirmation==="held"||f?.confirmation==="modelled",b=n?gr:a&&!l||o?d:r?u:((x?null:v)??[t,c].filter(Boolean).join(`
`))||void 0,S=a&&!l?"blocked":o||r||g||m?"warn":void 0,M=(f?.unavailable??null)!==null||a,R=f?.unavailable??(a?d:null);return{markCarriesIt:x,toggleTip:b,edge:S,predicted:i?"at-risk":void 0,stream:n?"down":void 0,cannotPress:M,cannotPressReason:R}}function wr({control:e,glyph:t=!1,tone:n="go",size:o="md",icon:r,tip:a,"aria-label":l,...i}){const{phase:c,isOffline:d,isAdvised:u,toggleView:f,press:g}=e;if(!f)return null;const{marking:m,sentence:v}=f,{markCarriesIt:x,toggleTip:b,edge:E,cannotPress:$,cannotPressReason:S}=Mf(e,a);return s.jsxs(s.Fragment,{children:[s.jsx(_e,{text:b,children:t?s.jsx(mr,{type:"button","aria-pressed":f.on,"aria-disabled":$||void 0,"aria-label":l,"data-command-phase":c,"data-stream":d?"down":void 0,"data-command-edge":E,"data-predicted":u?"at-risk":void 0,onClick:()=>g(!1),...i,children:f.confirmation==="sent"?s.jsx(ui,{"aria-hidden":"true"}):r}):s.jsx(pi,{type:"button",size:o,tone:f.on?n:void 0,pressed:f.on,"aria-pressed":f.on,disabled:$||void 0,disabledReason:S??void 0,marked:m,"aria-label":l,"data-command-phase":c,"data-stream":d?"down":void 0,"data-command-edge":E,"data-predicted":u?"at-risk":void 0,onClick:()=>g(!1),...i,children:r!==void 0&&f.confirmation!=="sent"?r:s.jsx(kf,{shown:f.word,reserve:f.reserve})})}),s.jsx(wt,{visuallyHidden:!0,children:x?"":v??""})]})}function Ef(e){return e.filled?e.isRefused?"warn":e.isFound?"neutral":e.isArmed?e.confirmTone:e.tone:e.restTone}const vi=ir`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.65; }
`,Af=k.span`
  display: block;
  min-width: 0;
  max-width: 100%;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
`,Rf=k.span`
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
`,Tf=k(ti)`
  letter-spacing: calc(0.04em * var(--tracking-scale));

  /* Shrinks below its word so the word can be measured and give way to the icon. */
  ${({$fit:e})=>e?"min-width: 0;":""}

  ${({$armed:e})=>e&&I`
      @media (prefers-reduced-motion: no-preference) {
        animation: ${vi} 1s var(--ease-emphasis) infinite;
      }
    `}

  &:disabled {
    opacity: 0.5;
  }

  /* Dimmed toward the muted text token rather than faded, so the refusal reason stays readable; the warn border says the game refused. */
  ${({$blocked:e})=>e&&I`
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
`,Cf=k(mr)`
  ${({$armed:e})=>e&&I`
      @media (prefers-reduced-motion: no-preference) {
        animation: ${vi} 1s var(--ease-emphasis) infinite;
      }
    `}
  ${({$blocked:e})=>e&&I`
      opacity: 0.5;
      cursor: help;
    `}
`,Ko=p.forwardRef(function(t,n){return t.command!==void 0?s.jsx(_f,{...t}):s.jsx(pi,{ref:n,...t})}),Ry=k.button`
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
`,xi=p.forwardRef(function(t,n){const o=p.useId();if(t.command!==void 0){const{command:$}=t;if("kind"in $&&$.kind==="value"?!0:jn($)&&$.toggleView!==null){const{children:M,...R}=t;return s.jsx(Sf,{...R,icon:M})}return s.jsx(jf,{...t})}const{pressed:r,disabledReason:a,mark:l,shortcut:i,command:c,...d}=t,u=ri(d.disabled,a),f=oi({label:d["aria-label"],children:d.children,disabledReason:u?a:void 0}),g=f!==null&&i!==void 0&&!u?`${f} (${i})`:f,m=g!==null&&l&&!u?`${g}: ${l.label}`:g,{disabled:v,onClick:x,children:b,...E}=d;return si(s.jsxs(mr,{ref:n,"aria-pressed":r,...E,disabled:u?void 0:v,...u?{"aria-disabled":!0}:{},...l?{"aria-describedby":o}:{},onClick:u?ai:x,children:[b,l?s.jsxs(s.Fragment,{children:[s.jsx(If,{"data-kind":l.kind,"aria-hidden":"true"}),s.jsx(Lf,{id:o,children:l.label})]}):null]}),m,u)}),kr=p.forwardRef(function(t,n){return s.jsx(xi,{ref:n,...t})}),Ty=xi,If=k.span`
  position: absolute;
  top: 1px;
  right: 1px;
  width: 8px;
  height: 8px;
  border-radius: var(--radius-pill);
  pointer-events: none;
  background: ${ue.info};
  &[data-kind="ring"] {
    background: transparent;
    border: 1.5px solid ${ue.info};
  }
`,Lf=k.span`
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
`,Cy=k.div`
  display: flex;
  flex-direction: column;
  gap: ${({$boxed:e})=>e?"var(--gap-form-field-boxed)":"var(--gap-form-field)"};
  ${({$boxed:e})=>e?`
  background: var(--color-surface-panel);
  border: var(--border-width-hairline) solid var(--color-border-subtle);
  border-radius: var(--radius-regular);
  padding: var(--inset-form-box);
`:""}
`,Pf=k.div`
  display: flex;
  flex-direction: column;
  gap: var(--gap-field-label);
`,Iy=k.div`
  display: flex;
  align-items: center;
  gap: var(--gap-field-label-inline);
`,Ff=k.label`
  font-size: var(--font-size-caption);
  font-weight: var(--font-weight-bold);
  letter-spacing: calc(0.1em * var(--tracking-scale));
  text-transform: uppercase;
  color: var(--color-text-dim);
`,Ly=k.span`
  font-size: var(--font-size-compact);
  color: var(--color-text-faint);
`,Py=k.div`
  display: flex;
  gap: var(--gap-control-row);
  align-items: center;
`,$r=I`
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
`,Of=k.input`
  ${$r}
  width: 100%;
  ${Js}
  &[data-command-phase] {
    /* Room for the word of a command inside the field, at its end. */
    padding-inline-end: 8ch;
  }
`,Fy=p.forwardRef(function(t,n){if(t.command)return s.jsx(zf,{...t,command:t.command,forwardedRef:n});const{fit:o,...r}=t;return s.jsx(bi,{ref:n,$fit:o===!0,...r})}),bi=k.select`
  ${$r}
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
  ${Js}
  &[data-command-phase] {
    /* Room for the word inside the field, past the chevron. */
    padding-inline-end: calc(var(--inset-field-select-end) + 8ch);
  }

  @media (pointer: coarse) {
    padding-inline-end: var(--inset-field-select-end);
  }
`,Nf=k.span`
  position: absolute;
  inset-block: 0;
  inset-inline-end: var(--inset-field-select-end);
  display: flex;
  align-items: center;
  pointer-events: none;
  font-size: var(--font-size-caption);
  color: var(--color-text-muted);
  letter-spacing: calc(0.08em * var(--tracking-scale));
`,Df=k.div`
  position: relative;
  width: 100%;
`;function zf({command:e,value:t,unavailable:n,forwardedRef:o,children:r,...a}){const l=md({command:e,unavailable:n}),[i,c]=p.useState(null),d=l.control.isSent;return p.useEffect(()=>{d||c(null)},[d]),s.jsx(_e,{text:l.tip,children:s.jsxs(Df,{children:[s.jsx(bi,{...a,ref:o,value:i??t,...l.edge,onChange:u=>{l.inert||(c(u.target.value),l.send(u.target.value))},children:r}),s.jsx(Nf,{"aria-hidden":"true",children:l.word}),s.jsx(wt,{visuallyHidden:!0,children:l.announce})]})})}const Oy=k.textarea`
  ${$r}
  width: 100%;
  resize: vertical;
`;function Bf(e){if(e===void 0)return null;const{value:t}=lr(e.magnitude,e.unit);return t===Xn?null:t}function yi(e,t){const n=Bf(t);return n===null?e:`${e}, as of ${n}`}const _r="modelled to SCET";function Hf(e){if(!(e==null||e.state!=="observed")&&e.value!==void 0&&e.reckoning.status==="available"&&e.reckoning.beyondReceived)return e.reckoning.modelled}function ka(e){return Un(e.value)||un(e.value)?{shown:e.value,held:!1,mark:null,isStatic:Un(e.value),isDeterministic:un(e.value),caption:null}:{shown:e.value,held:e.value!==void 0,mark:e.value!==void 0?"held":null,isStatic:!1,isDeterministic:!1,caption:e.value===void 0?null:yi(Gt(e.grade),e.asOfUt)}}function uo(e,t={}){if(typeof e!="object"||e===null||!("state"in e))return{shown:e,held:!1,mark:null,isStatic:Un(e),isDeterministic:un(e),caption:null,band:null};const n=e.reckoning.status==="available"?e.reckoning.band??null:null;if(t.drawsReckoning&&e.reckoning.status==="available"&&(e.state==="observed"||e.state==="held")&&!un(e.value)){const o=e.reckoning.modelled;if(e.state==="held"){const a=ka(e),l=e.value===void 0,i=a.held||l,c=a.caption??(l?"":null);return{...a,shown:o,held:i,mark:i?"modelled":null,caption:c===null?null:c===""?"modelled":`${c}, modelled`,band:n}}const r=e.reckoning.beyondReceived;return{shown:o,held:r,mark:r?"modelled":null,isStatic:!1,isDeterministic:!1,caption:r?_r:null,band:n}}return e.state==="observed"?{shown:e.value,held:!1,mark:null,isStatic:Un(e.value),isDeterministic:un(e.value),caption:null,band:n}:e.state==="held"?{...ka(e),band:n}:{shown:null,held:!1,mark:null,isStatic:!1,isDeterministic:!1,caption:null,band:null}}function wi(e){return{"data-figure":e.shown==null?void 0:e.isStatic?"static":e.isDeterministic?"deterministic":"","data-held":e.held?"":void 0,"data-reckoned":e.held?e.mark??"held":void 0}}function Wf(e,t=!1){if(e==null)return null;if(e.state==="observed")return t||e.reckoning.status==="available"&&e.reckoning.beyondReceived?{kind:"modelled",caption:_r}:null;if(e.state==="held"){const n=yi(Gt(e.grade),e.asOfUt);return t||e.reckoning.status==="available"?{kind:"modelled",caption:`${n}, modelled`}:{kind:"held",caption:n}}return null}function Ny(e){return e===void 0?null:typeof e!="string"?Wf(e):{kind:"held",caption:Gt(e)}}function jr(e){if(e!==void 0)return typeof e=="string"?e:e.state==="held"?e.grade??"held":void 0}function Dy(e,t){const n=jr(t);return n===void 0?e:{state:"held",value:e,grade:n,asOfUt:typeof t=="object"?t.asOfUt:void 0,reckoning:{status:"none"}}}function ki(e){return/^(?:T[+−-]|[−-])/.exec(e)?.[0]??""}function $i({words:e,children:t}){return s.jsxs(s.Fragment,{children:[s.jsx("span",{"aria-hidden":"true",children:t}),s.jsx(lt,{"data-unit-word":"",children:e})]})}function Sr(e){return{readsAsOne:(t,n)=>e(t)===e(n)}}function zy(e={}){return Sr(t=>$e(t,e))}const Uf=.01;function By({wraps:e=!1}={}){const t=n=>e?n-Math.floor(n):Math.min(1,Math.max(0,n));return{readsAsOne(n,o){const r=Math.abs(t(n)-t(o));return(e?Math.min(r,1-r):r)<=Uf}}}function _i(e,t,n){const o=Array.isArray(t)?t:[t];return e==null?o.length>0:o.some(r=>!n.readsAsOne(e,r))}function Mr({value:e,clock:t=!1,precise:n=!1}){const o=typeof e=="number"?void 0:e,r=b=>typeof b=="number"?b:b.magnitude,a=b=>yc(r(b),{ms:n,sign:t}),l=o!=null&&"state"in o?o:void 0,i=Hf(l);if(l?.value!==void 0&&i!==void 0)return _i(l.value,i,Sr(a))?s.jsx(Vo,{"data-held":"",kind:"modelled",caption:`${_r}, last received ${a(l.value)}`,children:a(i)}):s.jsx(s.Fragment,{children:a(l.value)});const c=uo(o,{drawsReckoning:!0}),{shown:d,held:u,mark:f,caption:g}=c,m=typeof e=="number"?e:d;if(m==null)return Xn;const v=a(m),x=wi({...c,shown:m});if(!u){const b=bc(r(m)),E=s.jsx("span",{"data-figure":x["data-figure"],children:v});return b===void 0?E:s.jsx(_e,{text:b,announce:!1,children:s.jsx("span",{children:s.jsx($i,{words:`${ki(v)}${b}`,children:E})})})}return s.jsx(Vo,{...x,kind:f??"held",caption:g,children:v})}const $a={left:!1,right:!1};function Xf(e){const[t,n]=p.useState($a),o=p.useRef($a);return p.useEffect(()=>{if(!e)return;const r=()=>{const i=e.scrollLeft>1,c=e.scrollLeft+e.clientWidth<e.scrollWidth-1;o.current.left===i&&o.current.right===c||(o.current={left:i,right:c},n(o.current))};r(),e.addEventListener("scroll",r,{passive:!0});const a=typeof ResizeObserver>"u"?null:new ResizeObserver(r);a?.observe(e);for(const i of Array.from(e.children))a?.observe(i);const l=new MutationObserver(()=>{for(const i of Array.from(e.children))a?.observe(i);r()});return l.observe(e,{childList:!0}),()=>{e.removeEventListener("scroll",r),a?.disconnect(),l.disconnect()}},[e]),t}const _a=k.div`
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
`;function ho(e){const t=p.useRef(null),[n,o]=p.useState(e),[r,a]=p.useState(null);return p.useEffect(()=>{t.current!==r&&a(t.current)}),p.useEffect(()=>{if(!r||typeof ResizeObserver>"u")return;const l=new ResizeObserver(i=>{for(const c of i)c.contentRect.width>0&&c.contentRect.height>0&&o({w:Math.floor(c.contentRect.width),h:Math.floor(c.contentRect.height)})});return l.observe(r),()=>l.disconnect()},[r]),{ref:t,size:n}}const Gf='button:not(:disabled), [href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])';function ji(e){const t=e.closest("[data-panel-rail-frame], [data-command-list]");if(!t)return;const n=[...t.querySelectorAll("[data-dismiss]")],o=n.indexOf(e),r=n[o+1]??n[o-1];if(r&&r!==e){r.focus();return}const a=t.closest("[data-panel-rail-frame]"),l=a?a.parentElement?.querySelector("[data-panel-body]"):t.closest("[data-panel-body]");if(!l)return;const i=[...l.querySelectorAll(Gf)].find(c=>c!==e);if(i){i.focus();return}l.hasAttribute("tabindex")||l.setAttribute("tabindex","-1"),l.focus()}const vn=700;function Er(e){const t=e.trim().split(/\s+/).filter(Boolean);return((t.length>1?t[t.length-1]:t[0]??"").replace(/[^a-zA-Z0-9]/g,"")||e).slice(0,4).toUpperCase()}const fo={"in-transit":1/6,"awaiting-reply":1/2,due:2/3,overdue:2/3,lost:2/3};function Si(e){const t=e.reachEtaSeconds;if(e.hold&&t!==null&&t>0)return Yf(e.hold);const n=Mi(e);if(t===null||n===null)return fo[e.predictedPhase];const o=n-t,r=e.replyEtaSeconds===null?1/3:2/3;return Math.max(0,Math.min(r,o/(3*n)))}function ja(e){const t=Mi(e);return t===null?0:Math.max(0,(1-Si(e))*3*t)}function Yf(e){return Math.max(0,Math.min(1,e.outbound))/3}function Mi(e){const t=e.reachEtaSeconds,n=e.replyEtaSeconds;return t!==null&&n!==null&&n>t?n-t:n===null&&e.oneWaySeconds!=null&&e.oneWaySeconds>0?e.oneWaySeconds:null}function Ei(e){return qf(e).map(t=>({id:t.id,label:t.label||t.command,etaSeconds:t.predictedPhase==="in-transit"?t.reachEtaSeconds:t.replyEtaSeconds,phase:t.predictedPhase,progress:t.settling==="confirmed"?1:Si(t),glyph:t.glyph??Er(t.label||t.command),...t.held?{held:!0}:{},...t.settling?{settling:t.settling,settleSeconds:t.settleSeconds??0}:{},...t.direction==="telemetry"?{flow:"inbound"}:{}}))}function qf(e){return e.some(t=>t.dispatchedAt!==void 0)?e.map((t,n)=>({item:t,index:n})).sort((t,n)=>(t.item.dispatchedAt??Number.NEGATIVE_INFINITY)-(n.item.dispatchedAt??Number.NEGATIVE_INFINITY)||t.index-n.index).map(({item:t})=>t):e}function Hy({oneWaySeconds:e,canQueue:t,alwaysBadge:n=!1}){return e===null||gc(e)!=="shown"?"none":n||mc({oneWaySeconds:De("s",e)})==="live"?"badge":t?"strip":"none"}const Vf={"in-transit":"↑","awaiting-reply":"↓",due:"↓",overdue:"!",lost:"?"},Kf={"in-transit":"in transit","awaiting-reply":"awaiting reply",due:"due",overdue:"overdue",lost:"unconfirmed"};function xn(e){return e.waiting?"waiting for a path":Kf[e.phase]}function Zf(e){return e.flow==="inbound"&&e.phase==="in-transit"?"↓":Vf[e.phase]}const po=new Set(["overdue","lost"]),Qf=180,Jf=96;function Ai(e){return $e(De("s",Math.max(0,e)))}function ep(e){let t=null;for(const n of e)n.etaSeconds!==null&&(t===null||n.etaSeconds<t)&&(t=n.etaSeconds);return t}const tp=1;function Ar(e){const t=hc(),n=p.useRef(t);n.current=t;const[o,r]=p.useState(e),a=p.useRef({eta:e,ut:Co(t)}),l=p.useRef(e);return p.useEffect(()=>{const i=a.current.eta;(i===null!=(e===null)||i!==null&&e!==null&&Math.abs(e-i)>=tp)&&(a.current={eta:e,ut:Co(n.current)},l.current=e,r(e))},[e]),p.useEffect(()=>{const i=setInterval(()=>{const{eta:c,ut:d}=a.current;if(c===null)return;const u=Co(n.current);if(u===void 0)return;if(d===void 0){a.current={eta:c,ut:u};return}if(u<d){const g=l.current??c;a.current={eta:g,ut:u};return}const f=Math.max(0,c-(u-d));l.current=f,r(f)},1e3);return()=>clearInterval(i)},[]),o}function Co(e){const t=e?.utNowEstimate();return t!==void 0&&Number.isFinite(t)?t:void 0}function np({items:e,mode:t,density:n="auto",orientation:o="column","aria-label":r="In-flight commands",variant:a="inline",onDismiss:l}){const{ref:i,size:c}=ho({w:320,h:0}),d=a==="rail"||a==="expanded"?e:e.filter(f=>!f.settling);if(a==="rail")return d.length===0?null:s.jsx(op,{items:d,"aria-label":r});if(a==="expanded")return d.length===0?null:s.jsx(pp,{items:d,"aria-label":r,onDismiss:l});const u=n!=="auto"?n:c.w>=Qf?"full":c.w>=Jf?"compact":"badge";return d.length===0?null:u==="badge"?s.jsx(rp,{ref:i,items:d,mode:t,"aria-label":r}):s.jsx(Ii,{ref:i,role:"list","aria-label":r,"data-mode":t,"data-density":u,$row:o==="row",children:d.map(f=>s.jsx(ap,{item:f,$compact:u==="compact"},f.id))})}const bt=8,Ri=1/3;function op({items:e,"aria-label":t}){const n=e.filter(o=>!o.settling);return s.jsx(sp,{role:"img","aria-label":`${t}: ${n.length} in flight`,children:e.map(o=>{const r=Math.max(0,Math.min(1,o.progress??fo[o.phase]));return s.jsx(Ci,{...o.settling?{"data-role":"settling","data-settling":o.settling}:{"data-role":"glow","data-phase":o.phase,...o.held?{"data-held":""}:{}},$settling:o.settling,style:{"--dot-colour":Ti(o),"--dot-progress":r,"--settle-seconds":o.settleSeconds??0}},o.id)})})}const rp=function({ref:t,items:n,mode:o,"aria-label":r}){const a=Ar(ep(n)),l=n.some(c=>po.has(c.phase)),i=a===null?`${n.length} in flight`:`${n.length} in flight, next in ${Ai(a)}`;return s.jsx(_e,{text:n.map(c=>c.label).join(`
`),focusable:!0,children:s.jsx(Ii,{ref:t,role:"group","aria-label":`${r}: ${i}`,"data-mode":o,"data-density":"badge",$row:!1,children:s.jsxs(Li,{$phase:l?"overdue":"in-transit",children:[s.jsx(Pi,{"aria-hidden":"true",$pulse:!l,children:"↑"}),s.jsxs(Fi,{children:[n.length,a!==null&&s.jsxs(s.Fragment,{children:[" · ",s.jsx(Mr,{value:Math.max(0,a)})]})]})]})})})};function ap({item:e,$compact:t}){const n=Ar(e.etaSeconds),o=po.has(e.phase),r=n===null?`${e.label}, ${xn(e)}`:`${e.label}, ${Ai(n)}`;return s.jsxs(Li,{$phase:e.phase,role:"listitem",...t?{"aria-label":r,title:r}:{},children:[s.jsx(Pi,{"aria-hidden":"true",$pulse:!o,$inherit:o,children:Zf(e)}),!t&&s.jsx(kp,{children:e.label}),s.jsx(Fi,{children:n===null?xn(e):s.jsx(Mr,{value:Math.max(0,n)})})]})}const Vn=ir`
  from { opacity: 1; }
  to { opacity: 0; }
`,sp=k.div`
  position: relative;
  display: block;
  width: 100%;
  height: 16px;
  /* Clips the part of each dot above the strip, whatever box holds it. */
  overflow: hidden;
`,ip=14;function lp(e,t,n){const o=Math.min(ip,(n-bt)/Math.max(1,t)),r=Math.ceil(e/2)*(e%2===1?1:-1),a=n/2+r*o;return Math.max(0,Math.min(n-bt,a-bt/2))}function Sa({items:e,height:t}){return s.jsx(up,{role:"group","aria-label":"Commands on the rail",style:{height:t},children:e.map((n,o)=>{const r=Math.max(0,Math.min(1,n.progress??fo[n.phase]));return s.jsx(_e,{text:n.settling?null:`${n.label}, ${xn(n)}`,announce:!1,focusable:!n.settling,children:s.jsx(Ci,{...n.settling?{"data-role":"settling","data-settling":n.settling,"aria-hidden":!0}:{role:"img","aria-label":`${n.label}, ${xn(n)}`,"data-role":"glow","data-phase":n.phase,...n.held?{"data-held":""}:{}},"data-lane":o,$settling:n.settling,$lane:!0,style:{"--dot-colour":Ti(n),"--dot-progress":r,"--settle-seconds":n.settleSeconds??0,"--lane-top":`${lp(o,e.length,t)}px`}})},n.id)})})}function Ti(e){return e.settling==="confirmed"?"var(--color-accent-fg)":e.held||e.settling==="failed"||po.has(e.phase)?ue.warn:"var(--color-accent-fg)"}const cp=e=>e==="confirmed"?I`
        transition: left var(--settle-time) var(--ease-linear);
        animation: ${Vn} ${vn}ms var(--ease-standard) var(--settle-time) forwards;
      `:e==="failed"?I`
          animation: ${Vn} ${vn}ms var(--ease-standard) forwards;
        `:null,dp=ir`
  from { top: ${-bt*(1-Ri)}px; }
  to { top: var(--lane-top); }
`,up=k.div`
  position: relative;
  width: 100%;
  overflow: hidden;
`,Ci=k.span`
  position: absolute;
  /* The settle time arrives as a bare count of seconds. */
  --settle-time: calc(var(--settle-seconds, 0) * 1000ms);
  top: ${-bt*(1-Ri)}px;
  /* The dot's own width is kept inside the strip, so it is whole at both ends. */
  left: calc((100% - ${bt}px) * var(--dot-progress));
  width: ${bt}px;
  height: ${bt}px;
  border-radius: var(--radius-circle);
  background: var(--dot-colour);
  box-shadow:
    0 0 6px 2px color-mix(in srgb, var(--dot-colour) 60%, transparent),
    0 0 14px 4px color-mix(in srgb, var(--dot-colour) 25%, transparent);

  ${({$lane:e,$settling:t})=>e&&I`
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
    ${({$settling:e})=>cp(e)}
    ${({$lane:e,$settling:t})=>e&&!t&&I`
        animation: ${dp} var(--duration-base) var(--ease-entrance);
      `}
  }
`,hp=54,hn=5,fp=3,Rr=hp-8-hn,Kn=60,Ma={"in-transit":"var(--color-accent-fg)","awaiting-reply":"var(--color-accent-fg)",due:"var(--color-accent-fg)",overdue:ue.warn,lost:ue.warn};function pp({items:e,"aria-label":t,onDismiss:n}){const[o,r]=p.useState(null),a=Xf(o),l=a.left||a.right;return s.jsxs(mp,{"data-command-list":"",children:[s.jsx(vp,{ref:r,role:"list","aria-label":t,...l?{tabIndex:0,"data-scrolls":""}:{},children:e.map(i=>s.jsx(gp,{item:i,onDismiss:n},i.id))}),s.jsx(_a,{$position:"left",$visible:a.left}),s.jsx(_a,{$position:"right",$visible:a.right})]})}function gp({item:e,onDismiss:t}){const n=e.glyph??Er(e.label),o=e.settling==="confirmed"?Ma["awaiting-reply"]:e.held||e.settling==="failed"?ue.warn:Ma[e.phase],r=Math.max(0,Math.min(1,(e.progress??fo[e.phase])*1.5)),a=po.has(e.phase)&&!!t&&!e.settling,l=`${e.label}, ${xn(e)}`;return s.jsxs(xp,{role:"listitem","aria-label":l,...e.settling?{"data-settling":e.settling,"aria-hidden":!0}:{"data-phase":e.phase,...e.held?{"data-held":""}:{}},$settling:e.settling,style:{color:o,"--settle-seconds":e.settleSeconds??0},children:[s.jsx(_e,{text:a?`Dismiss ${e.label}`:l,announce:!1,children:s.jsxs(bp,{as:a?"button":"div",...a?{type:"button","data-dismiss":"",onClick:i=>{ji(i.currentTarget),t?.(e.id)},"aria-label":`Dismiss ${e.label}`}:{"aria-hidden":!0},children:[s.jsx("span",{className:"glyph","aria-hidden":"true",children:n}),a&&s.jsx("span",{className:"dismiss","aria-hidden":"true",children:"✕"})]})}),s.jsx(yp,{children:s.jsx("span",{className:"fill",style:{"--fill-ratio":r}})})]})}const mp=k.div.attrs({role:"group"})`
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
    ${Rr}px + ${hn}px + (var(--queue-tile-inset) * 2)
  );
  border-radius: var(--queue-panel-radius);
  background: color-mix(in srgb, var(--color-surface-raised) 68%, transparent);
  backdrop-filter: blur(6px);
  overflow: hidden;
  /* Holds the overflow glows over the row's edges. */
  position: relative;
`,vp=k.div`
  display: flex;
  flex-direction: row;
  /* Centred on the cross axis so both margins match; the main axis fills from the start, so a short queue reads as started. */
  align-items: center;
  justify-content: flex-start;
  gap: ${fp}px;
  width: 100%;
  height: 100%;
  overflow-x: auto;
  overflow-y: hidden;
  /* Native scrollbar hidden: the edge glows show scroll state. */
  scrollbar-width: none;
  &::-webkit-scrollbar {
    display: none;
  }

  ${$n}
`,xp=k.div`
  /* The settle time arrives as a bare count of seconds. */
  --settle-time: calc(var(--settle-seconds, 0) * 1000ms);
  display: flex;
  flex: 0 0 auto;
  flex-direction: row;
  min-width: 0;
  min-height: 0;

  @media (prefers-reduced-motion: no-preference) {
    ${({$settling:e})=>e==="confirmed"?I`
            animation: ${Vn} ${vn}ms var(--ease-standard)
              var(--settle-time) forwards;
            .fill {
              transition:
                height var(--settle-time) var(--ease-linear),
                width var(--settle-time) var(--ease-linear);
            }
          `:e==="failed"?I`
              animation: ${Vn} ${vn}ms var(--ease-standard) forwards;
            `:null}
  }

  @container (min-width: ${Kn}px) {
    flex-direction: column;
  }
`,bp=k.div`
  --s: ${Rr}px;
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

  @container (min-width: ${Kn}px) {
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
`,yp=k.div`
  --s: ${Rr}px;
  position: relative;
  flex: 0 0 ${hn}px;
  width: ${hn}px;
  height: var(--s);
  overflow: hidden;
  background: var(--color-surface-panel);
  border: var(--border-width-hairline) solid currentColor;
  border-radius: 0 var(--radius-regular) var(--radius-regular) 0;

  @container (min-width: ${Kn}px) {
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
  @container (min-width: ${Kn}px) {
    .fill {
      top: 0;
      bottom: 0;
      left: 0;
      right: auto;
      width: calc(var(--fill-ratio, 0) * 100%);
      height: auto;
    }
  }
`,Ii=k.div`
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
`,wp={"in-transit":I`
    color: var(--color-text-primary);
  `,"awaiting-reply":I`
    color: var(--color-text-muted);
  `,due:I`
    color: var(--color-text-muted);
  `,overdue:I`
    color: ${Oe.warn};
  `,lost:I`
    color: ${Oe.warn};
  `},Li=k.div`
  display: flex;
  align-items: baseline;
  gap: var(--gap-command-row);

  ${({$phase:e})=>wp[e]}
`,Pi=k.span`
  flex: 0 0 auto;
  color: ${({$inherit:e})=>e?"inherit":"var(--color-accent-fg)"};

  ${({$pulse:e})=>e&&I`
      @media (prefers-reduced-motion: no-preference) {
        animation: in-flight-list-pulse 1.6s var(--ease-emphasis) infinite;
      }
    `}

  @keyframes in-flight-list-pulse {
    50% {
      opacity: 0.35;
    }
  }
`,kp=k.span`
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,Fi=k.span`
  flex: 0 0 auto;
`,$p="Awaiting first signal";function Wy({expectedIn:e}){const t=e??0,n=Number.isFinite(t)&&t>0;return s.jsxs(s.Fragment,{children:[$p,n&&Cs()&&s.jsx(_p,{total:t})]})}function _p({total:e}){return s.jsx(jp,{seconds:Ar(e)??0})}function jp({seconds:e}){return e>0?s.jsxs(s.Fragment,{children:[" ",s.jsx(Zc,{level:"muted",children:s.jsx(Mr,{value:Math.ceil(e)})})]}):null}const Tr=e=>I`
  --fit-box: ${e};
`,Sp=e=>I`
  --fit-mask: ${e};
`;function Oi(e){return e==="go"||e==="info"?"caution":e}function Zn({tone:e,size:t="md",live:n=!1,report:o,held:r,children:a,...l}){const i=jr(r),c=i===void 0?e:Oi(e),d=c===void 0||c==="neutral"?void 0:c,u=o?.label??(typeof a=="string"?a:"");cr(o?{id:o.id,severity:d??"go",label:u}:null);const f=n?{role:"status","aria-live":"polite"}:{},g=i===void 0?null:Gt(i),m=Reflect.get(l,"data-tooltip")!==void 0,{anchor:v,tip:x}=_n(m?null:g);return s.jsxs(s.Fragment,{children:[s.jsxs(Rp,{$severity:d,$size:t,...f,...v,...l,children:[a,g!==null&&s.jsxs(s.Fragment,{children:[s.jsx(Tp,{"aria-hidden":"true","data-held-mark":""}),s.jsxs(lt,{"data-unit-currency":"",children:[", ",g]})]})]}),x]})}const Mp=I`
  background: var(--color-surface-raised);
  border-color: var(--color-border-subtle);
  color: var(--color-text-muted);
`,Ep={go:I`
    background: transparent;
    border-color: ${ue.go};
    color: ${Oe.go};
  `,info:I`
    background: transparent;
    border-color: ${ue.info};
    color: ${Oe.info};
    box-shadow: 0 0 4px 0 color-mix(in srgb, ${ue.info} 40%, transparent);
  `,caution:I`
    background: transparent;
    border-color: ${ue.caution};
    color: ${Oe.caution};
    box-shadow: 0 0 5px 0 color-mix(in srgb, ${ue.caution} 45%, transparent);
  `,warn:I`
    background: transparent;
    border-color: ${ue.warn};
    color: ${Oe.warn};
    box-shadow: 0 0 6px 1px color-mix(in srgb, ${ue.warn} 55%, transparent);
  `,nogo:I`
    background: transparent;
    border-color: ${ue.nogo};
    color: ${Oe.nogo};
    box-shadow: 0 0 8px 2px color-mix(in srgb, ${ue.nogo} 65%, transparent);
  `,offline:I`
    background: transparent;
    border-color: ${ue.offline};
    color: ${Oe.offline};
  `},Ap={sm:I`
    font-size: var(--font-size-caption);
    padding: var(--inset-chip);
  `,md:I`
    font-size: var(--font-size-compact);
    padding: var(--inset-chip-roomy);
  `},Rp=k.span`
  display: inline-block;
  position: relative;
  /* Sized by its own text, never stretched to a taller flex sibling. */
  align-self: center;
  ${Tr("badge")}
  border: var(--border-width-hairline) solid;
  font-weight: var(--font-weight-semibold);
  letter-spacing: calc(0.08em * var(--tracking-scale));
  text-transform: uppercase;
  white-space: nowrap;

  border-radius: var(--radius-pill);

  ${({$size:e})=>Ap[e]}
  ${({$severity:e})=>e===void 0?Mp:Ep[e]}
`,Tp=k.span`
  position: absolute;
  top: 0;
  right: 0;
  width: ${he.held.domSize};
  height: ${he.held.domSize};
  transform: translate(45%, -45%);
  background: ${he.held.color};
  box-shadow: 0 0 0 1px var(--color-surface-panel);
  pointer-events: none;
`,Cp={},Ip={byKey:new Map,unaddressed:void 0,separate:!1};function Ea(e,t){return e===void 0||t===void 0?e===t:e.format===t.format&&e.as===t.as&&e.decimals===t.decimals}function Lp(e,t){if(e.separate!==t.separate||!Ea(e.unaddressed,t.unaddressed)||e.byKey.size!==t.byKey.size)return!1;for(const[n,o]of e.byKey)if(!Ea(o,t.byKey.get(n)))return!1;return!0}function Pp(e,t,n,o){const r=new Map;e!==void 0&&r.set(dr(e),n);for(const[a,l]of Object.entries(t??{}))l!==void 0&&r.set($c(a),l);return{byKey:r,unaddressed:e===void 0&&t===void 0?n:void 0,separate:o}}function Fp(e,t){return e===void 0||t===void 0?e===t:e.format===t.format&&e.as===t.as&&e.decimals===t.decimals&&e.durationUnits===t.durationUnits}function Op(e,t){return e!==void 0&&e.reading===t.reading&&e.unit===t.unit&&e.position?.base===t.position?.base&&e.position?.rung===t.position?.rung}function Np(){const e=new Set,t=new Set;return{family:e,subscribe(n){return t.add(n),()=>{t.delete(n)}},sweep(n){const o=[...e].sort((a,l)=>a.depth-l.depth);let r=!1;for(const a of o)a.resettle(n)&&(r=!0);if(r)for(const a of t)a()}}}function Dp(e){const t=new Map,n=new Map,o=new Set,r=e?.root??Np();let a=Ip;const l=c=>{let d;for(const u of c){const f=u.position;f!==void 0&&(d===void 0||f.base>d.base)&&(d=f)}return d?.rung},i={root:r,depth:e===void 0?0:e.depth+1,hold(c,d,u){const f=t.get(c);if(u===void 0)f!==void 0&&(f.delete(d),f.size===0&&t.delete(c));else{if(Op(f?.get(d),u))return;f===void 0?t.set(c,new Map([[d,u]])):f.set(d,u)}e===void 0?r.sweep(c):e.hold(c,d,u)},settled:c=>n.get(c),readsAsOneFigure:c=>o.has(c),setPolicy(c){if(!Lp(a,c)){a=c;for(const d of t.keys())r.sweep(d)}},resettle(c){const d=[...t.get(c)?.values()??[]],u=e?.settled(c),f=a.byKey.get(c)??a.unaddressed??Cp,g=f.format??u?.format??l(d),m=f.as??u?.as,v=a.separate?jc(d,{format:g,as:m}):void 0,x=f.decimals??(a.separate?v:u?.decimals),b=f.decimals!==void 0?void 0:a.separate?v===void 0?void 0:_c(v):u?.durationUnits,E=g===void 0&&m===void 0&&x===void 0&&b===void 0?void 0:{...g!==void 0&&{format:g},...m!==void 0&&{as:m},...x!==void 0&&{decimals:x},...b!==void 0&&{durationUnits:b}},$=a.separate&&Fs(d,{format:g,as:m,decimals:x,durationUnits:b}),S=$!==o.has(c);return $?o.add(c):o.delete(c),Fp(n.get(c),E)?S:(E===void 0?n.delete(c):n.set(c,E),!0)},attach(){r.family.add(i);for(const c of t.keys())r.sweep(c)},detach(){r.family.delete(i)}};return r.family.add(i),i}const Cr={root:{family:new Set,subscribe:()=>()=>{},sweep:()=>{}},depth:0,hold:()=>{},settled:()=>{},readsAsOneFigure:()=>!1,setPolicy:()=>{},resettle:()=>!1,attach:()=>{},detach:()=>{}},bn=p.createContext(Cr);function zp(){return p.useContext(bn)!==Cr}function Uy({children:e,of:t,pins:n,format:o,as:r,decimals:a,separate:l=!1}){const i=p.useContext(bn),[c]=p.useState(()=>Dp(i===Cr?void 0:i));return p.useLayoutEffect(()=>(c.attach(),()=>c.detach()),[c]),p.useLayoutEffect(()=>{c.setPolicy(Pp(t,n,{format:o,as:r,decimals:a},l))},[c,t,n,o,r,a,l]),s.jsx(bn.Provider,{value:c,children:e})}function Bp(e,t={}){const n=p.useContext(bn),o=p.useId(),r=Ls(e),a=e?.unit,i=t.format!==void 0||t.as!==void 0||t.scale!==void 0&&t.scale!=="auto"||r===null?void 0:dr(a),c=i===void 0||r===null||a===void 0||wc(a)===void 0?void 0:kc(r,a),d=c?.base,u=c?.rung;return p.useLayoutEffect(()=>{if(!(i===void 0||r===null||a===void 0))return n.hold(i,o,{reading:r,unit:a,...d!==void 0&&u!==void 0&&{position:{base:d,rung:u}}}),()=>n.hold(i,o,void 0)},[n,o,i,r,a,d,u]),p.useSyncExternalStore(n.root.subscribe,()=>i===void 0?void 0:n.settled(i),()=>{})}function Xy(e,t={}){const n=p.useContext(bn),r=t.format!==void 0||t.as!==void 0||t.scale!==void 0&&t.scale!=="auto"||Ls(e)===null||e===null||e===void 0?void 0:dr(e.unit);return p.useSyncExternalStore(n.root.subscribe,()=>r===void 0?!1:n.readsAsOneFigure(r),()=>!1)}const Hp=Tc,Wp={sci:rf,rep:of},Ni=k.span`
  /* Relative to the parent's font size with a floor; attached symbols keep full size, and icons take 0.9em so a thin stroke stays legible. */
  font-size: ${({$attached:e,$icon:t})=>e?"1em":t?"0.9em":"max(0.72em, 10px)"};
  /* No margin: the number-unit gap is a thin space character in the markup, so it survives copying. */
  /* "m/s" and "kg/m³" must never wrap mid-symbol. */
  white-space: nowrap;
  /* A unit must survive an uppercasing parent: m and M are metre and mega. */
  text-transform: none;
  /* A glyph centres on the digits beside it rather than sitting on their baseline; the offset is in em so it holds at every size. */
  ${({$icon:e})=>e?"display: inline-flex; align-items: center; vertical-align: -0.12em;":""}
`,Up=k.span`
  white-space: nowrap;
  ${({$mark:e,$elsewhere:t})=>e!==null?I`
          position: relative;
          ${hi(e,t)}
        `:""}
`,Xp=k.span`
  color: var(--color-text-muted);
  white-space: nowrap;
`,Gp=k(lt)`
  user-select: none;
`,Di=k(lt)`
  user-select: none;
`,Yp=" ";function qp(e,t,n,o){if(t===void 0)return null;const r=g=>lr(g.magnitude,g.unit,{...n,format:o}).value,a=(g,m)=>r(m.minus(g)),l=Fs([t.lo,t.hi],{...n,format:o});if(!_i(e,[t.lo,t.hi],Sr(r)))return null;const i=a(t.lo,t.value),c=a(t.value,t.hi),d=g=>/^[-+\u2212]?[0.,\s]*$/.test(g);if(!l&&d(i)&&d(c))return null;const u=r(t.value)===r(e),f={...n,format:o};return{oneFigure:l,plusMinus:!l&&u&&i===c?c:null,lo:r(t.lo),hi:r(t.hi),loSaid:da(t.lo,f),hiSaid:da(t.hi,f),kind:t.kind}}function Vp(e,t){const n=t===null?null:`with bands at ${t.loSaid} and ${t.hiSaid}`;return e===null?n:n===null?e:`${e}, ${n}`}function Io({token:e,className:t,spaced:n}){const o=Mc(e,Ec(e));if(o==="")return null;const r=Ac(o),a=Rc(o),l=Wp[a?.head??o],i=Hp.has(o),c=r!==void 0;return s.jsxs(s.Fragment,{children:[n&&!i?Yp:null,s.jsx(_e,{text:r,announce:!1,children:s.jsxs(Ni,{$attached:i,$icon:l!==void 0,className:t,"data-unit":e,children:[l?s.jsxs(s.Fragment,{children:[s.jsx(l,{size:"1em"}),a&&s.jsxs("span",{"aria-hidden":"true",children:["/",a.rest]})]}):c?s.jsx("span",{"aria-hidden":"true",children:o}):o,c&&s.jsxs(Di,{"data-unit-word":"",children:[" ",r]})]})})]})}function Aa({value:e,children:t,className:n,hideUnitInGroup:o,reckoned:r,marked:a,elsewhere:l,...i}){const c=uo(e,{drawsReckoning:r}),d=a!=null&&!c.held&&c.shown!=null?{...c,held:!0,mark:a.kind,caption:a.caption}:c,{shown:u,held:f,mark:g,band:m}=d,v=l!=null&&l!==""&&u!=null,x=g??(v?"current":null),b=v?[d.caption,l].filter(Boolean).join("; "):d.caption,E=Bp(u,i),$=zp(),S=o===!0&&$,M=E===void 0?i:{...E,...i},R=lr(u?.magnitude,u?.unit,M),A=u==null||m===null||!f?null:qp(u,uc(m,u.unit),M,R.rung),O=u==null?void 0:Sc(u),y=Vp(b,A),{anchor:z,tip:G}=_n(O===void 0?y:y===null?O:`${O}, ${y}`);if(e!==void 0||t===void 0){const N=s.jsxs(s.Fragment,{children:[R.value,!S&&s.jsx(Io,{token:R.symbol,spaced:!0})]});return s.jsxs(Up,{className:n,$mark:x,$elsewhere:v,...wi(d),...z,children:[O===void 0?N:s.jsx($i,{words:`${ki(R.value)}${O}`,children:N}),A!==null&&s.jsxs(Xp,{"data-unit-band":"",children:[A.oneFigure?s.jsxs(s.Fragment,{children:[" (",s.jsx("span",{"aria-hidden":"true",children:"~"}),s.jsx(Di,{"data-unit-word":"",children:"approximately "}),A.lo]}):A.plusMinus===null?` (${A.lo} to ${A.hi}`:` ± ${A.plusMinus}`,!S&&s.jsx(Io,{token:R.symbol,spaced:!0}),A.plusMinus===null?")":null]}),x!==null&&s.jsx(fi,{kind:x,elsewhere:v}),b!==null&&s.jsxs(Gp,{"data-unit-currency":"",children:[", ",b]}),G]})}return typeof t!="string"?s.jsx(Ni,{$attached:!1,$icon:!1,className:n,children:t}):s.jsx(Io,{token:t,className:n,spaced:!1})}const Kp={between:"space-between",start:"flex-start",center:"center",end:"flex-end"},Zp={center:"center",start:"flex-start",baseline:"baseline"},Qp=p.forwardRef(function({justify:t="between",align:n="center",gap:o,wrap:r=!1,children:a,...l},i){return s.jsx(Jp,{ref:i,$justify:t,$align:n,$gap:o,$wrap:r,...l,children:a})}),Jp=k.div`
  display: flex;
  align-items: ${({$align:e})=>Zp[e]};
  justify-content: ${({$justify:e})=>Kp[e]};
  gap: ${({$gap:e})=>e?Bt[e]:"var(--gap-related)"};
  ${({$wrap:e})=>e?"flex-wrap: wrap;":""}
  min-width: 0;
`;function Qn(e){const t=jr(e.held);return t===void 0?{label:e.label,tone:e.tone,title:e.title}:{label:e.label,tone:Oi(e.tone),title:e.title??`${e.label}: ${Gt(t)}`,held:t}}const eg=.72,tg=.76;function Zo({size:e,kind:t="held",figureSize:n}){return s.jsx("tspan",{dy:n===void 0?-e*.55:-(n*eg-e*tg),fontSize:e,fill:he[t].color,"data-held-mark":"","data-reckoning-mark":t,children:he[t].glyph})}function Gy({end:e,x1:t,y1:n,x2:o,y2:r}){return s.jsx("line",{"data-bound":e,x1:t,y1:n,x2:o,y2:r,stroke:"var(--color-text-primary)",strokeWidth:2,opacity:.62,pointerEvents:"none"})}function zi(e,t){return t===null?e:`${e}, ${t}`}function ng(e){return e===null?{}:{"data-currency-in-name":""}}function Yy({x:e,y:t,size:n,children:o}){return s.jsx("text",{x:e,y:t,textAnchor:"middle",fontSize:n,fill:"var(--color-text-muted)",children:o})}function Ra(e,t){return t?.state!=="held"?e:{...t,value:e}}function xt(e){return e.kind==="continuous"?"ribbon":"dot"}function og(e){return e.delivery==="acked"}function rg(e){return e.direction==="command"?"outbound":"inbound"}function Bi(e){return e.direction==="command"?"--color-accent-fg":"--color-info-mark"}function go(e){return`${e.direction}/${e.kind}/${e.delivery}`}const ag={"command/event/acked":"in-flight-row","command/discrete/acked":"in-flight-row","command/continuous/acked":"continuous-strip","telemetry/continuous/fire-and-forget":"continuous-strip","telemetry/event/fire-and-forget":"in-flight-row","telemetry/discrete/fire-and-forget":"in-flight-row"};function Ir(e){return ag[go(e)]??null}const Ta=new Set;function Hi(e,t){const n=go(e);if(Ta.has(n))return;Ta.add(n);const o=`Delay rail entry "${t}" is tagged ${n}, and no renderer draws that combination, so it will not appear on the rail. Declare a renderer for it in ui-kit's railTags.ts, or correct the entry's tags.`;Cs()?cc.error(o):console.error(o)}const Wi=16,Wt=Wi/2,Qo=5.5,sg=2,ig=e=>Number.isFinite(e)?e<0?0:e>1?1:e:0;function Lr(e,t,n){return t>0?Math.min(e.length-1,t)/t*n:0}function lg(e,t,n){const o=Math.min(e.length,t);return Math.min(Math.max(1,Math.ceil(n/sg)),Math.max(2,Math.round(o)))}function cg(e,t,n){if(e.length===0)return"";const o=Lr(e,t,n);if(!(o>0))return`M0.00,${Wt.toFixed(2)}`;const r=lg(e,t,o),a=o/n*(t/r),l=e.length-1,i=[];for(let c=0;c<=r;c++){const d=Math.min(c/r*o,o),u=Math.max(0,Math.round((c-.5)*a)),f=Math.min(l,Math.round((c+.5)*a));let g=0;for(let v=u;v<=Math.max(u,f);v++)g=Math.max(g,ig(e[l-Math.min(v,l)]));const m=(c%2===0?-1:1)*g*Qo;i.push(`${d.toFixed(2)},${(Wt+m).toFixed(2)}`)}return`M${i.join(" L")}`}const dg=.25;function ug(e,t,n){const o=Lr(e,t,n);if(!(o>0))return"";const r=e.length-1,a=Math.max(1,Math.min(Math.round(Math.min(e.length,t)),Math.ceil(o/dg))),l=o/n*(t/a),i=[],c=[];for(let d=0;d<a;d++){const u=Math.max(0,Math.round(d*l)),f=Math.min(r,Math.max(u,Math.round((d+1)*l)-1));let g=0,m=0;for(let $=u;$<=f;$++){const S=e[r-$];S&&(Number.isFinite(S.lo)&&(g=Math.min(g,Math.max(-1,S.lo))),Number.isFinite(S.hi)&&(m=Math.max(m,Math.min(1,S.hi))))}const v=d/a*o,x=(d+1)/a*o,b=(Wt-m*Qo).toFixed(2),E=(Wt-g*Qo).toFixed(2);i.push(`${v.toFixed(2)},${b}`,`${x.toFixed(2)},${b}`),c.unshift(`${x.toFixed(2)},${E}`,`${v.toFixed(2)},${E}`)}return`M${i.join(" L")} L${c.join(" L")} Z`}const Pr=.05;function yn(e){return typeof e=="number"&&Number.isFinite(e)&&e>0}const Ca=.02,Ia=1.5,hg=.25,Jn=["--color-data-1","--color-data-2","--color-data-3","--color-data-4"],mo=100,cn=30,fg=1.5,Le=2,pg=4,it=cn-Le-pg,Qe=(e,t,n)=>n+(t<=0?0:Math.min(1,e/t))*(mo-n*2),nn=e=>Le+(1-Math.max(0,Math.min(1,e)))*it,Ui=e=>e==="inline"?fg:0;function qy(e="inline"){const t=Ui(e);return(mo-t*2)/3}function Xi({tags:e,who:t}){return Hi(e,t),s.jsx("g",{"data-rail-unrepresented":go(e),"data-rail-entry":t})}function St(e){return e.map((t,n)=>`${n===0?"M":"L"}${t.x.toFixed(2)},${t.y.toFixed(2)}`).join(" ")}function La(e,t){if(e.length===0||e[0].age>=t)return e;const n=e.findIndex(c=>c.age>=t);if(n===-1)return[];const o=e[n-1],r=e[n],a=r.age-o.age||1,l=(t-o.age)/a,i=o.value+l*(r.value-o.value);return[{age:t,value:i},...e.slice(n)]}function Pa(e,t){if(e.length===0||e[e.length-1].age<=t)return e;const o=e.findIndex(d=>d.age>t),r=e.slice(0,o),a=e[o],l=r[r.length-1];if(!l)return[{age:t,value:a.value}];const i=a.age-l.age||1,c=(t-l.age)/i;return[...r,{age:t,value:l.value+c*(a.value-l.value)}]}const gg=.25;function fn(e,t){if(e.length===0)return null;const n=e[0],o=e[e.length-1];if(t<=n.age)return n.value;if(t>o.age)return null;if(t===o.age)return o.value;for(let r=1;r<e.length;r++){const a=e[r];if(t<=a.age){const l=e[r-1],i=(t-l.age)/(a.age-l.age||1);return l.value+i*(a.value-l.value)}}return o.value}function mg(e,t,n){const o=t.length>0&&t[t.length-1].age>=n-hg,r=e.map(i=>{if(fn(t,i.age)===null)return!1;let c=Number.POSITIVE_INFINITY,d=Number.NEGATIVE_INFINITY;const u=v=>{v!==null&&(c=Math.min(c,v),d=Math.max(d,v))},f=i.age-Ia,g=i.age+Ia;let m=fn(t,g);if(m===null){if(!o)return!1;m=t[t.length-1].value}u(fn(t,f)),u(m);for(const v of t)v.age>f&&v.age<g&&u(v.value);return i.value<c-Ca||i.value>d+Ca}),a=[];let l=0;for(let i=1;i<=r.length;i++)i<r.length&&r[i]===r[l]||(a.push({from:l,to:Math.min(i,r.length-1),off:r[l]}),l=i);return a}function vg({stream:e,span:t,index:n,padX:o,oneT:r,twoT:a}){const i=`var(${Jn[n%Jn.length]})`,c=p.useId(),d=`cds-ramp-${c}-${n}`,u=`cds-fill-${c}-${n}`,f=`cds-tail-${c}-${n}`,g=Ir(e.tags);if(g!=="continuous-strip")return g===null?s.jsx(Xi,{tags:e.tags,who:e.id}):null;const m=og(e.tags),v=m?e.inTransit:Pa(e.inTransit,r),x=v.map(T=>({x:Qe(T.age,t,o),y:nn(T.value)}));if(x.length===0)return null;const E=(m?[]:Pa(La(e.inTransit,r),r*(1+gg))).map(T=>({x:Qe(T.age,t,o),y:nn(T.value)})),$=E.length>1&&E[E.length-1].x>E[0].x,S=`${St(x)} L${x[x.length-1].x.toFixed(2)},${(Le+it).toFixed(2)} L${x[0].x.toFixed(2)},${(Le+it).toFixed(2)} Z`,M=m?La(e.echo,a):[],R=M.map(T=>({x:Qe(T.age,t,o),y:nn(T.value)})),A=M.map(T=>({x:Qe(T.age,t,o),y:nn(fn(e.inTransit,T.age)??T.value)})),O=mg(M,e.inTransit,t),y=v[v.length-1].age,z=fn(M,y),G=M.filter(T=>T.age>y),N=(z===null||G.length===0?G:[{age:y,value:z},...G]).map(T=>({x:Qe(T.age,t,o),y:nn(T.value)})),L=N.length>1?`${St(N)} L${N[N.length-1].x.toFixed(2)},${(Le+it).toFixed(2)} L${N[0].x.toFixed(2)},${(Le+it).toFixed(2)} Z`:null;return s.jsxs("g",{"data-stream-group":e.id,"data-return-leg":m,children:[s.jsxs("defs",{children:[s.jsxs("linearGradient",{id:d,gradientUnits:"userSpaceOnUse",x1:x[0].x,y1:"0",x2:Math.max(x[x.length-1].x,x[0].x+1),y2:"0",children:[s.jsx("stop",{offset:"0",stopColor:i,stopOpacity:"0.10"}),s.jsx("stop",{offset:"1",stopColor:i,stopOpacity:"0.40"})]}),s.jsxs("linearGradient",{id:u,x1:"0",y1:"0",x2:"0",y2:"1",children:[s.jsx("stop",{offset:"0",stopColor:i,stopOpacity:"0.22"}),s.jsx("stop",{offset:"1",stopColor:i,stopOpacity:"0"})]}),$&&s.jsxs("linearGradient",{id:f,gradientUnits:"userSpaceOnUse",x1:E[0].x,y1:"0",x2:E[E.length-1].x,y2:"0",children:[s.jsx("stop",{offset:"0",stopColor:i,stopOpacity:"0.40"}),s.jsx("stop",{offset:"1",stopColor:i,stopOpacity:"0"})]})]}),s.jsx("path",{"data-role":"area",d:S,fill:`url(#${u})`,stroke:"none"}),L&&s.jsx("path",{"data-role":"echo-area",d:L,fill:`url(#${u})`,stroke:"none"}),s.jsx("path",{"data-role":"commanded","data-stream":e.id,d:St(x),fill:"none",stroke:`url(#${d})`,strokeWidth:"0.8",strokeLinejoin:"round",strokeLinecap:"round"}),$&&s.jsx("path",{"data-role":"commanded-tail","data-stream":e.id,d:St(E),fill:"none",stroke:`url(#${f})`,strokeWidth:"0.8",strokeLinejoin:"round",strokeLinecap:"round"}),O.map(T=>T.off?s.jsxs(p.Fragment,{children:[s.jsx("path",{"data-role":"deviation-actual","data-stream":e.id,"data-deviation":"true",d:St(R.slice(T.from,T.to+1)),fill:"none",stroke:"var(--color-warn-mark)",strokeWidth:"1",strokeLinecap:"round"}),s.jsx("path",{"data-role":"deviation-expected","data-stream":e.id,d:St(A.slice(T.from,T.to+1)),fill:"none",stroke:i,strokeWidth:"0.8",strokeDasharray:"2 1.5"})]},T.from):T.to>T.from&&s.jsx("path",{"data-role":"echo","data-stream":e.id,d:St(R.slice(T.from,T.to+1)),fill:"none",stroke:i,strokeWidth:"0.8",strokeLinecap:"round"},T.from))]})}function xg({ribbon:e,padX:t}){const n=`cds-ribbon-fade-${p.useId()}`,o=e.tags,r=Ir(o);if(r!=="continuous-strip")return r===null?s.jsx(Xi,{tags:o,who:e.id}):null;const a=(mo-t*2)/3,l=e.wave,i=l??e.amplitudes,c=e.spanSamples??i.length,d=l!==void 0?ug(l,c,a):"",u=l!==void 0?d:cg(e.amplitudes,c,a);if(u===""&&!(l!==void 0&&l.length>0))return null;const f=Math.max(Lr(l??e.amplitudes,c,a),1),g=`var(${Bi(o)})`,m=rg(o)==="outbound",v=m?0:2*a;return s.jsxs("g",{"data-ribbon-group":e.id,"data-ribbon-zone":v===0?"outgoing":"confirmed",transform:`translate(${t+v} ${Le}) scale(1 ${it/Wi})`,children:[s.jsx("defs",{children:s.jsxs("linearGradient",{id:n,gradientUnits:"userSpaceOnUse",x1:m?0:f,y1:"0",x2:m?f:0,y2:"0",children:[s.jsx("stop",{offset:"0",stopColor:g,stopOpacity:"0.9"}),s.jsx("stop",{offset:"1",stopColor:g,stopOpacity:"0.1"})]})}),l!==void 0?s.jsxs(s.Fragment,{children:[s.jsx("line",{"data-role":"ribbon-axis",x1:"0",x2:f,y1:Wt,y2:Wt,stroke:`url(#${n})`,strokeWidth:"1",vectorEffect:"non-scaling-stroke"}),d!==""&&s.jsx("path",{"data-role":"ribbon","data-ribbon":e.id,d,fill:`url(#${n})`,stroke:"none"})]}):s.jsx("path",{"data-role":"ribbon","data-ribbon":e.id,d:u,fill:"none",stroke:`url(#${n})`,strokeWidth:"1",strokeLinecap:"round",strokeLinejoin:"round",vectorEffect:"non-scaling-stroke"})]})}function bg({streams:e,ribbons:t=[],"aria-label":n="Controls in flight",variant:o="inline",delayReading:r}){const a=[...e,...t].find(i=>i.oneWaySeconds!==null),l=a?.oneWaySeconds??null;return!a||!yn(l)?null:s.jsx(Gi,{oneWay:l,streams:e,ribbons:t,ariaLabel:n,variant:o,delayReading:r})}function Gi({oneWay:e,streams:t=[],ribbons:n=[],ariaLabel:o="Controls in flight",variant:r,delayReading:a}){const l=`cds-divfade-${p.useId()}`,i=a?.state==="held",c=i?uo(a??null).caption:null,{anchor:d,tip:u}=_n(c),f=e>=Pr;if(!f&&n.length===0)return null;const g=3*e,m=e,v=2*e,x=Ui(r),b=Qe(m,g,x),E=Qe(v,g,x),$=t.every(S=>S.inTransit.length===0&&S.echo.length===0)&&n.every(S=>S.amplitudes.length===0);return s.jsxs(yg,{"data-oneway":e,"data-variant":r,$variant:r,...d,children:[s.jsxs(wg,{$variant:r,$quiet:$,role:"img","aria-label":zi(o,c),...ng(c),viewBox:`0 0 ${mo} ${cn}`,preserveAspectRatio:"none",children:[s.jsx("defs",{children:s.jsxs("linearGradient",{id:l,gradientUnits:"userSpaceOnUse",x1:"0",y1:Le,x2:"0",y2:Le+it,children:[s.jsx("stop",{offset:"0",stopColor:"var(--color-border-subtle)",stopOpacity:"0.9"}),s.jsx("stop",{offset:"1",stopColor:"var(--color-border-subtle)",stopOpacity:"0"})]})}),(f?t:[]).map((S,M)=>s.jsx(vg,{stream:S,span:g,index:M,padX:x,oneT:m,twoT:v},S.id)),n.map(S=>s.jsx(xg,{ribbon:S,padX:x},S.id)),s.jsx("line",{"data-divider":"t",x1:b,x2:b,y1:Le,y2:Le+it,stroke:`url(#${l})`,strokeWidth:"0.4"}),s.jsx("line",{"data-divider":"2t",x1:E,x2:E,y1:Le,y2:Le+it,stroke:`url(#${l})`,strokeWidth:"0.4"}),r==="inline"&&s.jsxs("g",{"data-role":"hover-labels",children:[s.jsxs("text",{x:b,y:Le-.4,textAnchor:"middle",fontSize:"2",children:[$e(De("s",e),{decimals:1}),i&&s.jsx(Zo,{size:1.2})]}),s.jsxs("text",{x:E,y:Le-.4,textAnchor:"middle",fontSize:"2",children:[$e(De("s",2*e),{decimals:1}),i&&s.jsx(Zo,{size:1.2})]}),s.jsx("text",{x:Qe(e/2,g,x),y:cn-.6,textAnchor:"middle",fontSize:"2",children:"outgoing"}),s.jsx("text",{x:Qe(1.5*e,g,x),y:cn-.6,textAnchor:"middle",fontSize:"2",children:"echo"}),s.jsx("text",{x:Qe(2.5*e,g,x),y:cn-.6,textAnchor:"middle",fontSize:"2",children:"confirmed"})]})]}),r==="expanded"&&s.jsxs(s.Fragment,{children:[s.jsxs(kg,{"aria-hidden":"true",children:[s.jsxs("span",{children:["outgoing ",s.jsx("b",{children:"0"})]}),s.jsxs("span",{children:["echo"," ",s.jsx("b",{children:s.jsx(Aa,{value:Ra(De("s",e),a),decimals:1})})]}),s.jsxs("span",{children:["confirmed"," ",s.jsx("b",{children:s.jsx(Aa,{value:Ra(De("s",2*e),a),decimals:1})})]})]}),s.jsxs($g,{"aria-hidden":"true",children:[(f?t:[]).map((S,M)=>s.jsxs("span",{children:[s.jsx("i",{style:{background:`var(${Jn[M%Jn.length]})`}}),S.label]},S.id)),n.map(S=>s.jsxs("span",{"data-role":"legend-ribbon",children:[s.jsx("i",{style:{background:`var(${Bi(S.tags)})`}}),S.label]},S.id)),f&&t.length>0&&s.jsxs("span",{"data-role":"legend-deviation",children:[s.jsx("i",{style:{background:"var(--color-warn-mark)"}}),"off-command"]})]})]}),u]})}const yg=k.div`
  flex: 0 0 auto;
  width: 100%;
  ${({$variant:e})=>e==="expanded"&&"display: flex; flex-direction: column; gap: var(--gap-delay-stream);"}
`,wg=k.svg`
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
`,kg=k.div`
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
`,$g=k.div`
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
`;function Fa({handle:e,handles:t,"aria-label":n,mode:o,density:r,orientation:a,variant:l="inline"}){const i=t??(e?[e]:[]),c=i.length===1?i[0]:null,d=c?Ir(c.tags):null;if(c&&d===null)return s.jsx(_g,{tags:c.tags,who:c["aria-label"]});if(c&&d!=="in-flight-row"){const m=c,v=m.effectiveDelaySeconds;return yn(v)?s.jsx(bg,{streams:m.streams??[],ribbons:m.ribbons??[],delayReading:m.delayReading,"aria-label":n??m["aria-label"],variant:l}):null}const u=Ei(i.flatMap(m=>m.inFlight)),g=i.some(m=>m.dismiss)?m=>i.find(v=>v.inFlight.some(x=>x.id===m))?.dismiss?.(m):void 0;return s.jsx(np,{items:u,"aria-label":n,mode:o,density:r,orientation:a,variant:l,onDismiss:g})}function _g({tags:e,who:t}){return Hi(e,t??"unnamed handle"),s.jsx("span",{hidden:!0,"data-rail-unrepresented":go(e)})}function Jo(e){const n=At(e)||e.command||"The command",o=e.code===void 0?void 0:Is(e.code);return o?.kind==="fault"?`${n}: failed, ${o.sentence}.`:`${n}: failed, with no verdict from the game.`}function er(e){return`${At(e)||e.command||"The command"}: never sent. Safe to re-send.`}function Yi(e){return`${At(e)||e.command||"The command"}: ${e.warning}`}const jg={refused:"Refused commands",lost:"Commands with no reply",undelivered:"Commands that were never sent",found:"Unconfirmed commands that answered",failed:"Commands that failed",warned:"Commands likely to be lost"},Sg={refused:"refusal",lost:"unconfirmed command",undelivered:"unsent command",found:"found command",failed:"failed command",warned:"warned command"};function Mg(e,t){return e.kind==="refused"?Et(e.entries[t]):e.kind==="found"?fr(e.entries[t]):e.kind==="failed"?Jo(e.entries[t]):e.kind==="warned"?Yi(e.entries[t]):e.kind==="undelivered"?er(e.entries[t]):pr(e.entries[t])}function Eg(e){return e.entries.map((t,n)=>{const o=At(t);return{id:t.id,subject:o||t.command||"",sentence:Mg(e,n),dismissLabel:`Dismiss ${o||Sg[e.kind]}`,tags:t.tags}})}function Pt(e){const{kind:t,onDismiss:n,live:o=!0}=e,r=e["aria-label"]??jg[t],a=t==="found"?"info":"warn";if(!o&&e.entries.length===0)return null;const l=Eg(e).map(i=>s.jsxs(Tg,{role:o?void 0:"listitem",$tone:a,children:[xt(i.tags)==="ribbon"?s.jsx(Ig,{$tone:a,children:i.subject}):s.jsx(Cg,{"aria-hidden":"true",$tone:a,children:Er(i.subject)}),s.jsx(Lg,{children:i.sentence}),n&&s.jsx(kr,{type:"button","data-dismiss":"",onClick:c=>{ji(c.currentTarget),n(i.id)},"aria-label":i.dismissLabel,children:"✕"})]},i.id));return o?s.jsx(Rg,{forwardedAs:"div","aria-label":r,"data-command-list":"",additionsOnly:!0,children:l}):s.jsx(Ag,{role:"list","aria-label":r,"data-command-list":"",children:l})}const qi=I`
  display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: var(--gap-message-stack);
  /* Matches the queue container's inset, so the boxes line up with the tiles above. */
  margin: var(--outset-command-strip);
`,Ag=k.div`
  ${qi}
`,Rg=k(wt)`
  ${qi}
  &:empty {
    margin: 0;
  }
`,Tg=k.div`
  display: flex;
  align-items: flex-start;
  gap: var(--gap-glyph-box);
  padding: var(--inset-surface);
  border: var(--border-width-hairline) solid ${({$tone:e})=>ue[e]};
  border-radius: var(--radius-regular);
  background: ${({$tone:e})=>`color-mix(in srgb, ${ue[e]} 18%, var(--color-surface-raised))`};
  color: var(--color-text-primary);
  text-align: left;
`,Cg=k.span`
  flex: 0 0 auto;
  display: grid;
  place-items: center;
  min-width: 34px;
  padding: var(--inset-glyph);
  align-self: stretch;
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-bold);
  color: ${({$tone:e})=>Oe[e]};
  border: var(--border-width-hairline) solid ${({$tone:e})=>ue[e]};
  border-radius: var(--radius-regular);
  background: ${({$tone:e})=>`color-mix(in srgb, ${ue[e]} 14%, var(--color-surface-raised))`};
`,Ig=k.span`
  flex: 0 0 auto;
  align-self: center;
  font-size: var(--font-size-compact);
  font-weight: var(--font-weight-bold);
  color: ${({$tone:e})=>Oe[e]};
`,Lg=k.span`
  flex: 1 1 auto;
  min-width: 0;
  font-size: var(--font-size-compact);
  line-height: var(--line-height-body);
  /* Wraps, never truncates: the numbers are at the end of the sentence. */
  overflow-wrap: anywhere;
`;function zt(e,t){if(e===t)return!0;if(e===null||t===null)return e===t;if(Array.isArray(e)||Array.isArray(t))return!Array.isArray(e)||!Array.isArray(t)||e.length!==t.length?!1:e.every((n,o)=>zt(n,t[o]));if(e instanceof Date||t instanceof Date)return e instanceof Date&&t instanceof Date&&Object.is(e.getTime(),t.getTime());if(e instanceof Set||t instanceof Set){if(!(e instanceof Set)||!(t instanceof Set)||e.size!==t.size)return!1;const n=[...t];return[...e].every(o=>{const r=n.findIndex(a=>zt(o,a));return r===-1?!1:(n.splice(r,1),!0)})}if(e instanceof Map||t instanceof Map){if(!(e instanceof Map)||!(t instanceof Map)||e.size!==t.size)return!1;for(const[n,o]of e)if(!t.has(n)||!zt(o,t.get(n)))return!1;return!0}if(typeof e=="object"&&typeof t=="object"){const n=e,o=t,r=new Set;for(const a of Object.keys(n))n[a]!==void 0&&r.add(a);for(const a of Object.keys(o))o[a]!==void 0&&r.add(a);for(const a of r)if(!zt(n[a],o[a]))return!1;return!0}return!1}function vo(e,t,n,o){const[r,a]=p.useState(o),l=p.useRef(t);l.current=t;const i=p.useRef(n);i.current=n;const c=p.useRef(r);return c.current=r,p.useEffect(()=>{if(!e)return;let d=c.current;const u=()=>{const v=l.current(e);i.current(d,v)||(d=v,a(v))};u(),e.addEventListener("scroll",u,{passive:!0});const f=new ResizeObserver(u);f.observe(e);for(const v of Array.from(e.children))f.observe(v);let g;const m=new MutationObserver(v=>{if(v.some(x=>x.type==="childList")){for(const x of Array.from(e.children))f.observe(x);u();return}g===void 0&&(g=requestAnimationFrame(()=>{g=void 0,u()}))});return m.observe(e,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["style"]}),()=>{e.removeEventListener("scroll",u),f.disconnect(),m.disconnect(),g!==void 0&&cancelAnimationFrame(g)}},[e]),r}function Pg(e){return e.scrollHeight>e.clientHeight||e.scrollWidth>e.clientWidth}function Vi(e){return vo(e,Pg,Object.is,!1)?0:void 0}function Fg({label:e,selected:t,count:n,onToggle:o}){return s.jsxs(Og,{type:"button",$selected:t,onClick:o,"aria-pressed":t,children:[s.jsx("span",{children:e}),n!==void 0&&s.jsx(Ng,{children:n})]})}const Og=k.button`
  ${Tr("chip")}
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
`,Ng=k.span`
  font-variant-numeric: tabular-nums;
  font-size: var(--font-size-caption);
  opacity: 0.75;
`;function Dg({value:e,onChange:t,clearLabel:n="Clear search",className:o,...r}){const a=p.useRef(null);return s.jsxs(zg,{className:o,children:[s.jsx(Bg,{...r,ref:a,type:"search",value:e,onChange:l=>t(l.target.value)}),e!==""&&s.jsx(Hg,{children:s.jsx(kr,{type:"button","aria-label":n,onClick:()=>{t(""),a.current?.focus()},children:s.jsx(di,{size:"var(--icon-size-control)"})})})]})}const zg=k.div`
  position: relative;
  display: flex;
  align-items: center;
`,Bg=k(Of)`
  && {
    padding-right: var(--inset-field-clearable-end);
  }
`,Hg=k.span`
  position: absolute;
  right: 0;
  display: inline-flex;
`;function Vy({segment:e="filters",label:t="Search",placeholder:n="Filter..."}={}){const o=Cc(e),r=[...new Set(o)],[a,l]=p.useState(()=>new Set),[i,c]=p.useState(""),d=p.useId(),u=v=>{l(x=>{const b=new Set(x);return b.has(v)?b.delete(v):b.add(v),b})},f=[...a,i].filter(v=>v.length>0).map(v=>v.toLowerCase()),g=s.jsxs(Os,{gap:"related-packed",children:[s.jsxs(Pf,{children:[s.jsx(Ff,{htmlFor:d,children:t}),s.jsx(Dg,{id:d,value:i,placeholder:n,onChange:c})]}),r.length>0&&s.jsx(Qp,{justify:"start",gap:"related-packed",wrap:!0,role:"group","aria-label":"Filters",children:r.map(v=>s.jsx(Fg,{label:v,selected:a.has(v),onToggle:()=>u(v)},v))})]}),m={matches:v=>{const x=v.toLowerCase();return f.every(b=>x.includes(b))},active:f.length>0};return Ki.set(m,g),m}const Ki=new WeakMap;function Zi(e){return Ki.get(e)??null}function Ky({filter:e,children:t,fill:n=!1}){return s.jsxs(Os,{gap:"related-dense",fill:n,children:[Zi(e),t]})}const Wg=p.createContext(null),Ug="data-floating-layer",Xg={accent:"var(--color-accent-fg)",warn:"var(--color-warn-mark)"},Gg=24,Yg=96;function qg({children:e,padded:t,caption:n,footer:o,strip:r,shape:a="rounded",edgeCue:l,...i}){const c=a==="circle",d=!c||l===void 0?[]:[l].flat(),u=!c&&r!==void 0&&r!==null&&r!==!1;return s.jsxs(Vg,{$padded:t&&!u,$stacked:u,$circle:c,$cued:d.length>0,"data-shape":c?"circle":void 0,...i,children:[u?s.jsxs(s.Fragment,{children:[s.jsx(t0,{$padded:t,children:e}),s.jsx(n0,{"data-framed-display-strip":"",children:r})]}):c&&l!==void 0?s.jsx(Kg,{children:e}):e,d.length>0&&s.jsx(e0,{cues:d}),n!=null&&s.jsx(Ji,{children:n}),o!=null&&s.jsx(o0,{children:o})]})}const Vg=k.div`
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
`,Kg=k.div`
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
`,We=12,Oa=1,Zg=3,Qi=1,Qg=100*Qi/200,Na=e=>e*Math.PI/180;function Jg(e,t=Qg){const n=Math.min(Math.max(e.span??90,1),359),o=Math.min(Math.max(Number.isFinite(e.grow)?e.grow:0,0),1),r=50,l=50+(Oa+(Zg-Oa)*o)*t,i=Na(e.angle-n/2),c=Na(e.angle+n/2),d=(f,g)=>`${(50+f*Math.cos(g)).toFixed(3)} ${(50-f*Math.sin(g)).toFixed(3)}`,u=n>180?1:0;return`M${d(r,i)}A${r} ${r} 0 ${u} 0 ${d(r,c)}L${d(l,c)}A${l} ${l} 0 ${u} 1 ${d(l,i)}Z`}function e0({cues:e}){const{ref:t,size:n}=ho({w:100+2*We,h:100+2*We}),o=(100+2*We)/Math.max(n.w,1),r=Qi*o;return s.jsx("div",{ref:t,"aria-hidden":"true",style:{position:"absolute",left:`${-We}%`,top:`${-We}%`,width:`${100+2*We}%`,height:`${100+2*We}%`,pointerEvents:"none"},children:s.jsx("svg",{"aria-hidden":"true","data-edge-cues":"",viewBox:`${-We} ${-We} ${100+2*We} ${100+2*We}`,style:{display:"block",width:"100%",height:"100%",overflow:"visible"},children:e.map(a=>s.jsx("path",{"data-edge-cue":"",d:Jg(a,r),fill:Xg[a.tone]},`${a.angle}-${a.tone}`))})})}const t0=k.div`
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
`,n0=k.div`
  flex: 3 1 0;
  display: flex;
  min-height: ${Gg}px;
  max-height: ${Yg}px;
  min-width: 0;
  overflow: hidden;
`,Ji=k.div`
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
`,o0=k(Ji)`
  top: auto;
  bottom: var(--offset-frame-footer-bottom);
  left: var(--offset-frame-footer-left);
`,Da={width:160,height:72},r0=2.5,a0=420;function Zy({width:e,height:t,plotHasData:n}){return!n&&e>=Da.width&&t>=Da.height?"center":e>=a0&&e>=t*r0?"beside":"inline"}const s0={overlay:I`
    position: absolute;
    bottom: var(--offset-graph-notice-bottom);
    left: var(--offset-graph-notice-left);
  `,center:I`
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    max-width: 90%;
    text-align: center;
  `,inline:I`
    flex: 0 0 auto;
    align-self: flex-start;
    max-width: 100%;
    margin-top: var(--gap-sub-readout);
  `,beside:I`
    flex: 0 1 30%;
    align-self: flex-start;
    max-width: 40%;
  `};function i0({placement:e,role:t="status",children:n,...o}){return s.jsx(l0,{$placement:e,role:t,...o,children:n})}const l0=k.div`
  font-size: var(--font-size-compact);
  color: var(--color-text-faint);
  /* No surface token is translucent, so this scrim stays a raw value. */
  background: color-mix(in srgb, var(--color-scrim) 70%, transparent);
  padding: var(--inset-notice-pill);
  border-radius: ${Ic.regular};
  pointer-events: none;

  ${({$placement:e})=>s0[e]}
`,eo=8;function el(e){const t=[{cols:1,rows:e}];for(let n=2;n<=e;n++){const o=Math.ceil(e/n);o<(t.at(-1)?.rows??e)&&t.push({cols:n,rows:o})}return t}function tl(e){return e===0?"0px":`(${e}px + var(--gap-related))`}const nl=(e,t)=>`calc(${e} * ${t} + ${(e-1)*eo}px)`,c0=(e,t,n)=>`calc(${e} * (${t} + ${n+eo}px) + ${(e-1)*eo}px)`;function d0(e,t,n,o,r){const a=tl(n),l=el(e).slice(1).map(({cols:c,rows:d})=>`
  @container grid-squares-width (width >= ${nl(c,t)}) {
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
`}function u0(e,t,n,o){const r=el(e),a=o!==void 0;return r.slice(1).map(({cols:l,rows:i},c)=>`
  @container grid-squares (aspect-ratio >= ${(.88*l/r[c].rows).toFixed(2)}) and ((width >= ${nl(l,t)}) or (height < ${c0(a?i:r[c].rows,o??t,n)})) {
    --cols: ${l};
    --rows: ${i};
  }`).join("")}function h0(e,t){const n=`
  & > * > * {
    --grid-square-heading: ${e===0?"0px":`calc${tl(e)}`};
  }`;return e===0||t===void 0?n:`${n}
  @container (width < ${t}px) or (height < ${t+e+eo}px) {
    & > * > * {
      --grid-square-heading: 0px;
    }
    & > * [data-grid-square-heading] {
      display: none;
    }
  }`}function za({unconfirmed:e,failed:t,answered:n,tiny:o}){const r=[{count:e,word:o?"no reply":"unconfirmed"},{count:t,word:"failed"},{count:n,word:"answered"}].filter(l=>l.count>0);if(o)return r.map(l=>`${l.count} ${l.word}`).join(", ");const a=l=>l===1?"command":"commands";if(r.length>1){const l=r[r.length-1];return`${r.map(i=>`${i.count} ${i.word}`).join(", ")} ${a(l.count)}`}return t>0?`${t} ${a(t)} failed`:e>0?`${e} ${a(e)} unconfirmed`:n>0?`${n} unconfirmed ${a(n)} answered`:""}function f0(e){const t=new Set;return e.map(n=>{const o=n.inFlight.filter(r=>t.has(r.id)?!1:(t.add(r.id),!0));return o.length===n.inFlight.length?n:{...n,inFlight:o}})}function on(e){const t=new Set;return e.filter(n=>t.has(n.id)?!1:(t.add(n.id),!0))}function p0(e){const t=new Map;for(const n of e)for(const o of n.warnings??[]){const r=`${o.command}\0${o.label}\0${o.warning}`;t.has(r)||t.set(r,{...o,id:r,tags:n.tags})}return[...t.values()]}const g0=360,m0=.7;function v0(e){const n=e?.closest("[data-panel-body]")?.clientHeight??0;return n<=0||n>=g0?null:Math.floor(n*m0)}const Ba=new Map,x0=new Set(["overdue","lost"]);function b0(e){const t=new Set,n=new Set;for(const o of e){for(const r of o.refusals??[])t.add(r.id);for(const r of o.failures??[])t.add(r.id);for(const r of o.undelivered??[])t.add(r.id);for(const r of o.founds??[])(r.outcome==="ran"?n:t).add(r.id)}return{failed:t,ran:n}}function y0(e){const t=new Map;for(const d of e)for(const u of d.inFlight)u.settling||t.set(u.id,{handleId:d.id,row:u});const{failed:n,ran:o}=b0(e),[r,a]=p.useState({last:Ba,settling:Ba}),l=[...r.last].filter(([d])=>!t.has(d));if(l.length>0||t.size!==r.last.size||[...t].some(([d,u])=>r.last.get(d)?.row!==u.row)){const d=l.map(([u,f])=>{const g=n.has(u)||x0.has(f.row.predictedPhase)&&!o.has(u)?"failed":"confirmed",m=g==="confirmed"?ja(f.row):0;return[u,{...f,row:{...f.row,settling:g,settleSeconds:m}}]});a({last:t,settling:d.length===0?r.settling:new Map([...r.settling,...d])})}const c=p.useRef(new Map);return p.useEffect(()=>{const d=c.current;for(const[u,f]of r.settling){if(d.has(u))continue;const g=setTimeout(()=>{d.delete(u),a(m=>{const v=new Map(m.settling);return v.delete(u),{...m,settling:v}})},(f.row.settleSeconds??0)*1e3+vn);d.set(u,g)}},[r.settling]),p.useEffect(()=>{const d=c.current;return()=>{for(const u of d.values())clearTimeout(u)}},[]),r.settling.size===0?e:e.map(d=>{const u=[...r.settling.values()].filter(f=>f.handleId===d.id&&!t.has(f.row.id)).map(f=>f.row.settling==="confirmed"&&n.has(f.row.id)?{...f.row,settling:"failed",settleSeconds:0}:f.row.settling==="failed"&&o.has(f.row.id)?{...f.row,settling:"confirmed",settleSeconds:ja(f.row)}:f.row);return u.length===0?d:{...d,inFlight:[...d.inFlight,...u]}})}function w0(e){if(xt(e.tags)==="ribbon"){const t=e.effectiveDelaySeconds,n=e.ribbons?.length??0,o=e.streams?.length??0;return yn(t)?n>0||(t??0)>=Pr&&o>0:!1}return e.inFlight.length>0}function ol({tiny:e}={}){const t=Gc(),n=hr();p.useEffect(()=>n?Yc(n):void 0,[n]);const o=f0(y0(t)).filter(w0),r=p0(t),a=on(t.flatMap(j=>(j.refusals??[]).map(P=>({...P,tags:j.tags})))),l=on(t.flatMap(j=>(j.losses??[]).map(P=>({...P,tags:j.tags})))),i=on(t.flatMap(j=>(j.founds??[]).map(P=>({...P,tags:j.tags})))),c=on(t.flatMap(j=>(j.undelivered??[]).map(P=>({...P,tags:j.tags})))),d=on(t.flatMap(j=>(j.failures??[]).map(P=>({...P,tags:j.tags})))),u=a.length+c.length+d.length,f=o.length>0||u>0||l.length>0||i.length>0||r.length>0,[g,m]=p.useState(!1),[v,x]=p.useState(!1),[b,E]=p.useState(!1),$=g||v&&!b;p.useEffect(()=>{f||(m(!1),x(!1),E(!1))},[f]);const S=p.useId(),M=p.useRef(null),[R,A]=p.useState(null);p.useLayoutEffect(()=>{if(!$){A(null);return}const j=()=>A(v0(M.current));j();const P=M.current?.closest("[data-panel-body]");if(!P||typeof ResizeObserver>"u")return;const Z=new ResizeObserver(j);return Z.observe(P),()=>Z.disconnect()},[$]);const O=$&&R!==null,y=[...o.filter(j=>xt(j.tags)==="ribbon"),...o.filter(j=>xt(j.tags)!=="ribbon")],z=o.some(j=>xt(j.tags)==="ribbon"),G=y.filter(j=>xt(j.tags)!=="ribbon"),N=o.find(j=>yn(j.effectiveDelaySeconds))?.effectiveDelaySeconds??null,L=$&&!z&&yn(N)&&N>=Pr,T=Ei(o.filter(j=>xt(j.tags)!=="ribbon").flatMap(j=>j.inFlight)),te=t.some(j=>j.dismiss&&(j.refusals?.length??0)>0)?j=>{for(const P of t)P.refusals?.some(Z=>Z.id===j)&&P.dismiss?.(j)}:void 0,Q=t.some(j=>j.dismiss&&(j.losses?.length??0)>0)?j=>t.find(P=>P.losses?.some(Z=>Z.id===j))?.dismiss?.(j):void 0,re=t.some(j=>j.dismiss&&(j.undelivered?.length??0)>0)?j=>t.find(P=>P.undelivered?.some(Z=>Z.id===j))?.dismiss?.(j):void 0,Y=t.some(j=>j.dismiss&&(j.failures?.length??0)>0)?j=>{for(const P of t)P.failures?.some(Z=>Z.id===j)&&P.dismiss?.(j)}:void 0,ke=t.some(j=>j.dismiss&&(j.founds?.length??0)>0)?j=>{for(const P of t)P.founds?.some(Z=>Z.id===j)&&P.dismiss?.(j)}:void 0;return s.jsxs(k0,{ref:M,"data-panel-rail-frame":"","data-overlays":O||void 0,style:O?{"--panel-rail-overlay-height":`${R}px`}:void 0,$tiny:e,$hasContent:f,onMouseEnter:()=>{E(!1),x(!0)},onMouseLeave:()=>x(!1),children:[t.length>0&&s.jsxs(wt,{visuallyHidden:!0,additionsOnly:!0,children:[a.map(j=>s.jsxs("span",{children:[Et(j)," "]},`refusal:${j.id}`)),l.map(j=>s.jsxs("span",{children:[pr(j)," "]},`loss:${j.id}`)),c.map(j=>s.jsxs("span",{children:[er(j)," "]},`undelivered:${j.id}`)),d.map(j=>s.jsxs("span",{children:[Jo(j)," "]},`failure:${j.id}`)),i.map(j=>s.jsxs("span",{children:[fr(j)," "]},`found:${j.id}`)),r.map(j=>s.jsx("span",{children:Yi(j)},`warning:${j.id}`))]}),f?s.jsxs(_0,{"data-panel-rail":"","data-grown":$,"data-pinned":g,"data-suppress-hover":b,onKeyDown:j=>{j.key==="Escape"&&g&&(j.stopPropagation(),m(!1),E(!0))},children:[$&&T.length>0&&!z&&!L&&s.jsx(Ha,{children:s.jsx(Sa,{items:T,height:M0})}),s.jsx(_e,{text:!$&&u>0?[...a.map(Et),...c.map(er),...d.map(Jo)].join(" "):!$&&T.length>0?`In flight: ${T.filter(j=>!j.settling).map(j=>j.label).join(", ")}`:null,children:s.jsx(j0,{type:"button","aria-expanded":g,"aria-controls":S,"aria-label":"Signal-delay detail",onClick:()=>{m(j=>{const P=!j;return P||E(!0),P})},children:s.jsx(T0,{"aria-hidden":"true",hidden:!$,children:"▲"})})}),s.jsxs(E0,{id:S,"data-panel-rail-detail":"",children:[L&&N!==null&&s.jsx(Gi,{oneWay:N,variant:"expanded",ariaLabel:"Delay detail"}),y.filter(j=>!$||xt(j.tags)==="ribbon").map(j=>s.jsx(Fa,{handle:j,variant:$?"expanded":"rail","aria-label":j["aria-label"]??($?"Delay detail":void 0)},j.id)),$&&G.length>0&&s.jsx(Fa,{handles:G,variant:"expanded","aria-label":"Commands in flight"},"queue"),!$&&(u>0||l.length>0||i.length>0||r.length>0)&&s.jsxs(A0,{children:[(u>0||l.length>0)&&s.jsx(Wa,{children:za({unconfirmed:l.length,failed:u,answered:i.length,tiny:e===!0})}),r.length>0&&s.jsx(Wa,{children:r.length===1?"1 warning":`${r.length} warnings`}),i.length>0&&u===0&&l.length===0&&s.jsx(R0,{children:za({unconfirmed:0,failed:0,answered:i.length,tiny:e===!0})})]})]}),$&&T.length>0&&(z||L)&&s.jsx(Ha,{"data-over-graph":"true",children:s.jsx(Sa,{items:T,height:S0})})]}):null,$&&r.length>0&&s.jsx(Pt,{kind:"warned",entries:r,live:!1}),$&&a.length>0&&s.jsx(Pt,{kind:"refused",entries:a,onDismiss:te,live:!1}),$&&l.length>0&&s.jsx(Pt,{kind:"lost",entries:l,onDismiss:Q,live:!1}),$&&c.length>0&&s.jsx(Pt,{kind:"undelivered",entries:c,onDismiss:re,live:!1}),$&&d.length>0&&s.jsx(Pt,{kind:"failed",entries:d,onDismiss:Y,live:!1}),$&&i.length>0&&s.jsx(Pt,{kind:"found",entries:i,onDismiss:ke,live:!1})]})}const k0=k.div`
  /* Never shrinks below its content: the grown rail keeps its full height and the body gives up the difference. */
  flex: 0 0 auto;
  /* Fully opaque so content scrolling under the rail never ghosts through: except a tiny panel's empty band, which paints nothing so the panel's own focus ring stays visible behind it. */
  background: ${({$tiny:e,$hasContent:t})=>e&&!t?"transparent":"var(--color-surface-panel)"};
  /* Up into the container's top inset, the band; both read --panel-rail-band, so they cannot drift. */
  margin-top: calc(-1 * var(--panel-rail-band));
  min-height: var(--panel-rail-band);

  /* On a short panel the frame keeps the band's height and the grown rail is laid over the title and body below it. */
  &[data-overlays] {
    position: relative;
    height: var(--panel-rail-band);
  }

  /* No z-index: positioned, it already paints over the header and body, which sit later in the sticky unit and the scroller in normal flow. */
  &[data-overlays] > [data-panel-rail][data-grown="true"] {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    max-height: var(--panel-rail-overlay-height);
    overflow-x: hidden;
    overflow-y: auto;
    background: var(--color-surface-panel);
    border-bottom: var(--border-width-hairline) solid var(--color-border-subtle);
    box-shadow: var(--shadow-raised);
  }
`,$0=I`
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
`,_0=k.div`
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
    ${$0}
  }
`,j0=k.button`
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

  ${$n}

  &[aria-expanded="true"] {
    pointer-events: none;
  }

`,S0=86,M0=40,Ha=k.div`
  pointer-events: none;

  &[data-over-graph="true"] {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
  }
`,E0=k.div`
  display: contents;
`,Wa=k.span`
  color: ${Oe.warn};
`,A0=k.span`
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
`,R0=k.span`
  color: var(--color-info-text);
`,T0=k.span`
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
`,rl=p.createContext(null);function Qy({badges:e,children:t}){return s.jsx(rl.Provider,{value:e,children:t})}function C0(){return p.useContext(rl)}function tr({severity:e,count:t=1,label:n,hidden:o}){const r=t>1;return s.jsx(I0,{"data-panel-status-dot":"","data-severity":e,hidden:o,role:"img","aria-label":n??(r?`${t} ${mn[e]}`:mn[e]),$mark:ue[e],$digits:r?String(t).length:1,children:r&&s.jsx(L0,{$fill:Gn[e],$ink:ur[e],children:s.jsx(P0,{"aria-hidden":"true",children:s.jsx("text",{x:"50%",y:"50%",dy:"0.365em",textAnchor:"middle",children:t})})})})}const Ua="8px",I0=k.span`
  position: relative;
  flex: 0 0 auto;
  display: inline-flex;
  &[hidden] {
    display: none;
  }
  align-items: center;
  justify-content: center;
  /* One fixed diameter whether or not a count is shown; the count is out of flow, so it cannot affect this box's size. */
  height: ${Ua};
  /* The count's own size, so the width below can be counted in its digits. Digits this size are six pixels tall, which centre in the eight-pixel dot on whole pixels; at seven they are five, and one engine places the baseline half a pixel above or below the middle. */
  font-size: 8px;
  /* More than one digit grows the dot sideways into a pill, keeping its height and its place on the title's line. */
  width: ${({$digits:e})=>e>1?`calc(${e}ch + 4px)`:Ua};
  border-radius: ${({$digits:e})=>e>1?"var(--radius-pill)":"var(--radius-circle)"};
  background: ${({$mark:e})=>e};
  /* A rim in a lighter tint of the dot's own fill plus a glow bloom, so the dot reads as a lit indicator. */
  box-shadow:
    0 0 0 1px color-mix(in srgb, ${({$mark:e})=>e} 78%, white),
    0 0 4px 1px ${({$mark:e})=>e};
`,L0=k.span`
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
`,P0=k.svg`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  fill: currentColor;
`,F0=()=>()=>{},Xa=()=>Lc;function al(){const e=Ns();return p.useSyncExternalStore(e?e.subscribe:F0,e?e.getBreakdown:Xa,e?e.getBreakdown:Xa)}const O0=()=>()=>{},Ga=()=>null;function N0(){const e=Ns();return p.useSyncExternalStore(e?e.subscribe:O0,e?e.getSummary:Ga,e?e.getSummary:Ga)}const Fr=I`
  font-size: var(--font-size-value);
  font-weight: var(--font-weight-semibold);
  letter-spacing: calc(0.15em * var(--tracking-scale));
  text-transform: uppercase;
  color: var(--color-text-dim);
`,D0=12;function z0(e,t){if(!e||typeof document>"u")return 0;const n=e.cloneNode(!0);n.textContent=t,n.style.position="fixed",n.style.visibility="hidden",n.style.pointerEvents="none",n.style.left="-99999px",n.style.top="-99999px",n.style.width="max-content",n.style.maxWidth="none",document.body.appendChild(n);const o=n.getBoundingClientRect().width;return document.body.removeChild(n),o}function B0(e,t,n){if(t<=0||n.length===0||n[0]<=0)return 0;for(let o=0;o<n.length;o++){const r=o<e?t-D0:t;if(n[o]<=r)return o}return n.length-1}function H0(e,t,n){const[o,r]=p.useState(0),a=p.useRef(o);a.current=o;const l=[t,...n].join(`
`),i=p.useCallback(()=>{const c=e.current,d=l.split(`
`);if(!c||d.length<2){a.current!==0&&(a.current=0,r(0));return}const u=d.map(g=>z0(c,g)),f=B0(a.current,c.clientWidth,u);f!==a.current&&(a.current=f,r(f))},[e,l]);return p.useLayoutEffect(()=>{i()},[i]),p.useEffect(()=>{const c=e.current;if(!c||typeof ResizeObserver>"u")return;const d=new ResizeObserver(()=>i());return d.observe(c),()=>d.disconnect()},[e,i]),{index:o,compacted:o>0}}const W0=24;function U0(e,t,n,o,r=!0){if(t<=0||n<=0)return e;const a=o!==void 0&&o>0&&o!==n;return e&&!a&&r?!(t>n+W0):n>t}function Lo(e,t={},n,o){const r=e?.parentNode;if(!e||!r)return 0;const a=e.cloneNode(!0);n!==void 0&&(a.textContent=n),Object.assign(a.style,{position:"absolute",visibility:"hidden",pointerEvents:"none",top:"0",left:"0",width:"max-content",minWidth:"0",maxWidth:"none",...t}),a.setAttribute("aria-hidden","true"),o?.(a),r.insertBefore(a,e.nextSibling);const l=a.getBoundingClientRect().width;return r.removeChild(a),l}const X0={flexDirection:"row",flexWrap:"nowrap",padding:"0",border:"0"},sl='[data-panel-status-dot][data-severity="neutral"]';function G0(e){e.querySelector(sl)?.removeAttribute("hidden")}function pt(e){return Number.parseFloat(e)||0}function Y0(e,t,n,o,r){const[a,l]=p.useState(!1),[i,c]=p.useState(!0),d=p.useRef(a);d.current=a;const u=p.useRef(void 0),f=p.useRef(void 0),g=p.useRef(!1),m=p.useRef(o);m.current=o;const v=p.useCallback(()=>{const b=e.current;if(!b)return;const E=getComputedStyle(b),$=b.getBoundingClientRect().width-pt(E.paddingLeft)-pt(E.paddingRight),S=Lo(t.current,{},m.current),M=Lo(n.current,X0),R=n.current?.closest("[data-panel-aside-expand]")?.parentElement,A=R?getComputedStyle(R):null,O=S===0||M===0?S+M:S+pt(E.columnGap)+pt(A?.paddingLeft??"")+pt(A?.paddingRight??"")+M,y=r?.current??null;if(y?.querySelector(sl)&&$>0){const L=Lo(y,{display:"inline-flex"},void 0,G0);L>0&&c(S===0||S+pt(E.columnGap)+pt(A?.paddingLeft??"")+pt(A?.paddingRight??"")+L<=$)}const z=d.current,G=$>0&&f.current!==void 0&&$<f.current;z&&G&&(g.current=!0);const N=U0(z,$,O,u.current,g.current);N!==z&&(g.current=N&&G),$>0&&(f.current=$),O>0&&(u.current=O),N!==d.current&&(d.current=N,l(N))},[e,t,n,r]),x=p.useRef({title:null,aside:null,observer:null});return p.useLayoutEffect(()=>{const b=t.current,E=n.current,$=x.current;if($.observer===null||$.title!==b||$.aside!==E){$.observer?.disconnect(),$.title=b,$.aside=E,$.observer=typeof MutationObserver>"u"?null:new MutationObserver(()=>v());for(const M of[b,E])M&&$.observer?.observe(M,{subtree:!0,childList:!0,characterData:!0,attributes:!0});const S=r?.current;S&&$.observer?.observe(S,{subtree:!0,childList:!0,characterData:!0}),v();return}$.observer.takeRecords().length>0&&v()}),p.useEffect(()=>{const b=x.current;return()=>{b.observer?.disconnect(),b.observer=null}},[]),p.useEffect(()=>{const b=e.current;if(!b||typeof ResizeObserver>"u")return;const E=new ResizeObserver(()=>v());return E.observe(b),n.current&&E.observe(n.current),()=>E.disconnect()},[e,n,v]),{collapsed:a,neutralDotFits:i}}const il=p.createContext("full"),q0=il.Provider;function Jy(){return p.useContext(il)}const xo=p.createContext(null);function ll({children:e}){const[t,n]=p.useState(null),o=p.useMemo(()=>({scroller:t,registerScroller:n}),[t]);return s.jsx(xo.Provider,{value:o,children:e})}function V0({children:e}){return s.jsx(ll,{children:e})}const cl=`
  & > [${zs}] {
    flex: 1 1 auto;
    min-height: var(--size-section-fill-floor);
  }
`,to=k.div`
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
  ${({$hoverTitle:e})=>e?$n:""}
  /* A hand-composed panel can put sections straight in here, so this box owns the leftover height. */
  ${cl}
`,K0=k.h3`
  margin: 0;
  /* No top inset: PanelHeader__Row carries it, so the header pays for it once. */
  padding: var(--inset-panel-header);
  ${Fr}
  /* Flush, so the all-caps glyphs centre on the box the row aligns the aside against. */
  line-height: var(--line-height-flush);
  /* One line always: a wrapped title would push the aside down. */
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`,dl=p.forwardRef(function({compact:t,children:n,...o},r){const a=p.useRef(null),l=typeof n=="string"?n:"",i=t===void 0||l===""?Z0:typeof t=="string"?[t]:t,{index:c,compacted:d}=H0(a,l,i);return s.jsx(_e,{text:d?l:void 0,children:s.jsx(K0,{...o,ref:u=>{if(a.current=u,typeof r=="function"){r(u);return}r&&(r.current=u)},"aria-label":d?l:void 0,children:c===0?n:i[c-1]})})}),Z0=[],Q0=k.div`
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
`,J0=k.div`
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
`,em=k.span`
  display: flex;
  flex: 0 0 0;
  width: 0;
  overflow: hidden;
  visibility: hidden;
  & > *::before {
    content: "\\00a0";
  }
`,tm=k.div`
  display: flex;
  align-items: center;
  gap: var(--gap-panel-aside);
  /* Never grows or wraps: an aside that stops fitting collapses to the dots. */
  justify-content: flex-end;
  flex-shrink: 0;
  /* Mirrors PanelTitle's inset so the badges line up with the title. */
  padding: var(--inset-panel-header);
`,nm=k.details`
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

  ${({$collapsed:e})=>e&&I`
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
`,Ya=k.div`
  display: flex;
  align-items: center;
  gap: var(--gap-panel-aside);

  &[data-panel-aside-group="readouts"] {
    border-left: var(--border-width-hairline) solid var(--color-border-subtle);
    padding-left: var(--gap-panel-aside);
  }
`;function om({controls:e,readouts:t}){return e===null||t===null?s.jsxs(s.Fragment,{children:[e,t]}):s.jsxs(s.Fragment,{children:[s.jsx(Ya,{"data-panel-aside-group":"controls",children:e}),s.jsx(Ya,{"data-panel-aside-group":"readouts",children:t})]})}const rm=120,ul=p.createContext([]);function hl(e){const t=e.map(n=>n.labels.length===0?`${n.count} ${mn[n.severity]}`:`${mn[n.severity]}: ${n.labels.join(", ")}`);return t.length===0?null:t.join(`
`)}function fl({title:e,compactTitle:t,aside:n,toolbar:o,...r}){const a=al(),l=p.useRef(null),i=p.useRef(null),c=p.useRef(null),d=p.useRef(null),u=p.useRef(null),{collapsed:f,neutralDotFits:g}=Y0(l,i,c,typeof e=="string"?e:void 0,u),[m,v]=p.useState(!1),[x,b]=p.useState(!1),E=p.useRef(null),$=p.useCallback(()=>{E.current!==null&&clearTimeout(E.current),E.current=null},[]);p.useEffect(()=>{f||(v(!1),b(!1))},[f]),p.useEffect(()=>$,[$]);const S=f&&(m||x);p.useEffect(()=>{if(!S)return;const y=G=>{G.key==="Escape"&&d.current?.contains(document.activeElement)&&(G.stopPropagation(),$(),b(!1),v(!1),u.current?.focus())},z=G=>{d.current?.contains(G.target)||($(),b(!1),v(!1))};return document.addEventListener("keydown",y,!0),document.addEventListener("pointerdown",z,!0),()=>{document.removeEventListener("keydown",y,!0),document.removeEventListener("pointerdown",z,!0)}},[S,$]);const M=p.useContext(ul),R=f&&[hl(a),...M].filter(Boolean).join(`
`)||null,{anchor:A,tip:O}=_n(S?null:R);return s.jsxs(Q0,{ref:l,"data-panel-header":"",...r,children:[s.jsxs(J0,{children:[e!==void 0&&s.jsx(dl,{ref:i,compact:t,children:e}),s.jsx(em,{"aria-hidden":"true",children:s.jsx(Zn,{children:null})})]}),n!==void 0&&s.jsx(tm,{children:s.jsxs(nm,{ref:d,"data-panel-aside-expand":"","data-hovering":f&&x?"":void 0,$collapsed:f,open:f?m:!0,onToggle:y=>{f&&(v(y.currentTarget.open),y.currentTarget.open||b(!1))},onPointerEnter:y=>{!f||y.pointerType==="touch"||($(),b(!0))},onPointerLeave:y=>{y.pointerType!=="touch"&&($(),E.current=setTimeout(()=>{E.current=null,b(!1)},rm))},children:[s.jsxs("summary",{ref:u,"data-tooltip":A["data-tooltip"],onPointerDown:A.onPointerDown,onPointerUp:A.onPointerUp,onFocus:A.onFocus,onBlur:A.onBlur,"aria-description":R??void 0,"aria-label":a.length===0&&M.length===0?"Panel status and controls":`${[...a.map(y=>`${y.count} ${mn[y.severity]}`),...M].join(", ")}. Panel status and controls`,children:[a.map(y=>s.jsx(tr,{severity:y.severity,count:y.count},y.severity)),M.length>0?s.jsx(tr,{severity:"neutral",count:M.length,label:M.join(", "),hidden:!g}):null,s.jsx("span",{"data-panel-aside-chevron":"","aria-hidden":"true"})]}),O,s.jsx(q0,{value:f?"collapsed":"full",children:s.jsx("div",{"data-panel-aside-full":"",ref:c,children:n})})]})}),o!==void 0&&s.jsx(pl,{children:o})]})}const pl=k.div`
  ${Tr("panel-toolbar")}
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
`,gl="44px",qa="32px",ml=`scroll-padding-block: ${gl};`,am=k.div`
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
  ${ml}
  ${$n}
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
  ${({$loneFrame:e})=>e?`@container (width < ${sm}) {
           --panel-body-gutter: var(--inset-tiny);
           --panel-body-bottom: var(--inset-tiny);
         }`:""}
  /* The title row is out of flow entirely (see PanelHoverTop), so the body
     takes the same thin inset a lone framed drawing gets under a narrow
     container, unconditionally: a hoverTitle panel is always that narrow. */
  ${({$hoverTitle:e})=>e?`--panel-body-gutter: var(--inset-tiny);
         --panel-body-bottom: var(--inset-tiny);`:""}
  ${cl}
  /* A lone drawing is the whole body, so nothing squeezes it and it keeps giving room back. */
  ${({$loneFrame:e})=>e?`& > [${zs}] {
           min-height: 0;
         }`:""}
`,sm="25rem";function vl({children:e,fitToSize:t,loneFrame:n,hoverTitle:o,...r}){const l=p.useContext(xo)?.registerScroller,[i,c]=p.useState(null),d=p.useCallback(f=>{l?.(f),c(f)},[l]),u=Vi(i);return s.jsx(am,{ref:d,tabIndex:u,"data-panel-body":"",$fitToSize:t,$loneFrame:n,"data-panel-lone-frame":n?"":void 0,$hoverTitle:o,...r,children:e})}const im="13rem",lm=k.div`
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
  & > [${Pc}] {
    grid-column: 1 / -1;
  }
  /* A grid opened only to carry the augment slot, with nothing bound, takes no gap above it: a filling section reaches the body's bottom inset. */
  &:empty {
    display: none;
  }
`;function cm({children:e,hoverTitle:t}){const n=p.useRef(null),o=p.useRef(null),r=hm(n,o);return s.jsx(dm,{ref:n,$fits:r,"data-panel-fit-body":"",children:s.jsx(um,{ref:o,$fits:r,$hoverTitle:t,"data-panel-fit-shifted":r&&t?"":void 0,children:e})})}const dm=k.div`
  flex: 1;
  min-height: 0;
  /* Takes back the body's gap above and its bottom inset, so the box is all the room a tiny tile has and centring is measured against it. Reads the body's own custom property rather than the raw token, so a stepped-down bottom inset (loneFrame, hoverTitle) is taken back by exactly as much. */
  margin-top: calc(-1 * var(--gap-related));
  margin-bottom: calc(-1 * var(--panel-body-bottom));
  display: flex;
  flex-direction: column;
  /* Never clips: the body owns the real boundary. */
  ${({$fits:e})=>e?"justify-content: center;":"justify-content: flex-start;"}
`,um=k.div`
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
  /* A query container, so a tiny presentation sizes its headline in cqw against the tile rather than the viewport. */
  container-type: inline-size;
`;function hm(e,t){const[n,o]=p.useState(!0);return p.useLayoutEffect(()=>{const r=e.current,a=t.current;if(!r||!a)return;const l=()=>{o(pm(fm(a),r.clientHeight))};if(l(),typeof ResizeObserver>"u")return;const i=new ResizeObserver(l),c=()=>{i.observe(r),i.observe(a);for(const u of Array.from(a.children))i.observe(u)};c();const d=new MutationObserver(()=>{c(),l()});return d.observe(a,{childList:!0}),()=>{i.disconnect(),d.disconnect()}},[e,t]),n}function fm(e){const t=Array.from(e.children,n=>n.getBoundingClientRect());return t.length===0?e.scrollHeight:Math.max(...t.map(n=>n.bottom))-Math.min(...t.map(n=>n.top))}function pm(e,t){return e<=t}const gm=k.div`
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
`,mm=k.div`
  flex: 1;
  min-height: 0;
  overflow: auto;
  padding-inline: var(--bleed-inline);
  ${ml}
  ${$n}
  /* The glow indicators show scroll state, so the native bar is hidden. */
  scrollbar-width: none;
  -ms-overflow-style: none;
  &::-webkit-scrollbar {
    width: 0;
    height: 0;
    display: none;
  }
`,no=k.div`
  position: absolute;
  /* Flush with the scroller's edges: the body's inset is inside the scroller, so nothing pads this. */
  left: 0;
  right: 0;
  ${({$position:e})=>e==="top"?"top: 0;":"bottom: 0;"}
  /* The box both layers fade within; each sets its own reach in its gradient stops. */
  height: ${gl};
  /* The audit reads the mask depth from the gradient stops, not from this height. */
  ${Sp("panel-scroll-glow")}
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
      black ${qa},
      black calc(100% - ${qa}),
      transparent
    );
  }
  /* Widget-internal stacking, off the app-global z ladder so it never lifts over dashboard chrome. */
  z-index: 1;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,Or=p.forwardRef(function({children:t,framed:n,maxHeight:o,...r},a){const l=p.useRef(null),[i,c]=p.useState(null),d=p.useCallback(g=>{l.current=g,c(g)},[]);p.useImperativeHandle(a,()=>l.current);const u=vo(i,Dr,zr,Nr),f=Vi(i);return s.jsxs(gm,{...r,$framed:n,$maxHeight:o,children:[s.jsx(mm,{ref:d,tabIndex:f,"data-scroll-area-inner":"",children:t}),s.jsx(no,{$position:"top",$visible:u.top}),s.jsx(no,{$position:"bottom",$visible:u.bottom})]})});function vm(e){const t=Number.parseFloat(e);if(Number.isFinite(t)){if(e.endsWith("px"))return t;if(e.endsWith("rem")){const n=typeof document>"u"?16:Number.parseFloat(getComputedStyle(document.documentElement).fontSize||"16");return t*(Number.isFinite(n)?n:16)}}}const Va="14rem",xm=5,bm="45%",ym=`min(${Nc(1,xm).pxH}px, ${bm})`;function Ka(e,t){return e==="start"?`minmax(0, ${t}) minmax(0, 1fr)`:`minmax(0, 1fr) minmax(0, ${t})`}const wm=k.div`
  flex: 1;
  min-height: 0;
  min-width: 0;
  display: grid;
  gap: 0;
  /* Every track is minmax(0, ...), or a sidebar with its own ScrollArea floors at its content and is clipped instead of scrolling. */
  ${({$axis:e,$side:t,$size:n})=>e==="inline"?`grid-template-columns: ${Ka(t,n)};
         grid-template-rows: minmax(0, 1fr);`:`grid-template-columns: minmax(0, 1fr);
         grid-template-rows: ${Ka(t,n)};`}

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
`;function km({side:e="end",size:t,placement:n="auto",railBand:o,children:r,...a}){const{ref:l,size:i}=ho({w:1,h:1}),c=vm(t??Va),d=i.w<=1||c===void 0||i.w>=c*2,u=n==="below"?"block":(n==="beside"||i.w>=i.h)&&d?"inline":"block",f=t??(u==="inline"?Va:ym);return s.jsx(wm,{ref:l,"data-panel-split":u,$axis:u,$side:e,$size:f,$railBand:o,...a,children:r})}const $m=k(Or)`
  /* Longhands, because jsdom drops a shorthand made of var() calls. */
  & > [data-scroll-area-inner] {
    padding-top: var(--inset-panel-top);
    padding-right: var(--gutter-panel);
    padding-bottom: var(--inset-panel-bottom);
    padding-left: var(--gutter-panel);
  }
`,_m=k.div`
  display: flex;
  flex-direction: column;
  /* Grid items floor at min-content, which would let the ScrollArea grow the track instead of scrolling. */
  min-width: 0;
  min-height: 0;
`;function xl({children:e,...t}){return s.jsx(_m,{"data-panel-sidebar":"",...t,children:s.jsx($m,{children:e})})}const Nr={top:!1,bottom:!1};function Dr(e){return{top:e.scrollTop>1,bottom:e.scrollTop+e.clientHeight<e.scrollHeight-1}}function zr(e,t){return e.top===t.top&&e.bottom===t.bottom}const jm=k.div`
  position: relative;
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
`;function bl({children:e,railBandAbove:t,...n}){const o=p.useContext(xo),r=o?.scroller??null;p.useEffect(()=>{},[o]);const a=vo(r,Dr,zr,Nr);return s.jsxs(jm,{...n,children:[e,s.jsx(no,{$position:"top",$visible:a.top&&!t}),s.jsx(no,{$position:"bottom",$visible:a.bottom})]})}function Sm(e,t){if(e===void 0||e.length===0)return t??[];if(t===null||t.length===0)return e;const n=new Set(e.map(o=>o.id));return[...e,...t.filter(o=>!n.has(o.id))]}const ew=["sections","actions"],Cn=Object.freeze({});function Mm({summary:e}){const t=p.useRef(e.severity),[n,o]=p.useState(0);p.useEffect(()=>{t.current!==e.severity&&(t.current=e.severity,o(a=>a+1))},[e.severity]);const r=hl(al());return s.jsx(Em,{$pulse:n,children:s.jsx(_e,{text:r,focusable:!0,children:s.jsx(Zn,{tone:e.severity,size:"sm",children:e.label})})})}const Em=k.span`
  display: inline-flex;
  ${({$pulse:e})=>e>0&&I`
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
`,yl=k.div`
  flex-shrink: 0;
  border-top: var(--border-width-hairline) solid var(--color-border-subtle);
  padding: var(--inset-panel-footer);
  background: var(--color-surface-panel);
`,Am=k.div`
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
`;function Rm({children:e}){const t=p.useContext(xo),n=vo(t?.scroller??null,Dr,zr,Nr);return s.jsx(Am,{"data-panel-sticky-top":"","data-panel-glow-top":n.top?"":void 0,children:e})}function Tm({render:e}){const{ref:t,size:n}=ho({w:0,h:0});return s.jsx(Cm,{ref:t,"data-panel-trend":"",children:n.w>0&&n.h>0&&e(n)})}const Cm=k.div`
  flex: 0 0 var(--size-panel-trend);
  height: var(--size-panel-trend);
  min-width: 0;
  overflow: hidden;
`,Im=k.div`
  flex: 1 1 100%;
  min-width: 0;
`,Lm=k(fl)`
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
`,Pm=k.div`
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
`,Fm=k(lt)`
  margin: 0;
  ${Fr}
  font-size: var(--font-size-caption);
  line-height: var(--line-height-flush);
  max-width: 100%;
  text-overflow: ellipsis;
  ${to}:hover &,
  ${to}:focus & {
    position: static;
    width: auto;
    height: auto;
    clip: auto;
    background: var(--color-surface-raised);
    border: var(--border-width-hairline) solid var(--color-border-strong);
    border-radius: var(--radius-pill);
    padding: var(--inset-chip);
  }
`;function oo(e){return e.held===void 0?e.label:`${e.label}: ${Gt(e.held)}`}function Om(e){let t=null;for(const n of e){const o=Qn(n),{tone:r}=o;r===void 0||r==="neutral"||(t===null||fa(r)>fa(t.severity))&&(t={severity:r,label:oo(o)})}return t}function Za({badges:e}){return s.jsx(s.Fragment,{children:e.map(t=>s.jsx(Nm,{entry:t},t.id))})}function Nm({entry:e}){const t=Qn(e),{tone:n}=t;return cr(n===void 0||n==="neutral"?null:{id:e.id,severity:n,label:oo(t)}),null}function Dm({summary:e,announcement:t}){return s.jsxs(s.Fragment,{children:[s.jsx(_e,{text:e.label,focusable:!0,children:s.jsx(zm,{children:s.jsx(tr,{severity:e.severity})})}),s.jsx(wt,{visuallyHidden:!0,assertive:!0,children:t})]})}const zm=k.span`
  display: inline-flex;
  align-items: center;
  padding: var(--inset-chip);
`,Bm=k.div`
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: var(--gap-panel-aside);
  pointer-events: auto;
`;function Hm(e){return e.hoverTitle?s.jsx(Wm,{...e}):s.jsx(wl,{...e,hoverTitleId:void 0})}function Wm(e){const t=p.useId();return s.jsx(wl,{...e,hoverTitleId:t})}function wl({panelTitle:e,compactTitle:t,panelAside:n,panelBadges:o,panelStatus:r,panelToolbar:a,panelFilter:l,panelFooter:i,panelTrend:c,inactive:d,fitToSize:u,hoverTitle:f,hoverTitleId:g,panelSidebar:m,sidebarSide:v,sidebarSize:x,sidebarPlacement:b,sections:E,sectionMinWidth:$=im,children:S,...M}){const R=C0(),A=ua("actions"),O=ua("sections"),y=Sm(o,R),z=y.map(Qn).filter(q=>q.tone===void 0||q.tone==="neutral").map(q=>oo(q)).join("\0"),G=p.useMemo(()=>z===""?[]:z.split("\0"),[z]),N=y.length===0?null:y.map(q=>{const oe=Qn(q),{label:le,tone:qe,title:Ve}=oe;return s.jsx(_e,{text:Ve,focusable:!0,children:s.jsx(Zn,{tone:qe,held:oe.held,report:qe===void 0||qe==="neutral"?void 0:{id:q.id,label:oo(oe)},children:le})},q.id)}),L=l===void 0?a:s.jsxs(s.Fragment,{children:[a,s.jsx(Im,{children:Zi(l)})]}),T=r??null,V=T!==null&&T!=="none"&&T!=="live"?T:null;cr(V?{id:"stream",severity:Mo(V),label:ha(V)??""}:null);const te=N0(),ge=te!==null&&y.some(q=>q.id===te.id),Q=V===null?null:ha(V),me=ge?null:te!==null?s.jsx(Mm,{summary:te}):V===null||Q===null?null:s.jsx(_e,{text:`Telemetry stream: ${Q}`,focusable:!0,children:s.jsx(Zn,{tone:Mo(V),size:"sm",children:Q})}),re=te?.label??Q,we=re===null||re===""?"":typeof e=="string"?`${e}: ${re}`:`Status: ${re}`,Y=n===void 0&&me===null&&N===null&&!A?void 0:s.jsx(om,{controls:n===void 0&&!A?null:s.jsxs(s.Fragment,{children:[n,A&&s.jsx(Tn,{segment:"actions",props:Cn})]}),readouts:N===null&&me===null?null:s.jsxs(s.Fragment,{children:[N,me]})}),de=te??Om(y)??(V===null||Q===null?null:{severity:Mo(V),label:Q}),ke=de?.severity!=="nogo"?void 0:typeof e=="string"?`${e}: ${de.label}`:`Status: ${de.label}`,j=n===void 0&&de===null&&!A?y.length===0?void 0:s.jsx(Za,{badges:y}):s.jsxs(s.Fragment,{children:[n,A&&s.jsx(Tn,{segment:"actions",props:Cn}),s.jsx(Za,{badges:y}),de!==null&&s.jsx(Dm,{summary:de,announcement:ke})]}),P=d!==void 0,Z=P?[]:p.Children.toArray(E),ve=Z.length>0,be=S===void 0&&!O&&!u&&Z.length===1&&Um(Z[0]),ie=[];for(const q of Z){const oe=!u&&p.isValidElement(q)&&q.props.fill===!0,le=ie.at(-1);!oe&&le!==void 0&&!le.fill?le.nodes.push(q):ie.push({fill:oe,nodes:[q]})}ve&&!ie.some(q=>!q.fill)&&ie.push({fill:!1,nodes:[]});const Ye=ie.reduce((q,oe,le)=>oe.fill?q:le,-1),ze=q=>Math.max(1,q.filter(oe=>!(p.isValidElement(oe)&&oe.props.full===!0)).length),je=[];for(const q of ie){const oe=je.length;if(q.fill){je.push(q.nodes[0]);continue}je.push(s.jsxs(lm,{$min:$,$columns:ze(q.nodes),children:[q.nodes,oe===Ye&&s.jsx(Tn,{segment:"sections",props:Cn})]},`sections-${oe}`))}const He=P?s.jsx(Fc,{reason:d}):ve?s.jsxs(s.Fragment,{children:[S,je]}):S,Pe=s.jsxs(vl,{fitToSize:u,loneFrame:be,hoverTitle:f,children:[s.jsxs(Rm,{children:[s.jsx(ol,{tiny:f}),!f&&s.jsx(ul.Provider,{value:G,children:s.jsx(Lm,{title:e,compactTitle:t,aside:Y,toolbar:L})})]}),u?s.jsx(cm,{hoverTitle:f,children:He}):He,!ve&&!P&&s.jsx(Tn,{segment:"sections",props:Cn})]});return s.jsx(V0,{children:s.jsxs(to,{$railTravels:!0,$hoverTitle:f,...f?{tabIndex:0,role:"group","aria-labelledby":g,"data-tiny-panel":""}:{},...M,children:[s.jsx(bl,{railBandAbove:!0,children:m===void 0||P?Pe:s.jsxs(km,{side:v,size:x,placement:b,railBand:!0,children:[Pe,s.jsx(xl,{children:m})]})}),!P&&c!==void 0&&s.jsx(Tm,{render:c}),!P&&i!==void 0&&s.jsx(yl,{children:i}),f&&s.jsxs(Pm,{"data-panel-hover-title":"",children:[s.jsx(Fm,{as:"h3",id:g,children:e}),j!==void 0&&s.jsx(Bm,{children:j})]}),s.jsx(wt,{visuallyHidden:!0,children:f&&ke!==void 0?"":we})]})})}function Um(e){if(!p.isValidElement(e)||e.type!==Ds||e.props.fill!==!0)return!1;let t=e.props.children;for(;;){const n=p.Children.toArray(t).filter(r=>!(p.isValidElement(r)&&r.type===i0));if(n.length!==1)return!1;const[o]=n;if(!p.isValidElement(o))return!1;if(o.type===qg)return!0;if(o.type!==p.Fragment&&typeof o.type!="string")return!1;t=o.props.children}}const tw=Object.assign(Hm,{Context:ll,Delay:ol,Container:to,Header:fl,Toolbar:pl,Footer:yl,Title:dl,Glow:bl,Body:vl,Section:Ds,Sidebar:xl}),Xm={center:"center",start:"start",baseline:"baseline",stretch:"stretch"};function nw({cols:e,minColWidth:t,fit:n=!1,gap:o="related-dense",rowGap:r,align:a="center",squares:l=!1,squareHeadingPx:i=0,squareHeadingMinPx:c,minRowHeight:d,children:u,...f}){const{justify:g="stretch",...m}=f;if(l){const v=p.Children.toArray(u).length,x=t??"120px",b=s.jsx(Vm,{$count:v,$min:x,$headingPx:i,$gap:Bt[o],$rowMin:d,children:s.jsx(Km,{$count:v,$min:x,$headingPx:i,$gap:Bt[o],$rowMin:d,$headingMin:c,"data-grid-squares":"",children:u})});return s.jsx(Ym,{$rowMin:d,...m,children:d===void 0?b:s.jsx(qm,{children:b})})}return s.jsx(Gm,{$cols:e,$minColWidth:t,$fit:n,$gap:o,$rowGap:r,$align:a,$justify:g,...m,children:u})}const Gm=k.div`
  display: grid;
  align-items: ${({$align:e})=>Xm[e]};
  justify-items: ${({$justify:e})=>e};
  gap: ${({$gap:e,$rowGap:t})=>t?`${Bt[t]} ${Bt[e]}`:Bt[e]};
  grid-template-columns: ${({$cols:e,$minColWidth:t,$fit:n})=>e||(t?`repeat(${n?"auto-fit":"auto-fill"}, minmax(min(${t}, 100%), 1fr))`:"1fr")};
`,Ym=k.div`
  container: grid-squares-width / inline-size;
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  flex-direction: column;
  ${({$rowMin:e})=>e&&`
  flex-basis: 0;
  min-height: ${e};
`}
`,qm=k(Or)`
  & > [data-scroll-area-inner] {
    display: flex;
    flex-direction: column;
  }
`,Vm=k.div`
  container: grid-squares / size;
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  ${({$count:e,$min:t,$headingPx:n,$gap:o,$rowMin:r})=>d0(e,t,n,o,r)}
`,Km=k.div`
  --cols: 1;
  --rows: ${({$count:e})=>e};
  display: grid;
  flex: 1 1 0;
  min-height: 0;
  grid-template-columns: repeat(var(--cols), minmax(0, 1fr));
  grid-template-rows: repeat(var(--rows), minmax(0, 1fr));
  gap: ${({$gap:e})=>e};
  ${({$count:e,$min:t,$headingPx:n,$rowMin:o})=>u0(e,t,n,o)}
  & > * {
    container-type: size;
    min-width: 0;
    min-height: 0;
  }
  ${({$headingPx:e,$headingMin:t})=>h0(e,t)}
`,Zm={telemetry:{bg:"var(--color-go-status)",fg:"var(--color-accent-fg)",border:"var(--color-go-status)"},control:{bg:"var(--color-tag-dark-brown-bg)",fg:"var(--color-tag-yellow-fg)",border:"var(--color-tag-dark-brown-border)"},system:{bg:"var(--color-tag-blue-bg)",fg:"var(--color-tag-blue-fg)",border:"var(--color-tag-blue-border)"},kos:{bg:"var(--color-tag-purple-bg)",fg:"var(--color-tag-purple-fg)",border:"var(--color-tag-blue-border)"}},Qm={bg:"var(--color-surface-panel)",fg:"var(--color-text-dim)",border:"var(--color-border-subtle)"};function Jm(e){return Zm[e]??Qm}function ow({label:e,symbol:t,name:n=!1,...o}){const r=Jm(e);return s.jsxs(ev,{$bg:r.bg,$fg:r.fg,$border:r.border,$symbol:t!==void 0,$name:n,...o,children:[t!==void 0&&s.jsx(tv,{$name:n,"aria-hidden":"true",children:s.jsx(nv,{children:t})}),t!==void 0?s.jsx(ov,{$name:n,children:e}):e]})}const ev=k.span`
  display: ${({$symbol:e})=>e?"inline-flex":"inline-block"};
  ${({$symbol:e,$name:t})=>e?I`padding: 0;`:t?I`padding: 0 var(--gap-glyph);`:I`padding: var(--inset-chip);`}
  border-radius: var(--radius-regular);
  ${({$symbol:e})=>e&&"overflow: hidden;"}
  ${({$name:e})=>e?I`
          font-size: var(--font-size-compact);
        `:I`
          font-size: var(--font-size-caption);
          font-weight: var(--font-weight-semibold);
          letter-spacing: calc(0.08em * var(--tracking-scale));
          text-transform: uppercase;
        `}

  ${({$bg:e,$fg:t,$border:n})=>I`
    background: ${e};
    color: ${t};
    border: var(--border-width-hairline) solid ${n};
  `}
`,tv=k.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  ${({$name:e})=>e?I`padding: 0 var(--gap-glyph);`:I`padding: var(--inset-chip);`}
  background: currentColor;
`,nv=k.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1.3em;
  font-weight: 800;
  line-height: var(--line-height-flush);
  color: var(--color-surface-panel);
`,ov=k.span`
  ${({$name:e})=>e?I`padding: 0 var(--gap-glyph) 0 var(--gap-glyph-tray);`:I`padding: var(--inset-chip);`}
`,kl=p.createContext(void 0);function rw({marks:e,children:t}){return s.jsx(kl.Provider,{value:e,children:t})}function rv(){return p.useContext(kl)}const $l=.89,Br=.45;function _l({kind:e,x:t,y:n,scale:o=1,ghost:r=!1}){const a=he[e],l=a.canvasRadius*o,i={fill:a.color,opacity:r?Br:void 0,"data-reckoning-mark":e,"aria-hidden":!0};if(e==="held"){const d=l*$l;return s.jsx("rect",{x:t-d,y:n-d,width:2*d,height:2*d,...i})}const c=`${t},${n-l} ${t+l},${n+l*.8} ${t-l},${n+l*.8}`;return s.jsx("polygon",{points:c,...i})}function jl(e,t,n){return getComputedStyle(e).getPropertyValue(t).trim()||n}function Qa(e,t,n,o,r,{ghost:a=!1,scale:l=1}={}){const i=he[n],c=i.canvasRadius*l;if(t.save(),t.globalAlpha=a?Br:1,t.fillStyle=jl(e,i.cssVar,i.fallback),t.beginPath(),n==="held"){const d=c*$l;t.rect(o-d,r-d,2*d,2*d)}else t.moveTo(o,r-c),t.lineTo(o+c,r+c*.8),t.lineTo(o-c,r+c*.8),t.closePath();t.fill(),t.restore()}function aw(e,t,{held:n,modelled:o},r={}){n!==void 0&&o!==void 0&&(t.save(),t.globalAlpha=Br,t.strokeStyle=jl(e,he.modelled.cssVar,he.modelled.fallback),t.lineWidth=1,t.setLineDash([2,3]),t.beginPath(),t.moveTo(n.x,n.y),t.lineTo(o.x,o.y),t.stroke(),t.restore()),n!==void 0&&Qa(e,t,"held",n.x,n.y,{...r,ghost:o!==void 0}),o!==void 0&&Qa(e,t,"modelled",o.x,o.y,r)}const ro=14,Ge=4,Xe=6,av=6,Ja=12,Fe=6,pn=8,In=4.5,nr=4,sv=12,iv=190,lv=80;function dn(e,t){return t<1?"":e.length<=t?e:`${e.slice(0,Math.max(1,t-1))}…`}function cv(e,t,n,o){const r=o??e,a=r.x1-r.x0,l=e.y1-e.y0,i=a>=iv&&l>=lv,c=i||o!==void 0,d=i||o?n:n.filter(A=>!A.detail),u=a-Fe*2-Ge*2-pn-nr,f=o!==void 0,g=Math.floor(u/Xe),m=A=>dn(A.value??Xn,g-(A.currency?A.currency.length+2:0)),v=A=>{const O=A.value??Xn;if(f)return dn(A.label,g);if(i)return`${A.label} ${O}`;const y=Math.floor((u-O.length*Xe)/Xe)-1-(A.modelled?2:0),z=dn(A.label,Math.min(y,sv));if(z!=="")return`${z} ${O}`;const G=Math.floor(u/Xe)-(A.modelled?2:0);return dn(O,G)},x=A=>(i||f)&&A.currency?A.currency:"",b=A=>x(A)?av+x(A).length*Xe+(A.modelled?Ja:0):A.modelled?Ja:0,E=i?0:pn+nr,$=Math.floor((a-Fe*2-Ge*2)/Xe),S=Math.max(...d.map(A=>f?E+Math.max(v(A).length*Xe,m(A).length*Xe+b(A)):E+v(A).length*Xe+b(A)),c?Math.min(t.length,$)*Xe:0),M=c?1:0,R=(d.length*(f?2:1)+M)*ro+Ge*2;return{full:i,named:c,headingChars:$,stacked:f,rows:d,text:v,valueText:m,currencyText:x,cardW:f?a:Math.min(S+Ge*2,a-Fe*2),cardH:R,headRows:M,fits:R<=l-Fe*2}}function dv(e,t,n,o,r){const a=(l,i)=>l>=t&&l<=t+o&&i>=n&&i<=n+r;for(let l=1;l<e.cx.length;l++){const[i,c,d,u]=[e.cx[l-1],e.cy[l-1],e.cx[l],e.cy[l]];if(![i,c,d,u].every(Number.isFinite))continue;const f=Math.max(1,Math.ceil(Math.hypot(d-i,u-c)/ro));for(let g=0;g<=f;g++)if(a(i+(d-i)*g/f,c+(u-c)*g/f))return!0}return!1}function Hr({x:e,plot:t,heading:n,rows:o,column:r,avoid:a=[],traces:l=[]}){const i=cv(t,n,o,r),{rows:c,cardW:d,cardH:u,fits:f}=i,g=t.y0+Fe,m=c.flatMap(y=>y.y===void 0||y.y===null?[]:[y.y]),v=(y,z)=>m.every(G=>e+In<y||e-In>y+d||G+In<z||G-In>z+u),x=t.x1-e-Fe,b=x>=d||x>=e-t.x0,E=y=>Math.max(t.x0+Fe,Math.min(t.x1-Fe-d,y)),$=b?[e+Fe,e-Fe-d]:[e-Fe-d,e+Fe],S=[g,t.y1-Fe-u].flatMap(y=>$.map(z=>({cardX:E(z),cardY:y}))),M=(y,z)=>l.every(G=>!dv(G,y,z,d,u)),R=(y,z)=>a.every(G=>y+d<G.x0||y>G.x1||z+u<G.y0||z>G.y1),A=S.find(y=>v(y.cardX,y.cardY)&&M(y.cardX,y.cardY)&&R(y.cardX,y.cardY))??S.find(y=>v(y.cardX,y.cardY)&&R(y.cardX,y.cardY))??S.find(y=>v(y.cardX,y.cardY)&&M(y.cardX,y.cardY))??S.find(y=>v(y.cardX,y.cardY)),O=f?r?{cardX:r.x0,cardY:r.y0+Fe}:A:void 0;return{layout:i,place:O}}function sw(e){return Hr(e).place!==void 0}function uv(e){const{layout:t,place:n}=Hr(e);if(n!==void 0)return{x0:n.cardX,y0:n.cardY,x1:n.cardX+t.cardW,y1:n.cardY+t.cardH}}function hv({x:e,plot:t,heading:n,rows:o,column:r,avoid:a,traces:l}){const{layout:i,place:c}=Hr({x:e,plot:t,heading:n,rows:o,column:r,avoid:a,traces:l}),{full:d,named:u,headingChars:f,stacked:g,rows:m,text:v,valueText:x,currencyText:b,cardW:E,cardH:$,headRows:S}=i,M=c!==void 0,R=c?.cardX??0,A=c?.cardY??0,O=y=>y+Ge+(d?0:pn+nr);return s.jsxs("g",{pointerEvents:"none","data-plot-crosshair":"",children:[s.jsx("line",{x1:e,y1:t.y0,x2:e,y2:t.y1,stroke:"var(--color-text-primary)",strokeWidth:1,opacity:.7}),m.map(y=>y.y===void 0||y.y===null?null:s.jsx("circle",{cx:e,cy:y.y,r:3.5,fill:y.color,stroke:"var(--color-text-primary)",strokeWidth:1},y.id)),M&&s.jsxs("g",{"data-plot-crosshair-card":"",children:[s.jsx("rect",{x:R,y:A,width:E,height:$,rx:3,fill:"var(--color-surface-panel)",stroke:"var(--color-border-strong)"}),u&&s.jsx("text",{x:R+Ge,y:A+Ge+10,fill:"var(--color-text-muted)",fontSize:10,children:dn(n,f)}),m.map((y,z)=>{const G=g?2:1,N=A+Ge+(z*G+S)*ro+10,L=N+(g?ro:0);return s.jsxs("g",{"data-plot-crosshair-row":y.id,children:[!d&&s.jsx("rect",{x:R+Ge,y:N-8,width:pn,height:pn,fill:y.color,"data-plot-crosshair-swatch":""}),s.jsx("text",{x:O(R),y:N,fill:y.value===null||g?"var(--color-text-faint)":y.color,fontSize:10,style:{whiteSpace:"pre"},children:v(y)}),g&&s.jsx("text",{x:O(R),y:L,fill:y.value===null?"var(--color-text-faint)":y.color,fontSize:10,style:{whiteSpace:"pre"},children:x(y)}),y.modelled&&s.jsx(_l,{kind:"modelled",x:R+E-Ge-b(y).length*Xe-(b(y)?8:4),y:L-3}),b(y)&&s.jsx("text",{x:R+E-Ge,y:L,textAnchor:"end",fill:"var(--color-text-faint)",fontSize:10,children:b(y)})]},y.id)})]})]})}const es=720,fv=110,pv=200,ts=56,gv=20,mv=112,vv=260,xv=.4,bv=300;function yv({width:e,height:t,contentWidth:n,legendHeight:o=0,cardHeight:r=0}){const a=Math.max(mv,Math.ceil(n));if((t>e||e<es)&&t>=pv)return{placement:"below"};if(e<es||t<fv||a>Math.min(vv,e*xv)||e-a<bv)return{placement:"overlay"};const i=t>=ts+o+r;return!i&&t<ts+gv+r?{placement:"overlay"}:{placement:"beside",columnWidth:a,legendBelow:!i}}const wv={combination:"computed from several readings of the same moment","kepler-propagation":"propagated forward on two-body motion","linear-dead-reckoning":"carried forward at the last observed velocity","live-run":"flown forward from the latest readings with the controls as they are","powered-integration":"integrated forward through the burn","rate-integration":"integrated forward at the last observed rate"};function kv(e){return wv[e]}const ns=4;function $v({clusters:e,plotY0:t,plotY1:n}){return s.jsx(s.Fragment,{children:e.map(o=>{const r=Math.min(o.from,o.lines[0]-ns),a=Math.max(o.to,o.lines[o.lines.length-1]+ns);return s.jsx(_e,{text:o.name,focusable:!0,children:s.jsxs("g",{role:"img","aria-label":o.name,"data-chart-mark":"",children:[s.jsx("title",{}),s.jsx("rect",{x:r,y:t,width:a-r,height:n-t,fill:"transparent"}),o.lines.map((l,i)=>s.jsx("line",{x1:l,y1:t,x2:l,y2:n,stroke:"var(--color-text-muted)",strokeWidth:1},i)),s.jsx("text",{x:o.from,y:n-4,fill:"var(--color-text-primary)",stroke:"var(--color-surface-panel)",strokeWidth:3,paintOrder:"stroke",fontSize:10,children:o.label})]})},o.id)})})}const Ft=4,Ln=3,or=6;function _v(e,t){return e.x0<t.x1&&e.x1>t.x0&&e.y0<t.y1&&e.y1>t.y0}function jv(e,t){const n=(o,r)=>o>=t.x0&&o<=t.x1&&r>=t.y0&&r<=t.y1;if(e.cx.length===1)return Number.isFinite(e.cx[0])&&n(e.cx[0],e.cy[0]);for(let o=1;o<e.cx.length;o++){const[r,a,l,i]=[e.cx[o-1],e.cy[o-1],e.cx[o],e.cy[o]];if(![r,a,l,i].every(Number.isFinite))continue;const c=Math.max(1,Math.ceil(Math.hypot(l-r,i-a)/or));for(let d=0;d<=c;d++)if(n(r+(l-r)*d/c,a+(i-a)*d/c))return!0}return!1}function Sv({plot:e,card:t,traces:n,obstacles:o}){if(t.width<=0||t.height<=0||t.width>e.x1-e.x0-Ft*2||t.height>e.y1-e.y0-Ft*2)return;const r=e.x0+Ft,a=e.x1-Ft-t.width,l=e.y0+Ft,i=e.y1-Ft-t.height;return[{x:a,y:l},{x:r,y:i},{x:a,y:i},{x:r,y:l}].find(d=>{const u={x0:d.x-Ln,y0:d.y-Ln,x1:d.x+t.width+Ln,y1:d.y+t.height+Ln};return!n.some(f=>jv(f,u))&&!o.some(f=>_v(u,f))})}function Mv(e){const t=[],n=[];let o=!0;for(let r=e.y0;r<=e.y1+or;r+=or){const a=Math.min(r,e.y1);t.push(o?e.x0:e.x1,o?e.x1:e.x0),n.push(a,a),o=!o}return{cx:t,cy:n}}const Ev=6,rr=3;function os(e,t){const n=e.map(c=>c.mark.label).join(", "),o=n.length*Ev,r=e[0].px,a=e[e.length-1].px,l=r+rr,i=l+o<=t?l:a-rr-o;return{id:e.map(c=>c.mark.id).join(" "),lines:e.map(c=>c.px),label:n,name:e.map(c=>c.mark.name).join("; "),from:i,to:i+o}}function Av(e,t,n,o){const r=Math.min(...n),a=Math.max(...n),l=e.filter(c=>c.x>=r&&c.x<=a).map(c=>({mark:c,px:t(c.x)})).sort((c,d)=>c.px-d.px),i=[];for(const c of l){let d=[c],u=os(d,o),f=i[i.length-1];for(;f&&u.from<f.cluster.to+rr;)i.pop(),d=[...f.run,...d],u=os(d,o),f=i[i.length-1];i.push({run:d,cluster:u})}return i.map(c=>c.cluster)}function Rv(e,t){return e?.includes(t)??!1}function rs(e,t){const{reckoned:n,spans:o}=e.data;return n?.some(r=>t>=r.from&&t<=r.to)?"modelled":o?.some(r=>t>=r.from&&t<=r.to&&r.status==="recorded")?"recorded":"measured"}function Tv(e){const{x:t,y:n,y2:o}=e.data;let r=!0;for(let l=0;l<t.length;l++)if(!Number.isFinite(t[l])||l>0&&t[l]<t[l-1]){r=!1;break}if(r)return e;const a=t.map((l,i)=>i).filter(l=>Number.isFinite(t[l])).sort((l,i)=>t[l]-t[i]||l-i);return{...e,data:{x:a.map(l=>t[l]),y:a.map(l=>n[l]),...o?{y2:a.map(l=>o[l])}:{}}}}function Cv(e,t,n){const o=e.data.x,r=e.data.y,a=Math.min(o.length,r.length);if(a===0||t<o[0]||t>o[a-1])return null;let l=0,i=a-1;for(;l<i;){const v=l+i>>1;o[v]<t?l=v+1:i=v}const c=l,d=Math.max(0,c-1);if(o[c]!==t&&c>0&&Rv(e.data.breaks,c))return null;const u=t-o[d]<=o[c]-t?d:c;if(n!==void 0&&Math.abs(o[u]-t)>n)return null;const f=o[c]-o[d];if(e.readBetween&&f>0&&o[c]!==t){const v=r[d]+(r[c]-r[d])*(t-o[d])/f;return Number.isFinite(v)?{index:u,x:t,y:v,currency:rs(e,u)}:null}const g=r[u];if(!Number.isFinite(g))return null;const m=e.data.y2?.[u];return{index:u,x:o[u],y:g,...m!==void 0&&Number.isFinite(m)?{y2:m}:{},currency:rs(e,u)}}function Iv(e){const t=new Set;for(const n of e)if(!((n.type??"line")==="band"&&!n.data.y2))for(const o of n.data.x)Number.isFinite(o)&&t.add(o);return[...t].sort((n,o)=>n-o)}function as(e,t,n){if(e.length===0)return null;if(t===null)return e[e.length-1];let o=0,r=e.length-1;for(;o<r;){const l=o+r>>1;e[l]<t?o=l+1:r=l}let a=o+n;return e[o]!==t&&n>0&&(a-=1),e[Math.max(0,Math.min(e.length-1,a))]}function Lv({x:e,y:t,size:n,color:o,text:r}){const a=n/2,l=`M 0 ${-a} L ${a} ${a*.8} L ${-a} ${a*.8} Z`,i=`M -0.9 ${-a*.42} H 0.9 V ${a*.2} H -0.9 Z`,c=`M -0.9 ${a*.4} H 0.9 V ${a*.64} H -0.9 Z`;return s.jsx(_e,{text:r,focusable:!0,children:s.jsxs("g",{role:"img","aria-label":r,"data-limit-crossing":"",transform:`translate(${e} ${t})`,children:[s.jsx("title",{}),s.jsx("circle",{r:12,fill:"transparent"}),s.jsx("path",{d:`${l} ${i} ${c}`,fillRule:"evenodd",fill:"var(--color-warn-mark)"}),s.jsx("path",{d:l,fill:"none",stroke:o,strokeWidth:1.5,strokeLinejoin:"round"})]})})}function Sl(e,t,n){return n==="above"?e>=t:e<=t}function Pv({y:e,cx:t,cy:n,limit:o,limitY:r,bad:a,breaks:l=[],step:i=!1,minGapPx:c}){const d=(b,E,$)=>{if(!E)return{index:b,x:t[b],y:n[b],entered:!1};if($===null)return{index:b,x:t[b],y:r,entered:!0};const S=n[b]-n[$],M=S===0?1:(r-n[$])/S;return{index:b,x:t[$]+(t[b]-t[$])*M,y:r,entered:!0}},u=new Set(l),f=[];let g=null,m=!1,v=!1,x=Number.NEGATIVE_INFINITY;for(let b=0;b<e.length;b++){if(!Number.isFinite(e[b])){g=null;continue}const E=Sl(e[b],o,a);if(E&&!v){const $=d(b,m,i||u.has(b)?null:g),S=f[f.length-1];S!==void 0&&$.x-x<c?S.spells++:f.push({...$,spells:1}),x=$.x}v=E,m=!0,g=b}return f}const Fv=1;function Ov(e,t,n,o,r){const a=n.to;if(a<1||a>=e.length)return!1;const l=o(e[a-1]),i=o(e[a]),c=r(t[a-1]),d=r(t[a]);return i>l?n.t.some((u,f)=>{const g=o(u),m=c+(d-c)*(g-l)/(i-l);return Math.abs(r(n.v[f])-m)>Fv}):!1}function Po(e,t,n,o){const r=t-e;if(r===0){const a=(n+o)/2;return()=>a}return a=>n+(a-e)/r*(o-n)}function ar(e,t,n=5){if(e===t)return Array.from({length:n},()=>e);const r=(t-e)/(n-1),a=10**Math.floor(Math.log10(r)),i=([1,2,2.5,5,10].find(g=>g*a>=r)??10)*a,c=Math.ceil(e/i)*i,d=[];for(let g=0;d.length<n;g++){const m=c+g*i;if(m>t+i*.01)break;d.push(m)}if(d.length>=2)return d;const u=Math.floor(e/i)*i,f=Math.ceil(t/i)*i;return f>u?[u,f]:[u,u+i]}function Ml(e,t){const n=Math.floor(e/1e3);if(t>=36e5){const a=Math.floor(n/3600),l=Math.floor(n%3600/60),i=n%60;return`${a}:${String(l).padStart(2,"0")}:${String(i).padStart(2,"0")}`}const o=Math.floor(n/60),r=n%60;return`${o}:${String(r).padStart(2,"0")}`}function ss(e,t,n,o,r=[]){if(e.length===0)return"";const a=[];let l=!1;for(let i=0;i<e.length;i++){if(!bo(e[i],t[i])){l=!1;continue}const c=n(e[i]).toFixed(2),d=o(t[i]).toFixed(2),u=!l||r.includes(i);a.push(`${u?"M":"L"}${c},${d}`),l=!0,u&&El(e,t,i,r)&&a.push(`L${c},${d}`)}return a.join(" ")}function bo(e,t){return Number.isFinite(e)&&Number.isFinite(t)}function El(e,t,n,o){return n+1>=e.length||o.includes(n+1)||!bo(e[n+1],t[n+1])}function Nv(e,t,n,o,r=[]){if(e.length===0)return"";const a=[];let l=null;for(let i=0;i<e.length;i++){if(!bo(e[i],t[i])){l=null;continue}const c=n(e[i]).toFixed(2),d=o(t[i]).toFixed(2);if(l===null||r.includes(i)){a.push(`M${c},${d}`),El(e,t,i,r)&&a.push(`L${c},${d}`),l=d;continue}a.push(`H${c}`),d!==l&&a.push(`V${d}`),l=d}return a.join(" ")}function Dv(e,t,n,o,r,a=[],l=[],i=[]){if(e.length===0)return[];if(l.length===0&&i.length===0)return[{d:r(e,t,n,o,a)}];function c(x,b){const E=new Array(e.length);for(const $ of x){const S=Math.min(e.length-1,$.to);for(let M=Math.max(0,$.from);M<=S;M++)E[M]=b($)}return E}const d=c(l,x=>x.status),u=c(i,x=>x.basis),f=new Set(a),g=[];let m=0;const v=(x,b)=>{const E=x>0&&!f.has(x)?x-1:x,$=R=>R.slice(E,b+1),S=[];for(const R of a)R>E&&R<=b&&S.push(R-E);const M=r($(e),$(t),n,o,S);M!==""&&g.push({status:d[x],basis:u[x],d:M})};for(let x=1;x<=e.length;x++)(x===e.length||d[x]!==d[m]||u[x]!==u[m])&&(v(m,x-1),m=x);return g}function wn(e,t,n,o,r,a=[]){if(e.length===0)return"";const l=Math.min(e.length,t.length,n.length),i=[[]];for(let d=0;d<l;d++)a.includes(d)&&i[i.length-1].length>0&&i.push([]),bo(e[d],t[d])&&Number.isFinite(n[d])&&i[i.length-1].push(d);const c=[];for(const d of i)if(d.length!==0){d.forEach((u,f)=>{const g=o(e[u]).toFixed(2),m=r(n[u]).toFixed(2);c.push(`${f===0?"M":"L"}${g},${m}`)});for(let u=d.length-1;u>=0;u--){const f=d[u],g=o(e[f]).toFixed(2),m=r(t[f]).toFixed(2);c.push(`L${g},${m}`)}c.push("Z")}return c.join(" ")}function zv(e,t,n,o){const r=[];for(const a of t){const{bandLo:l,bandHi:i,bandKind:c}=a;if(!l||!i||c===void 0)continue;const d=[];for(let f=a.from;f<=a.to&&f<e.length;f++)d.push(e[f]);const u=wn(d,l,i,n,o);u!==""&&r.push({d:u,kind:c})}return r}function Bv(e,t,n){const o=[];for(const r of e){const{bandLo:a,bandHi:l,bandKind:i}=r;if(!a||!l||i===void 0)continue;const c=wn([...r.t],[...a],[...l],t,n);c!==""&&o.push({d:c,kind:i})}return o}function Hv(e,t,n,o){const r=[],a=t.filter(({to:i,swing:c})=>c&&i>=1&&i<e.length).sort((i,c)=>i.to-c.to);for(const{to:i,swing:c}of a){if(!c)continue;let d=r.at(-1);(!d||d.to!==i-1)&&(d={x:[],lo:[],hi:[],to:i},r.push(d)),d.x.push(e[i-1],e[i]),d.lo.push(c.lo,c.lo),d.hi.push(c.hi,c.hi),d.to=i}const l=[];for(const i of r){const c=wn(i.x,i.lo,i.hi,n,o);c!==""&&l.push({d:c,kind:"bound"})}return l}function is(e,t,n,o){if(e===t){const d=(n+o)/2;return()=>d}const r=e>0?e:1e-9,a=t>r?t:r*10,l=Math.log10(r),c=Math.log10(a)-l;if(c===0){const d=(n+o)/2;return()=>d}return d=>{const u=d>0?d:r;return n+(Math.log10(u)-l)/c*(o-n)}}function Wv(e,t,n=5){if(!(e>0)||!(t>0)||t<=e)return ar(e,t,n);const o=Math.log10(e),r=Math.log10(t);if(r-o<1)return ar(e,t,n);const l=Math.ceil(o),i=Math.floor(r),c=Math.max(1,Math.ceil((i-l+1)/n)),d=[];for(let u=l;u<=i;u+=c)d.push(10**u);return d.length>0?d:[e,t]}const Fo=.86,ls=[[0,-1.15],[1.05,.8],[-1.05,.8]],cs=.3,Ne={cssVar:"--color-accent-fg",color:"var(--color-accent-fg)",fallback:"rgb(0 255 136)",lost:{cssVar:"--color-nogo-mark",color:"var(--color-nogo-mark)",fallback:"rgb(255 77 77)"},squareHalf:Fo,triangle:ls,outlineWidth:cs,keylineWidth:.2,reach:Math.max(Math.hypot(Fo,Fo),...ls.map(([e,t])=>Math.hypot(e,t)))+cs/2},Uv={"aria-hidden":!0};function Al(e,t,n,o){const r=Ne.squareHalf;return(e==="modelled"?Ne.triangle:[[-r,-r],[r,-r],[r,r],[-r,r]]).map(([l,i])=>[t+l*o,n+i*o])}const Rl=[{ring:"light",color:"rgb(250 250 250)",widths:2},{ring:"dark",color:"rgb(5 5 5)",widths:1}];function Tl(e,t,n){const o=e==="current"?0:Ne.outlineWidth;return t*(o+2*n*Ne.keylineWidth)}function Xv({x:e,y:t,r:n,state:o="current",keyline:r=!1}){const a=o==="current"?"":Al(o,0,0,n).map(([l,i])=>`${l},${i}`).join(" ");return s.jsxs("g",{"data-vessel-mark":o,transform:`translate(${e} ${t})`,...Uv,children:[r&&Rl.map(({ring:l,color:i,widths:c})=>{const d={"data-vessel-keyline":l,fill:"none",stroke:i,strokeWidth:Tl(o,n,c),strokeLinejoin:"round"};return o==="current"?s.jsx("circle",{r:n,...d},l):s.jsx("polygon",{points:a,...d},l)}),o==="current"?s.jsx("circle",{r:n,fill:Ne.color}):s.jsx("polygon",{points:a,fill:o==="lost"?"none":he[o].color,stroke:o==="lost"?Ne.lost.color:Ne.color,strokeWidth:n*Ne.outlineWidth,strokeLinejoin:"round"})]})}function Bn(e,t,n){return getComputedStyle(e).getPropertyValue(t).trim()||n}function Cl(e,t,n,o,r){if(e.beginPath(),t==="current"){e.arc(n,o,r,0,Math.PI*2);return}Al(t,n,o,r).forEach(([a,l],i)=>{i===0?e.moveTo(a,l):e.lineTo(a,l)}),e.closePath()}function Gv(e,t,n,o,r){e.save(),e.lineJoin="round";for(const{color:a,widths:l}of Rl)Cl(e,t,n,o,r),e.strokeStyle=a,e.lineWidth=Tl(t,r,l),e.stroke();e.restore()}function Yv(e,t,n,o,r,a=4,{keyline:l=!1}={}){l&&Gv(t,n,o,r,a);const i=Bn(e,Ne.cssVar,Ne.fallback);if(t.save(),Cl(t,n,o,r,a),n==="current")t.fillStyle=i,t.fill();else{if(n!=="lost"){const c=he[n];t.fillStyle=Bn(e,c.cssVar,c.fallback),t.fill()}t.strokeStyle=n==="lost"?Bn(e,Ne.lost.cssVar,Ne.lost.fallback):i,t.lineWidth=a*Ne.outlineWidth,t.lineJoin="round",t.stroke()}t.restore()}function iw(e,t,n,o=4,r={}){const{held:a,modelled:l}=n;a!==void 0&&l!==void 0&&(t.save(),t.globalAlpha=.45,t.strokeStyle=Bn(e,he.modelled.cssVar,he.modelled.fallback),t.lineWidth=1,t.setLineDash([2,3]),t.beginPath(),t.moveTo(a.x,a.y),t.lineTo(l.x,l.y),t.stroke(),t.restore());for(const i of["lost","held","current","modelled"]){const c=n[i];c!==void 0&&Yv(e,t,i,c.x,c.y,o,r)}}const Ut=56;function Il(e,t,n,o){const r=Math.max(0,Math.min(t-1,Math.floor(n))),a=Math.max(0,Math.min(t-1,Math.floor(o))),l=Math.min(t-1,r+1),i=Math.min(t-1,a+1),c=Math.max(0,Math.min(1,n-r)),d=Math.max(0,Math.min(1,o-a)),u=e[a*t+r]+(e[a*t+l]-e[a*t+r])*c,f=e[i*t+r]+(e[i*t+l]-e[i*t+r])*c;return u+(f-u)*d}const ds=400,qv=16,Vv=8,us=.06,Kv=3.3,Zv=.6,Qv=60,Jv=40,hs=[6,12],fs=[48,96],Pn=2;function Oo(e,t,n){const o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)}function ps(e,t){const n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)}function gs(e,t){const n=t/e,o=e<=t?.07:.09,r=Kv**Math.exp(-((e-t)**2)/(2*o**2*t**2));return n**5*Math.exp(-1.25*n**4)*r}function Ll(e,t,n){if(!(e>0)||!(t>0)||!(n>0)||!Number.isFinite(e+t+n))return[];const o=Math.sqrt(n*2*Math.PI/ds),r=gs(o,o),a=[];for(let l=-Pn;l<=qv*Pn;l++){const i=ds/2**(l/Pn),c=i/e,d=Oo(hs[0],hs[1],c)*(1-Oo(fs[0],fs[1],c))*(1-Oo(t,2*t,i));if(d<=.001)continue;const u=2*Math.PI/i,f=Math.sqrt(n*u),g=Math.sqrt(Math.min(1,gs(f,o)/r)),m=(f>=o?us:us*g)/Math.sqrt(Pn),v=(Qv+(ps(l,1)-.5)*2*Jv)*Math.PI/180;a.push({kx:u*Math.sin(v),ky:u*Math.cos(v),k:u,amplitude:m/u,omega:f,phase:ps(l,2)*2*Math.PI,weight:d})}return a.slice(0,Vv)}function ex(e,t,n,o){let r=0;for(const a of e)r+=a.weight*a.amplitude*Math.cos(a.kx*t+a.ky*n-a.omega*o+a.phase);return r}const Hn=Pl(-.25,.3,.92),tx=2.6,nx=Pl(Hn[0],Hn[1],Hn[2]+1),ox=.8,rx=3,ax=.95,sx=.35,ix=235,lx=.5,cx=.35;function Pl(e,t,n){const o=Math.hypot(e,t,n);return[e/o,t/o,n/o]}function dx(e,t,n,o){const{east0:r,north0:a,dx:l,dy:i,seconds:c,colour:d,waves:u,isSea:f}=o,[g,m,v]=Hn,[x,b,E]=nx,$=u.length,S=new Float64Array($*t),M=new Float64Array($*t),R=new Float64Array($*n),A=new Float64Array($*n);for(let L=0;L<$;L++){const T=u[L];for(let V=0;V<t;V++){const te=T.kx*(r+(V+.5)*l);S[L*t+V]=Math.cos(te),M[L*t+V]=Math.sin(te)}for(let V=0;V<n;V++){const te=T.ky*(a-(V+.5)*i)-T.omega*c+T.phase;R[L*n+V]=Math.cos(te),A[L*n+V]=Math.sin(te)}}const O=new Float64Array($),y=new Float64Array($),z=u.map(L=>L.kx*L.weight*L.amplitude),G=u.map(L=>L.ky*L.weight*L.amplitude),N=u.map(L=>Zv*L.k*L.weight*L.amplitude);for(let L=0;L<n;L++)for(let T=0;T<t;T++){const V=(L*t+T)*4;if(f&&!f(T,L)){e[V+3]=0;continue}let te=0,ge=0,Q=1;for(let P=0;P<$;P++){const Z=S[P*t+T],ve=M[P*t+T],be=R[P*n+L],ie=A[P*n+L];O[P]=Z*be-ve*ie,y[P]=ve*be+Z*ie}for(let P=0;P<$;P++){const Z=$>1?1+ox*O[(P+rx)%$]:1;te-=z[P]*O[P]*Z,ge-=G[P]*O[P]*Z,Q-=N[P]*y[P]*Z}const me=1/Math.sqrt(te*te+ge*ge+Q*Q),re=(te*g+ge*m+Q*v)*me-v,we=1+tx*re;let Y=0;const de=(te*x+ge*b+Q*E)*me;if(de>ax){let P=de;for(let Z=0;Z<7;Z++)P*=P;Y=255*sx*P}const ke=Math.max(0,we-1)*cx,j=Math.min(1,we)*lx;e[V]=d.r*j+(255-d.r*j)*ke+Y,e[V+1]=d.g*j+(255-d.g*j)*ke+Y,e[V+2]=d.b*j+(255-d.b*j)*ke+Y,e[V+3]=ix}}function ms(e){const t=n=>{const o=n/255;return o<=.04045?o/12.92:((o+.055)/1.055)**2.4};return .2126*t(e.r)+.7152*t(e.g)+.0722*t(e.b)}function ux(e,t){const n=ms(t),o=Math.max(e.r,e.g,e.b,1),r=c=>({r:Math.min(255,e.r*c),g:Math.min(255,e.g*c),b:Math.min(255,e.b*c)});let a=0,l=255/o;for(let c=0;c<32;c++){const d=(a+l)/2;ms(r(d))<n?a=d:l=d}const i=r((a+l)/2);return{r:Math.round(i.r),g:Math.round(i.g),b:Math.round(i.b)}}const hx=192,fx=30,px="--color-info-mark",gx=.42;function mx(e,t){const n=e.view==="plan",o=t.scaleX,r=t.scaleYPrimary,a=1/(o(1)-o(0)),l=1/(r(1)-r(0)),i=E=>(E-o(0))*a,c=E=>(E-r(0))*l,d=Math.min(o(e.bounds.x0),o(e.bounds.x1)),u=Math.max(o(e.bounds.x0),o(e.bounds.x1)),f=Math.min(r(e.bounds.y0),r(e.bounds.y1)),g=Math.max(r(e.bounds.y0),r(e.bounds.y1)),m=n?d:Math.max(t.plotX0,d),v=n?u:Math.min(t.plotX1,u),x=n?f:Math.max(t.plotY0,f),b=n?g:Math.min(t.plotY1,g);return n&&(u<t.plotX0||d>t.plotX1||g<t.plotY0||f>t.plotY1)||!(v-m>=1&&b-x>=1)||!Number.isFinite(a+l)?null:{left:m,top:x,width:v-m,height:b-x,x0:i(m),x1:i(v),y0:c(b),y1:c(x)}}function vs(e,t){if(!t)return null;e.fillStyle=t;const n=/^#([0-9a-f]{6})$/i.exec(String(e.fillStyle));if(!n)return null;const o=Number.parseInt(n[1],16);return{r:o>>16&255,g:o>>8&255,b:o&255}}function vx(e,t,n){const o=vs(t,getComputedStyle(e).getPropertyValue(px).trim());if(!o)return null;const r=n?vs(t,n):null;return r?ux(r,o):o}function xx(e,t,n,o,r,a){const l=Ut,i=(n.x1-n.x0)/l,c=(n.y1-n.y0)/l,d=t.sea,u=o.scaleYPrimary(t.bounds.y0)<o.scaleYPrimary(t.bounds.y1),f=d&&d.size>1&&d.heights.length>=d.size*d.size?(m,v)=>{const x=u?v:l-1-v;return Il(d.heights,d.size,m/(l-1)*(d.size-1),x/(l-1)*(d.size-1))<0}:void 0,g=e.createImageData(l,l);dx(g.data,l,l,{east0:t.origin.east+n.x0,north0:t.origin.north+n.y1,dx:i,dy:c,seconds:r,colour:a,waves:Ll(Math.max(i,c),n.x1-n.x0,t.gravity),isSea:f}),e.putImageData(g,0,0)}function bx(e,t,n,o,r){const{width:a,height:l}=e.canvas,i=yx(t,n,a),c=i.length>1?(i[i.length-1]-i[0])/(i.length-1):n.x1-n.x0,d=Ll(c,n.x1-n.x0,t.gravity),u=(t.bearingDeg??90)*Math.PI/180,f=v=>(v-n.x0)/(n.x1-n.x0)*a,g=v=>(n.y1-v)/(n.y1-n.y0)*l;e.clearRect(0,0,a,l),e.beginPath(),i.forEach((v,x)=>{const b=ex(d,t.origin.east+v*Math.sin(u),t.origin.north+v*Math.cos(u),o);x===0?e.moveTo(f(v),g(b)):e.lineTo(f(v),g(b))});const m=`${r.r}, ${r.g}, ${r.b}`;e.strokeStyle=`rgba(${m}, 0.9)`,e.lineWidth=1,e.stroke(),e.lineTo(f(i[i.length-1]),l),e.lineTo(f(i[0]),l),e.closePath(),e.fillStyle=`rgba(${m}, ${gx})`,e.fill()}function yx(e,t,n){const o=(e.samples??[]).filter(r=>r>t.x0&&r<t.x1);return e.samples&&e.samples.length>1?[t.x0,...o,t.x1]:Array.from({length:n+1},(r,a)=>t.x0+a/n*(t.x1-t.x0))}function wx({layer:e,frame:t}){const n=mx(e,t),o=p.useRef(null),r=p.useRef(null);r.current=n?{layer:e,at:n,frame:t}:null;const a=n?e.view==="plan"?Ut:Math.max(1,Math.min(hx,Math.round(n.width))):0,l=n?e.view==="plan"?Ut:Math.max(1,Math.round(n.height*a/n.width)):0,i=e.tint;return p.useEffect(()=>{const c=o.current,d=c?.getContext("2d")??null;if(!c||!d||a===0||l===0)return;const u=vx(c,d,i);if(!u)return;const f=()=>{const $=r.current;if(!$)return;const S=Date.now()/1e3;$.layer.view==="plan"?xx(d,$.layer,$.at,$.frame,S,u):bx(d,$.layer,$.at,S,u)};if(f(),typeof window.matchMedia!="function"||window.matchMedia("(prefers-reduced-motion: reduce)").matches||typeof requestAnimationFrame!="function")return;let m=!0;const v=typeof IntersectionObserver=="function"?new IntersectionObserver($=>{m=$.some(S=>S.isIntersecting)}):null;v?.observe(c);let x=Number.NEGATIVE_INFINITY,b=0;const E=$=>{b=requestAnimationFrame(E),!(!m||document.hidden||$-x<1e3/fx)&&(x=$,f())};return b=requestAnimationFrame(E),()=>{cancelAnimationFrame(b),v?.disconnect()}},[a,l,i]),n?s.jsx("g",{"aria-hidden":"true","data-plot-layer":e.id,"data-plot-layer-kind":"water",children:s.jsx("foreignObject",{x:n.left,y:n.top,width:n.width,height:n.height,children:s.jsx("canvas",{ref:o,width:a,height:l,style:{display:"block",width:"100%",height:"100%",imageRendering:e.view==="plan"?"pixelated":"auto"}})})}):null}const kx={faint:.45,normal:.85,bright:1},$x=1.5,_x=5,jx=.9,rn=7,an=6,No=10,Xt=9,gt=12,Sx=6.2,Do=4,Mx=9,Ex=13,Ax=.1,gn={paintOrder:"stroke",strokeWidth:3,strokeLinejoin:"round"},zo=5,Rx=.5,Tx=.5;function yt(e){return ue[e.tone??"neutral"]}function kn(e){return Oe[e.tone??"neutral"]}function Je(e){return kx[e.emphasis??"normal"]}function ct(e,t){return t.axis==="secondary"?e.scaleYSecondary:e.scaleYPrimary}function Cx(e){const t=e.axis==="secondary"?"secondary":"primary";switch(e.kind){case"series":return{xs:e.points.map(n=>n.x),ys:e.points.map(n=>n.y),axis:t};case"region":return{xs:[...e.boundary,...e.boundaryHigh??[]].map(n=>n.x),ys:[...e.boundary,...e.boundaryHigh??[]].map(n=>n.y),axis:t};case"rule":return e.along==="y"?{xs:[],ys:[e.value],axis:t}:{xs:[e.value],ys:[],axis:t};case"marker":case"annotation":return{xs:[e.at.x],ys:[e.at.y],axis:t};default:return{xs:[],ys:[],axis:t}}}const Wr=5.8,Ot=11,xs=4;function Ix(e,t){const n=t.text.length*Wr,{frame:o}=t,r=t.anchorX+t.gap,a=r+n<=o.plotX1-4?"start":"end",l=a==="start"?r:t.anchorX-t.gap,i=a==="start"?l:l-n,c=i+n,d=f=>e.some(g=>i<g.x1&&c>g.x0&&f-Ot<g.y1&&f+2>g.y0);let u=t.anchorY+3;for(let f=0;f<xs&&d(u);f++)u+=Ot;if(d(u)){u=t.anchorY+3;for(let f=0;f<xs&&d(u);f++)u-=Ot}return u=Math.min(Math.max(u,o.plotY0+Ot),o.plotY1-Ot),e.push({x0:i,x1:c,y0:u-Ot,y1:u+2}),{x:l,y:u,anchor:a}}function Lx(e){return e.map((t,n)=>`${n===0?"M":"L"}${t.x.toFixed(2)},${t.y.toFixed(2)}`).join(" ")}function Px(e){if(e.length===0)return"";const t=[`M${e[0].x.toFixed(2)},${e[0].y.toFixed(2)}`];for(let n=1;n<e.length;n++)t.push(`H${e[n].x.toFixed(2)}`,`V${e[n].y.toFixed(2)}`);return t.join(" ")}function Fl(e,t,n){if(e.length===0)return[];const o=e[0],r=e[e.length-1],a=[...e];if(t==="right"||t==="left"){const l=t==="right"?n.plotX1:n.plotX0;a.push({x:l,y:r.y},{x:l,y:o.y})}else{const l=t==="above"?n.plotY0:n.plotY1;a.push({x:r.x,y:l},{x:o.x,y:l})}return a}function Fx(e,t){const n=[];for(const o of e){if(o.kind==="relief"||o.kind==="water"){const l=ct(t,o),{x0:i,y0:c,x1:d,y1:u}=o.bounds;n.push([{x:t.scaleX(i),y:l(c)},{x:t.scaleX(d),y:l(c)},{x:t.scaleX(d),y:l(u)},{x:t.scaleX(i),y:l(u)}]);continue}if(o.kind!=="region"||o.hatched)continue;const r=ct(t,o),a=o.boundary.map(l=>({x:t.scaleX(l.x),y:r(l.y)}));if(!(a.length<2))if(o.side==="between"){if(!o.boundaryHigh)continue;n.push([...a,...o.boundaryHigh.map(l=>({x:t.scaleX(l.x),y:r(l.y)})).reverse()])}else n.push(Fl(a,o.side,t))}return(o,r)=>n.some(a=>{let l=!1;for(let i=0,c=a.length-1;i<a.length;c=i++){const d=a[i],u=a[c];d.y>r!=u.y>r&&o<(u.x-d.x)*(r-d.y)/(u.y-d.y)+d.x&&(l=!l)}return l})}function Ox({layer:e,frame:t}){if(e.stops.length===0)return null;const n=ct(t,e),o=e.along==="y"?t.plotY1-t.plotY0:t.plotX1-t.plotX0;if(o<=0)return null;const r=e.along==="y"?t.plotY0:t.plotX0,a=e.along==="y"?n:t.scaleX,l=e.maxOpacity??Tx,i=e.tint??yt(e),c=e.blur!==void 0?Math.ceil(e.blur*3):0,d=`plot-field-${e.id}-${t.uid}`,u=`plot-field-blur-${e.id}-${t.uid}`,f=e.along==="y"?t.plotY1:t.plotX1,g=e.stops.map(m=>({offset:(a(m.at)-r)/o*100,intensity:Math.max(0,Math.min(1,m.intensity))})).sort((m,v)=>m.offset-v.offset);return s.jsxs(s.Fragment,{children:[s.jsxs("defs",{children:[s.jsx("linearGradient",{id:d,gradientUnits:"userSpaceOnUse",x1:t.plotX0,y1:t.plotY0,x2:e.along==="x"?f:t.plotX0,y2:e.along==="y"?f:t.plotY0,children:g.map((m,v)=>s.jsx("stop",{offset:`${m.offset.toFixed(2)}%`,stopColor:i,stopOpacity:l*m.intensity},v))}),e.blur!==void 0&&s.jsx("filter",{id:u,children:s.jsx("feGaussianBlur",{stdDeviation:e.blur})})]}),s.jsx("rect",{"data-plot-layer":e.id,"data-plot-layer-kind":"field",x:t.plotX0-c,y:t.plotY0-c,width:t.plotX1-t.plotX0+2*c,height:t.plotY1-t.plotY0+2*c,fill:`url(#${d})`,filter:e.blur!==void 0?`url(#${u})`:void 0})]})}const Nx=6,Nt=[[0,[26,32,40]],[.35,[36,52,56]],[.6,[58,70,66]],[.8,[90,90,74]],[1,[132,130,116]]];function Dx(e){const t=Math.max(0,Math.min(1,e));for(let n=1;n<Nt.length;n++)if(t<=Nt[n][0]){const[o,r]=Nt[n-1],[a,l]=Nt[n],i=a>o?(t-o)/(a-o):0;return[Math.round(r[0]+(l[0]-r[0])*i),Math.round(r[1]+(l[1]-r[1])*i),Math.round(r[2]+(l[2]-r[2])*i)]}return Nt[Nt.length-1][1]}const zx=[150,156,160],Bx=[200,80,70];function Hx(e,t){if(t===3)return zx;if(t!==1&&t!==2)return e;const n=.3*e[0]+.59*e[1]+.11*e[2],o=(a,l,i)=>a+(i-a)*l,r=e.map(a=>o(o(a,.5,n),.06,235));return t===1?r:r.map((a,l)=>o(a,.3,Bx[l]))}function Wx(e,t){const n=2*(t-1),o=(e%n+n)%n;return o<t?o:n-o}function Ux(e,t,n,o,r,a,l){const i=e[a*n+l],c=r?Wx(i,o):i,[d,u,f]=Hx(Dx(c/(o-1)),t[a*n+l]),g=l>0?e[a*n+l-1]:i,m=a>0?e[(a-1)*n+l]:i,v=g!==i||m!==i?.5:1;return`rgb(${Math.round(d*v)}, ${Math.round(u*v)}, ${Math.round(f*v)})`}function Xx(e,t){const{bounds:n}=e,o=ct(t,e),r=t.scaleX(n.x0),a=t.scaleX(n.x1),l=o(n.y0),i=o(n.y1),c=Math.abs(a-r)/Ut,d=Math.abs(i-l)/Ut;return!(c>0)||!(d>0)?null:{left:Math.min(r,a),top:Math.min(l,i),cellW:c,cellH:d,flipRows:l<i}}function Gx(e,t){const{size:n,values:o}=e;if(!t||n<2||o.length<n*n)return null;const{left:r,top:a,cellW:l,cellH:i,flipRows:c}=t;let d=Number.POSITIVE_INFINITY,u=Number.NEGATIVE_INFINITY;for(let M=0;M<n*n;M++){const R=o[M];if(!Number.isFinite(R))return null;R<d&&(d=R),R>u&&(u=R)}const f=u-d,g=e.bandMetres!=null&&e.bandMetres>0?e.bandMetres:null,m=e.veil,v=Math.max(2,e.bands??Nx),x=Ut,b=new Int16Array(x*x),E=new Uint8Array(x*x),$=m!=null&&m.length>=n*n;for(let M=0;M<x;M++)for(let R=0;R<x;R++){const A=R/(x-1)*(n-1),O=M/(x-1)*(n-1);$&&(E[M*x+R]=m[Math.round(O)*n+Math.round(A)]??0);const y=Il(o,n,A,O);if(g!=null){b[M*x+R]=Math.floor(y/g);continue}const z=f>0?(y-d)/f:.5;b[M*x+R]=Math.max(0,Math.min(v-1,Math.floor(z*v)))}const S=[];for(let M=0;M<x;M++){const R=c?M:x-1-M;let A=0,O="";for(let y=0;y<=x;y++){const z=y<x?Ux(b,E,x,v,g!=null,M,y):"";if(y===0){O=z;continue}z===O&&y<x||(S.push(s.jsx("rect",{x:r+A*l,y:a+R*i,width:(y-A)*l+.5,height:i+.5,fill:O},`${M}-${A}`)),A=y,O=z)}}return S}function Yx({layer:e,frame:t}){const n=Xx(e,t),{values:o,size:r,veil:a,bandMetres:l,bands:i}=e,{left:c,top:d,cellW:u,cellH:f,flipRows:g}=n??{},m=p.useMemo(()=>Gx(e,n),[o,r,a,l,i,c,d,u,f,g]);return m?s.jsx("g",{"data-plot-layer":e.id,"data-plot-layer-kind":"relief",shapeRendering:"crispEdges",opacity:Je(e),"aria-hidden":"true",children:m}):null}function qx({layer:e,frame:t}){const n=p.useId(),o=ct(t,e),r=d=>({x:t.scaleX(d.x),y:o(d.y)}),a=e.boundary.map(r);if(a.length<2)return null;const l=e.side==="between"?[...a,...(e.boundaryHigh??[]).map(r).reverse()]:Fl(a,e.side,t);if(e.side==="between"&&!e.boundaryHigh)return null;const i=e.side==="right"?t.plotX1-4:e.side==="left"?t.plotX0+11:a[a.length-1].x,c=(t.plotY0+t.plotY1)/2;return s.jsxs(s.Fragment,{children:[e.hatched&&s.jsx("defs",{children:s.jsx("pattern",{id:n,width:zo,height:zo,patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)",children:s.jsx("line",{x1:0,y1:0,x2:0,y2:zo,stroke:yt(e),strokeWidth:1,strokeOpacity:e.opacity??Rx})})}),s.jsx("polygon",{"data-plot-layer":e.id,"data-plot-layer-kind":"region","data-hatched":e.hatched?"":void 0,points:l.map(d=>`${d.x.toFixed(2)},${d.y.toFixed(2)}`).join(" "),fill:e.hatched?`url(#${n})`:yt(e),fillOpacity:e.hatched?void 0:e.opacity??Ax}),t.labels&&e.label&&s.jsx("text",{x:i,y:c,transform:`rotate(-90 ${i} ${c})`,textAnchor:"middle",fontSize:Mx,letterSpacing:"0.14em",fill:"var(--color-text-muted)",stroke:"var(--color-surface-raised)",...gn,children:e.label})]})}function Vx({layer:e,frame:t}){const n=ct(t,e),o=e.points.map(a=>({x:t.scaleX(a.x),y:n(a.y)}));if(o.length===0)return null;const r=$x*(e.weight??1);if(e.style==="scatter"){const a=e.radius===void 0?r:Math.abs(t.scaleX(e.radius)-t.scaleX(0));return s.jsx("g",{"data-plot-layer":e.id,"data-plot-layer-kind":"series",fill:yt(e),opacity:Je(e),children:o.map((l,i)=>s.jsx("circle",{cx:l.x,cy:l.y,r:a},i))})}return s.jsx("path",{"data-plot-layer":e.id,"data-plot-layer-kind":"series",d:e.style==="step"?Px(o):Lx(o),fill:"none",stroke:yt(e),strokeOpacity:Je(e),strokeWidth:r,strokeLinecap:"round",strokeLinejoin:"round",strokeDasharray:e.dashed?"5 3.5":void 0})}function Kx({layer:e,frame:t}){const n=ct(t,e),o=e.dashed??!0,r=yt(e),a=e.along==="y",l=a?n(e.value):t.scaleX(e.value);return s.jsxs(s.Fragment,{children:[s.jsx("line",{"data-plot-layer":e.id,"data-plot-layer-kind":"rule",x1:a?t.plotX0:l,x2:a?t.plotX1:l,y1:a?l:t.plotY0,y2:a?l:t.plotY1,stroke:r,strokeOpacity:Je(e),strokeWidth:1,strokeDasharray:o?"4 3":void 0}),t.labels&&e.label&&s.jsx("text",{x:a?t.plotX1-4:l+3,y:a?l-3:t.plotY0+10,textAnchor:a?"end":"start",fill:kn(e),fontSize:Xt,children:e.label})]})}function Zx({layer:e,frame:t,placed:n}){const o=ct(t,e),r=t.scaleX(e.at.x),a=o(e.at.y),l=e.across??"x",i=yt(e),c=t.labels&&e.label?Ix(n,{anchorX:r,anchorY:a,gap:rn+3,text:e.label,frame:t}):null;return s.jsxs(s.Fragment,{children:[s.jsx("line",{"data-plot-layer":e.id,"data-plot-layer-kind":"annotation",x1:l==="x"?r-rn:r,x2:l==="x"?r+rn:r,y1:l==="x"?a:a-rn,y2:l==="x"?a:a+rn,stroke:i,strokeOpacity:Je(e),strokeWidth:1.75,strokeLinecap:"round"}),c&&e.label&&s.jsx("text",{x:c.x,y:c.y,textAnchor:c.anchor,fontSize:Xt,letterSpacing:"0.05em",fill:kn(e),fillOpacity:Je(e),children:e.label})]})}function Qx({layer:e,frame:t}){const n=ct(t,e),o=t.scaleX(e.at.x),r=n(e.at.y)+(e.offsetPx??0),a=_x*(e.scale??1),l=yt(e),i=e.shape??"dot",c={"data-plot-layer":e.id,"data-plot-layer-kind":"marker",opacity:Je(e)},d=i==="none"?null:i==="vessel"?s.jsx("g",{...c,children:s.jsx(Xv,{state:e.markState??"current",x:o,y:r,r:a*jx,keyline:!0})}):i==="dot"?s.jsx("circle",{...c,cx:o,cy:r,r:a,fill:l,stroke:"var(--color-surface-raised)",strokeWidth:1.5}):i==="ring"?s.jsx("circle",{...c,cx:o,cy:r,r:a,fill:"none",stroke:l,strokeWidth:1.5}):i==="cross"?s.jsx("path",{...c,d:`M${o-a},${r} L${o+a},${r} M${o},${r-a} L${o},${r+a}`,stroke:l,strokeWidth:1.5,strokeLinecap:"round"}):i==="chevron-up"||i==="chevron-down"?s.jsx("polyline",{...c,points:i==="chevron-up"?`${o-a},${r+a*.5} ${o},${r-a*.5} ${o+a},${r+a*.5}`:`${o-a},${r-a*.5} ${o},${r+a*.5} ${o+a},${r-a*.5}`,fill:"none",stroke:l,strokeWidth:1.25,strokeLinecap:"round",strokeLinejoin:"round"}):null,u=(e.label?.length??0)*Wr/2+3,f=i==="none"?Math.min(Math.max(o,t.plotX0+u),t.plotX1-u):o+a+3,g=i==="none"?Math.min(Math.max(r+3,t.plotY0+Xt+3),t.plotY1-4):r+3;return s.jsxs(s.Fragment,{children:[d,t.labels&&e.label&&s.jsx("text",{x:f,y:g,textAnchor:i==="none"?"middle":void 0,fontSize:Xt,fill:kn(e),fillOpacity:Je(e),stroke:"var(--color-surface-raised)",...gn,children:e.label})]})}function Jx({layer:e,frame:t,row:n,edges:o}){const r=e.caption?2:1;if(e.anchor==="left-edge"||e.anchor==="right-edge"){const v=e.anchor==="left-edge"?t.plotX0+an+n*gt:t.plotX1-an-n*gt,x=t.plotY1-34;return s.jsx("text",{"data-plot-layer":e.id,"data-plot-layer-kind":"caption",x:v,y:x,transform:`rotate(-90 ${v} ${x})`,fontSize:Xt,letterSpacing:"0.14em",fill:kn(e),fillOpacity:Je(e),stroke:"var(--color-surface-raised)",...gn,children:e.text})}const a=e.anchor.startsWith("top"),l=e.anchor.endsWith("right"),i=v=>an+(v?Ex:0),c=l?t.plotX1-i(o.right):t.plotX0+i(o.left),d=n*(r*gt+2),u=a?t.plotY0+an+No+d:t.plotY1-an-d,f=u-gt,g=Math.max(e.text.length*Sx,(e.caption?.length??0)*Wr)+2*Do,m=(a?u:u-(e.caption?gt:0))-No-1;return s.jsxs("g",{"data-plot-layer":e.id,"data-plot-layer-kind":"caption",textAnchor:l?"end":"start",children:[s.jsx("rect",{x:l?c-g+Do:c-Do,y:m,width:g,height:r*gt+1,rx:3,fill:"var(--color-surface-raised)",fillOpacity:.8}),e.caption&&s.jsx("text",{x:c,y:a?u:f,fontSize:Xt,letterSpacing:"0.05em",fill:"var(--color-text-faint)",stroke:"var(--color-surface-raised)",...gn,children:e.caption}),s.jsx("text",{x:c,y:e.caption&&a?u+gt:u,fontSize:No,fontWeight:700,fill:kn(e),fillOpacity:Je(e),stroke:"var(--color-surface-raised)",...gn,children:e.text})]})}const bs={relief:-1,field:0,region:1,water:1.5,series:2,rule:3,annotation:4,marker:5,caption:6},eb={relief:"background",water:"background",field:"background",region:"background",series:"foreground",rule:"foreground",annotation:"foreground",marker:"foreground",caption:"caption"};function Bo({layers:e,frame:t,pass:n}){const o=e.map((i,c)=>({layer:i,index:c})).filter(({layer:i})=>eb[i.kind]===n).sort((i,c)=>bs[i.layer.kind]-bs[c.layer.kind]||(i.layer.z??0)-(c.layer.z??0)||i.index-c.index),r=new Map,a=[],l={left:e.some(i=>i.kind==="caption"&&i.anchor==="left-edge"||i.kind==="region"&&i.side==="left"&&!!i.label),right:e.some(i=>i.kind==="caption"&&i.anchor==="right-edge"||i.kind==="region"&&i.side==="right"&&!!i.label)};return s.jsx(s.Fragment,{children:o.map(({layer:i,index:c})=>{const d=`${i.id}-${c}`;switch(i.kind){case"relief":return s.jsx(Yx,{layer:i,frame:t},d);case"water":return s.jsx(wx,{layer:i,frame:t},d);case"field":return s.jsx(Ox,{layer:i,frame:t},d);case"region":return s.jsx(qx,{layer:i,frame:t},d);case"series":return s.jsx(Vx,{layer:i,frame:t},d);case"rule":return s.jsx(Kx,{layer:i,frame:t},d);case"annotation":return s.jsx(Zx,{layer:i,frame:t,placed:a},d);case"marker":return s.jsx(Qx,{layer:i,frame:t},d);case"caption":{const u=r.get(i.anchor)??0;return r.set(i.anchor,u+1),s.jsx(Jx,{layer:i,frame:t,row:u,edges:l},d)}default:return null}})})}function tb(e){return e.map(t=>t.description).filter(t=>typeof t=="string"&&t.length>0)}const ys=11,Fn=3,On=4,ws=(e,t)=>e.x0<t.x1&&t.x0<e.x1&&e.y0<t.y1&&t.y0<e.y1;function nb(e,t,n,o,r){let a=0,l=1;const i=n-e,c=o-t,d=[[-i,e-r.x0],[i,r.x1-e],[-c,t-r.y0],[c,r.y1-t]];for(const[u,f]of d){if(u===0&&f<0)return!1;if(u!==0){const g=f/u;u<0?a=Math.max(a,g):l=Math.min(l,g)}}return a<=l}function ob(e,t){for(let n=1;n<e.cx.length;n++){const o=[e.cx[n-1],e.cy[n-1],e.cx[n],e.cy[n]];if(o.every(Number.isFinite)&&nb(o[0],o[1],o[2],o[3],t))return!0}return!1}function rb({labels:e,plot:t,obstacles:n,traces:o}){const r=[],a=new Map;for(const l of e){const i={y0:l.lineY-Fn-ys,y1:l.lineY-Fn},c={y0:l.lineY+Fn,y1:l.lineY+Fn+ys},d={x0:t.x1-On-l.width,x1:t.x1-On},u={x0:t.x0+On,x1:t.x0+On+l.width},f=[{...d,...i,anchor:"end"},{...d,...c,anchor:"end"},{...u,...i,anchor:"start"},{...u,...c,anchor:"start"}];let g=null;for(const m of f){if(!(m.x0>=t.x0&&m.x1<=t.x1&&m.y0>=t.y0&&m.y1<=t.y1)||r.some(b=>ws(m,b)))continue;const x=2*n.filter(b=>ws(m,b)).length+o.filter(b=>ob(b,m)).length;(g===null||x<g.cost)&&(g={spot:m,cost:x})}if(g===null){a.set(l.id,null);continue}r.push(g.spot),a.set(l.id,{x:g.spot.anchor==="end"?g.spot.x1:g.spot.x0,y:g.spot.y1-2,anchor:g.spot.anchor})}return a}function ab(e,t,n,o="linear"){const r=n&&cb(t,n)?0:t;if(n&&o==="log")return $e(De(e,r),{decimals:sr(e,r).decimals});if(!n)return $e(De(e,r),{decimals:0});const a=sb(e,n)?e:void 0;return $e(De(e,r),{decimals:db(e,r,n,a),...a?{format:a}:{}})}function sb(e,t){const n=t.map(o=>$e(De(e,o),{decimals:Wn}));return n.some((o,r)=>r>0&&o===n[r-1])}function ib(e,t){const n=new Set(t.map(o=>ab(e,o,t).replace(/^[\d.,\s-]+/,"")));return n.size===1?[...n][0]:void 0}function lb(e,t,n){const o=ib(t,n);if(o===void 0)return e;const r=Oc({magnitude:0,unit:t},{format:t}).symbol,a=` (${r})`;return r!==""&&e.endsWith(a)?`${e.slice(0,-a.length)} (${o})`:e}function cb(e,t){const n=t.length>1?Math.abs(t[1]-t[0]):0;return n>0&&Math.abs(e)<n*1e-6}const Wn=3;function Ol(e){return{figure:Number.parseFloat(e.replace(/[^\d.-]/g,"")),unit:e.replace(/[\d.,\s-]/g,"")}}function sr(e,t,n){const o=a=>Ol($e(De(e,t),{decimals:a,...n?{format:n}:{}})),r=o(Wn);for(let a=0;a<Wn;a++)if(o(a).figure===r.figure)return{decimals:a,unit:r.unit};return{decimals:Wn,unit:r.unit}}function db(e,t,n,o){const r=sr(e,t,o);let a=r.decimals;for(const l of n){const i=sr(e,l,o);i.unit===r.unit&&(a=Math.max(a,i.decimals))}return a}function lw(e){const t=Ol($e(e,{decimals:3})),n=Math.abs(t.figure),o=Number.isFinite(n)&&n>0?Math.max(0,2-Math.floor(Math.log10(n))):0;return $e(e,{decimals:o})}function Ho(e,t,n){for(let o=n;o<6;o++){const r=e.map(a=>(a/t).toFixed(o));if(r.every((a,l)=>l===0||a!==r[l-1]))return o}return 6}const ub=4,Nn=2,hb=2.5;function fb(e,t){if(e.length===0)return!1;const n=e[e.length-1]-t;return n===0?!0:e.length===1?!1:Math.sign(e[0]-t)!==Math.sign(n)}function pb(e,t){return e==="marker"?{line:"var(--color-text-primary)",label:"var(--color-text-primary)"}:t?e==="limit"?{line:"var(--color-warn-mark)",label:"var(--color-warn-text)"}:{line:"var(--color-go-mark)",label:"var(--color-go-text)"}:{line:"var(--color-text-faint)",label:"var(--color-text-faint)"}}const gb=(e,t)=>Ml(e-t[0],t[1]-t[0]),cw=(e,t)=>Ml((e-t[0])*1e3,(t[1]-t[0])*1e3),Wo={top:10,bottom:28,left:50};function Nl(e,t,n){const o=(a,l,i)=>Math.max(a,Math.min(i,l)),r=o(30,Math.round(e*.18),Wo.left);return{top:Wo.top,right:n?r:o(14,Math.round(e*.07),20),bottom:t<150?20:Wo.bottom,left:r}}const ks=e=>e.length*6.5+6,mb=4,vb=.4,xb=26,vt=14,bb=3,yb=6,wb=160,Ue=16,Dn=4,kb=6,sn=(e,t)=>Math.min(e.length*6+8,t);function $b(e,t){const n=[];let o=0,r=0;for(const a of e)r>0&&r+a>t&&(o+=1,r=0),n.push({row:o,x:r}),r+=a+kb;return{rows:e.length===0?0:o+1,positions:n}}const $s=4,_b=.03;function Uo(e,t){const n=Math.max(0,Math.floor(t/6));if(e.length<=n)return e;const o=e.lastIndexOf(" (");if(o>0&&e.length-o+4<=n){const r=n-(e.length-o)-3;return`${e.slice(0,r)}...${e.slice(o)}`}return n<4?"":`${e.slice(0,n-3)}...`}function _s(e,t){const n=e.split(/(?=M)/).filter(r=>r.length>0),o=[];for(const r of n){const a=[...r.matchAll(/[ML](-?[\d.]+),(-?[\d.]+)/g)];if(a.length<2)continue;const l=a[0],i=a[a.length-1];o.push(`${r.trim()} L${i[1]},${t} L${l[1]},${t} Z`)}return o.length>0?o.join(" "):null}function jb(e,t,n,o,r=1){const a=[],l=xb*Math.max(.5,Math.min(2,r));for(let i=e+l/2;i<t;i+=l)for(let c=n+l/2;c<o;c+=l)a.push({key:`sg-${Math.round(i)}-${Math.round(c)}`,x:i,y:c});return a}const Sb=120,Mb=90,Eb=70,Ab=35,Rb=.02,Tb=.6,Cb=2,Ib=12,js=8,Lb=2,mt=14,ao=6,so=12,Pb=16,Fb=12,Ob=200,Ss=10,Nb=.2,Ms=.6,Es="5 3",Db=.15,zb=.25,Bb=.45,Hb="the value is inside the shaded region";function Wb(e){const t=[...e.data.y];(e.type??"line")==="band"&&e.data.y2&&t.push(...e.data.y2);for(const n of e.data.reckoned??[])n.bandLo&&n.bandHi&&t.push(...n.bandLo,...n.bandHi);e.data.spread&&t.push(...e.data.spread.lo,...e.data.spread.hi);for(const n of e.data.bridges??[])t.push(...n.v),n.swing&&t.push(n.swing.lo,n.swing.hi),n.bandLo&&n.bandHi&&t.push(...n.bandLo,...n.bandHi);return t.filter(Number.isFinite)}const Ub=1e-5,Xb=1e-9;function Gb({series:e,thresholds:t,yTickFormat:n}){const o=a=>a*ao,r=[];for(const a of e)r.push(o(a.label.length)+8);for(const a of t){if(a.kind==="marker"&&!a.label)continue;const l=a.label??n(a.value);r.push(o(l.length)+so+8)}return Math.max(0,...r)+Ib}function Yb({width:e,height:t,hasSecondary:n,series:o,thresholds:r}){const a=r.filter(u=>u.label);if(o.length===0||a.length===0)return!1;const l=Math.max(...o.map(u=>u.label.length*6+8)),i=Math.max(...a.map(u=>(u.label?.length??0)*ao+so)),c=Nl(e,t,n),d=e-c.left-c.right-vt-Pb;return l+i+Fb>d}function dw({series:e,xDomain:t,yDomainPrimary:n,yDomainSecondary:o,yTickValues:r,yGutter:a,xTickFormat:l=gb,yTickFormat:i=qb,yScalePrimary:c="linear",yScaleSecondary:d="linear",thresholds:u,legend:f="overlay",hideXAxis:g=!1,density:m="chart",spatial:v=!1,gridScale:x=1,layers:b,"aria-label":E,crosshair:$=!1,xKind:S="time",xReadFormat:M,xAxisLabel:R,yAxisLabel:A,ySecondaryAxisLabel:O,yTickUnit:y,card:z,cardForms:G=1,plotNotice:N,width:L,height:T}){const V=p.useId(),te=rv(),ge=m==="compact",Q=ge?"none":f,me=v,re=me||ge,we=$&&!re&&e.some(h=>h.data.x.length>0),[Y,de]=p.useState(null),[ke,j]=p.useState(!1),[P,Z]=p.useState(""),[ve,be]=p.useState(null),[ie,Ye]=p.useState(null),ze=ie?.w===L&&ie.h===T?ie.form:0,[je,He]=p.useState(null),Pe=z!=null,q=je?.form===ze?je:null;p.useLayoutEffect(()=>{if(!ve){He(null);return}const h=()=>He(_=>{const F={w:ve.offsetWidth,h:ve.offsetHeight,form:ze};return _?.w===F.w&&_?.h===F.h&&_?.form===F.form?_:F});h();const w=new ResizeObserver(h);return w.observe(ve),()=>w.disconnect()},[ve,ze]);const oe=L,le=T,qe=e.filter(h=>h.axis==="primary"&&h.data.x.length>0),Ve=e.filter(h=>h.axis==="secondary"&&h.data.x.length>0),Me=Ve.length>0,qt=Q!=="none"&&e.length>0||(u??[]).some(h=>h.label),kt=Gb({series:e,thresholds:u??[],yTickFormat:i}),et=Pe&&q!==null&&q.w+js<=Math.max(112,Math.ceil(kt)),Ee=re||!qt?{placement:"overlay"}:yv({width:oe,height:le,contentWidth:kt,legendHeight:Q==="none"?0:e.length*Ue+6,cardHeight:et&&q!==null?q.h:0}),Ke=Ee.placement==="overlay"&&!re&&Q!=="none"&&le>=Ob&&Yb({width:oe,height:le,hasSecondary:Me,series:e,thresholds:u??[]})?{placement:"below"}:Ee,X=Q!=="none"&&(Ke.placement==="below"||Ke.placement==="beside"&&Ke.legendBelow),Se=X?$b(e.map(h=>sn(h.label,oe-2*Dn)),oe-2*Dn):{rows:0,positions:[]},ye=Se.rows===0?0:Se.rows*Ue+4,Be=oe>=wb,tt=!re&&!g&&!!R,nt=!re&&Be&&!!A,ot=!re&&Be&&Me&&!!O,dt=me?0:1,xe=re?{top:dt,right:dt,bottom:dt,left:dt}:Nl(oe,le,Me),fe={...xe,bottom:xe.bottom+(tt?vt:0)+ye},K=fe.top,J=le-fe.bottom,Ze=J-K,Sn=p.useMemo(()=>{const h={primary:[],secondary:[]};for(const w of b??[]){const _=Cx(w);h[_.axis].push(..._.ys)}return h},[b]),Rt=p.useMemo(()=>As(qe,n,c,Sn.primary),[qe,n,c,Sn]),Tt=p.useMemo(()=>As(Ve,o,d,Sn.secondary),[Ve,o,d,Sn]),Te=c==="log"?is(Rt[0],Rt[1],J,K):Po(Rt[0],Rt[1],J,K),Ce=d==="log"?is(Tt[0],Tt[1],J,K):Po(Tt[0],Tt[1],J,K),Ur=Math.max(2,Math.min(7,Math.round(Ze/Ab))),yo=(h,w,_,F,B=!1)=>{const U=Math.min(h,w),D=Math.max(h,w),C=(D-U)*1e-6||1e-6,ne=at=>at>=U-C&&at<=D+C,ae=at=>F==="log"?Wv(U,D,at):ar(U,D,at),Re=B?Math.max(2,Math.ceil(_*Tb)):2,rt=B?_+1:_;let tn;for(let at=_;at<=64;at*=2){const st=ae(at).filter(ne);if(st.length<2)continue;if(st.length<Re){tn??=st;continue}if(st.length<=rt)return st;if(B){const ia=Math.ceil((st.length-1)/_);return st.filter((la,ic)=>ic%ia===0)}const ac=(st.length-1)/(_-1),sc=Array.from({length:_},(ia,la)=>st[Math.round(la*ac)]);return Array.from(new Set(sc))}return tn??[U,D]},Vt=r?[...r]:yo(Rt[0],Rt[1],Ur,c==="log"?"log":"linear",c!=="log"),Mn=Me?yo(Tt[0],Tt[1],Ur,d==="log"?"log":"linear",d!=="log"):[],Xr=(h,w)=>h.length===0?w:Math.max(w,Math.min(Math.round(oe*vb),Math.max(...h.map(_=>ks(i(_,h))))+mb)),En=nt?y&&c!=="log"?lb(A,y,Vt):A:"",Gr=En.length<=bb,Yr=Gr?Math.max(vt,En.length*yb+4):vt,wo=re?fe:{left:Math.max(Xr(Vt,fe.left)+(nt?Yr:0),a??0),right:(Me?Xr(Mn,fe.right):fe.right)+(ot?vt:0)},ee=wo.left,ko=Ke.placement==="beside"?Ke.columnWidth:0,pe=oe-wo.right-ko,Ie=pe-ee,qr=oe-ko-vt/2,$t=Ie>=Sb&&Ze>=Mb,ce=ko>0?{x0:pe+(Me?wo.right:0)+js,y0:K,x1:oe-Lb,y1:J}:void 0,Vr=Q==="none"||ce||X?[]:e.map((h,w)=>({x0:ee+3,y0:K+6+w*Ue,x1:ee+3+sn(h.label,Ie-6),y1:K+6+w*Ue+13})),se=Po(t[0],t[1],ee,pe),Bl=Math.max(2,Math.min(8,Math.round(Ie/Eb))),Kt=yo(t[0],t[1],Bl,"linear"),Hl=p.useMemo(()=>{const h=[],w=Kt.length-1;if(w<0)return h;const _=ks,F=6,B=D=>{const C=Kt[D],ne=l(C,t,Kt),ae=se(C),Re=_(ne),rt=D===0?"start":D===w?"end":"middle",tn=rt==="start"?ae:rt==="end"?ae-Re:ae-Re/2;return{x:ae,text:ne,anchor:rt,leftEdge:tn,rightEdge:tn+Re}},U=B(0);if(h.push({x:U.x,text:U.text,anchor:U.anchor}),w>=1){const D=B(w);if(D.leftEdge>=U.rightEdge+F){let C=U.rightEdge;for(let ne=1;ne<w;ne++){const ae=B(ne);ae.leftEdge>=C+F&&ae.rightEdge<=D.leftEdge-F&&(h.push({x:ae.x,text:ae.text,anchor:ae.anchor}),C=ae.rightEdge)}h.push({x:D.x,text:D.text,anchor:D.anchor})}}return h},[Kt,t,se,l]),Kr=(h,w,_)=>{const F=new Set,B=h.length;if(B===0||(F.add(0),B===1))return F;const U=16,D=w(h[0]),C=w(h[B-1]);if(Math.abs(C-D)<U)return F;if(!_){const ae=Math.abs(w(h[1])-D),Re=Math.max(1,Math.ceil(U/Math.max(ae,1e-6)));for(let rt=Re;rt<B;rt+=Re)F.add(rt);return F}let ne=D;for(let ae=1;ae<B-1;ae++){const Re=w(h[ae]);Math.abs(Re-ne)>=U&&Math.abs(C-Re)>=U&&(F.add(ae),ne=Re)}return F.add(B-1),F},Wl=Kr(Vt,Te,c==="log"),Ul=Kr(Mn,Ce,d==="log"),ut=p.useMemo(()=>e.filter(h=>h.data.x.length>0).map(h=>{const w=h.axis==="primary"?Te:Ce,_=h.type??"line";if(_==="band")return h.data.y2?{id:h.id,kind:"band",color:h.color,opacity:h.fillOpacity??Nb,d:wn(h.data.x,h.data.y,h.data.y2,se,w,h.data.breaks)}:{id:h.id,kind:"noop"};if(_==="scatter"){const C=h.data.x.map((ne,ae)=>({cx:se(ne),cy:w(h.data.y[ae])}));return{id:h.id,kind:"scatter",color:h.color,points:C}}const F=_==="step"?Nv:ss,B=(h.data.bridges??[]).filter(C=>C.swing!==void 0&&C.to>=1&&C.to<h.data.x.length),U=(h.data.bridges??[]).filter(C=>C.swing===void 0&&Ov(h.data.x,h.data.y,C,se,w)),D=[...new Set([...h.data.breaks??[],...U.map(C=>C.to),...B.map(C=>C.to)])].sort((C,ne)=>C-ne);return{id:h.id,kind:"stroked",color:h.color,dashed:h.dashed??!1,uncertainty:[...h.data.spread?[{d:wn(h.data.x,[...h.data.spread.lo],[...h.data.spread.hi],se,w),kind:"spread"}].filter(C=>C.d!==""):[],...zv(h.data.x,h.data.reckoned??[],se,w),...Bv(h.data.bridges??[],se,w),...Hv(h.data.x,B,se,w)],segments:Dv(h.data.x,h.data.y,se,w,F,D,h.data.spans,h.data.reckoned),modelled:U.map(C=>({basis:C.basis,d:ss([h.data.x[C.to-1],...C.t,h.data.x[C.to]],[h.data.y[C.to-1],...C.v,h.data.y[C.to]],se,w)})),tail:h.data.x.length>0&&(h.data.reckoned??[]).some(C=>C.to>=h.data.x.length-1)?{cx:se(h.data.x[h.data.x.length-1]),cy:w(h.data.y[h.data.y.length-1])}:null,observed:[...new Set([...U,...B].flatMap(C=>[C.to-1,C.to]))].filter(C=>Number.isFinite(h.data.y[C])).map(C=>({cx:se(h.data.x[C]),cy:w(h.data.y[C])}))}}),[e,se,Te,Ce]),_t=p.useMemo(()=>u?u.map(h=>{const w=h.axis??"primary",_=e.filter(B=>B.axis===w&&B.type!=="band"&&!B.dashed),F=h.kind==="limit"?_.some(B=>{const U=B.data.y.filter(D=>Number.isFinite(D));return U.length>0&&Sl(U[U.length-1],h.value,h.bad)}):h.kind==="target"&&_.some(B=>fb(B.data.y,h.value));return{id:h.id,label:h.label,spokenLabel:h.spokenLabel,value:h.value,kind:h.kind,passed:F,currency:uo(h.reading,{drawsReckoning:!0}),tone:pb(h.kind,F),dashed:h.kind!=="marker",y:w==="primary"?Te(h.value):Ce(h.value)}}):[],[u,e,Te,Ce]),Zt=p.useMemo(()=>{const h=(w,_,F)=>Math.max(w,Math.min(F,_));return(u??[]).flatMap(w=>{if(w.kind!=="limit"||!Number.isFinite(w.value))return[];const _=w.axis??"primary",F=_==="primary"?Te:Ce,B=F(w.value),U=w.bad==="above"?-1:1,D=w.label||`the limit at ${i(w.value)}`;return e.filter(C=>C.axis===_&&C.data.x.length>0&&(C.type??"line")!=="band"&&!C.dashed).flatMap(C=>Pv({y:C.data.y,cx:C.data.x.map(se),cy:C.data.y.map(F),limit:w.value,limitY:B,bad:w.bad,breaks:C.data.breaks,step:C.type==="step"||C.type==="scatter",minGapPx:mt}).slice($t?0:-1).map(ne=>{const ae=i(C.data.y[ne.index]),Re=l(C.data.x[ne.index],t);return{key:`${w.id}-${C.id}-${ne.index}`,color:C.color,x:h(ee+mt/2+1,ne.x-Ss*(ne.entered?1:-1),pe-mt/2-1),y:h(K+mt/2+1,ne.y+U*Ss,J-mt/2-1),text:ne.entered?ne.spells>1?`${C.label} went past ${D} ${ne.spells} times from ${Re}, first reading ${ae}`:`${C.label} went past ${D} at ${Re}, reading ${ae}`:`${C.label} was already past ${D} when this window began at ${Re}, reading ${ae}`}}))})},[u,e,se,Te,Ce,l,i,t,ee,pe,K,J,$t]),Ae=(()=>{if(!Pe||q===null||re)return;if(ce&&et){const B={x0:ce.x0,y0:J-q.h,x1:ce.x0+q.w,y1:J},U=K+(Q==="none"||X?0:e.length*Ue+6);return B.x1<=ce.x1&&B.y0>=U?B:void 0}const h=mt/2,w=[...e.filter(B=>(B.type??"line")!=="band").flatMap(B=>{const U=B.axis==="primary"?Te:Ce,D=B.data.x.map(se),C=B.data.y.map(U);return B.type==="scatter"?D.map((ne,ae)=>({cx:[ne],cy:[C[ae]]})):[{cx:D,cy:C}]}),..._t.map(B=>({cx:[ee,pe],cy:[B.y,B.y]}))],_=[...Zt.map(B=>({x0:B.x-h,y0:B.y-h,x1:B.x+h,y1:B.y+h})),...Q==="none"||ce||X?[]:e.map((B,U)=>({x0:ee+3,y0:K+6+U*16,x1:ee+3+Math.min(B.label.length*6+8,Ie-6),y1:K+6+U*16+13}))],F=Sv({plot:{x0:ee,y0:K,x1:pe,y1:J},card:{width:q.w,height:q.h},traces:w,obstacles:_});return F?{x0:F.x,y0:F.y,x1:F.x+q.w,y1:F.y+q.h}:void 0})(),Ct=p.useMemo(()=>{if(!$t)return new Map;const h=mt/2;return rb({labels:_t.filter(w=>w.label).map(w=>({id:w.id,width:(w.label?.length??0)*ao+(w.currency.held?so:0),lineY:w.y})),plot:ce??{x0:ee,y0:K,x1:pe,y1:J},obstacles:[...Ae?[Ae]:[],...Zt.map(w=>({x0:w.x-h,y0:w.y-h,x1:w.x+h,y1:w.y+h})),...Q==="none"||X?[]:e.map((w,_)=>({x0:ce?ce.x0:ee+3,y0:K+6+_*Ue,x1:(ce?ce.x0:ee+3)+sn(w.label,ce?ce.x1-ce.x0:Ie-6),y1:K+6+_*Ue+13}))],traces:(ce?[]:e).filter(w=>(w.type??"line")!=="band").map(w=>({cx:w.data.x.map(se),cy:w.data.y.map(w.axis==="primary"?Te:Ce)}))})},[$t,Ae,ce,_t,Zt,Q,X,e,se,Te,Ce,ee,pe,K,J,Ie]),Xl=(()=>{const h=K+6;if(Q==="none"||X||e.length===0)return h;const w=ce?ce.x0:ee+3,_=w+Math.max(...e.map(U=>sn(U.label,ce?ce.x1-ce.x0:Ie-6))),F=_t.flatMap(U=>{const D=Ct.get(U.id);if(!U.label||!D)return[];const C=U.label.length*ao+(U.currency.held?so:0),ne=D.anchor==="end"?D.x-C:D.x;return[{x0:ne,y0:D.y-9,x1:ne+C,y1:D.y+2}]});Ae&&F.push(Ae);const B=e.length*Ue-3;for(let U=h;U+B<=J;U+=Ue){const D={x0:w,y0:U,x1:_,y1:U+B};if(!F.some(C=>D.x0<C.x1&&C.x0<D.x1&&D.y0<C.y1&&C.y0<D.y1))return U}return h})(),Gl=e.flatMap(h=>{const w=ut.find(D=>D.id===h.id),_=[...w?.kind==="stroked"?w.modelled.map(D=>D.basis):[],...(h.data.bridges??[]).filter(D=>D.swing!==void 0).map(D=>D.basis)],F=h.data.reckoned??[];if(F.length===0&&_.length===0)return[];const U=[...new Set([...F.map(D=>D.basis),..._])].map(D=>`${h.label}: part of this trace is reckoned, ${kv(D)}, not measured`);return(F.some(D=>D.bandLo&&D.bandHi)||(h.data.bridges??[]).some(D=>D.bandLo&&D.bandHi||D.swing))&&U.push(`${h.label}: ${Hb}`),U}),Yl=_t.flatMap(h=>{const w=h.spokenLabel??h.label??h.id,_=[];return h.passed&&h.kind==="limit"&&_.push(`${w}: limit passed`),h.passed&&h.kind==="target"&&_.push(`${w}: target reached`),h.currency.held&&_.push(zi(w,h.currency.caption)),h.label&&!Ct.get(h.id)&&_.length===0&&_.push(h.spokenLabel??h.label),_}),$o=[...Gl,...Yl],ql=[E??"Telemetry line chart",...tb(b??[]),...$o].join("; "),_o=p.useMemo(()=>e.filter(h=>h.data.x.length>0).map(h=>S==="value"?Tv(h):h),[e,S]),jo=p.useMemo(()=>we?Iv(_o):[],[we,_o]),Qt=Math.min(t[0],t[1]),Jt=Math.max(t[0],t[1]),Vl=S==="value"?(Jt-Qt)*_b:void 0;function Zr(h){const w=_o.map(_=>{const F=Cv(_,h,Vl),B=_.format??i,U=_.axis==="primary"?Te:Ce,D=(_.type??"line")==="band";return F===null?{id:_.id,label:_.label,color:_.color,value:null}:{id:_.id,label:_.label,color:_.color,value:D&&F.y2!==void 0?`${B(F.y)} to ${B(F.y2)}`:B(F.y),currency:F.currency==="measured"?void 0:F.currency,modelled:F.currency==="modelled",y:D?void 0:U(F.y)}});if($t)for(const _ of _t)_.kind!=="marker"&&w.push({id:`threshold-${_.id}`,label:_.kind,color:_.tone.label,value:_.label??i(_.value),detail:!0,currency:_.currency.held?_.currency.mark==="modelled"?"modelled":"held":void 0,modelled:_.currency.held&&_.currency.mark==="modelled"});return{heading:(M??l)(h,t),rows:w}}function Qr(h){const{heading:w,rows:_}=Zr(h);return[w,..._.map(F=>`${F.label} ${F.value??"no sample"}${F.currency?`, ${F.currency}`:""}`)].join("; ")}const Jr=e.filter(h=>(h.type??"line")!=="band").map(h=>({cx:h.data.x.map(se),cy:h.data.y.map(h.axis==="primary"?Te:Ce)})),ea=Ae?[...Jr,Mv(Ae)]:Jr,ta=Pe&&!re&&q!==null&&q.w>0&&q.h>0&&!Ae&&ze<G-1;p.useLayoutEffect(()=>{ta&&Ye({w:L,h:T,form:ze+1})},[ta,L,T,ze]);const Kl=h=>{let w=h,_=Number.POSITIVE_INFINITY;for(const F of jo)F<Qt||F>Jt||Math.abs(F-h)<_&&(_=Math.abs(F-h),w=F);return w},jt=we&&Y!==null&&Y.at>=Qt&&Y.at<=Jt?Kl(Y.at):null,It=jt===null?null:Zr(jt),en=It!==null&&jt!==null?uv({x:se(jt),plot:{x0:ee,y0:K,x1:pe,y1:J},heading:It.heading,rows:It.rows,avoid:Vr,traces:ea}):void 0,Zl=Ae!==void 0&&en!==void 0&&en.x0<Ae.x1&&en.x1>Ae.x0&&en.y0<Ae.y1&&en.y1>Ae.y0;function Ql(h){const w=h.currentTarget.getBoundingClientRect(),_=h.clientX-w.left;return _<ee||_>pe?null:t[0]+(_-ee)/(pe-ee)*(t[1]-t[0])}function Jl(h){const w=Ql(h);if(w===null){de(_=>_?.source==="pointer"?null:_);return}de({at:w,source:"pointer"})}function ec(h){const w=jo.filter(U=>U>=Qt&&U<=Jt),_={ArrowLeft:h.shiftKey?-10:-1,ArrowRight:h.shiftKey?10:1,Home:-w.length,End:w.length};if(h.key==="Escape"){if(Y===null)return;h.preventDefault(),de(null),Z("");return}const F=_[h.key];if(F===void 0)return;h.preventDefault();const B=as(w,jt,F);B!==null&&(de({at:B,source:"keys"}),Z(Qr(B)))}function tc(h){try{j(h.currentTarget.matches(":focus-visible"))}catch{j(!0)}if(Y!==null)return;const w=as(jo.filter(_=>_>=Qt&&_<=Jt),null,0);w!==null&&(de({at:w,source:"keys"}),Z(Qr(w)))}function nc(){j(!1),de(h=>h?.source==="keys"?null:h),Z("")}const oc=we?{tabIndex:0,onPointerMove:Jl,onPointerLeave:()=>de(h=>h?.source==="pointer"?null:h),onKeyDown:ec,onFocus:tc,onBlur:nc}:{},An={scaleX:se,scaleYPrimary:Te,scaleYSecondary:Ce,plotX0:ee,plotX1:pe,plotY0:K,plotY1:J,uid:V,labels:$t},rc=me&&b?Fx(b,An):()=>!1,So=`plot-layer-clip-${V}`,na=`plot-trace-clip-${V}`,oa=te&&!me?Av(te,se,t,pe):[];if(Ie<=0||Ze<=0)return s.jsx("svg",{width:Math.max(0,oe),height:Math.max(0,le),role:"img","aria-label":"Chart too small to render",style:{display:"block"},children:s.jsx("title",{children:"Chart too small to render"})});const ra=s.jsxs("svg",{width:oe,height:le,role:Zt.length>0||oa.length>0||we?"group":"img","aria-label":ql,"aria-describedby":we?`${V}-crosshair-hint`:void 0,...oc,style:{fontFamily:"var(--font-family-mono)",overflow:"visible",display:"block",...we?{touchAction:"pan-y",outline:ke?"2px solid var(--color-focus)":"none",outlineOffset:2}:{}},children:[s.jsxs("defs",{children:[s.jsx("clipPath",{id:So,children:s.jsx("rect",{x:ee,y:K,width:Ie,height:Ze})}),s.jsx("clipPath",{id:na,children:s.jsx("rect",{x:ee-Nn,y:K-Nn,width:Ie+2*Nn,height:Ze+2*Nn})})]}),$o.length>0&&s.jsx("title",{children:$o.join("; ")}),s.jsx("rect",{"data-plot-area":"",x:ee,y:K,width:Ie,height:Ze,fill:"var(--color-surface-panel)"}),b&&b.length>0&&s.jsx("g",{clipPath:`url(#${So})`,children:s.jsx(Bo,{layers:b,frame:An,pass:"background"})}),!re&&Vt.map((h,w)=>{const _=Te(h);return s.jsxs(Rn.Fragment,{children:[s.jsx("line",{x1:ee,y1:_,x2:pe,y2:_,stroke:"var(--color-border-subtle)",strokeWidth:1}),Wl.has(w)&&s.jsx("text",{x:ee-4,y:_,textAnchor:"end",dominantBaseline:"middle",fill:"var(--color-text-faint)",fontSize:11,children:i(h,Vt)})]},`py-${w}`)}),!re&&Mn.map((h,w)=>Ul.has(w)?s.jsx("text",{x:pe+4,y:Ce(h),textAnchor:"start",dominantBaseline:"middle",fill:"var(--color-text-faint)",fontSize:11,children:i(h,Mn)},`sy-${w}`):null),!g&&!re&&Kt.map((h,w)=>s.jsx("line",{x1:se(h),y1:K,x2:se(h),y2:J,stroke:"var(--color-border-subtle)",strokeWidth:1},`xg-${w}`)),!g&&!re&&Hl.map((h,w)=>s.jsx("text",{x:h.x,y:J+14,textAnchor:h.anchor,fill:"var(--color-text-faint)",fontSize:11,children:h.text},`xl-${w}`)),tt&&s.jsx("text",{x:(ee+pe)/2,y:le-ye-5,textAnchor:"middle",fill:"var(--color-text-muted)",fontSize:10,"data-axis-title":"x",children:Uo(R,Ie)}),nt&&(Gr?s.jsx("text",{x:Yr/2,y:K+6,textAnchor:"middle",dominantBaseline:"central",fill:"var(--color-text-muted)",fontSize:10,"data-axis-title":"y",children:En}):s.jsx("text",{x:vt/2,y:(K+J)/2,transform:`rotate(-90 ${vt/2} ${(K+J)/2})`,textAnchor:"middle",dominantBaseline:"central",fill:"var(--color-text-muted)",fontSize:10,"data-axis-title":"y",children:Uo(En,Ze)})),ot&&s.jsx("text",{x:qr,y:(K+J)/2,transform:`rotate(90 ${qr} ${(K+J)/2})`,textAnchor:"middle",dominantBaseline:"central",fill:"var(--color-text-muted)",fontSize:10,"data-axis-title":"y2",children:Uo(O,Ze)}),me&&jb(ee,pe,K,J,x).filter(h=>!rc(h.x,h.y)).map(h=>s.jsx("circle",{cx:h.x,cy:h.y,r:1,fill:"var(--color-text-faint)",opacity:.35},h.key)),!re&&s.jsxs(s.Fragment,{children:[s.jsx("line",{x1:ee,y1:K,x2:ee,y2:J,stroke:"var(--color-border-strong)",strokeWidth:1}),s.jsx("line",{x1:ee,y1:J,x2:pe,y2:J,stroke:"var(--color-border-strong)",strokeWidth:1}),Me&&s.jsx("line",{x1:pe,y1:K,x2:pe,y2:J,stroke:"var(--color-border-strong)",strokeWidth:1})]}),s.jsxs("g",{clipPath:`url(#${na})`,children:[ut.filter(h=>h.kind==="band").map(h=>s.jsx("path",{d:h.d,fill:h.color,fillOpacity:h.opacity,stroke:"none"},h.id)),ut.filter(h=>h.kind==="stroked").flatMap(h=>h.uncertainty.map((w,_)=>s.jsx("path",{d:w.d,"data-band-kind":w.kind,fill:h.color,fillOpacity:w.kind==="spread"?zb:Db,stroke:w.kind==="bound"?h.color:"none",strokeOpacity:w.kind==="bound"?Bb:void 0,strokeWidth:w.kind==="bound"?1:void 0},`${h.id}-band-${_}`))),ut.filter(h=>h.kind==="stroked").flatMap(h=>h.segments.map((w,_)=>s.jsxs(Rn.Fragment,{children:[ge&&w.basis===void 0&&_s(w.d,J)&&s.jsx("path",{d:_s(w.d,J)??void 0,fill:h.color,fillOpacity:.12,stroke:"none"}),s.jsx("path",{d:w.d,"data-stream-status":w.status,"data-reckoning-basis":w.basis,stroke:h.color,strokeWidth:1.5,fill:"none",strokeLinejoin:"round",strokeLinecap:"round",strokeOpacity:w.basis!==void 0?Ms:void 0,strokeDasharray:w.basis!==void 0?Es:h.dashed?"4 3":void 0})]},`${h.id}-${_}`))),ut.filter(h=>h.kind==="stroked").flatMap(h=>h.modelled.map((w,_)=>s.jsx("path",{d:w.d,"data-reckoning-basis":w.basis,stroke:h.color,strokeWidth:1.5,fill:"none",strokeLinejoin:"round",strokeLinecap:"round",strokeOpacity:Ms,strokeDasharray:Es},`${h.id}-modelled-${_}`))),ut.map(h=>h.kind==="stroked"&&h.tail!==null?s.jsx(_l,{kind:"modelled",x:h.tail.cx,y:h.tail.cy},`${h.id}-tail`):null),ut.filter(h=>h.kind==="stroked").flatMap(h=>h.observed.map((w,_)=>s.jsx("circle",{cx:w.cx,cy:w.cy,r:hb,fill:h.color,"data-observed-sample":""},`${h.id}-observed-${_}`))),ut.filter(h=>h.kind==="scatter").flatMap(h=>h.points.map((w,_)=>s.jsx("circle",{cx:w.cx,cy:w.cy,r:Cb,fill:h.color},`${h.id}-${_}`)))]}),e.map(h=>{if(!h.headMark)return null;const w=h.axis==="primary"?Te:Ce;let _=h.data.x.length-1;for(;_>=0&&!(Number.isFinite(h.data.x[_])&&Number.isFinite(h.data.y[_]));)_-=1;return _<0?null:s.jsx("circle",{cx:se(h.data.x[_]),cy:w(h.data.y[_]),r:ub,fill:h.headMark==="dot"?h.color:"var(--color-surface-panel)",stroke:h.color,strokeWidth:h.headMark==="dot"?0:1.5,"data-head-mark":h.headMark},`${h.id}-head`)}),b&&b.length>0&&s.jsx("g",{clipPath:`url(#${So})`,children:s.jsx(Bo,{layers:b,frame:An,pass:"foreground"})}),_t.map(h=>s.jsxs(Rn.Fragment,{children:[s.jsx("line",{x1:ee,y1:h.y,x2:ge&&h.kind==="marker"?ee+24:pe,y2:h.y,stroke:h.tone.line,strokeWidth:1,strokeDasharray:h.dashed?"4 3":void 0,"data-threshold-kind":h.kind,"data-threshold-passed":h.passed||void 0}),ge&&h.kind==="marker"&&h.label&&s.jsx("text",{x:ee+28,y:h.y+3.5,fill:h.tone.label,fontSize:10,children:h.label}),!(ge&&h.kind==="marker")&&h.label&&Ct.get(h.id)&&s.jsxs("text",{x:Ct.get(h.id)?.x,y:Ct.get(h.id)?.y,textAnchor:Ct.get(h.id)?.anchor,fill:h.tone.label,fontSize:10,children:[h.label,h.currency.held&&s.jsx(Zo,{size:10,kind:h.currency.mark??"held"})]})]},h.id)),s.jsx($v,{clusters:oa,plotY0:K,plotY1:J}),Zt.map(h=>s.jsx(Lv,{x:h.x,y:h.y,size:mt,color:h.color,text:h.text},h.key)),Q!=="none"&&e.map((h,w)=>{const _=X?Se.positions[w]:void 0,F=_?le-ye+2+_.row*Ue:Xl+w*Ue;if(!X&&F+13>J)return null;const B=_?Dn+_.x:ce?ce.x0:ee+3,U=X?oe-2*Dn:ce?ce.x1-ce.x0:Ie-6,D=sn(h.label,U),C=Math.max(1,Math.floor((D-8)/6)),ne=h.label.length>C?`${h.label.slice(0,Math.max(1,C-1))}...`:h.label;return s.jsxs(Rn.Fragment,{children:[s.jsx("rect",{x:B,y:F,width:D,height:13,rx:2,fill:"color-mix(in srgb, var(--color-scrim) 55%, transparent)"}),s.jsx("text",{x:B+3,y:F+10,fill:h.color,fontSize:10,children:ne})]},h.id)}),b&&b.length>0&&$t&&s.jsx(Bo,{layers:b,frame:An,pass:"caption"}),It!==null&&jt!==null&&s.jsx(hv,{x:se(jt),plot:{x0:ee,y0:K,x1:pe,y1:J},heading:It.heading,rows:It.rows,avoid:Vr,traces:ea})]}),aa=Pe?s.jsx("div",{ref:be,"data-plot-card":"",style:{position:"absolute",left:Ae?.x0??0,top:Ae?.y0??0,visibility:Ae&&!Zl?"visible":"hidden",pointerEvents:"none",width:"max-content",padding:"var(--gap-line) var(--gap-related)",background:"var(--color-surface-panel)",border:"var(--border-width-hairline) solid var(--color-border-strong)",borderRadius:3},children:typeof z=="function"?z({width:Ie-$s*2,height:Ze-$s*2,form:ze}):z}):null,sa=N?s.jsx("div",{"data-plot-notice":"",style:{position:"absolute",left:ee,top:K,width:Ie,height:Ze,pointerEvents:"none"},children:N}):null;return we?s.jsxs(s.Fragment,{children:[ra,aa,sa,s.jsx(lt,{id:`${V}-crosshair-hint`,children:"Use the arrow keys to read the values at each sample"}),s.jsx(lt,{role:"status","aria-live":"polite",children:P})]}):s.jsxs(s.Fragment,{children:[ra,aa,sa]})}function As(e,t,n,o=[]){if(t)return t;if(e.length===0&&o.length===0)return n==="log"?[1,10]:[0,1];let r=[...e.flatMap(Wb),...o.filter(Number.isFinite)];if(n==="log"&&(r=r.filter(c=>c>0)),r.length===0)return n==="log"?[1,10]:[0,1];let a=r[0],l=r[0];for(const c of r)c<a&&(a=c),c>l&&(l=c);const i=Math.max(Math.max(Math.abs(a),Math.abs(l))*Ub,Xb);if(n==="linear"||n===void 0){if(a>0&&a<(l-a)*Rb&&(a=0),l===a){const c=Math.abs(a)>0?Math.abs(a)*.1:1;return[a-c,l+c]}if(l>a&&l-a<i){const c=(a+l)/2;return[c-i,c+i]}}return[a,l]}function qb(e,t){if(e===0)return"0";const n=Math.abs(e);if(n>=1e6){const o=t?Ho(t,1e6,1):1;return`${(e/1e6).toFixed(o)}M`}if(n>=1e3){const o=t?Ho(t,1e3,1):1;return`${(e/1e3).toFixed(o)}k`}if(Number.isInteger(e))return String(e);if(n<.01){const o=Math.floor(Math.log10(n)),r=e/10**o;return Math.abs(r-1)<1e-9?`1e${o}`:`${r.toFixed(1)}e${o}`}return e.toFixed(t?Ho(t,1,2):2)}const Dl=p.createContext(null);function Vb(e,t){const n=p.useContext(Dl),o=n?.setFooter,r=n?.setDirty;p.useEffect(()=>(o?.(e),()=>o?.(null)),[o,e]),p.useEffect(()=>(r?.(t),()=>r?.(!1)),[r,t])}function uw(e){const{onSave:t,value:n,saved:o,saveLabel:r="Save",extra:a,disabled:l}=e,i=p.useRef(null);i.current===null&&(i.current={v:n});const c=!zt(n,i.current.v)&&!zt(n,o),d=p.useRef(t);d.current=t;const u=p.useMemo(()=>s.jsxs(s.Fragment,{children:[a,s.jsx(Ko,{variant:"primary",type:"button",onClick:()=>d.current(),disabled:l,children:r})]}),[a,l,r]);Vb(u,c)}const zl=p.createContext(null);let Kb=0;function hw({children:e}){const[t,n]=p.useState([]),o=p.useCallback((l,i)=>{const c=`modal-${++Kb}`;return n(d=>[...d,{id:c,title:i?.title,titleAdornment:i?.titleAdornment,headerActions:i?.headerActions,"aria-label":i?.["aria-label"],width:i?.width,expanded:i?.expanded,content:l}]),c},[]),r=p.useCallback(l=>{n(i=>i.filter(c=>c.id!==l))},[]),a=p.useMemo(()=>({open:o,close:r}),[o,r]);return s.jsxs(zl.Provider,{value:a,children:[e,t.map((l,i)=>s.jsx(Zb,{entry:l,isTop:i===t.length-1,onClose:()=>r(l.id)},l.id))]})}function fw(){const e=p.useContext(zl);if(!e)throw new Error("useModal must be used inside <ModalProvider>");return e}const Rs='button:not(:disabled), [href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])';function Zb({entry:e,isTop:t,onClose:n}){const o=p.useRef(null),[r,a]=p.useState(null),l=p.useRef(t);l.current=t,p.useEffect(()=>{const M=document.activeElement instanceof HTMLElement?document.activeElement:null;return()=>{if(M?.isConnected){document.documentElement.setAttribute(Yo,"");try{M.focus()}finally{document.documentElement.removeAttribute(Yo)}}}},[]);const i=p.useId(),c=p.useRef(!1),[d,u]=p.useState(null),[f,g]=p.useState(!1),[m,v]=p.useState(!1),x=p.useRef(null),b=p.useRef(f);b.current=f;const E=p.useRef(m);E.current=m;const $=p.useMemo(()=>({setFooter:u,setDirty:g}),[]),S=p.useCallback(()=>{if(b.current){v(!0);return}n()},[n]);return p.useEffect(()=>{function M(R){if(!(R.key!=="Escape"||!l.current)){if(E.current){R.stopPropagation(),v(!1);return}S()}}return document.addEventListener("keydown",M),()=>document.removeEventListener("keydown",M)},[S]),p.useEffect(()=>{m&&x.current?.focus()},[m]),p.useEffect(()=>{function M(R){const A=o.current;if(R.key!=="Tab"||!l.current||!A)return;const O=A.querySelectorAll(Rs),y=O[0],z=O[O.length-1];if(O.length===0){R.preventDefault();return}if(R.shiftKey){document.activeElement===y&&(R.preventDefault(),z?.focus());return}document.activeElement===z&&(R.preventDefault(),y?.focus())}return document.addEventListener("keydown",M),()=>document.removeEventListener("keydown",M)},[]),p.useEffect(()=>{m||Array.from(o.current?.querySelectorAll(Rs)??[]).find(M=>!M.matches('[role="img"]')&&!M.closest("[data-modal-adornment]"))?.focus()},[m]),s.jsx(s.Fragment,{children:Bs.createPortal(s.jsx(Qb,{ref:a,[Ug]:"",onMouseDown:M=>{c.current=M.target===M.currentTarget},onMouseUp:M=>{c.current&&M.target===M.currentTarget&&S(),c.current=!1},children:s.jsxs(Jb,{ref:o,role:"dialog","aria-modal":"true","aria-labelledby":e.title?i:void 0,"aria-label":e.title?void 0:e["aria-label"],$width:e.width,$expanded:e.expanded,children:[s.jsxs(e1,{children:[e.title&&s.jsxs(n1,{children:[s.jsx(r1,{id:i,children:e.title}),e.titleAdornment&&s.jsx(o1,{"data-modal-adornment":!0,children:e.titleAdornment})]}),s.jsxs(t1,{children:[e.headerActions&&s.jsx("span",{"data-modal-adornment":!0,children:e.headerActions}),s.jsx(kr,{onClick:S,"aria-label":"Close","data-tooltip":"",children:s.jsx(di,{size:16})})]})]}),s.jsx(a1,{children:s.jsx(Hc,{children:s.jsx(Dl.Provider,{value:$,children:s.jsx(Wg.Provider,{value:r,children:e.content})})})}),d&&!m&&s.jsx(Ts,{children:d}),m&&s.jsxs(Ts,{role:"alertdialog","aria-label":"Discard unsaved changes?",children:[s.jsx(s1,{children:"Discard unsaved changes?"}),s.jsx(Ko,{variant:"ghost",type:"button",onClick:()=>v(!1),children:"Keep editing"}),s.jsx(Ko,{variant:"primary",ref:x,type:"button",onClick:()=>{v(!1),n()},children:"Discard"})]})]})}),document.body)})}const Qb=k.div`
  position: fixed;
  inset: 0;
  background: color-mix(in srgb, var(--color-shadow) 72%, transparent);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: var(--z-modal);
`,Jb=k.div`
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
`,e1=k.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--inset-modal-bar);
  border-bottom: var(--border-width-hairline) solid var(--color-border-subtle);
  flex-shrink: 0;
`,t1=k.div`
  display: flex;
  margin-inline-start: auto;
  align-items: center;
  gap: var(--gap-related);
  flex-shrink: 0;
`,n1=k.div`
  display: flex;
  align-items: center;
  gap: var(--gap-related);
  min-width: 0;
`,o1=k.span`
  display: inline-flex;
  align-items: center;
`,r1=k.h2`
  margin: 0;
  ${Fr}
`,a1=k(Or)`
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
`,Ts=k.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: var(--gap-control-row);
  padding: var(--inset-modal-bar);
  border-top: var(--border-width-hairline) solid var(--color-border-subtle);
  flex-shrink: 0;
`,s1=k.span`
  margin-right: auto;
  font-size: var(--font-size-compact);
  color: var(--color-text-primary);
`;export{ow as $,ly as A,Zn as B,Q1 as C,X1 as D,y1 as E,Pf as F,S1 as G,yy as H,kr as I,R1 as J,hw as K,D1 as L,ey as M,ny as N,V1 as O,tw as P,ty as Q,q1 as R,py as S,fy as T,gy as U,B1 as V,Or as W,Fy as X,z1 as Y,of as Z,oy as _,uy as a,pd as a$,Ry as a0,Oy as a1,lt as a2,zt as a3,b1 as a4,Cx as a5,ho as a6,fw as a7,Vb as a8,uw as a9,H1 as aA,Vo as aB,ky as aC,$y as aD,C1 as aE,np as aF,I1 as aG,Zo as aH,_y as aI,jy as aJ,Sy as aK,L1 as aL,Ty as aM,Dl as aN,A1 as aO,O1 as aP,Qy as aQ,M1 as aR,hv as aS,he as aT,fd as aU,fi as aV,_l as aW,kf as aX,E1 as aY,vy as aZ,my as a_,cw as aa,wt as ab,uo as ac,wi as ad,hd as ae,$p as af,hy as ag,cy as ah,Wy as ai,rw as aj,sy as ak,Qp as al,Fa as am,Pt as an,G1 as ao,bg as ap,Mr as aq,$1 as ar,Hc as as,Z1 as at,qc as au,ew as av,Ky as aw,j1 as ax,i0 as ay,nw as az,dy as b,cg as b$,gr as b0,Pr as b1,K1 as b2,Dg as b3,ui as b4,F1 as b5,$i as b6,mn as b7,ue as b8,ur as b9,Hf as bA,aw as bB,Qa as bC,Yv as bD,iw as bE,Zy as bF,yv as bG,By as bH,uv as bI,sw as bJ,Us as bK,go as bL,kv as bM,qy as bN,zi as bO,_i as bP,Ei as bQ,w1 as bR,Gc as bS,co as bT,hr as bU,Jy as bV,Vy as bW,al as bX,N0 as bY,_n as bZ,ug as b_,Gn as ba,Oe as bb,Zc as bc,_e as bd,Aa as be,Uy as bf,Ne as bg,Xv as bh,Qo as bi,Wt as bj,Qn as bk,Jo as bl,fr as bm,Eo as bn,pr as bo,ad as bp,Et as bq,er as br,Yi as bs,Bc as bt,Wf as bu,Ws as bv,_1 as bw,Dy as bx,jr as by,Ny as bz,N1 as c,Sr as c0,zy as c1,dw as c2,lw as c3,ab as c4,Yt as c5,Hy as c6,k1 as c7,md as c8,Js as c9,Mf as ca,xf as cb,Ld as cc,Gy as cd,ng as ce,Bp as cf,Ey as cg,xr as ch,My as ci,vf as cj,Ay as ck,Xf as cl,_a as cm,$n as cn,vd as co,Xy as cp,Ra as cq,Vi as cr,Wg as cs,Ug as ct,bd as cu,_r as cv,xd as cw,Yy as cx,P1 as d,Ko as e,ay as f,iy as g,ry as h,di as i,Cy as j,Y1 as k,Ly as l,Ff as m,Iy as n,Fg as o,Py as p,qg as q,wy as r,by as s,W1 as t,U1 as u,xy as v,J1 as w,T1 as x,Of as y,rf as z};
