import{j as a}from"./ext-react-jsx-runtime-Cf8x2fCZ.js";import{r as d}from"./ext-react-C0MU9AHG.js";import u,{ThemeProvider as G,css as S}from"./ext-styled-components-DeiMR9EC.js";import{F as V,m as K,X as W,l as R,e as C,bb as A,b6 as X,b9 as Y,b_ as Q,b2 as I,I as q,a2 as J,b$ as Z,aD as ee,bc as oe}from"./Modal-LFNUpFwe.js";import{i as re,b as te,v as ae,o as ne,a as se}from"./contributionsRead-2u5ILcgG.js";import{d as ie,N as le}from"./TinyEssentials-B_j7Nk5K.js";import{ab as ce}from"./wrappedMap-BVUab067.js";import"./use-command-u_qDgQ3n.js";import{c2 as de,b3 as ue}from"./provider-arc-N_zEKoeU.js";import"./logger-2_QM1wvD.js";import"./use-transmissions-DPahGn6z.js";import"./provider-patches-CH5lL6CJ.js";const ge=["--shadow-popover","--shadow-banner","--shadow-fab","--shadow-menu","--shadow-modal","--shadow-overlay","--shadow-dialog","--shadow-takeover"],M=[["--color-text-primary",e=>e.colors.text.primary],["--color-text-muted",e=>e.colors.text.muted],["--color-text-dim",e=>e.colors.text.dim],["--color-text-faint",e=>e.colors.text.faint],["--color-text-inverse",e=>e.colors.text.inverse],["--color-surface-app",e=>e.colors.surface.app],["--color-surface-panel",e=>e.colors.surface.panel],["--color-surface-raised",e=>e.colors.surface.raised],["--color-surface-sunken",e=>e.colors.surface.sunken],["--color-border-subtle",e=>e.colors.border.subtle],["--color-border-strong",e=>e.colors.border.strong],["--color-accent-fg",e=>e.colors.accent.fg],["--color-accent-bg",e=>e.colors.accent.bg],["--color-focus",e=>e.colors.focus],["--status-go-1",e=>f(e,"--status-go-1",e.colors.palette?.go1,"go-1")],["--status-go-2",e=>f(e,"--status-go-2",e.colors.palette?.go2,"go-2")],["--status-go-3",e=>f(e,"--status-go-3",e.colors.palette?.go3,"go-3")],["--status-go-4",e=>f(e,"--status-go-4",e.colors.palette?.go4,"go-4")],["--status-nogo-1",e=>f(e,"--status-nogo-1",e.colors.palette?.nogo1,"nogo-1")],["--status-nogo-2",e=>f(e,"--status-nogo-2",e.colors.palette?.nogo2,"nogo-2")],["--status-nogo-3",e=>f(e,"--status-nogo-3",e.colors.palette?.nogo3,"nogo-3")],["--status-warn-1",e=>f(e,"--status-warn-1",e.colors.palette?.warn1,"warn-1")],["--status-warn-2",e=>f(e,"--status-warn-2",e.colors.palette?.warn2,"warn-2")],["--status-warn-3",e=>f(e,"--status-warn-3",e.colors.palette?.warn3,"warn-3")],["--status-warn-4",e=>f(e,"--status-warn-4",e.colors.palette?.warn4,"warn-4")],["--status-info-1",e=>f(e,"--status-info-1",e.colors.palette?.info1,"info-1")],["--status-on-fill",e=>f(e,"--status-on-fill",e.colors.palette?.onFill,"on-fill")],["--color-tag-blue-fg",e=>e.colors.tag?.blueFg],["--color-tag-blue-bg",e=>e.colors.tag?.blueBg],["--color-tag-blue-border",e=>e.colors.tag?.blueBorder],["--color-tag-purple-fg",e=>e.colors.tag?.purpleFg],["--color-tag-purple-bg",e=>e.colors.tag?.purpleBg],["--color-tag-purple-border",e=>e.colors.tag?.purpleBorder],["--color-tag-yellow-fg",e=>e.colors.tag?.yellowFg],["--color-tag-yellow-bg",e=>e.colors.tag?.yellowBg],["--color-tag-yellow-border",e=>e.colors.tag?.yellowBorder],["--color-tag-dark-brown-bg",e=>e.colors.tag?.darkBrownBg],["--color-tag-dark-brown-border",e=>e.colors.tag?.darkBrownBorder],["--color-tag-cyan-fg",e=>e.colors.tag?.cyanFg],["--color-tag-orange-fg",e=>e.colors.tag?.orangeFg],["--color-tag-red-fg",e=>e.colors.tag?.redFg],["--color-marker-prograde",e=>e.colors.marker?.prograde],["--color-marker-normal",e=>e.colors.marker?.normal],["--color-marker-radial",e=>e.colors.marker?.radial],["--color-marker-maneuver",e=>e.colors.marker?.maneuver],["--color-marker-target",e=>e.colors.marker?.target],["--color-data-1",e=>e.colors.data?.[0]],["--color-data-2",e=>e.colors.data?.[1]],["--color-data-3",e=>e.colors.data?.[2]],["--color-data-4",e=>e.colors.data?.[3]],["--color-data-5",e=>e.colors.data?.[4]],["--color-data-6",e=>e.colors.data?.[5]],["--color-data-7",e=>e.colors.data?.[6]],["--color-data-8",e=>e.colors.data?.[7]],["--color-data-9",e=>e.colors.data?.[8]],["--color-data-10",e=>e.colors.data?.[9]],["--color-data-11",e=>e.colors.data?.[10]],["--color-data-12",e=>e.colors.data?.[11]],["--color-data-13",e=>e.colors.data?.[12]],["--color-data-14",e=>e.colors.data?.[13]],["--color-data-15",e=>e.colors.data?.[14]],["--color-data-16",e=>e.colors.data?.[15]],["--color-data-17",e=>e.colors.data?.[16]],["--color-data-18",e=>e.colors.data?.[17]],["--color-data-19",e=>e.colors.data?.[18]],["--color-data-20",e=>e.colors.data?.[19]],["--color-data-21",e=>e.colors.data?.[20]],["--color-data-22",e=>e.colors.data?.[21]],["--color-data-23",e=>e.colors.data?.[22]],["--color-data-24",e=>e.colors.data?.[23]],["--color-shadow",e=>e.colors.shadow],["--color-scrim",e=>e.colors.scrim],["--color-imagery-ksc",e=>e.colors.imagery?.ksc],["--color-imagery-launch-site",e=>e.colors.imagery?.launchSite],["--color-imagery-contract",e=>e.colors.imagery?.contract],["--color-imagery-anomaly",e=>e.colors.imagery?.anomaly],["--color-imagery-other",e=>e.colors.imagery?.other],["--color-highlight",e=>e.colors.highlight],["--color-alarm-set",e=>e.colors.alarm?.set],["--color-alarm-arm",e=>e.colors.alarm?.arm],["--color-alarm-fire",e=>e.colors.alarm?.fire],["--color-alarm-notice",e=>e.colors.alarm?.notice],["--color-alarm-offline",e=>e.colors.alarm?.offline],["--color-alarm-overlay",e=>e.colors.alarm?.overlay],["--color-poll-go",e=>e.colors.poll?.go],["--color-poll-no-go",e=>e.colors.poll?.noGo],["--color-poll-abort",e=>e.colors.poll?.abort],["--color-poll-none",e=>e.colors.poll?.none],["--color-diagram-orbit-burn",e=>e.colors.diagram?.orbitBurn],["--color-diagram-orbit-retro",e=>e.colors.diagram?.orbitRetro],["--color-diagram-atmosphere-oxygen",e=>e.colors.diagram?.atmosphereOxygen],["--color-diagram-atmosphere-inert",e=>e.colors.diagram?.atmosphereInert],["--color-diagram-encounter",e=>e.colors.diagram?.encounter],["--color-diagram-flyby",e=>e.colors.diagram?.flyby],["--color-diagram-impact",e=>e.colors.diagram?.impact],["--color-diagram-depth-above",e=>e.colors.diagram?.depthAbove],["--color-diagram-depth-level",e=>e.colors.diagram?.depthLevel],["--color-diagram-depth-below",e=>e.colors.diagram?.depthBelow],["--color-diagram-docking-misaligned",e=>e.colors.diagram?.dockingMisaligned],["--color-diagram-signal-live",e=>e.colors.diagram?.signalLive],["--color-diagram-danger",e=>e.colors.diagram?.danger],["--color-diagram-power",e=>e.colors.diagram?.power],["--font-family-mono",e=>e.typography.family.mono],["--font-size-2xs",e=>e.typography.microSize],["--font-size-xs",e=>e.typography.size.xs],["--font-size-sm",e=>e.typography.size.sm],["--font-size-base",e=>e.typography.size.base],["--font-size-lg",e=>e.typography.size.lg],["--line-height-flush",e=>e.typography.lineHeight?.flush],["--line-height-tight",e=>e.typography.lineHeight?.tight],["--line-height-body",e=>e.typography.lineHeight?.body],["--line-height-prose",e=>e.typography.lineHeight?.prose],["--icon-size-control",e=>e.typography.iconSize?.control],["--icon-size-standalone",e=>e.typography.iconSize?.standalone],["--radius-regular",e=>e.radius?.regular],["--radius-floating",e=>e.radius?.floating],["--radius-display-frame",e=>e.radius?.displayFrame],["--radius-display-frame-aside",e=>e.radius?.displayFrameAside],["--radius-pill",e=>e.radius?.pill],["--radius-banner",e=>e.radius?.banner],["--space-hair",e=>e.space?.hair],["--space-2",e=>e.space?.["2"]],["--space-4",e=>e.space?.["4"]],["--space-6",e=>e.space?.["6"]],["--space-8",e=>e.space?.["8"]],["--space-10",e=>e.space?.["10"]],["--space-12",e=>e.space?.["12"]],["--space-16",e=>e.space?.["16"]],["--space-24",e=>e.space?.["24"]],["--control-height",e=>e.sizes?.controlHeight],["--fab-size",e=>e.sizes?.fab],["--gap-related-comfortable",e=>e.density?.related?.comfortable],["--gap-related-compact",e=>j("--gap-related-compact",e.density?.related?.compact,"--gap-related-comfortable")],["--gap-related-dense",e=>j("--gap-related-dense",e.density?.related?.dense,"--gap-related-compact")],["--gap-related-packed",e=>j("--gap-related-packed",e.density?.related?.packed,"--gap-related-dense")],["--gap-section-comfortable",e=>e.density?.section?.comfortable],["--gap-section-compact",e=>j("--gap-section-compact",e.density?.section?.compact,"--gap-section-comfortable")],["--gutter-panel",e=>e.density?.panelGutter],["--gutter-screen",e=>e.density?.screenGutter],["--inset-control",e=>e.density?.control],["--inset-surface",e=>e.density?.surface],["--inset-floating",e=>e.floating?.padding],["--border-width-hairline",e=>e.borderWidth?.hairline],["--border-width-strong",e=>e.borderWidth?.strong],["--font-weight-semibold",e=>e.typography.weight?.semibold],["--font-weight-bold",e=>e.typography.weight?.bold],["--tracking-scale",e=>O(e.typography.tracking)],["--motion-speed",e=>O(e.motion?.speed)],["--ease-standard",e=>e.motion?.standard],["--ease-emphasis",e=>e.motion?.emphasis],["--shadow-raised",e=>T(e.elevation?.raised,e.elevation?.floating)],...ge.map(e=>[e,r=>T(r.elevation?.floating)])];function j(e,r,o){if(!(r===void 0||r===`var(${e})`))return`min(${r}, var(${o}))`}function O(e){return e===void 0||e===1?void 0:String(e)}const pe="color-mix(in srgb, var(--color-shadow) 55%, transparent)";function T(e,r){if(e===void 0)return;const o=(t,n)=>n===void 0?t:`min(${t}, ${n})`;return`0 ${o(e.offset,r?.offset)} ${o(e.blur,r?.blur)} ${pe}`}const fe={"go-1":{tone:"go",keep:30,toward:"text"},"go-2":{tone:"go",keep:100},"go-3":{tone:"go",keep:50,toward:"ground"},"go-4":{tone:"go",keep:14,toward:"ground"},"nogo-1":{tone:"nogo",keep:30,toward:"text"},"nogo-2":{tone:"nogo",keep:100},"nogo-3":{tone:"nogo",keep:22,toward:"ground"},"warn-1":{tone:"warn",keep:40,toward:"text"},"warn-2":{tone:"warn",keep:100},"warn-3":{tone:"warn",keep:50,toward:"ground"},"warn-4":{tone:"warn",keep:14,toward:"ground"},"info-1":{tone:"info",keep:100}},he={text:"var(--color-text-primary)",ground:"var(--color-surface-panel)"},me=e=>new Intl.NumberFormat("en",{style:"percent"}).format(e/100);function f(e,r,o,t){if(o!==void 0&&o!==`var(${r})`)return o;const n=fe[t],i=n?e.colors.status?.[n.tone]:void 0;return!n||i===void 0?o:n.toward?`color-mix(in srgb, ${i} ${me(n.keep)}, ${he[n.toward]})`:i}function ve(e){const r={};for(const[o,t]of M){const n=t(e);n===void 0||n===`var(${o})`||(r[o]=n)}return r}const be=M.map(([e])=>e);function ho({theme:e,children:r}){return d.useLayoutEffect(()=>{const o=document.documentElement;for(const[t,n]of Object.entries(ve(e)))o.style.setProperty(t,n);return()=>{for(const t of be)o.style.removeProperty(t)}},[e]),a.jsx(G,{theme:e,children:r})}function ye(){if(!("isSecureContext"in globalThis)||globalThis.isSecureContext!==!0)return{supported:!1,reason:"insecure-origin"};const e=typeof navigator>"u"?void 0:navigator.mediaDevices;return!e||typeof e.getUserMedia!="function"?{supported:!1,reason:"no-media-devices"}:{supported:!0}}function N(e,r){return e.label!==""?e.label:`Input ${r+1}, name withheld`}const we=new Set(["NotAllowedError","PermissionDeniedError","SecurityError"]),xe=new Set(["NotFoundError","DevicesNotFoundError","OverconstrainedError","ConstraintNotSatisfiedError"]);function ke(e){if(e instanceof Error&&e.name!=="")return e.name;if(typeof e=="object"&&e!==null&&"name"in e){const r=e.name;if(typeof r=="string"&&r!=="")return r}return"UnknownError"}function Se(e){return we.has(e)?"refused":xe.has(e)?"no-device":"failed"}function E(e){for(const r of e.getTracks())r.stop()}function ze(e){return e.getAudioTracks()[0]?.getSettings?.()?.deviceId??null}async function B(){const e=navigator.mediaDevices;if(!e||typeof e.enumerateDevices!="function")return[];try{return(await e.enumerateDevices()).filter(o=>o.kind==="audioinput"&&o.deviceId!=="").map(o=>({deviceId:o.deviceId,label:o.label}))}catch{return[]}}function je(){const e=ye();return{status:e.supported?"unasked":e.reason,devices:[],deviceId:null,stream:null,failure:null}}function _e(e={}){const[r,o]=d.useState(je),t=d.useRef(null),n=d.useRef(null),i=d.useRef(!0),l=d.useRef(e);d.useEffect(()=>{l.current=e});const s=d.useCallback(()=>{const c=t.current;c&&(t.current=null,n.current=null,E(c),l.current.onStream?.(null))},[]),m=d.useCallback(c=>{const b=n.current,y=t.current!==null&&(b===null?c.length===0:!c.some(g=>g.deviceId===b));o(g=>g.status==="no-device"&&c.length>0?{...g,status:"unasked",devices:c}:g.status!=="ready"||!y?{...g,devices:c}:{...g,status:c.length===0?"no-device":"unasked",devices:c,deviceId:null,stream:null}),y&&s()},[s]);d.useEffect(()=>{const c=navigator.mediaDevices;if(!c)return;let b=!1;const y=()=>{B().then(g=>{b||m(g)})};return y(),c.addEventListener?.("devicechange",y),()=>{b=!0,c.removeEventListener?.("devicechange",y)}},[m]),d.useEffect(()=>(i.current=!0,()=>{i.current=!1,s()}),[s]);const v=d.useRef(0),h=d.useCallback(async c=>{const b=navigator.mediaDevices;if(!b||typeof b.getUserMedia!="function")return;const y=++v.current,g=()=>v.current!==y;o(p=>({...p,status:p.stream?p.status:"requesting",failure:null}));const P={...l.current.constraints,...c===null?{}:{deviceId:{exact:c}}};try{const p=await b.getUserMedia({audio:P});if(!i.current||g()){E(p);return}const x=t.current;t.current=p,x&&x!==p&&E(x);const k=await B();if(g())return;const _=ze(p)??c??k[0]?.deviceId,H=k.length>0?k:Ee(p,_);n.current=_??null,o({status:"ready",devices:H,deviceId:_??null,stream:p,failure:null}),l.current.onStream?.(p)}catch(p){if(!i.current||g())return;const x={name:ke(p),deviceId:c};o(k=>k.stream?{...k,failure:x}:{status:Se(x.name),devices:k.devices,deviceId:null,stream:null,failure:x})}},[]),z=d.useCallback(()=>h(null),[h]),w=d.useCallback(c=>h(c),[h]),U=d.useCallback(()=>{v.current++,s(),o(c=>({...c,status:c.status==="ready"||c.status==="requesting"?"unasked":c.status,deviceId:null,stream:null}))},[s]);return{...r,request:z,select:w,release:U}}function Ee(e,r){return r?[{deviceId:r,label:e.getAudioTracks()[0]?.label??""}]:[]}function mo({label:e="Audio input",...r}){const o=_e(r),t=d.useId(),n=Ie(o);return a.jsxs(re,{gap:"related-dense",children:[a.jsx(ie,{tone:Ce(o.status),live:!0,children:Fe(o)}),o.status==="ready"&&o.devices.length>0?a.jsxs(V,{children:[a.jsx(K,{htmlFor:t,children:e}),a.jsx(W,{id:t,value:o.deviceId??"",onChange:i=>{o.select(i.target.value)},children:o.devices.map((i,l)=>a.jsx("option",{value:i.deviceId,children:N(i,l)},i.deviceId))}),o.failure?a.jsx(R,{children:`The requested input did not open. The browser reported ${o.failure.name}, and the previous input is still running.`}):null]}):null,$e(o.status)?a.jsx(C,{type:"button",onClick:()=>{o.request()},disabled:o.status==="requesting","aria-busy":o.status==="requesting",children:"Request microphone access"}):null,n?a.jsx(R,{children:n}):null]})}function $e(e){return e==="unasked"||e==="requesting"||e==="failed"}const Ae={"insecure-origin":"warn","no-media-devices":"nogo",unasked:"neutral",requesting:"info",refused:"nogo","no-device":"warn",failed:"nogo",ready:"go"};function Ce(e){return Ae[e]}function Fe(e){switch(e.status){case"insecure-origin":return"This page is not a secure origin. Microphone capture is available on https pages and on localhost.";case"no-media-devices":return"This browser exposes no media device interface, so no input can be opened here.";case"unasked":return L(e)?"Microphone access is granted for this origin. No input is open.":"Microphone access has not been requested for this origin.";case"requesting":return"A capture request is with the browser, which may be prompting for access.";case"refused":return"Microphone access was refused for this origin. The browser holds that answer in its site settings and returns it to any further request without prompting.";case"no-device":return"No audio input device is present.";case"failed":return`The input did not open. The browser reported ${e.failure?.name??"an unnamed error"}.`;case"ready":return`Capturing from ${Re(e)}.`}}function L(e){return e.devices.some(r=>r.label!=="")}function Re(e){const r=e.devices.findIndex(t=>t.deviceId===e.deviceId),o=r===-1?void 0:e.devices[r];return o?N(o,r):"an unnamed input"}function Ie(e){if(e.status!=="unasked"||L(e))return null;const r=e.devices.length;return r===0?null:r===1?"One audio input is visible. Its name is withheld by the browser until access is granted.":`${r} audio inputs are visible. Their names are withheld by the browser until access is granted.`}const F=d.createContext(null);function vo({settings:e,setAugmentSetting:r,children:o}){const t=d.useMemo(()=>({settings:e,setAugmentSetting:r}),[e,r]);return a.jsx(F.Provider,{value:t,children:o})}function bo(e){const r=d.useContext(F),o=r?.settings,t=r?.setAugmentSetting;return d.useMemo(()=>({values:o?.[e]??Oe,set:(n,i)=>t?.(e,n,i)}),[o,t,e])}function yo(){return d.useContext(F)?.settings}const Oe=Object.freeze({});function D(e){const r=e.trim().split(/\s+/).filter(Boolean);return r.length===0?"?":(r.length===1?Array.from(r[0]??"").slice(0,2):r.slice(0,2).map(t=>Array.from(t)[0]??"")).join("").toUpperCase()}const Te=3;function wo({items:e,max:r=Te,label:o}){const t=Math.max(1,Math.floor(r)),n=e.length>t,i=n?e.slice(0,t-1):e,l=n?e.slice(t-1):[];return a.jsxs(Be,{$places:t,role:"group",...o===void 0?{}:{"aria-label":o},children:[i.map(s=>a.jsx(A,{text:s.name,announce:!1,focusable:s.onSelect===void 0,children:s.onSelect===void 0?a.jsx($,{$tone:s.tone,role:"img","aria-label":s.name,children:D(s.name)}):a.jsx($,{as:"button",type:"button",$tone:s.tone,"aria-label":s.name,onClick:s.onSelect,children:D(s.name)})},s.id)),l.length>0&&a.jsx(A,{text:l.map(s=>s.name).join(", "),announce:!1,focusable:!0,children:a.jsxs($,{$tone:void 0,role:"img","aria-label":`${l.length} more: ${l.map(s=>s.name).join(", ")}`,children:["+",l.length]})})]})}const Be=u.div`
  /* Two insets short of a control, so a stack in a bordered control of that height always fits inside it. */
  --avatar-size: calc(var(--control-height) - 2 * var(--inset-avatar));
  /*
   * Initials are centred, so the later badge must leave the earlier one's
   * letters clear: the step is nearly the whole badge and only a sliver of
   * edge is covered.
   */
  --avatar-step: calc(var(--avatar-size) * 0.92);
  display: flex;
  align-items: center;
  flex: none;
  block-size: var(--avatar-size);
  /* One place is a whole avatar and every further one only its uncovered part. */
  inline-size: calc(
    var(--avatar-size) + (${({$places:e})=>e} - 1) * var(--avatar-step)
  );
`,$=u.span`
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  inline-size: var(--avatar-size);
  block-size: var(--avatar-size);
  margin: 0;
  padding: 0;
  border: var(--border-width-hairline) solid ${({$tone:e})=>X[e??"neutral"]};
  border-radius: var(--radius-circle);
  background: var(--color-surface-raised);
  color: ${({$tone:e})=>Y[e??"neutral"]};
  font: inherit;
  font-size: var(--font-size-caption);
  font-weight: var(--font-weight-semibold);
  line-height: var(--line-height-flush);
  white-space: nowrap;
  /* Each avatar overlaps the one before it, which stays on top. */
  &:not(:first-child) {
    margin-inline-start: calc(var(--avatar-step) - var(--avatar-size));
  }
  &:is(button) {
    cursor: pointer;
  }
  ${Q}
  &:focus-visible {
    position: relative;
  }
`;function xo({blocked:e=!1,flag:r,prompt:o,sendLabel:t="Send",sendVariant:n="icon",sendTooltip:i,children:l,onSend:s,sendDisabled:m=!1,command:v,sendUnavailable:h,...z}){const w=d.useId();return a.jsxs(De,{$blocked:e,...z,children:[o!==void 0&&a.jsx(qe,{"aria-hidden":"true",children:o}),l,v!==void 0&&(n==="icon"?a.jsx(Ne,{command:v,unavailable:h,"aria-label":t,tip:i,children:a.jsx(I,{size:16})}):a.jsx(Le,{command:v,unavailable:h,size:"sm",tip:i,children:t})),s!==void 0&&a.jsxs(a.Fragment,{children:[a.jsx(Me,{children:a.jsx(A,{text:i,announce:!1,children:n==="icon"?a.jsx(q,{type:"button","aria-disabled":m||void 0,onClick:m?void 0:s,"aria-label":t,...i?{"aria-describedby":w}:{},children:a.jsx(I,{size:16})}):a.jsx(C,{type:"button","aria-disabled":m||void 0,onClick:m?void 0:s,...i?{"aria-describedby":w}:{},children:t})})}),i&&a.jsx(J,{id:w,children:i.replaceAll(`
`,". ")})]}),r!==void 0&&a.jsx(Ue,{$blocked:e,role:"status",children:r})]})}const De=u.div`
  position: relative;
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  gap: var(--gap-composer);
  padding: var(--inset-field);
  background: var(--color-surface-panel);
  border: var(--border-width-hairline) solid
    ${({$blocked:e})=>e?"var(--color-nogo-text)":"var(--console-tone-fg, var(--color-accent-fg))"};
  border-radius: var(--radius-regular);

  /*
   * The row's border is the outline, so a field typed into inside it draws none
   * of its own, whatever the page's focus rule says. Focus is shown on the row
   * instead, by thickening that border, which keeps a visible focus cue
   * without a second box inside the first.
   */
  & input:focus-visible,
  & textarea:focus-visible {
    outline: none;
  }

  &:focus-within {
    box-shadow: inset 0 0 0 1px
      ${({$blocked:e})=>e?"var(--color-nogo-text)":"var(--console-tone-fg, var(--color-accent-fg))"};
  }
`,qe=u.span`
  flex: 0 0 auto;
  color: var(--console-tone-fg, var(--color-accent-fg));
  font-weight: var(--font-weight-bold);
  margin-right: var(--gap-prompt-glyph);
`,Me=u.span`
  flex: 0 0 auto;
  margin-left: auto;
  display: inline-flex;
`,Ne=u(q)`
  flex: 0 0 auto;
  margin-left: auto;
  color: var(--console-tone-fg, var(--color-accent-fg));
`,Le=u(C)`
  flex: 0 0 auto;
  margin-left: auto;
  font-size: var(--font-size-compact);
`,Ue=u.div`
  position: absolute;
  /* Straddles the top border by half its own height, which tracks the font size. */
  top: 0;
  transform: translateY(-50%);
  /* The left end of the border: a console's delay reading takes the right end, and the two can show together. */
  left: var(--inset-console-foot);
  /* Local ordering against its row only, so not on the --z-* ladder. */
  z-index: 1;
  /* Overlaps the prompt glyph, so it must not eat a press aimed at the control under it. */
  pointer-events: none;
  padding: var(--inset-chip);
  font-family: var(--font-family-mono);
  font-size: var(--font-size-caption);
  font-weight: var(--font-weight-bold);
  letter-spacing: calc(0.04em * var(--tracking-scale));
  border-radius: var(--radius-regular);

  ${({$blocked:e})=>e?S`
          color: var(--color-nogo-on-status);
          background: var(--color-nogo-status);
          border: var(--border-width-hairline) solid var(--color-nogo-on-status);
        `:S`
          color: var(--color-text-muted);
          background: var(--color-surface-panel);
          border: var(--border-width-hairline) solid var(--color-border-subtle);
        `}
`;function Pe({tone:e="accent",queue:r,composer:o,standing:t,children:n,...i}){const l=r!==void 0||o!==void 0||t!==void 0,s=t!==void 0&&!!o;return a.jsxs(He,{"data-console-frame":"",$tone:e,...i,children:[a.jsx(Ge,{children:n}),l&&a.jsxs(Ke,{$straddled:s,children:[r,t!==void 0&&a.jsx(Ve,{"data-console-standing":"",$straddle:s,children:t}),o]})]})}const He=u.div`
  flex: 1 1 auto;
  min-height: 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  background: var(--color-surface-panel);
  /* Subtle, not the tone: the accent belongs to the input's own border. */
  border: var(--border-width-hairline) solid var(--color-border-subtle);
  border-radius: var(--radius-regular);
  overflow: hidden;

  ${({$tone:e})=>e==="info"?S`
          --console-tone-fg: var(--color-info-text);
        `:S`
          --console-tone-fg: var(--color-accent-fg);
        `}
`,Ge=u.div`
  position: relative;
  flex: 1 1 auto;
  min-height: 0;
  min-width: 0;
  display: flex;
`,Ve=u.div`
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  gap: var(--gap-console-readings);
  /* Overlaps the composer's corner with nothing to click, so it must not take a press. */
  pointer-events: none;

  ${({$straddle:e})=>e?S`
          position: absolute;
          right: calc(
            var(--inset-console-foot) + var(--inset-console-standing)
          );
          top: var(--inset-console-foot-straddled);
          transform: translateY(-50%);
          z-index: 1;
        `:S`
          align-self: flex-end;
        `}
`,Ke=u.div`
  position: relative;
  flex: 0 0 auto;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: var(--gap-console-foot);
  padding: var(--inset-console-foot);

  ${({$straddled:e})=>e&&S`
      padding-top: var(--inset-console-foot-straddled);
    `}
`,We="Uplink queue";function ko({tone:e,oneWaySeconds:r=null,delayReading:o,canQueue:t=!0,alwaysBadge:n=!1,inFlight:i,inFlightFrozenAtDispatch:l=!1,composer:s,children:m,...v}){const h=Z({oneWaySeconds:r,canQueue:t,alwaysBadge:n}),z=h==="badge"?r:null,w=i!==void 0&&(h==="strip"||l&&h!=="badge");return a.jsx(Pe,{...e!==void 0?{tone:e}:{},...z!==null?{standing:a.jsx(ce,{oneWaySeconds:z,delayReading:o})}:{},...w?{queue:a.jsx(ee,{items:i,"aria-label":We})}:{},...s!==void 0?{composer:s}:{},...v,children:m})}const So=u.kbd`
  display: inline-block;
  padding: var(--inset-chip);
  border-radius: var(--radius-regular);
  border: var(--border-width-hairline) solid var(--color-border-subtle);
  background: var(--color-surface-panel);
  color: var(--color-text-primary);
  font-family: inherit;
  font-size: var(--font-size-caption);
  font-weight: var(--font-weight-semibold);
  line-height: var(--line-height-body);
  white-space: nowrap;
`;function zo({label:e,description:r,value:o,className:t}){return a.jsxs(Ye,{className:t,children:[a.jsxs(Qe,{children:[a.jsx(Je,{children:e}),r!=null&&a.jsx(Ze,{children:r})]}),a.jsx(eo,{$prose:typeof o=="string",children:a.jsx(Xe,{value:o})})]})}function Xe({value:e}){return e==null?a.jsx(le,{}):typeof e=="object"?a.jsx(oe,{value:e}):typeof e=="boolean"?e?"On":"Off":e}const Ye=u.dl`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--gap-field-term);
  margin: 0;
`,Qe=u.dt`
  display: flex;
  flex-direction: column;
  gap: var(--gap-caption);
  min-width: 0;
  /* Grows into the space a short value leaves and yields to a long one. */
  flex: 1 1 auto;
`,Je=u.span`
  font-size: var(--font-size-value);
  color: var(--color-text-primary);
`,Ze=u.span`
  font-size: var(--font-size-compact);
  color: var(--color-text-dim);
  max-width: 32em;
`,eo=u.dd`
  margin: 0;
  min-width: 0;
  text-align: right;
  font-size: var(--font-size-value);
  font-variant-numeric: tabular-nums;
  color: var(--color-text-primary);

  /* A quantity never breaks from its symbol; a sentence wraps and takes at most half the row. */
  ${({$prose:e})=>e?`
          white-space: normal;
          max-width: 50%;
          text-align: left;
        `:"white-space: nowrap;"}
`;function oo(e,r){const o={w:0,h:0},t=l=>{o.w+=l?.w??0,o.h+=l?.h??0},n=l=>l.requires===void 0||r(l.requires);for(const l of new Set(e.augmentSlots??[]))for(const s of ne(l))n(s)&&t(s.sizeDelta);const i=new Set([...e.contributionSlots??[],...se.map(l=>`${e.id}.${l}`)]);for(const l of i)for(const s of ue(l))n(s)&&t(s.sizeDelta);return o}function jo(e,r){if(r.w===0&&r.h===0)return e;const o=t=>({w:t.w+r.w,h:t.h+r.h});return{...e,minSize:o(e.minSize??{w:1,h:1}),defaultSize:o(e.defaultSize??{w:3,h:3}),...e.maxSize!==void 0?{maxSize:o(e.maxSize)}:{}}}function _o(){const e=te(),[r,o]=d.useReducer(t=>t+1,0);return d.useEffect(()=>{const t=[ae(o),de(o),e?.subscribe(o)];return()=>{for(const n of t)n?.()}},[e]),d.useCallback(t=>oo(t,n=>e?.isAvailable(n)??!1),[e,r])}export{mo as A,xo as C,So as K,zo as R,ho as U,vo as a,wo as b,ko as c,ye as d,N as e,_e as f,bo as g,_o as h,D as i,oo as s,yo as u,jo as w};
