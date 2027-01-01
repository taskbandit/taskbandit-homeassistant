/* TaskBandit dashboard cards. Built from frontend/src; do not edit by hand. */
var H=globalThis,N=H.ShadowRoot&&(H.ShadyCSS===void 0||H.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Q=Symbol(),be=new WeakMap,z=class{constructor(e,t,s){if(this._$cssResult$=!0,s!==Q)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(N&&e===void 0){let s=t!==void 0&&t.length===1;s&&(e=be.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),s&&be.set(t,e))}return e}toString(){return this.cssText}},fe=r=>new z(typeof r=="string"?r:r+"",void 0,Q),X=(r,...e)=>{let t=r.length===1?r[0]:e.reduce((s,i,n)=>s+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+r[n+1],r[0]);return new z(t,r,Q)},_e=(r,e)=>{if(N)r.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of e){let s=document.createElement("style"),i=H.litNonce;i!==void 0&&s.setAttribute("nonce",i),s.textContent=t.cssText,r.appendChild(s)}},ee=N?r=>r:r=>r instanceof CSSStyleSheet?(e=>{let t="";for(let s of e.cssRules)t+=s.cssText;return fe(t)})(r):r;var{is:Ze,defineProperty:Ye,getOwnPropertyDescriptor:Qe,getOwnPropertyNames:Xe,getOwnPropertySymbols:et,getPrototypeOf:tt}=Object,F=globalThis,ye=F.trustedTypes,st=ye?ye.emptyScript:"",it=F.reactiveElementPolyfillSupport,M=(r,e)=>r,te={toAttribute(r,e){switch(e){case Boolean:r=r?st:null;break;case Object:case Array:r=r==null?r:JSON.stringify(r)}return r},fromAttribute(r,e){let t=r;switch(e){case Boolean:t=r!==null;break;case Number:t=r===null?null:Number(r);break;case Object:case Array:try{t=JSON.parse(r)}catch{t=null}}return t}},$e=(r,e)=>!Ze(r,e),ve={attribute:!0,type:String,converter:te,reflect:!1,useDefault:!1,hasChanged:$e};Symbol.metadata??=Symbol("metadata"),F.litPropertyMetadata??=new WeakMap;var _=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=ve){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let s=Symbol(),i=this.getPropertyDescriptor(e,s,t);i!==void 0&&Ye(this.prototype,e,i)}}static getPropertyDescriptor(e,t,s){let{get:i,set:n}=Qe(this.prototype,e)??{get(){return this[t]},set(o){this[t]=o}};return{get:i,set(o){let l=i?.call(this);n?.call(this,o),this.requestUpdate(e,l,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??ve}static _$Ei(){if(this.hasOwnProperty(M("elementProperties")))return;let e=tt(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(M("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(M("properties"))){let t=this.properties,s=[...Xe(t),...et(t)];for(let i of s)this.createProperty(i,t[i])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[s,i]of t)this.elementProperties.set(s,i)}this._$Eh=new Map;for(let[t,s]of this.elementProperties){let i=this._$Eu(t,s);i!==void 0&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let s=new Set(e.flat(1/0).reverse());for(let i of s)t.unshift(ee(i))}else e!==void 0&&t.push(ee(e));return t}static _$Eu(e,t){let s=t.attribute;return s===!1?void 0:typeof s=="string"?s:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let s of t.keys())this.hasOwnProperty(s)&&(e.set(s,this[s]),delete this[s]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return _e(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,s){this._$AK(e,s)}_$ET(e,t){let s=this.constructor.elementProperties.get(e),i=this.constructor._$Eu(e,s);if(i!==void 0&&s.reflect===!0){let n=(s.converter?.toAttribute!==void 0?s.converter:te).toAttribute(t,s.type);this._$Em=e,n==null?this.removeAttribute(i):this.setAttribute(i,n),this._$Em=null}}_$AK(e,t){let s=this.constructor,i=s._$Eh.get(e);if(i!==void 0&&this._$Em!==i){let n=s.getPropertyOptions(i),o=typeof n.converter=="function"?{fromAttribute:n.converter}:n.converter?.fromAttribute!==void 0?n.converter:te;this._$Em=i;let l=o.fromAttribute(t,n.type);this[i]=l??this._$Ej?.get(i)??l,this._$Em=null}}requestUpdate(e,t,s,i=!1,n){if(e!==void 0){let o=this.constructor;if(i===!1&&(n=this[e]),s??=o.getPropertyOptions(e),!((s.hasChanged??$e)(n,t)||s.useDefault&&s.reflect&&n===this._$Ej?.get(e)&&!this.hasAttribute(o._$Eu(e,s))))return;this.C(e,t,s)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:s,reflect:i,wrapped:n},o){s&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,o??t??this[e]),n!==!0||o!==void 0)||(this._$AL.has(e)||(this.hasUpdated||s||(t=void 0),this._$AL.set(e,t)),i===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,n]of this._$Ep)this[i]=n;this._$Ep=void 0}let s=this.constructor.elementProperties;if(s.size>0)for(let[i,n]of s){let{wrapped:o}=n,l=this[i];o!==!0||this._$AL.has(i)||l===void 0||this.C(i,void 0,n,l)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(s=>s.hostUpdate?.()),this.update(t)):this._$EM()}catch(s){throw e=!1,this._$EM(),s}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};_.elementStyles=[],_.shadowRootOptions={mode:"open"},_[M("elementProperties")]=new Map,_[M("finalized")]=new Map,it?.({ReactiveElement:_}),(F.reactiveElementVersions??=[]).push("2.1.2");var de=globalThis,ke=r=>r,L=de.trustedTypes,we=L?L.createPolicy("lit-html",{createHTML:r=>r}):void 0,Ee="$lit$",v=`lit$${Math.random().toFixed(9).slice(2)}$`,Re="?"+v,nt=`<${Re}>`,x=document,P=()=>x.createComment(""),B=r=>r===null||typeof r!="object"&&typeof r!="function",le=Array.isArray,rt=r=>le(r)||typeof r?.[Symbol.iterator]=="function",se=`[ 	
\f\r]`,D=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,xe=/-->/g,Se=/>/g,k=RegExp(`>|${se}(?:([^\\s"'>=/]+)(${se}*=${se}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Ae=/'/g,Te=/"/g,ze=/^(?:script|style|textarea|title)$/i,ce=r=>(e,...t)=>({_$litType$:r,strings:e,values:t}),a=ce(1),wt=ce(2),xt=ce(3),S=Symbol.for("lit-noChange"),d=Symbol.for("lit-nothing"),Ce=new WeakMap,w=x.createTreeWalker(x,129);function Me(r,e){if(!le(r)||!r.hasOwnProperty("raw"))throw Error("invalid template strings array");return we!==void 0?we.createHTML(e):e}var ot=(r,e)=>{let t=r.length-1,s=[],i,n=e===2?"<svg>":e===3?"<math>":"",o=D;for(let l=0;l<t;l++){let c=r[l],p,u,h=-1,f=0;for(;f<c.length&&(o.lastIndex=f,u=o.exec(c),u!==null);)f=o.lastIndex,o===D?u[1]==="!--"?o=xe:u[1]!==void 0?o=Se:u[2]!==void 0?(ze.test(u[2])&&(i=RegExp("</"+u[2],"g")),o=k):u[3]!==void 0&&(o=k):o===k?u[0]===">"?(o=i??D,h=-1):u[1]===void 0?h=-2:(h=o.lastIndex-u[2].length,p=u[1],o=u[3]===void 0?k:u[3]==='"'?Te:Ae):o===Te||o===Ae?o=k:o===xe||o===Se?o=D:(o=k,i=void 0);let y=o===k&&r[l+1].startsWith("/>")?" ":"";n+=o===D?c+nt:h>=0?(s.push(p),c.slice(0,h)+Ee+c.slice(h)+v+y):c+v+(h===-2?l:y)}return[Me(r,n+(r[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),s]},j=class r{constructor({strings:e,_$litType$:t},s){let i;this.parts=[];let n=0,o=0,l=e.length-1,c=this.parts,[p,u]=ot(e,t);if(this.el=r.createElement(p,s),w.currentNode=this.el.content,t===2||t===3){let h=this.el.content.firstChild;h.replaceWith(...h.childNodes)}for(;(i=w.nextNode())!==null&&c.length<l;){if(i.nodeType===1){if(i.hasAttributes())for(let h of i.getAttributeNames())if(h.endsWith(Ee)){let f=u[o++],y=i.getAttribute(h).split(v),U=/([.?@])?(.*)/.exec(f);c.push({type:1,index:n,name:U[2],strings:y,ctor:U[1]==="."?ne:U[1]==="?"?re:U[1]==="@"?oe:T}),i.removeAttribute(h)}else h.startsWith(v)&&(c.push({type:6,index:n}),i.removeAttribute(h));if(ze.test(i.tagName)){let h=i.textContent.split(v),f=h.length-1;if(f>0){i.textContent=L?L.emptyScript:"";for(let y=0;y<f;y++)i.append(h[y],P()),w.nextNode(),c.push({type:2,index:++n});i.append(h[f],P())}}}else if(i.nodeType===8)if(i.data===Re)c.push({type:2,index:n});else{let h=-1;for(;(h=i.data.indexOf(v,h+1))!==-1;)c.push({type:7,index:n}),h+=v.length-1}n++}}static createElement(e,t){let s=x.createElement("template");return s.innerHTML=e,s}};function A(r,e,t=r,s){if(e===S)return e;let i=s!==void 0?t._$Co?.[s]:t._$Cl,n=B(e)?void 0:e._$litDirective$;return i?.constructor!==n&&(i?._$AO?.(!1),n===void 0?i=void 0:(i=new n(r),i._$AT(r,t,s)),s!==void 0?(t._$Co??=[])[s]=i:t._$Cl=i),i!==void 0&&(e=A(r,i._$AS(r,e.values),i,s)),e}var ie=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:s}=this._$AD,i=(e?.creationScope??x).importNode(t,!0);w.currentNode=i;let n=w.nextNode(),o=0,l=0,c=s[0];for(;c!==void 0;){if(o===c.index){let p;c.type===2?p=new O(n,n.nextSibling,this,e):c.type===1?p=new c.ctor(n,c.name,c.strings,this,e):c.type===6&&(p=new ae(n,this,e)),this._$AV.push(p),c=s[++l]}o!==c?.index&&(n=w.nextNode(),o++)}return w.currentNode=x,i}p(e){let t=0;for(let s of this._$AV)s!==void 0&&(s.strings!==void 0?(s._$AI(e,s,t),t+=s.strings.length-2):s._$AI(e[t])),t++}},O=class r{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,s,i){this.type=2,this._$AH=d,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=s,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=A(this,e,t),B(e)?e===d||e==null||e===""?(this._$AH!==d&&this._$AR(),this._$AH=d):e!==this._$AH&&e!==S&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):rt(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==d&&B(this._$AH)?this._$AA.nextSibling.data=e:this.T(x.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:s}=e,i=typeof s=="number"?this._$AC(e):(s.el===void 0&&(s.el=j.createElement(Me(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===i)this._$AH.p(t);else{let n=new ie(i,this),o=n.u(this.options);n.p(t),this.T(o),this._$AH=n}}_$AC(e){let t=Ce.get(e.strings);return t===void 0&&Ce.set(e.strings,t=new j(e)),t}k(e){le(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,s,i=0;for(let n of e)i===t.length?t.push(s=new r(this.O(P()),this.O(P()),this,this.options)):s=t[i],s._$AI(n),i++;i<t.length&&(this._$AR(s&&s._$AB.nextSibling,i),t.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let s=ke(e).nextSibling;ke(e).remove(),e=s}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},T=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,s,i,n){this.type=1,this._$AH=d,this._$AN=void 0,this.element=e,this.name=t,this._$AM=i,this.options=n,s.length>2||s[0]!==""||s[1]!==""?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=d}_$AI(e,t=this,s,i){let n=this.strings,o=!1;if(n===void 0)e=A(this,e,t,0),o=!B(e)||e!==this._$AH&&e!==S,o&&(this._$AH=e);else{let l=e,c,p;for(e=n[0],c=0;c<n.length-1;c++)p=A(this,l[s+c],t,c),p===S&&(p=this._$AH[c]),o||=!B(p)||p!==this._$AH[c],p===d?e=d:e!==d&&(e+=(p??"")+n[c+1]),this._$AH[c]=p}o&&!i&&this.j(e)}j(e){e===d?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},ne=class extends T{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===d?void 0:e}},re=class extends T{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==d)}},oe=class extends T{constructor(e,t,s,i,n){super(e,t,s,i,n),this.type=5}_$AI(e,t=this){if((e=A(this,e,t,0)??d)===S)return;let s=this._$AH,i=e===d&&s!==d||e.capture!==s.capture||e.once!==s.once||e.passive!==s.passive,n=e!==d&&(s===d||i);i&&this.element.removeEventListener(this.name,this,s),n&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},ae=class{constructor(e,t,s){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(e){A(this,e)}};var at=de.litHtmlPolyfillSupport;at?.(j,O),(de.litHtmlVersions??=[]).push("3.3.3");var De=(r,e,t)=>{let s=t?.renderBefore??e,i=s._$litPart$;if(i===void 0){let n=t?.renderBefore??null;s._$litPart$=i=new O(e.insertBefore(P(),n),n,void 0,t??{})}return i._$AI(r),i};var pe=globalThis,b=class extends _{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=De(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return S}};b._$litElement$=!0,b.finalized=!0,pe.litElementHydrateSupport?.({LitElement:b});var dt=pe.litElementPolyfillSupport;dt?.({LitElement:b});(pe.litElementVersions??=[]).push("4.2.2");var he=class{constructor(e,t){this.hass=e;this.entryId=t}hass;entryId;listeners=new Set;unsubscribe;retry;generation=0;last={};add(e,t){return this.hass=e,this.listeners.add(t),this.listeners.size===1?(e.connection.addEventListener("ready",this.reconnected),this.start()):(this.last.snapshot||this.last.error)&&t(this.last),()=>{this.listeners.delete(t),!(this.listeners.size>0)&&(this.hass.connection.removeEventListener("ready",this.reconnected),this.stop())}}reconnected=()=>{this.unsubscribe=void 0,this.stop(),this.start()};publish(e){this.last=e;for(let t of this.listeners)t(e)}async start(){let e=++this.generation;try{let t=await this.hass.connection.subscribeMessage(s=>{e===this.generation&&("unloaded"in s?this.restart():this.publish({snapshot:s}))},{type:"taskbandit/subscribe",...this.entryId?{config_entry_id:this.entryId}:{}},{resubscribe:!1});e!==this.generation?t():this.unsubscribe=t}catch(t){if(e!==this.generation)return;let s=t?.code??"unknown";this.publish({...this.last,error:s}),this.retry=setTimeout(()=>{this.start()},5e3)}}restart(){this.stop(),this.retry=setTimeout(()=>{this.start()},5e3)}stop(){this.generation+=1,clearTimeout(this.retry);let e=this.unsubscribe;this.unsubscribe=void 0,e&&Promise.resolve(e()).catch(()=>{})}},Pe=new WeakMap;function K(r,e,t){let s=Pe.get(r.connection);s||Pe.set(r.connection,s=new Map);let i=s.get(e??"");return i||s.set(e??"",i=new he(r,e)),i.add(r,t)}var ue={loading:"Loading TaskBandit…","error.not_found":"TaskBandit isn't set up, or isn't loaded yet.","error.choose_household":"Choose a household in this card's settings.","error.unknown":"Couldn't load TaskBandit.",stale:"TaskBandit can't be reached. Showing the last update.",cancel:"Cancel",close:"Close",back:"Back",open_app:"Open TaskBandit",who_did_it:"Who did it?",points_short:"{n} pts",points:"{n} points",overdue:"Overdue",due:"Due {time}",in_progress:"Started",needs_fixes:"Sent back",needs_photo:"Photo",needs_photo_explain:"“{title}” needs a photo as proof, so finish it in the TaskBandit app.",someone:"Someone",waiting_count:"{n} waiting for a grown-up",tap_again:"Tap again",action_failed:"That didn't work.",no_complete_scope:"This token may only look, not complete chores.","outcome.completed":"Done. Nice work!","outcome.submitted":"Sent for approval.","outcome.proof_required":"That one needs a photo in the app.","outcome.already_done":"That was already done.","outcome.approved":"Approved.","outcome.sent_back":"Sent back for fixes.","outcome.declined":"Declined.","outcome.not_waiting":"Someone else already answered.","outcome.redeemed":"Redeemed. Enjoy!","outcome.requested":"Asked. A grown-up decides.","outcome.done":"Done.","today.title":"Today","today.due_count":"{n} due","today.overdue_count":"{n} overdue","today.empty":"All done for today. Nice work, bandits.","today.up_for_grabs":"Up for grabs","today.approvals":"Waiting for approval","today.approve":"Approve","today.send_back":"Send back","today.decline":"Decline","today.note":"What needs fixing? (optional)","today.photo":"Photo","today.steps":"{done}/{total} steps","today.wants":"{name} wants “{title}”","today.complete":"Mark “{title}” done","today.token_no_approve":"To approve here, give TaskBandit a token that may approve (Reconfigure on the integration).","simple.title":"My chores","simple.who":"Who are you?","simple.left":"{n} left today","simple.last":"Last one!","simple.step_done":"Done: {step}","simple.finished":"Finished!","simple.done":"Done!","simple.all_done":"All done!","simple.all_done_body":"Nothing left for today.","simple.all_done_waiting":"{n} waiting for a grown-up to check.","simple.switch":"Switch","score.title":"Leaderboard","score.weekly":"This week","score.monthly":"This month","score.quarterly":"This quarter","score.never":"All time","score.streak":"{n}-day streak","score.open":"{n} open","score.overdue":"{n} overdue","score.to_spend":"{n} to spend","score.home":"Home","score.away":"Away","score.goal":"Shared goal","score.goal_points":"{current} / {target} points","score.to_go":"{n} to go","score.reached":"Goal reached!","score.empty":"No members to show.","rewards.button":"Rewards for {name}","rewards.title":"{name}'s rewards","rewards.redeem":"Redeem","rewards.confirm":"Spend {cost} of {name}'s points on “{title}”?","rewards.need_more":"{n} more","rewards.today":"Today","rewards.tomorrow":"Tomorrow","rewards.booked":"Booked by {name}","rewards.pick_day":"Which day?","rewards.empty":"No rewards yet. Turn some on in TaskBandit.","rewards.needs_parent":"A grown-up has to approve it.","rewards.waiting":"Asked for: {title}","routines.title":"Routines","routines.run":"Run {name}","routines.running":"Running…","routines.succeeded":"Done","routines.partial":"Partly done","routines.skipped":"Skipped","routines.failed":"Failed","routines.empty":"No routines yet. Create one in TaskBandit.","routines.no_scope":"This token may not run routines.","editor.config_entry_id":"Household (if you have more than one)","editor.title":"Title","editor.member":"Member","editor.member_auto":"Whoever is signed in","editor.everyone":"Everyone","editor.show_unassigned":"Show “Up for grabs”","editor.show_approvals":"Show approvals to parents","editor.confirm":"Ask for a second tap before completing","editor.confirm_run":"Ask for a second tap before running","editor.children_only":"Children only","editor.show_goal":"Show the shared goal","editor.show_rewards":"Show rewards buttons","editor.routines":"Routines (none selected: all)","editor.mascot":"Show the mascot","card.today":"TaskBandit Today","card.today_description":"Today's and overdue chores by member. Tick off, claim and approve.","card.simple":"TaskBandit Simple view","card.simple_description":"One member, one chore at a time, one big Done button.","card.scoreboard":"TaskBandit Leaderboard","card.scoreboard_description":"Points, streaks, the shared goal and rewards.","card.routines":"TaskBandit Routines","card.routines_description":"One-tap buttons for your routines."},lt={loading:"TaskBandit wird geladen…","error.not_found":"TaskBandit ist nicht eingerichtet oder noch nicht geladen.","error.choose_household":"Wähle in den Karteneinstellungen einen Haushalt.","error.unknown":"TaskBandit konnte nicht geladen werden.",stale:"TaskBandit ist nicht erreichbar. Letzter bekannter Stand.",cancel:"Abbrechen",close:"Schließen",back:"Zurück",open_app:"TaskBandit öffnen",who_did_it:"Wer war es?",points_short:"{n} P.",points:"{n} Punkte",overdue:"Überfällig",due:"Bis {time}",in_progress:"Begonnen",needs_fixes:"Zurückgeschickt",needs_photo:"Foto",needs_photo_explain:"„{title}“ braucht ein Foto als Nachweis. Erledige sie in der TaskBandit-App.",someone:"Jemand",waiting_count:"{n} warten auf einen Erwachsenen",tap_again:"Nochmal tippen",action_failed:"Das hat nicht geklappt.",no_complete_scope:"Dieses Token darf nur ansehen, keine Aufgaben erledigen.","outcome.completed":"Erledigt. Gut gemacht!","outcome.submitted":"Zur Freigabe gesendet.","outcome.proof_required":"Dafür braucht es ein Foto in der App.","outcome.already_done":"Das war schon erledigt.","outcome.approved":"Freigegeben.","outcome.sent_back":"Zum Nachbessern zurückgeschickt.","outcome.declined":"Abgelehnt.","outcome.not_waiting":"Jemand anderes hat schon geantwortet.","outcome.redeemed":"Eingelöst. Viel Spaß!","outcome.requested":"Angefragt. Ein Erwachsener entscheidet.","outcome.done":"Erledigt.","today.title":"Heute","today.due_count":"{n} fällig","today.overdue_count":"{n} überfällig","today.empty":"Für heute ist alles erledigt. Gut gemacht, Banditen.","today.up_for_grabs":"Noch zu haben","today.approvals":"Wartet auf Freigabe","today.approve":"Freigeben","today.send_back":"Zurückschicken","today.decline":"Ablehnen","today.note":"Was muss nachgebessert werden? (optional)","today.photo":"Foto","today.steps":"{done}/{total} Schritte","today.wants":"{name} möchte „{title}“","today.complete":"„{title}“ als erledigt markieren","today.token_no_approve":"Zum Freigeben braucht TaskBandit ein Token mit Freigaberecht (bei der Integration „Neu konfigurieren“).","simple.title":"Meine Aufgaben","simple.who":"Wer bist du?","simple.left":"Noch {n} heute","simple.last":"Die letzte!","simple.step_done":"Fertig: {step}","simple.finished":"Geschafft!","simple.done":"Erledigt!","simple.all_done":"Alles geschafft!","simple.all_done_body":"Für heute ist nichts mehr offen.","simple.all_done_waiting":"{n} warten auf die Kontrolle eines Erwachsenen.","simple.switch":"Wechseln","score.title":"Bestenliste","score.weekly":"Diese Woche","score.monthly":"Diesen Monat","score.quarterly":"Dieses Quartal","score.never":"Gesamt","score.streak":"{n} Tage in Folge","score.open":"{n} offen","score.overdue":"{n} überfällig","score.to_spend":"{n} zum Ausgeben","score.home":"Zu Hause","score.away":"Unterwegs","score.goal":"Gemeinsames Ziel","score.goal_points":"{current} / {target} Punkte","score.to_go":"noch {n}","score.reached":"Ziel erreicht!","score.empty":"Keine Mitglieder zum Anzeigen.","rewards.button":"Belohnungen für {name}","rewards.title":"Belohnungen für {name}","rewards.redeem":"Einlösen","rewards.confirm":"{cost} Punkte von {name} für „{title}“ ausgeben?","rewards.need_more":"noch {n}","rewards.today":"Heute","rewards.tomorrow":"Morgen","rewards.booked":"Von {name} gebucht","rewards.pick_day":"Für welchen Tag?","rewards.empty":"Noch keine Belohnungen. Schalte welche in TaskBandit ein.","rewards.needs_parent":"Ein Erwachsener muss zustimmen.","rewards.waiting":"Angefragt: {title}","routines.title":"Routinen","routines.run":"{name} starten","routines.running":"Läuft…","routines.succeeded":"Erledigt","routines.partial":"Teilweise erledigt","routines.skipped":"Übersprungen","routines.failed":"Fehlgeschlagen","routines.empty":"Noch keine Routinen. Lege eine in TaskBandit an.","routines.no_scope":"Dieses Token darf keine Routinen starten.","editor.config_entry_id":"Haushalt (bei mehr als einem)","editor.title":"Titel","editor.member":"Mitglied","editor.member_auto":"Wer angemeldet ist","editor.everyone":"Alle","editor.show_unassigned":"„Noch zu haben“ anzeigen","editor.show_approvals":"Eltern Freigaben anzeigen","editor.confirm":"Vor dem Erledigen zweites Tippen verlangen","editor.confirm_run":"Vor dem Starten zweites Tippen verlangen","editor.children_only":"Nur Kinder","editor.show_goal":"Gemeinsames Ziel anzeigen","editor.show_rewards":"Belohnungsknöpfe anzeigen","editor.routines":"Routinen (keine gewählt: alle)","editor.mascot":"Maskottchen anzeigen","card.today":"TaskBandit Heute","card.today_description":"Heutige und überfällige Aufgaben je Mitglied. Abhaken, übernehmen und freigeben.","card.simple":"TaskBandit Einfache Ansicht","card.simple_description":"Ein Mitglied, eine Aufgabe nach der anderen, ein großer Fertig-Knopf.","card.scoreboard":"TaskBandit Bestenliste","card.scoreboard_description":"Punkte, Serien, das gemeinsame Ziel und Belohnungen.","card.routines":"TaskBandit Routinen","card.routines_description":"Deine Routinen mit einem Tippen."},ct={loading:"A TaskBandit betöltése…","error.not_found":"A TaskBandit nincs beállítva, vagy még nem töltődött be.","error.choose_household":"Válassz háztartást a kártya beállításaiban.","error.unknown":"A TaskBandit nem tölthető be.",stale:"A TaskBandit nem érhető el. Az utolsó ismert állapot látható.",cancel:"Mégse",close:"Bezárás",back:"Vissza",open_app:"TaskBandit megnyitása",who_did_it:"Ki csinálta?",points_short:"{n} p.",points:"{n} pont",overdue:"Lejárt",due:"Határidő: {time}",in_progress:"Elkezdve",needs_fixes:"Visszaküldve",needs_photo:"Fotó",needs_photo_explain:"A(z) „{title}” fotóbizonyítékot kér, ezért a TaskBandit alkalmazásban fejezd be.",someone:"Valaki",waiting_count:"{n} felnőttre vár",tap_again:"Koppints újra",action_failed:"Ez nem sikerült.",no_complete_scope:"Ez a token csak megtekinthet, feladatot nem zárhat le.","outcome.completed":"Kész. Szép munka!","outcome.submitted":"Jóváhagyásra elküldve.","outcome.proof_required":"Ehhez fotó kell az alkalmazásban.","outcome.already_done":"Ez már kész volt.","outcome.approved":"Jóváhagyva.","outcome.sent_back":"Javításra visszaküldve.","outcome.declined":"Elutasítva.","outcome.not_waiting":"Valaki más már válaszolt.","outcome.redeemed":"Beváltva. Jó szórakozást!","outcome.requested":"Elküldve. Egy felnőtt dönt róla.","outcome.done":"Kész.","today.title":"Ma","today.due_count":"{n} esedékes","today.overdue_count":"{n} lejárt","today.empty":"Mára minden kész. Szép munka, banditák!","today.up_for_grabs":"Gazdátlan feladatok","today.approvals":"Jóváhagyásra vár","today.approve":"Jóváhagyás","today.send_back":"Visszaküldés","today.decline":"Elutasítás","today.note":"Mit kell javítani? (nem kötelező)","today.photo":"Fotó","today.steps":"{done}/{total} lépés","today.wants":"{name} ezt kéri: „{title}”","today.complete":"„{title}” megjelölése késznek","today.token_no_approve":"A jóváhagyáshoz olyan token kell, amely jóváhagyhat (az integráció újrakonfigurálásával adhatod meg).","simple.title":"Feladataim","simple.who":"Ki vagy?","simple.left":"Ma még {n}","simple.last":"Ez az utolsó!","simple.step_done":"Kész: {step}","simple.finished":"Végeztem!","simple.done":"Kész!","simple.all_done":"Minden kész!","simple.all_done_body":"Mára nincs több feladat.","simple.all_done_waiting":"{n} felnőtt ellenőrzésére vár.","simple.switch":"Váltás","score.title":"Ranglista","score.weekly":"Ezen a héten","score.monthly":"Ebben a hónapban","score.quarterly":"Ebben a negyedévben","score.never":"Összesen","score.streak":"{n} napos sorozat","score.open":"{n} nyitott","score.overdue":"{n} lejárt","score.to_spend":"{n} elkölthető","score.home":"Itthon","score.away":"Házon kívül","score.goal":"Közös cél","score.goal_points":"{current} / {target} pont","score.to_go":"még {n}","score.reached":"Elértétek a célt!","score.empty":"Nincs megjeleníthető tag.","rewards.button":"{name} jutalmai","rewards.title":"{name} jutalmai","rewards.redeem":"Beváltás","rewards.confirm":"{name} {cost} pontját erre költöd: „{title}”?","rewards.need_more":"még {n}","rewards.today":"Ma","rewards.tomorrow":"Holnap","rewards.booked":"{name} lefoglalta","rewards.pick_day":"Melyik napra?","rewards.empty":"Még nincs jutalom. Kapcsolj be néhányat a TaskBanditben.","rewards.needs_parent":"Egy felnőttnek jóvá kell hagynia.","rewards.waiting":"Kérve: {title}","routines.title":"Rutinok","routines.run":"{name} indítása","routines.running":"Fut…","routines.succeeded":"Kész","routines.partial":"Részben kész","routines.skipped":"Kihagyva","routines.failed":"Sikertelen","routines.empty":"Még nincs rutin. Hozz létre egyet a TaskBanditben.","routines.no_scope":"Ez a token nem indíthat rutint.","editor.config_entry_id":"Háztartás (ha több van)","editor.title":"Cím","editor.member":"Tag","editor.member_auto":"A bejelentkezett személy","editor.everyone":"Mindenki","editor.show_unassigned":"Gazdátlan feladatok megjelenítése","editor.show_approvals":"Jóváhagyások megjelenítése szülőknek","editor.confirm":"Lezárás előtt kérjen második koppintást","editor.confirm_run":"Indítás előtt kérjen második koppintást","editor.children_only":"Csak gyerekek","editor.show_goal":"Közös cél megjelenítése","editor.show_rewards":"Jutalomgombok megjelenítése","editor.routines":"Rutinok (ha nincs kiválasztva: mind)","editor.mascot":"Kabala megjelenítése","card.today":"TaskBandit: Ma","card.today_description":"A mai és lejárt feladatok tagonként. Kipipálás, elvállalás és jóváhagyás.","card.simple":"TaskBandit: Egyszerű nézet","card.simple_description":"Egy tag, egyszerre egy feladat, egy nagy Kész gomb.","card.scoreboard":"TaskBandit: Ranglista","card.scoreboard_description":"Pontok, sorozatok, a közös cél és jutalmak.","card.routines":"TaskBandit: Rutinok","card.routines_description":"A rutinjaid egy koppintásra."},pt={en:ue,de:lt,hu:ct};function C(r){let e=pt[(r??"en").split("-")[0]]??ue;return(t,s)=>(e[t]??ue[t]??t).replace(/\{(\w+)\}/g,(n,o)=>s&&o in s?String(s[o]):n)}var ht=[{name:"config_entry_id",selector:{config_entry:{integration:"taskbandit"}}},{name:"title",selector:{text:{}}}],g=r=>({name:r,selector:{boolean:{}}}),me=(r,e,t=!1)=>({name:r,selector:{select:{mode:t?"list":"dropdown",multiple:t,options:e}}}),Be=r=>Object.values(r?.state.members??{}).map(e=>({value:e.id,label:e.display_name}));function q(r,e,t,{memberDefault:s,labels:i}={}){return{tag:r,defaults:e,labels:i,schema:(n,o)=>[...ht,...t(n,o)],toForm:n=>({...e,...s?{member:s}:{},...n}),fromForm:(n,o)=>{let l={...n,...o,type:n.type};for(let[c,p]of Object.entries(l))(p===void 0||p===""||Array.isArray(p)&&p.length===0||c in e&&p===e[c]||c==="member"&&p===s)&&delete l[c];return l}}}var E={today:q("taskbandit-today-card",{show_unassigned:!0,show_approvals:!0,confirm:!0,mascot:!0},(r,e)=>[me("member",[{value:"all",label:e("editor.everyone")},{value:"me",label:e("editor.member_auto")},...Be(r)]),g("show_unassigned"),g("show_approvals"),g("confirm"),g("mascot")],{memberDefault:"all"}),simple:q("taskbandit-simple-view-card",{mascot:!0},(r,e)=>[me("member",[{value:"auto",label:e("editor.member_auto")},...Be(r)]),g("mascot")],{memberDefault:"auto"}),scoreboard:q("taskbandit-scoreboard-card",{children_only:!1,show_goal:!0,show_rewards:!0,mascot:!0},()=>[g("children_only"),g("show_goal"),g("show_rewards"),g("mascot")]),routines:q("taskbandit-routines-card",{confirm:!1,mascot:!0},r=>[me("routines",Object.values(r?.state.routines??{}).map(e=>({value:e.id,label:e.name})),!0),g("confirm"),g("mascot")],{labels:{confirm:"editor.confirm_run"}})};var I=class extends b{static properties={hass:{attribute:!1},_config:{state:!0},_snapshot:{state:!0}};unsubscribe;subscribedTo;setConfig(e){this._config=e}get kind(){let e=this._config?.type.replace(/^custom:/,"");return Object.keys(E).find(t=>E[t].tag===e)}updated(){if(!this.hass||!this._config)return;let e=this._config.config_entry_id??"";this.unsubscribe&&this.subscribedTo===e||(this.unsubscribe?.(),this.subscribedTo=e,this._snapshot=void 0,this.unsubscribe=K(this.hass,e||void 0,t=>{this._snapshot=t.snapshot}))}disconnectedCallback(){super.disconnectedCallback(),this.unsubscribe?.(),this.unsubscribe=void 0}render(){let e=this.kind;if(!this.hass||!this._config||!e)return d;let t=C(this.hass.locale?.language??this.hass.language),s=E[e];return a`<ha-form
      .hass=${this.hass}
      .data=${s.toForm(this._config)}
      .schema=${s.schema(this._snapshot,t)}
      .computeLabel=${i=>t(s.labels?.[i.name]??`editor.${i.name}`)}
      @value-changed=${i=>{i.stopPropagation(),this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:s.fromForm(this._config,i.detail.value)},bubbles:!0,composed:!0}))}}
    ></ha-form>`}};var W=r=>r.state==="in_progress"?0:r.overdue||r.state==="overdue"?1:r.state==="needs_fixes"?3:2,G=r=>r.due_at?new Date(r.due_at).getTime():Number.MAX_SAFE_INTEGER;function ge(r,e){return r.filter(t=>t.assignee_id===e).sort((t,s)=>W(t)-W(s)||G(t)-G(s))}function je(r){return[...r].sort((e,t)=>Number(e.requires_photo)-Number(t.requires_photo))}function Oe(r,e={}){let s=Object.values(r.members).filter(i=>!e.memberId||i.id===e.memberId).sort((i,n)=>i.id===e.viewerId?-1:n.id===e.viewerId?1:i.display_name.localeCompare(n.display_name)).map(i=>({member:i,chores:ge(r.chores,i.id)})).filter(i=>i.chores.length>0);if(e.showUnassigned!==!1){let i=r.chores.filter(n=>!n.assignee_id||!r.members[n.assignee_id]).sort((n,o)=>W(n)-W(o)||G(n)-G(o));i.length>0&&s.push({member:null,chores:i})}return s}function Ue(r,e=!1){let t=Object.values(r.members).filter(n=>!e||n.role==="child"),s=n=>n.leaderboard_points??n.points;t.sort((n,o)=>s(o)-s(n)||o.streak-n.streak||n.display_name.localeCompare(o.display_name));let i=0;return t.map((n,o)=>{let l=t[o-1];return(!l||s(l)!==s(n)||l.streak!==n.streak)&&(i=o+1),{member:n,score:s(n),rank:i}})}function R(r,e=new Date){let t=new Date(e.getFullYear(),e.getMonth(),e.getDate()+r),s=i=>String(i).padStart(2,"0");return`${t.getFullYear()}-${s(t.getMonth()+1)}-${s(t.getDate())}`}function He(r,e){return r.bookings.find(t=>t.date===e)?.member_id??null}function Ne(r){if(!r.viewer.can_redeem)return[];let e=Object.values(r.state.members).filter(t=>t.role==="child");return r.viewer.role==="child"?e.filter(t=>t.id===r.viewer.member_id):e}function Fe(r,e){let{viewer:t}=e;return t.can_complete?t.role!=="child"||!r.assignee_id||r.assignee_id===t.member_id:!1}function Le(r,e){return!r.assignee_id&&!e.viewer.member_id}function Ke(r){return typeof r=="string"&&r?`outcome.${r}`:"outcome.done"}function qe(r,e){return(r&&typeof r=="object"&&"message"in r?String(r.message):"").replace(/^TaskBandit request failed: /,"")||e}var Ie=X`
  :host {
    display: block;
    --tb-gold: var(--taskbandit-gold, #ffc94a);
    --tb-mint: var(--taskbandit-mint, #73d9b3);
    --tb-coral: var(--taskbandit-coral, #ff7a6b);
    --tb-sky: var(--taskbandit-sky, #73c7f4);
    /* Text on a brand colour: TaskBandit ink reads well on all of them. */
    --tb-on-accent: var(--taskbandit-on-accent, #243043);
    --tb-radius: min(var(--ha-card-border-radius, 12px), 16px);
    --tb-text: var(--primary-text-color, #212121);
    --tb-muted: var(--secondary-text-color, #727272);
    --tb-line: var(--divider-color, rgba(127, 127, 127, 0.25));
    --tb-soft: color-mix(in srgb, var(--tb-text) 6%, transparent);
  }

  ha-card {
    display: flex;
    flex-direction: column;
    gap: 12px;
    padding: 16px;
    height: 100%;
    box-sizing: border-box;
    overflow: hidden;
    container-type: inline-size;
    color: var(--tb-text);
  }

  header {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }

  h2 {
    margin: 0;
    flex: 1;
    min-width: 0;
    font-size: var(--ha-card-header-font-size, 1.375rem);
    font-family: var(--ha-card-header-font-family, inherit);
    font-weight: 500;
    line-height: 1.3;
    overflow-wrap: anywhere;
  }

  h3 {
    margin: 0;
    font-size: 0.875rem;
    font-weight: 600;
  }

  ul {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  p {
    margin: 0;
  }

  .muted {
    color: var(--tb-muted);
    font-size: 0.875rem;
  }

  .group {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .group-head {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .group-head h3 {
    flex: 1;
  }

  .row {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 10px;
    border-radius: var(--tb-radius);
    background: var(--tb-soft);
  }

  .row.overdue {
    box-shadow: inset 3px 0 0 var(--tb-coral);
  }

  .grow {
    flex: 1;
    min-width: 0;
  }

  .name {
    display: block;
    overflow-wrap: anywhere;
    line-height: 1.35;
  }

  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    margin-top: 2px;
  }

  .chip {
    display: inline-flex;
    align-items: center;
    gap: 3px;
    padding: 1px 8px;
    border-radius: 999px;
    border: 1px solid var(--tb-line);
    font-size: 0.75rem;
    line-height: 1.5;
    white-space: nowrap;
    --mdc-icon-size: 13px;
  }

  .chip.points {
    border-color: transparent;
    background: color-mix(in srgb, var(--tb-gold) 28%, transparent);
  }

  .chip.points ha-icon {
    color: var(--tb-gold);
  }

  .chip.late {
    border-color: transparent;
    background: color-mix(in srgb, var(--tb-coral) 24%, transparent);
  }

  .chip.late ha-icon {
    color: var(--tb-coral);
  }

  .chip.done {
    border-color: transparent;
    background: color-mix(in srgb, var(--tb-mint) 28%, transparent);
  }

  button {
    font: inherit;
    color: inherit;
    cursor: pointer;
  }

  button:disabled {
    cursor: default;
    opacity: 0.5;
  }

  button:focus-visible,
  a:focus-visible,
  textarea:focus-visible,
  input:focus-visible {
    outline: 2px solid var(--primary-color, #03a9f4);
    outline-offset: 2px;
  }

  .btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    min-height: 40px;
    padding: 6px 14px;
    border: 1px solid var(--tb-line);
    border-radius: var(--tb-radius);
    background: transparent;
    text-decoration: none;
    color: inherit;
    --mdc-icon-size: 20px;
  }

  /* Filled buttons keep their colour under the pointer. */
  .btn:not(.primary, .accept):hover:not(:disabled) {
    background: var(--tb-soft);
  }

  .btn.primary {
    border-color: transparent;
    background: var(--primary-color, #03a9f4);
    color: var(--text-primary-color, #fff);
  }

  .btn.accept {
    border-color: transparent;
    background: var(--tb-mint);
    color: var(--tb-on-accent);
  }

  .btn.primary:hover:not(:disabled),
  .btn.accept:hover:not(:disabled) {
    filter: brightness(1.05);
  }

  .btn.icon {
    width: 40px;
    padding: 0;
    flex: none;
  }

  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    justify-content: flex-end;
  }

  /* The round "done" button of a chore. */
  .check {
    flex: none;
    width: 44px;
    height: 44px;
    margin: -4px 0 -4px -6px;
    padding: 0;
    border: 0;
    background: transparent;
    display: grid;
    place-items: center;
  }

  .check span {
    width: 26px;
    height: 26px;
    border-radius: 50%;
    border: 2px solid var(--tb-muted);
    display: grid;
    place-items: center;
    box-sizing: border-box;
    --mdc-icon-size: 18px;
  }

  .check ha-icon {
    opacity: 0;
  }

  .check:hover:not(:disabled) span {
    border-color: var(--tb-mint);
  }

  .check:hover:not(:disabled) ha-icon {
    opacity: 0.5;
  }

  .check.armed span {
    background: var(--tb-mint);
    border-color: var(--tb-mint);
    color: var(--tb-on-accent);
  }

  .check.armed ha-icon {
    opacity: 1;
  }

  .avatar {
    position: relative;
    flex: none;
    width: var(--size, 32px);
    height: var(--size, 32px);
    border-radius: 50%;
    display: grid;
    place-items: center;
    background: var(--tone, var(--tb-sky));
    color: var(--tb-on-accent);
    font-weight: 700;
    font-size: calc(var(--size, 32px) * 0.42);
  }

  .avatar img {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    object-fit: cover;
  }

  .avatar .presence {
    position: absolute;
    right: -1px;
    bottom: -1px;
    width: 11px;
    height: 11px;
    border-radius: 50%;
    border: 2px solid var(--ha-card-background, var(--card-background-color, #fff));
    background: var(--tb-muted);
  }

  .avatar .presence.home {
    background: var(--tb-mint);
  }

  .bar {
    height: 10px;
    border-radius: 999px;
    background: var(--tb-soft);
    overflow: hidden;
  }

  .bar > div {
    height: 100%;
    border-radius: inherit;
    background: var(--tb-mint);
    transition: width 0.4s ease;
  }

  .empty {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    padding: 8px 0;
    text-align: center;
  }

  .empty img {
    width: min(132px, 40cqi);
    height: auto;
  }

  .error {
    padding: 8px 12px;
    border-radius: var(--tb-radius);
    background: color-mix(in srgb, var(--tb-coral) 28%, transparent);
    font-size: 0.875rem;
  }

  .stale {
    font-size: 0.8125rem;
    color: var(--tb-muted);
  }

  dialog {
    width: min(92vw, 420px);
    max-height: 85vh;
    padding: 16px;
    border: 1px solid var(--tb-line);
    border-radius: var(--tb-radius);
    background: var(
      --ha-dialog-surface-background,
      var(--mdc-theme-surface, var(--card-background-color, #fff))
    );
    color: var(--tb-text);
    box-sizing: border-box;
  }

  dialog::backdrop {
    background: rgba(0, 0, 0, 0.55);
  }

  dialog > div {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  textarea,
  input[type='date'] {
    font: inherit;
    color: inherit;
    background: transparent;
    border: 1px solid var(--tb-line);
    border-radius: var(--tb-radius);
    padding: 8px 10px;
    box-sizing: border-box;
    width: 100%;
    color-scheme: light dark;
  }

  .people {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(110px, 1fr));
    gap: 8px;
  }

  .person {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    min-height: 96px;
    padding: 12px 8px;
    border: 1px solid var(--tb-line);
    border-radius: var(--tb-radius);
    background: transparent;
    --size: 48px;
  }

  .person:hover {
    background: var(--tb-soft);
  }

  .steps li button {
    width: 100%;
    min-height: 44px;
    display: flex;
    align-items: center;
    gap: 10px;
    text-align: left;
    padding: 6px 10px;
    border: 1px solid transparent;
    border-radius: var(--tb-radius);
    background: var(--tb-soft);
    --mdc-icon-size: 22px;
  }

  .steps li button.ticked span {
    text-decoration: line-through;
    color: var(--tb-muted);
  }

  .steps li button.ticked ha-icon {
    color: var(--tb-mint);
  }

  .steps li button.current {
    border-color: var(--primary-color, #03a9f4);
  }

  /* Simple view: one chore, big. */
  .hero-title {
    font-size: clamp(1.5rem, 8cqi, 2.25rem);
    font-weight: 600;
    line-height: 1.2;
    text-align: center;
    overflow-wrap: anywhere;
  }

  .center {
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: 6px;
  }

  .big {
    width: 100%;
    min-height: 64px;
    font-size: 1.25rem;
    font-weight: 600;
    --mdc-icon-size: 28px;
  }

  .rank {
    width: 1.5em;
    flex: none;
    text-align: center;
    font-weight: 700;
    color: var(--tb-muted);
  }

  .score {
    text-align: right;
    flex: none;
    line-height: 1.2;
  }

  .score strong {
    display: block;
    font-size: 1.375rem;
  }

  .score span {
    font-size: 0.75rem;
    color: var(--tb-muted);
  }

  .routines {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 150px), 1fr));
    gap: 8px;
  }

  .routine {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
    min-height: 92px;
    padding: 12px;
    text-align: left;
    border: 1px solid var(--tb-line);
    border-radius: var(--tb-radius);
    background: var(--tb-soft);
    --mdc-icon-size: 28px;
  }

  .routine > ha-icon {
    color: var(--primary-color, #03a9f4);
  }

  .routine:hover:not(:disabled) {
    border-color: var(--primary-color, #03a9f4);
  }

  .routine.armed {
    background: color-mix(in srgb, var(--tb-mint) 28%, transparent);
  }

  .photo {
    max-width: 100%;
    max-height: 55vh;
    border-radius: var(--tb-radius);
    align-self: center;
  }

  @container (max-width: 360px) {
    ha-card {
      padding: 12px;
    }

    .hide-narrow {
      display: none;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .bar > div {
      transition: none;
    }
  }
`;var ut=6e3,mt=3e3,We=["--tb-sky","--tb-gold","--tb-mint","--tb-coral"],gt=import.meta.url,$=r=>new URL(`mascot-${r}.png`,gt).href,m=class extends b{static styles=Ie;static properties={_update:{state:!0},_error:{state:!0},_busy:{state:!0},_dialog:{state:!0},_armed:{state:!0}};config;_hass;unsubscribe;subscribedTo;looks="";toastTimer;armedTimer;constructor(){super(),this._update={},this._error=null,this._busy=null,this._dialog=null,this._armed=null}static getConfigElement(){return document.createElement("taskbandit-card-editor")}static getStubConfig(){return{}}setConfig(e){if(!e)throw new Error("Invalid configuration");this.config=e,this.subscribe(),this.requestUpdate()}set hass(e){this._hass=e,this.subscribe();let t=[e.locale?.language??e.language,...Object.values(this._update.snapshot?.people??{}).map(s=>e.states[s]?.attributes.entity_picture)].join("|");t!==this.looks&&(this.looks=t,this.requestUpdate())}get hass(){return this._hass}connectedCallback(){super.connectedCallback(),this.subscribe()}disconnectedCallback(){super.disconnectedCallback(),this.unsubscribe?.(),this.unsubscribe=void 0,this.subscribedTo=void 0,clearTimeout(this.toastTimer),clearTimeout(this.armedTimer)}subscribe(){if(!this.isConnected||!this._hass||!this.config)return;let e=this.config.config_entry_id??"";this.unsubscribe&&this.subscribedTo===e||(this.unsubscribe?.(),this.subscribedTo=e,this.unsubscribe=K(this._hass,e||void 0,t=>{this._update=t}))}updated(e){super.updated(e);let t=this.renderRoot.querySelector("dialog");t&&!t.open&&t.showModal?.()}getCardSize(){return 4}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}get t(){return C(this._hass?.locale?.language??this._hass?.language)}get language(){return this._hass?.locale?.language??this._hass?.language??"en"}render(){if(!this.config)return d;let{snapshot:e,error:t}=this._update;if(!e){let s=t==="not_found"||t==="choose_household"?t:t?"unknown":null;return a`<ha-card>
        <p class="muted" role="status">${s?this.t(`error.${s}`):this.t("loading")}</p>
      </ha-card>`}return a`<ha-card>
      ${this.renderCard(e)}
      ${!e.available||t?a`<p class="stale" role="status">${this.t("stale")}</p>`:d}
      ${this._dialog?a`<dialog
            @close=${()=>this.closeDialog()}
            @click=${s=>{s.target===s.currentTarget&&this.closeDialog()}}
          >
            <div>${this._dialog.body(e)}</div>
          </dialog>`:d}
    </ha-card>`}openDialog(e){this._dialog={body:e}}closeDialog(){this._dialog=null,this._error=null}toast(e,t=!1){this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:e},bubbles:!0,composed:!0})),clearTimeout(this.toastTimer),this._error=t?e:null,t&&(this.toastTimer=setTimeout(()=>this._error=null,ut))}confirmTap(e,t){return clearTimeout(this.armedTimer),!t||this._armed===e?(this._armed=null,!0):(this._armed=e,this.armedTimer=setTimeout(()=>this._armed=null,mt),!1)}async call(e,t,s,{quiet:i=!1}={}){let n=this._update.snapshot;if(!this._hass||!n||this._busy)return null;this._busy=e;try{let l=(await this._hass.callService("taskbandit",t,{...s,config_entry_id:n.entry_id},void 0,!1,!0))?.response??{};return i||this.toast(this.t(Ke(l.outcome))),l}catch(o){return this.toast(qe(o,this.t("action_failed")),!0),null}finally{this._busy=null}}memberName(e,t){return t&&e.state.members[t]?.display_name||this.t("someone")}avatar(e,t,s=!1){let i=e.people[t.id],n=i?this._hass?.states[i]?.attributes.entity_picture:void 0,o=We[[...t.id].reduce((c,p)=>c+p.charCodeAt(0),0)%We.length],l=s?t.presence:null;return a`<span class="avatar" style="--tone: var(${o})">
      ${typeof n=="string"?a`<img src=${n} alt="" />`:a`<span aria-hidden="true">${t.display_name.slice(0,1).toUpperCase()}</span>`}
      ${l?a`<span
            class="presence ${l}"
            role="img"
            aria-label=${this.t(`score.${l}`)}
            title=${this.t(`score.${l}`)}
          ></span>`:d}
    </span>`}peopleGrid(e,t,s){return a`<div class="people">
      ${t.map(i=>a`<button type="button" class="person" @click=${()=>s(i)}>
            ${this.avatar(e,i)}
            <span>${i.display_name}</span>
          </button>`)}
    </div>`}askWho(e,t){this.openDialog(s=>a`
        <h3>${this.t("who_did_it")}</h3>
        <p class="muted">${e.title}</p>
        ${this.peopleGrid(s,Object.values(s.state.members),i=>{this.closeDialog(),t(i.id)})}
        <button type="button" class="btn" @click=${()=>this.closeDialog()}>
          ${this.t("cancel")}
        </button>
      `)}explainPhoto(e){this.openDialog(t=>a`
        <h3>${this.t("needs_photo")}</h3>
        <p>${this.t("needs_photo_explain",{title:e.title})}</p>
        <div class="actions">
          <button type="button" class="btn" @click=${()=>this.closeDialog()}>
            ${this.t("close")}
          </button>
          ${this.appLink(t)}
        </div>
      `)}appLink(e){return e.state.web_url?a`<a
          class="btn primary"
          href=${e.state.web_url}
          target="_blank"
          rel="noopener noreferrer"
          >${this.t("open_app")}</a
        >`:d}choreChips(e){let t=e.due_at?new Intl.DateTimeFormat(this.language,{hour:"numeric",minute:"2-digit"}).format(new Date(e.due_at)):null;return a`<span class="chips">
      ${e.overdue?a`<span class="chip late"
            ><ha-icon icon="mdi:clock-alert-outline"></ha-icon>${this.t("overdue")}</span
          >`:t?a`<span class="chip">${this.t("due",{time:t})}</span>`:d}
      ${e.state==="in_progress"?a`<span class="chip done">${this.t("in_progress")}</span>`:d}
      ${e.state==="needs_fixes"?a`<span class="chip late">${this.t("needs_fixes")}</span>`:d}
      ${e.points?a`<span class="chip points"
            ><ha-icon icon="mdi:star"></ha-icon>${this.t("points_short",{n:e.points})}</span
          >`:d}
      ${e.requires_photo?a`<span class="chip"
            ><ha-icon icon="mdi:camera-outline"></ha-icon>${this.t("needs_photo")}</span
          >`:d}
    </span>`}};var Ge={succeeded:"mdi:check-circle",partial:"mdi:alert-circle",skipped:"mdi:skip-next-circle",failed:"mdi:close-circle"},bt=6e3,V=class extends m{static properties={...m.properties,_results:{state:!0}};resultTimers=new Map;constructor(){super(),this._results={}}disconnectedCallback(){super.disconnectedCallback();for(let e of this.resultTimers.values())clearTimeout(e);this.resultTimers.clear(),this._results={}}getCardSize(){let e=this._update.snapshot?.state;return e?1+Math.ceil(Object.keys(e.routines).length/2)*2:3}renderCard(e){let t=Array.isArray(this.config.routines)?this.config.routines:[],s=e.state.routines,i=(t.length?t.map(n=>s[n]).filter(n=>!!n):Object.values(s).sort((n,o)=>n.name.localeCompare(o.name))).filter(n=>n.enabled);return a`
      <header><h2>${this.config.title||this.t("routines.title")}</h2></header>
      ${!e.viewer.can_run&&i.length?a`<p class="muted">${this.t("routines.no_scope")}</p>`:d}
      ${i.length?a`<div class="routines">
            ${i.map(n=>this.renderRoutine(e,n))}
          </div>`:a`<div class="empty">
            ${this.config.mascot!==!1?a`<img src=${$("thinking")} alt="" />`:d}
            <p>${this.t("routines.empty")}</p>
          </div>`}
    `}renderRoutine(e,t){let s=this._busy===t.id,i=this._armed===t.id,n=this._results[t.id];return a`<button
      type="button"
      class="routine ${i?"armed":""}"
      aria-label=${this.t("routines.run",{name:t.name})}
      ?disabled=${!e.viewer.can_run||s}
      @click=${()=>this.run(t)}
    >
      <ha-icon
        icon=${s?"mdi:progress-clock":n?Ge[n]??Ge.succeeded:"mdi:play-circle-outline"}
      ></ha-icon>
      <span class="name">${t.name}</span>
      <span class="muted" aria-live="polite">
        ${i?this.t("tap_again"):s?this.t("routines.running"):n?this.t(`routines.${n}`):""}
      </span>
    </button>`}async run(e){if(!this.confirmTap(e.id,this.config.confirm===!0))return;let t=await this.call(e.id,"run_routine",{routine_id:e.id},{quiet:!0});if(!t)return;let s=typeof t.status=="string"?t.status:"succeeded";this._results={...this._results,[e.id]:s},clearTimeout(this.resultTimers.get(e.id)),this.resultTimers.set(e.id,setTimeout(()=>{let{[e.id]:i,...n}=this._results;this._results=n},bt))}};var J=class extends m{static properties={...m.properties,_asking:{state:!0},_day:{state:!0}};constructor(){super(),this._asking=null,this._day=R(0)}getCardSize(){let e=this._update.snapshot?.state;return e?2+Object.keys(e.members).length:4}renderCard(e){let{state:t}=e,s=Ue(t,this.config.children_only===!0),i=new Set(this.config.show_rewards!==!1?Ne(e).map(n=>n.id):[]);return a`
      <header>
        <h2>${this.config.title||this.t("score.title")}</h2>
        ${t.leaderboard_reset?a`<span class="chip">${this.t(`score.${t.leaderboard_reset}`)}</span>`:d}
      </header>
      ${s.length?a`<ul>
            ${s.map(n=>this.renderRow(e,n,i.has(n.member.id)))}
          </ul>`:a`<p class="muted">${this.t("score.empty")}</p>`}
      ${this.config.show_goal!==!1&&t.goal?this.renderGoal(t.goal):d}
    `}renderRow(e,t,s){let{member:i,rank:n,score:o}=t,l=i.role==="child"&&e.state.rewards&&i.points!==o;return a`<li class="row">
      <span class="rank">${n}</span>
      ${this.avatar(e,i,!0)}
      <div class="grow">
        <span class="name">${i.display_name}</span>
        <span class="chips">
          ${i.streak?a`<span class="chip points"
                ><ha-icon icon="mdi:fire"></ha-icon>${this.t("score.streak",{n:i.streak})}</span
              >`:d}
          ${i.overdue_chores?a`<span class="chip late"
                >${this.t("score.overdue",{n:i.overdue_chores})}</span
              >`:d}
          ${i.open_chores?a`<span class="chip hide-narrow"
                >${this.t("score.open",{n:i.open_chores})}</span
              >`:d}
          ${l?a`<span class="chip">${this.t("score.to_spend",{n:i.points})}</span>`:d}
        </span>
      </div>
      <div class="score" title=${this.t("points",{n:o})}>
        <strong>${o}</strong>
        <span>${this.t("points",{n:""}).trim()}</span>
      </div>
      ${s?a`<button
            type="button"
            class="btn icon"
            aria-label=${this.t("rewards.button",{name:i.display_name})}
            title=${this.t("rewards.button",{name:i.display_name})}
            @click=${()=>this.showRewards(i)}
          >
            <ha-icon icon="mdi:gift-outline"></ha-icon>
          </button>`:d}
    </li>`}renderGoal(e){let t=Math.max(0,Math.min(1,e.progress)),s=e.target_points-e.points;return a`<section class="group">
      <div class="group-head">
        <h3>${e.title||this.t("score.goal")}</h3>
        <span class="muted"
          >${s>0?this.t("score.to_go",{n:s}):this.t("score.reached")}</span
        >
      </div>
      <div
        class="bar"
        role="progressbar"
        aria-label=${e.title||this.t("score.goal")}
        aria-valuemin="0"
        aria-valuemax=${e.target_points}
        aria-valuenow=${Math.min(e.points,e.target_points)}
      >
        <div style="width: ${t*100}%"></div>
      </div>
      <p class="muted">
        ${this.t("score.goal_points",{current:e.points,target:e.target_points})}
      </p>
    </section>`}showRewards(e){this._asking=null,this._day=R(0),this.openDialog(t=>this.renderRewards(t,e.id))}renderRewards(e,t){let s=e.state.members[t],i=e.state.rewards;if(!s||!i)return a`<p class="muted">${this.t("rewards.empty")}</p>`;let n=i.requests.filter(o=>o.member_id===s.id);return a`
      <div class="group-head">
        ${this.avatar(e,s)}
        <h3>${this.t("rewards.title",{name:s.display_name})}</h3>
        <span class="chip points"
          ><ha-icon icon="mdi:star"></ha-icon>${this.t("points",{n:s.points})}</span
        >
      </div>
      ${this._error?a`<p class="error" role="alert">${this._error}</p>`:d}
      ${n.map(o=>a`<p class="muted">${this.t("rewards.waiting",{title:o.title})}</p>`)}
      ${i.items.length?a`<ul>
            ${i.items.map(o=>this.renderReward(e,s,o))}
          </ul>`:a`<div class="empty">
            ${this.config.mascot!==!1?a`<img src=${$("thinking")} alt="" />`:d}
            <p>${this.t("rewards.empty")}</p>
          </div>`}
      ${i.requires_approval?a`<p class="muted">${this.t("rewards.needs_parent")}</p>`:d}
      <button type="button" class="btn" @click=${()=>this.closeDialog()}>
        ${this.t("close")}
      </button>
    `}renderReward(e,t,s){let i=s.cost-t.points,n=this._asking===s.id,o=s.daily?He(s,this._day):null;return a`<li class="row" style="flex-wrap: wrap">
      <div class="grow" style="flex-basis: 150px">
        <span class="name">${s.title}</span>
        ${s.description?a`<p class="muted">${s.description}</p>`:d}
        <span class="chips">
          <span class="chip points"
            ><ha-icon icon="mdi:star"></ha-icon>${this.t("points_short",{n:s.cost})}</span
          >
          ${i>0?a`<span class="chip">${this.t("rewards.need_more",{n:i})}</span>`:d}
        </span>
      </div>
      ${n?d:a`<button
            type="button"
            class="btn"
            ?disabled=${i>0||this._busy===s.id}
            @click=${()=>{this._asking=s.id,this._day=R(0)}}
          >
            ${this.t("rewards.redeem")}
          </button>`}
      ${n?this.renderConfirm(e,t,s,o):d}
    </li>`}renderConfirm(e,t,s,i){return a`<div class="group" style="flex-basis: 100%">
      <p>
        ${this.t("rewards.confirm",{cost:s.cost,name:t.display_name,title:s.title})}
      </p>
      ${s.daily?a`<span class="muted">${this.t("rewards.pick_day")}</span>
            <div class="actions" style="justify-content: flex-start">
              ${[0,1].map(n=>{let o=R(n);return a`<button
                  type="button"
                  class="btn ${this._day===o?"primary":""}"
                  aria-pressed=${this._day===o}
                  @click=${()=>this._day=o}
                >
                  ${this.t(n?"rewards.tomorrow":"rewards.today")}
                </button>`})}
            </div>
            <input
              type="date"
              aria-label=${this.t("rewards.pick_day")}
              min=${R(0)}
              .value=${this._day}
              @change=${n=>{let o=n.target.value;o&&(this._day=o)}}
            />
            ${i?a`<p class="chip late">
                  ${this.t("rewards.booked",{name:this.memberName(e,i)})}
                </p>`:d}`:d}
      <div class="actions">
        <button type="button" class="btn" @click=${()=>this._asking=null}>
          ${this.t("cancel")}
        </button>
        <button
          type="button"
          class="btn accept"
          ?disabled=${!!i||this._busy===s.id}
          @click=${()=>this.redeem(t,s)}
        >
          <ha-icon icon="mdi:gift-outline"></ha-icon>${this.t("rewards.redeem")}
        </button>
      </div>
    </div>`}async redeem(e,t){let s=await this.call(t.id,"redeem_reward",{reward_id:t.id,member_id:e.id,...t.daily?{date:this._day}:{}});this._asking=null,s&&this.closeDialog()}};var Z=class extends m{static properties={...m.properties,_picked:{state:!0},_ticked:{state:!0}};constructor(){super(),this._picked=null,this._ticked=new Set}getCardSize(){return 6}renderCard(e){let{state:t,viewer:s}=e,i=this.config.member,n=i!=="auto"&&i||s.member_id,o=t.members[n||this._picked||""];if(!o)return this.renderPicker(e);let l=je(ge(t.chores,o.id)),c=l[0];return a`
      <header>
        ${this.avatar(e,o)}
        <h2>${this.config.title||o.display_name}</h2>
        ${c?a`<span class="chip"
              >${l.length>1?this.t("simple.left",{n:l.length}):this.t("simple.last")}</span
            >`:d}
        ${n?d:a`<button type="button" class="btn" @click=${()=>this._picked=null}>
              ${this.t("simple.switch")}
            </button>`}
      </header>
      ${c?this.renderChore(e,o,c):this.renderDone(o)}
    `}renderPicker(e){let t=Object.values(e.state.members).sort((s,i)=>Number(i.simple_view)-Number(s.simple_view)||s.display_name.localeCompare(i.display_name));return a`
      <header><h2>${this.config.title||this.t("simple.who")}</h2></header>
      ${this.peopleGrid(e,t,s=>this._picked=s.id)}
    `}renderChore(e,t,s){let i=s.steps.find(o=>!this._ticked.has(o.id)),n=s.steps.filter(o=>this._ticked.has(o.id)).length;return a`
      <p class="hero-title">${s.title}</p>
      <div class="center">${this.choreChips(s)}</div>
      ${s.steps.length?a`
            <div
              class="bar"
              role="progressbar"
              aria-valuemin="0"
              aria-valuemax=${s.steps.length}
              aria-valuenow=${n}
            >
              <div style="width: ${n/s.steps.length*100}%"></div>
            </div>
            <ul class="steps">
              ${s.steps.map(o=>{let l=this._ticked.has(o.id);return a`<li>
                  <button
                    type="button"
                    class="${l?"ticked":""} ${o===i?"current":""}"
                    aria-pressed=${l}
                    @click=${()=>this.toggle(o.id)}
                  >
                    <ha-icon
                      icon=${l?"mdi:checkbox-marked-circle":"mdi:checkbox-blank-circle-outline"}
                    ></ha-icon>
                    <span>${o.title}</span>
                  </button>
                </li>`})}
            </ul>
          `:d}
      ${e.viewer.can_complete?s.requires_photo?a`<p>${this.t("needs_photo_explain",{title:s.title})}</p>
              <div class="center">${this.appLink(e)}</div>`:i?a`<button type="button" class="btn primary big" @click=${()=>this.toggle(i.id)}>
                ${this.t("simple.step_done",{step:i.title})}
              </button>`:a`<button
                type="button"
                class="btn accept big"
                ?disabled=${this._busy===s.id}
                @click=${()=>this.finish(t,s)}
              >
                <ha-icon icon="mdi:check-bold"></ha-icon>
                ${this.t(s.steps.length?"simple.finished":"simple.done")}
              </button>`:a`<p class="muted">${this.t("no_complete_scope")}</p>`}
    `}renderDone(e){return a`<div class="empty">
      ${this.config.mascot!==!1?a`<img src=${$("celebration")} alt="" />`:d}
      <p class="hero-title">${this.t("simple.all_done")}</p>
      <p class="muted">
        ${e.awaiting_approval?this.t("simple.all_done_waiting",{n:e.awaiting_approval}):this.t("simple.all_done_body")}
      </p>
    </div>`}toggle(e){let t=new Set(this._ticked);t.delete(e)||t.add(e),this._ticked=t}finish(e,t){this.call(t.id,"complete_chore",{chore_id:t.id,member_id:e.id,completed_step_ids:t.steps.map(s=>s.id)})}};var Y=class extends m{static properties={...m.properties,_open:{state:!0},_ticked:{state:!0},_photos:{state:!0}};constructor(){super(),this._open=null,this._ticked=new Set,this._photos=[]}disconnectedCallback(){super.disconnectedCallback(),this.releasePhotos()}getCardSize(){let e=this._update.snapshot?.state;return e?Math.min(12,2+e.chores.length):4}renderCard(e){let{state:t,viewer:s}=e,i=this.config.member,n=i==="me"?s.member_id:i==="all"?null:i||null,o=Oe(t,{memberId:n,showUnassigned:this.config.show_unassigned!==!1,viewerId:s.member_id}),l=o.flatMap(p=>p.chores),c=l.filter(p=>p.overdue).length;return a`
      <header>
        <h2>${this.config.title||this.t("today.title")}</h2>
        ${c?a`<span class="chip late">${this.t("today.overdue_count",{n:c})}</span>`:d}
        ${l.length-c?a`<span class="chip"
              >${this.t("today.due_count",{n:l.length-c})}</span
            >`:d}
      </header>
      ${this.config.show_approvals!==!1?this.renderWaiting(e):d}
      ${!s.can_complete&&l.length?a`<p class="muted">${this.t("no_complete_scope")}</p>`:d}
      ${o.length===0?a`<div class="empty">
            ${this.config.mascot!==!1?a`<img src=${$("celebration")} alt="" />`:d}
            <p>${this.t("today.empty")}</p>
          </div>`:o.map(p=>a`
              <section class="group">
                <div class="group-head">
                  ${p.member?this.avatar(e,p.member,!0):a`<span class="avatar" style="--tone: var(--tb-gold)"
                        ><ha-icon icon="mdi:hand-wave-outline"></ha-icon
                      ></span>`}
                  <h3>${p.member?.display_name??this.t("today.up_for_grabs")}</h3>
                  <span class="muted">${p.chores.length}</span>
                </div>
                <ul>
                  ${p.chores.map(u=>this.renderChore(e,u))}
                </ul>
              </section>
            `)}
    `}renderChore(e,t){let s=this._armed===t.id,i=t.steps.filter(o=>this._ticked.has(o.id)).length,n=this._open===t.id;return a`<li>
      <div class="row ${t.overdue?"overdue":""}">
        ${Fe(t,e)?a`<button
              type="button"
              class="check ${s?"armed":""}"
              aria-label=${this.t("today.complete",{title:t.title})}
              ?disabled=${this._busy===t.id}
              @click=${()=>this.tick(e,t)}
            >
              <span><ha-icon icon="mdi:check"></ha-icon></span>
            </button>`:d}
        <div class="grow">
          <span class="name">${t.title}</span>
          ${s?a`<span class="chip done" role="status">${this.t("tap_again")}</span>`:this.choreChips(t)}
        </div>
        ${t.steps.length?a`<button
              type="button"
              class="btn"
              aria-expanded=${n}
              @click=${()=>this._open=n?null:t.id}
            >
              <ha-icon icon=${n?"mdi:chevron-up":"mdi:format-list-checks"}></ha-icon>
              <span class="hide-narrow">${i}/${t.steps.length}</span>
            </button>`:d}
      </div>
      ${n?this.renderSteps(t):d}
    </li>`}renderSteps(e){return a`<ul class="steps" style="margin: 6px 0 0 12px">
      ${e.steps.map(t=>{let s=this._ticked.has(t.id);return a`<li>
          <button
            type="button"
            class=${s?"ticked":""}
            aria-pressed=${s}
            @click=${()=>{let i=new Set(this._ticked);i.delete(t.id)||i.add(t.id),this._ticked=i}}
          >
            <ha-icon
              icon=${s?"mdi:checkbox-marked-circle":"mdi:checkbox-blank-circle-outline"}
            ></ha-icon>
            <span>${t.title}</span>
          </button>
        </li>`})}
    </ul>`}tick(e,t){if(t.requires_photo)return this.explainPhoto(t);if(!this.confirmTap(t.id,this.config.confirm!==!1))return;let s=i=>this.call(t.id,"complete_chore",{chore_id:t.id,...i?{member_id:i}:{},completed_step_ids:t.steps.map(n=>n.id).filter(n=>this._ticked.has(n))});if(Le(t,e))return this.askWho(t,s);s()}renderWaiting(e){let{state:t,viewer:s}=e,i=t.rewards?.requests??[],n=t.approvals.length+i.length;if(!n)return d;if(!s.can_approve){let o=s.role==="admin"||s.role==="parent";return a`<p class="muted">
        ${o&&!s.token_can_approve?this.t("today.token_no_approve"):this.t("waiting_count",{n})}
      </p>`}return a`<section class="group">
      <div class="group-head">
        <h3>${this.t("today.approvals")}</h3>
        <span class="muted">${n}</span>
      </div>
      <ul>
        ${t.approvals.map(o=>this.renderApproval(e,o))}
        ${i.map(o=>this.renderRequest(e,o))}
      </ul>
    </section>`}renderApproval(e,t){let s=this._busy===t.id;return a`<li class="row" style="flex-wrap: wrap">
      <div class="grow" style="flex-basis: 140px">
        <span class="name">${t.title}</span>
        <span class="chips">
          <span class="chip">${this.memberName(e,t.assignee_id)}</span>
          ${t.steps_total?a`<span class="chip"
                >${this.t("today.steps",{done:t.steps_done,total:t.steps_total})}</span
              >`:d}
          ${t.points?a`<span class="chip points"
                ><ha-icon icon="mdi:star"></ha-icon>${this.t("points_short",{n:t.points})}</span
              >`:d}
        </span>
        ${t.note?a`<p class="muted">“${t.note}”</p>`:d}
      </div>
      <div class="actions">
        ${t.photos.length?a`<button
              type="button"
              class="btn icon"
              aria-label=${this.t("today.photo")}
              title=${this.t("today.photo")}
              @click=${()=>this.showPhotos(t)}
            >
              <ha-icon icon="mdi:camera-outline"></ha-icon>
            </button>`:d}
        <button type="button" class="btn" ?disabled=${s} @click=${()=>this.sendBack(t)}>
          ${this.t("today.send_back")}
        </button>
        <button
          type="button"
          class="btn accept"
          ?disabled=${s}
          @click=${()=>this.call(t.id,"approve_chore",{chore_id:t.id})}
        >
          <ha-icon icon="mdi:check"></ha-icon>${this.t("today.approve")}
        </button>
      </div>
    </li>`}renderRequest(e,t){let s=n=>this.call(t.id,"resolve_reward_request",{request_id:t.id,approved:n}),i=this._busy===t.id;return a`<li class="row" style="flex-wrap: wrap">
      <div class="grow" style="flex-basis: 140px">
        <span class="name"
          >${this.t("today.wants",{name:this.memberName(e,t.member_id),title:t.title})}</span
        >
        <span class="chips">
          <span class="chip points"
            ><ha-icon icon="mdi:gift-outline"></ha-icon>${this.t("points_short",{n:t.points})}</span
          >
          ${t.date?a`<span class="chip">${this.day(t.date)}</span>`:d}
        </span>
      </div>
      <div class="actions">
        <button type="button" class="btn" ?disabled=${i} @click=${()=>s(!1)}>
          ${this.t("today.decline")}
        </button>
        <button type="button" class="btn accept" ?disabled=${i} @click=${()=>s(!0)}>
          <ha-icon icon="mdi:check"></ha-icon>${this.t("today.approve")}
        </button>
      </div>
    </li>`}day(e){return new Intl.DateTimeFormat(this.language,{weekday:"short",day:"numeric",month:"short"}).format(new Date(`${e}T12:00:00`))}sendBack(e){this.openDialog(t=>a`
        <h3>${e.title}</h3>
        <label>
          <span class="muted"
            >${this.t("today.note")} · ${this.memberName(t,e.assignee_id)}</span
          >
          <textarea rows="3" maxlength="500"></textarea>
        </label>
        <div class="actions">
          <button type="button" class="btn" @click=${()=>this.closeDialog()}>
            ${this.t("cancel")}
          </button>
          <button
            type="button"
            class="btn primary"
            @click=${()=>{let s=this.renderRoot.querySelector("textarea")?.value.trim();this.closeDialog(),this.call(e.id,"send_back_chore",{chore_id:e.id,...s?{note:s}:{}})}}
          >
            ${this.t("today.send_back")}
          </button>
        </div>
      `)}async showPhotos(e){let t=this._update.snapshot;if(!(!t||!this.hass)){this.releasePhotos(),this.openDialog(()=>a`
        <h3>${e.title}</h3>
        ${this._photos.length?this._photos.map(s=>a`<img class="photo" src=${s} alt=${e.title} />`):a`<p class="muted">${this.t("loading")}</p>`}
        <button type="button" class="btn" @click=${()=>this.closeDialog()}>
          ${this.t("close")}
        </button>
      `);try{for(let s of e.photos){let i=await this.hass.fetchWithAuth(`/api/taskbandit/${t.entry_id}/photos/${e.id}/${s}`);if(!i.ok)throw new Error(this.t("action_failed"));let n=URL.createObjectURL(await i.blob());if(!this._dialog)return URL.revokeObjectURL(n);this._photos=[...this._photos,n]}}catch{this.closeDialog(),this.toast(this.t("action_failed"),!0)}}}closeDialog(){super.closeDialog(),this.releasePhotos()}releasePhotos(){for(let e of this._photos??[])URL.revokeObjectURL(e);this._photos=[]}};var Ve={today:Y,simple:Z,scoreboard:J,routines:V},ft="https://github.com/kriziw/taskbandit-homeassistant#dashboard-cards",_t=window,Je=C(navigator.language);customElements.get("taskbandit-card-editor")||customElements.define("taskbandit-card-editor",I);for(let r of Object.keys(Ve)){let{tag:e}=E[r];customElements.get(e)||(customElements.define(e,Ve[r]),(_t.customCards??=[]).push({type:e,name:Je(`card.${r}`),description:Je(`card.${r}_description`),preview:!0,documentationURL:ft}))}
/*! Bundled license information:

@lit/reactive-element/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/reactive-element.js:
lit-html/lit-html.js:
lit-element/lit-element.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/is-server.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
