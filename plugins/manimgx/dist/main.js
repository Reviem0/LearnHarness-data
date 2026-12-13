var yd=Object.defineProperty;var A=(t,e,i)=>()=>{if(i)throw i[0];try{return t&&(e=t(t=0)),e}catch(a){throw i=[a],a}};var Cr=(t,e)=>{for(var i in e)yd(t,i,{get:e[i],enumerable:!0})};var Or={};Cr(Or,{AttributeToStateChangeEventMap:()=>Dr,AvailabilityStates:()=>de,MediaStateChangeEvents:()=>Ze,MediaStateReceiverAttributes:()=>L,MediaUIAttributes:()=>o,MediaUIEvents:()=>m,MediaUIProps:()=>ra,PointerTypes:()=>Ai,ReadyStates:()=>wd,StateChangeEventToAttributeMap:()=>kd,StreamTypes:()=>fe,TextTrackKinds:()=>le,TextTrackModes:()=>qe,VolumeLevels:()=>Ld,WebkitPresentationModes:()=>xr});var m,L,ra,Tn,o,Md,Ze,kd,Dr,le,qe,wd,Ai,de,fe,Ld,xr,x=A(()=>{m={MEDIA_PLAY_REQUEST:"mediaplayrequest",MEDIA_PAUSE_REQUEST:"mediapauserequest",MEDIA_MUTE_REQUEST:"mediamuterequest",MEDIA_UNMUTE_REQUEST:"mediaunmuterequest",MEDIA_LOOP_REQUEST:"medialooprequest",MEDIA_VOLUME_REQUEST:"mediavolumerequest",MEDIA_SEEK_REQUEST:"mediaseekrequest",MEDIA_AIRPLAY_REQUEST:"mediaairplayrequest",MEDIA_ENTER_FULLSCREEN_REQUEST:"mediaenterfullscreenrequest",MEDIA_EXIT_FULLSCREEN_REQUEST:"mediaexitfullscreenrequest",MEDIA_PREVIEW_REQUEST:"mediapreviewrequest",MEDIA_ENTER_PIP_REQUEST:"mediaenterpiprequest",MEDIA_EXIT_PIP_REQUEST:"mediaexitpiprequest",MEDIA_ENTER_CAST_REQUEST:"mediaentercastrequest",MEDIA_EXIT_CAST_REQUEST:"mediaexitcastrequest",MEDIA_SHOW_TEXT_TRACKS_REQUEST:"mediashowtexttracksrequest",MEDIA_HIDE_TEXT_TRACKS_REQUEST:"mediahidetexttracksrequest",MEDIA_SHOW_SUBTITLES_REQUEST:"mediashowsubtitlesrequest",MEDIA_DISABLE_SUBTITLES_REQUEST:"mediadisablesubtitlesrequest",MEDIA_TOGGLE_SUBTITLES_REQUEST:"mediatogglesubtitlesrequest",MEDIA_PLAYBACK_RATE_REQUEST:"mediaplaybackraterequest",MEDIA_RENDITION_REQUEST:"mediarenditionrequest",MEDIA_AUDIO_TRACK_REQUEST:"mediaaudiotrackrequest",MEDIA_SEEK_TO_LIVE_REQUEST:"mediaseektoliverequest",REGISTER_MEDIA_STATE_RECEIVER:"registermediastatereceiver",UNREGISTER_MEDIA_STATE_RECEIVER:"unregistermediastatereceiver"},L={MEDIA_CHROME_ATTRIBUTES:"mediachromeattributes",MEDIA_CONTROLLER:"mediacontroller"},ra={MEDIA_AIRPLAY_UNAVAILABLE:"mediaAirplayUnavailable",MEDIA_AUDIO_TRACK_ENABLED:"mediaAudioTrackEnabled",MEDIA_AUDIO_TRACK_LIST:"mediaAudioTrackList",MEDIA_AUDIO_TRACK_UNAVAILABLE:"mediaAudioTrackUnavailable",MEDIA_BUFFERED:"mediaBuffered",MEDIA_CAST_UNAVAILABLE:"mediaCastUnavailable",MEDIA_CHAPTERS_CUES:"mediaChaptersCues",MEDIA_CURRENT_TIME:"mediaCurrentTime",MEDIA_DURATION:"mediaDuration",MEDIA_ENDED:"mediaEnded",MEDIA_ERROR:"mediaError",MEDIA_ERROR_CODE:"mediaErrorCode",MEDIA_ERROR_MESSAGE:"mediaErrorMessage",MEDIA_FULLSCREEN_UNAVAILABLE:"mediaFullscreenUnavailable",MEDIA_HAS_PLAYED:"mediaHasPlayed",MEDIA_HEIGHT:"mediaHeight",MEDIA_IS_AIRPLAYING:"mediaIsAirplaying",MEDIA_IS_CASTING:"mediaIsCasting",MEDIA_IS_FULLSCREEN:"mediaIsFullscreen",MEDIA_IS_PIP:"mediaIsPip",MEDIA_LOADING:"mediaLoading",MEDIA_MUTED:"mediaMuted",MEDIA_LOOP:"mediaLoop",MEDIA_PAUSED:"mediaPaused",MEDIA_PIP_UNAVAILABLE:"mediaPipUnavailable",MEDIA_PLAYBACK_RATE:"mediaPlaybackRate",MEDIA_PREVIEW_CHAPTER:"mediaPreviewChapter",MEDIA_PREVIEW_COORDS:"mediaPreviewCoords",MEDIA_PREVIEW_IMAGE:"mediaPreviewImage",MEDIA_PREVIEW_TIME:"mediaPreviewTime",MEDIA_RENDITION_LIST:"mediaRenditionList",MEDIA_RENDITION_SELECTED:"mediaRenditionSelected",MEDIA_RENDITION_UNAVAILABLE:"mediaRenditionUnavailable",MEDIA_SEEKABLE:"mediaSeekable",MEDIA_STREAM_TYPE:"mediaStreamType",MEDIA_SUBTITLES_LIST:"mediaSubtitlesList",MEDIA_SUBTITLES_SHOWING:"mediaSubtitlesShowing",MEDIA_TARGET_LIVE_WINDOW:"mediaTargetLiveWindow",MEDIA_TIME_IS_LIVE:"mediaTimeIsLive",MEDIA_VOLUME:"mediaVolume",MEDIA_VOLUME_LEVEL:"mediaVolumeLevel",MEDIA_VOLUME_UNAVAILABLE:"mediaVolumeUnavailable",MEDIA_LANG:"mediaLang",MEDIA_WIDTH:"mediaWidth"},Tn=Object.entries(ra),o=Tn.reduce((t,[e,i])=>(t[e]=i.toLowerCase(),t),{}),Md={USER_INACTIVE_CHANGE:"userinactivechange",BREAKPOINTS_CHANGE:"breakpointchange",BREAKPOINTS_COMPUTED:"breakpointscomputed"},Ze=Tn.reduce((t,[e,i])=>(t[e]=i.toLowerCase(),t),{...Md}),kd=Object.entries(Ze).reduce((t,[e,i])=>{let a=o[e];return a&&(t[i]=a),t},{userinactivechange:"userinactive"}),Dr=Object.entries(o).reduce((t,[e,i])=>{let a=Ze[e];return a&&(t[i]=a),t},{userinactive:"userinactivechange"}),le={SUBTITLES:"subtitles",CAPTIONS:"captions",DESCRIPTIONS:"descriptions",CHAPTERS:"chapters",METADATA:"metadata"},qe={DISABLED:"disabled",HIDDEN:"hidden",SHOWING:"showing"},wd={HAVE_NOTHING:0,HAVE_METADATA:1,HAVE_CURRENT_DATA:2,HAVE_FUTURE_DATA:3,HAVE_ENOUGH_DATA:4},Ai={MOUSE:"mouse",PEN:"pen",TOUCH:"touch"},de={UNAVAILABLE:"unavailable",UNSUPPORTED:"unsupported"},fe={LIVE:"live",ON_DEMAND:"on-demand",UNKNOWN:"unknown"},Ld={HIGH:"high",MEDIUM:"medium",LOW:"low",OFF:"off"},xr={INLINE:"inline",FULLSCREEN:"fullscreen",PICTURE_IN_PICTURE:"picture-in-picture"}});function Sn(t){return t?.map(Rd).join(" ")}function Rd(t){if(t){let{id:e,width:i,height:a}=t;return[e,i,a].filter(r=>r!=null).join(":")}}function In(t){return t?.map(Cd).join(" ")}function Cd(t){if(t){let{id:e,kind:i,language:a,label:r}=t;return[e,i,a,r].filter(n=>n!=null).join(":")}}function St(t){return typeof t=="number"&&!Number.isNaN(t)&&Number.isFinite(t)}var oa,It=A(()=>{oa=t=>new Promise(e=>setTimeout(e,t))});var yn,Mn=A(()=>{yn={"Start airplay":"Start airplay","Stop airplay":"Stop airplay",Audio:"Audio",Captions:"Captions","Enable captions":"Enable captions","Disable captions":"Disable captions","Start casting":"Start casting","Stop casting":"Stop casting","Enter fullscreen mode":"Enter fullscreen mode","Exit fullscreen mode":"Exit fullscreen mode",Mute:"Mute",Unmute:"Unmute",Loop:"Loop","Enter picture in picture mode":"Enter picture in picture mode","Exit picture in picture mode":"Exit picture in picture mode",Play:"Play",Pause:"Pause","Playback rate":"Playback rate","Playback rate {playbackRate}":"Playback rate {playbackRate}",Quality:"Quality","Seek backward":"Seek backward","Seek forward":"Seek forward",Settings:"Settings",Auto:"Auto","audio player":"audio player","video player":"video player",volume:"volume",seek:"seek","closed captions":"closed captions","current playback rate":"current playback rate","playback time":"playback time","media loading":"media loading",settings:"settings","audio tracks":"audio tracks",quality:"quality",play:"play",pause:"pause",mute:"mute",unmute:"unmute","chapter: {chapterName}":"chapter: {chapterName}",live:"live",Off:"Off","start airplay":"start airplay","stop airplay":"stop airplay","start casting":"start casting","stop casting":"stop casting","enter fullscreen mode":"enter fullscreen mode","exit fullscreen mode":"exit fullscreen mode","enter picture in picture mode":"enter picture in picture mode","exit picture in picture mode":"exit picture in picture mode","seek to live":"seek to live","playing live":"playing live","seek back {seekOffset} seconds":"seek back {seekOffset} seconds","seek forward {seekOffset} seconds":"seek forward {seekOffset} seconds","Network Error":"Network Error","Decode Error":"Decode Error","Source Not Supported":"Source Not Supported","Encryption Error":"Encryption Error","A network error caused the media download to fail.":"A network error caused the media download to fail.","A media error caused playback to be aborted. The media could be corrupt or your browser does not support this format.":"A media error caused playback to be aborted. The media could be corrupt or your browser does not support this format.","An unsupported error occurred. The server or network failed, or your browser does not support this format.":"An unsupported error occurred. The server or network failed, or your browser does not support this format.","The media is encrypted and there are no keys to decrypt it.":"The media is encrypted and there are no keys to decrypt it.",hour:"hour",hours:"hours",minute:"minute",minutes:"minutes",second:"second",seconds:"seconds","{time} remaining":"{time} remaining","{currentTime} of {totalTime}":"{currentTime} of {totalTime}","video not loaded, unknown time.":"video not loaded, unknown time."}});var kn,Ti,yt,wn,Dd,Ln,h,Q=A(()=>{Mn();Ti={en:yn},yt=((kn=globalThis.navigator)==null?void 0:kn.language)||"en",wn=t=>{yt=t},Dd=t=>{var e,i,a;let[r]=yt.split("-");return((e=Ti[yt])==null?void 0:e[t])||((i=Ti[r])==null?void 0:i[t])||((a=Ti.en)==null?void 0:a[t])||t},Ln=()=>{let[t]=yt.split("-");return Ti[yt]?yt:Ti[t]?t:"en"},h=(t,e={})=>Dd(t).replace(/\{(\w+)\}/g,(i,a)=>a in e?String(e[a]):`{${a}}`)});var Ur={};Cr(Ur,{emptyTimeRanges:()=>Cn,formatAsTimePhrase:()=>Xe,formatTime:()=>ge,serializeTimeRanges:()=>Od});function ge(t,e){let i=!1;t<0&&(i=!0,t=0-t),t=t<0?0:t;let a=Math.floor(t%60),r=Math.floor(t/60%60),n=Math.floor(t/3600),s=Math.floor(e/60%60),d=Math.floor(e/3600);return(isNaN(t)||t===1/0)&&(n=r=a="0"),n=n>0||d>0?n+":":"",r=((n||s>=10)&&r<10?"0"+r:r)+":",a=a<10?"0"+a:a,(i?"-":"")+n+r+a}function Od(t=Cn){return Array.from(t).map((e,i)=>[Number(t.start(i).toFixed(3)),Number(t.end(i).toFixed(3))].join(":")).join(" ")}var Rn,xd,Xe,Cn,Mt=A(()=>{It();Q();Rn=[{singular:"hour",plural:"hours"},{singular:"minute",plural:"minutes"},{singular:"second",plural:"seconds"}],xd=(t,e)=>{let i=t===1?h(Rn[e].singular):h(Rn[e].plural);return`${t} ${i}`},Xe=t=>{if(!St(t))return"";let e=Math.abs(t),i=e!==t,a=new Date(0,0,0,0,0,e,0),n=[a.getHours(),a.getMinutes(),a.getSeconds()].map((s,d)=>s&&xd(s,d)).filter(s=>s).join(", ");return i?h("{time} remaining",{time:n}):n};Cn=Object.freeze({length:0,start(t){let e=t>>>0;if(e>=this.length)throw new DOMException(`Failed to execute 'start' on 'TimeRanges': The index provided (${e}) is greater than or equal to the maximum bound (${this.length}).`);return 0},end(t){let e=t>>>0;if(e>=this.length)throw new DOMException(`Failed to execute 'end' on 'TimeRanges': The index provided (${e}) is greater than or equal to the maximum bound (${this.length}).`);return 0}})});var na,sa,la,Pr,Dn,Si,xn,On,l,j,R=A(()=>{na=class{addEventListener(){}removeEventListener(){}dispatchEvent(){return!0}},sa=class extends na{},la=class extends sa{constructor(){super(...arguments),this.role=null}},Pr=class{observe(){}unobserve(){}disconnect(){}},Dn={createElement:function(){return new Si.HTMLElement},createElementNS:function(){return new Si.HTMLElement},addEventListener(){},removeEventListener(){},dispatchEvent(t){return!1}},Si={ResizeObserver:Pr,document:Dn,Node:sa,Element:la,HTMLElement:class extends la{constructor(){super(...arguments),this.innerHTML=""}get content(){return new Si.DocumentFragment}},DocumentFragment:class extends na{},customElements:{get:function(){},define:function(){},whenDefined:function(){}},localStorage:{getItem(t){return null},setItem(t,e){},removeItem(t){}},CustomEvent:function(){},getComputedStyle:function(){},navigator:{languages:[],get userAgent(){return""}},matchMedia(t){return{matches:!1,media:t}},DOMParser:class{parseFromString(e,i){return{body:{textContent:e}}}}},xn="global"in globalThis&&globalThis?.global===globalThis||typeof window>"u"||typeof window.customElements>"u",On=Object.keys(Si).every(t=>t in globalThis),l=xn&&!On?Si:globalThis,j=xn&&!On?Dn:globalThis.document});function da(t,e){Nr(t).add(e),Pn.observe(t)}function ca(t,e){let i=Nr(t);i.delete(e),i.size||Pn.unobserve(t)}var Un,Nr,Pn,Hr=A(()=>{R();Un=new WeakMap,Nr=t=>{let e=Un.get(t);return e||Un.set(t,e=new Set),e},Pn=new l.ResizeObserver(t=>{for(let e of t)for(let i of Nr(e.target))i(e)})});function Z(t){let e={};for(let i of t)e[i.name]=i.value;return e}function Nn(t){var e;return(e=Ud(t))!=null?e:Je(t,"media-controller")}function Ud(t){var e;let{MEDIA_CONTROLLER:i}=L,a=t.getAttribute(i);if(a)return(e=Nd(t))==null?void 0:e.getElementById(a)}function Fr(t=document){var e;let i=t?.activeElement;return i?(e=Fr(i.shadowRoot))!=null?e:i:null}function Nd(t){var e;let i=(e=t?.getRootNode)==null?void 0:e.call(t);return i instanceof ShadowRoot||i instanceof Document?i:null}function ha(t,{depth:e=3,checkOpacity:i=!0,checkVisibilityCSS:a=!0}={}){if(t.checkVisibility)return t.checkVisibility({checkOpacity:i,checkVisibilityCSS:a});let r=t;for(;r&&e>0;){let n=getComputedStyle(r);if(i&&n.opacity==="0"||a&&n.visibility==="hidden"||n.display==="none")return!1;r=r.parentElement,e--}return!0}function Hn(t,e,i,a){let r=a.x-i.x,n=a.y-i.y,s=r*r+n*n;if(s===0)return 0;let d=((t-i.x)*r+(e-i.y)*n)/s;return Math.max(0,Math.min(1,d))}function V(t,e){let i=Hd(t,a=>a===e);return i||Br(t,e)}function Hd(t,e){var i,a;let r;for(r of(i=t.querySelectorAll("style:not([media])"))!=null?i:[]){let n;try{n=(a=r.sheet)==null?void 0:a.cssRules}catch{continue}for(let s of n??[])if(e(s.selectorText))return s}}function Br(t,e){var i,a;let r=(i=t.querySelectorAll("style:not([media])"))!=null?i:[],n=r?.[r.length-1];if(!n?.sheet)return console.warn("Media Chrome: No style sheet found on style tag of",t),{style:{setProperty:()=>{},removeProperty:()=>"",getPropertyValue:()=>""}};let s=n?.sheet.insertRule(`${e}{}`,n.sheet.cssRules.length);return(a=n.sheet.cssRules)==null?void 0:a[s]}function N(t,e,i=Number.NaN){let a=t.getAttribute(e);return a!=null?+a:i}function $(t,e,i){let a=+i;if(i==null||Number.isNaN(a)){t.hasAttribute(e)&&t.removeAttribute(e);return}N(t,e,void 0)!==a&&t.setAttribute(e,`${a}`)}function _(t,e){return t.hasAttribute(e)}function b(t,e,i){if(i==null){t.hasAttribute(e)&&t.removeAttribute(e);return}_(t,e)!=i&&t.toggleAttribute(e,i)}function D(t,e,i=null){var a;return(a=t.getAttribute(e))!=null?a:i}function C(t,e,i){if(i==null){t.hasAttribute(e)&&t.removeAttribute(e);return}let a=`${i}`;D(t,e,void 0)!==a&&t.setAttribute(e,a)}var ua,Pd,ma,Oe,Je,P=A(()=>{x();ua=(t,e,i=".value")=>{let a=t.querySelector(i);a&&(a.textContent=e)},Pd=(t,e)=>{let i=`slot[name="${e}"]`,a=t.shadowRoot.querySelector(i);return a?a.children:[]},ma=(t,e)=>Pd(t,e)[0],Oe=(t,e)=>!t||!e?!1:t?.contains(e)?!0:Oe(t,e.getRootNode().host),Je=(t,e)=>{if(!t)return null;let i=t.closest(e);return i||Je(t.getRootNode().host,e)}});function Bd(t){return`
    <style>
      :host {
        display: var(--media-control-display, var(--media-gesture-receiver-display, inline-block));
        box-sizing: border-box;
      }
    </style>
  `}function $d(t){var e;let i=t.getAttribute(L.MEDIA_CONTROLLER);return i?(e=t.getRootNode())==null?void 0:e.getElementById(i):Je(t,"media-controller")}var Fn,Ie,Fd,pa,ne,kt,Ii,Ea=A(()=>{x();P();R();Fn=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},Ie=(t,e,i)=>(Fn(t,e,"read from private field"),i?i.call(t):e.get(t)),Fd=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},pa=(t,e,i,a)=>(Fn(t,e,"write to private field"),a?a.call(t,i):e.set(t,i),i);kt=class extends l.HTMLElement{constructor(){if(super(),Fd(this,ne,void 0),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=Z(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}}static get observedAttributes(){return[L.MEDIA_CONTROLLER,o.MEDIA_PAUSED]}attributeChangedCallback(e,i,a){var r,n,s,d,c;e===L.MEDIA_CONTROLLER&&(i&&((n=(r=Ie(this,ne))==null?void 0:r.unassociateElement)==null||n.call(r,this),pa(this,ne,null)),a&&this.isConnected&&(pa(this,ne,(s=this.getRootNode())==null?void 0:s.getElementById(a)),(c=(d=Ie(this,ne))==null?void 0:d.associateElement)==null||c.call(d,this)))}connectedCallback(){var e,i;this.tabIndex=-1,this.setAttribute("aria-hidden","true"),pa(this,ne,$d(this)),this.getAttribute(L.MEDIA_CONTROLLER)&&((i=(e=Ie(this,ne))==null?void 0:e.associateElement)==null||i.call(e,this)),Ie(this,ne)&&(Ie(this,ne).addEventListener("pointerdown",this),Ie(this,ne).addEventListener("click",this),Ie(this,ne).hasAttribute("tabindex")||(Ie(this,ne).tabIndex=0))}disconnectedCallback(){var e,i,a,r;this.getAttribute(L.MEDIA_CONTROLLER)&&((i=(e=Ie(this,ne))==null?void 0:e.unassociateElement)==null||i.call(e,this)),(a=Ie(this,ne))==null||a.removeEventListener("pointerdown",this),(r=Ie(this,ne))==null||r.removeEventListener("click",this),pa(this,ne,null)}handleEvent(e){var i;let a=(i=e.composedPath())==null?void 0:i[0];if(["video","media-controller"].includes(a?.localName)){if(e.type==="pointerdown")this._pointerType=e.pointerType;else if(e.type==="click"){let{clientX:n,clientY:s}=e,{left:d,top:c,width:M,height:y}=this.getBoundingClientRect(),I=n-d,E=s-c;if(I<0||E<0||I>M||E>y||M===0&&y===0)return;let p=this._pointerType||"mouse";if(this._pointerType=void 0,p===Ai.TOUCH){this.handleTap(e);return}else if(p===Ai.MOUSE||p===Ai.PEN){this.handleMouseClick(e);return}}}}get mediaPaused(){return _(this,o.MEDIA_PAUSED)}set mediaPaused(e){b(this,o.MEDIA_PAUSED,e)}handleTap(e){}handleMouseClick(e){let i=this.mediaPaused?m.MEDIA_PLAY_REQUEST:m.MEDIA_PAUSE_REQUEST;this.dispatchEvent(new l.CustomEvent(i,{composed:!0,bubbles:!0}))}};ne=new WeakMap;kt.shadowRootOptions={mode:"open"};kt.getTemplateHTML=Bd;l.customElements.get("media-gesture-receiver")||l.customElements.define("media-gesture-receiver",kt);Ii=kt});function Wd(t){return`
    <style>
      
      :host([${o.MEDIA_IS_FULLSCREEN}]) ::slotted([slot=media]) {
        outline: none;
      }

      :host {
        box-sizing: border-box;
        position: relative;
        display: inline-block;
        line-height: 0;
        background-color: var(--media-background-color, #000);
        overflow: hidden;
      }

      :host(:not([${T.AUDIO}])) [part~=layer]:not([part~=media-layer]) {
        position: absolute;
        top: 0;
        left: 0;
        bottom: 0;
        right: 0;
        display: flex;
        flex-flow: column nowrap;
        align-items: start;
        pointer-events: none;
        background: none;
      }

      slot[name=media] {
        display: var(--media-slot-display, contents);
      }

      
      :host([${T.AUDIO}]) slot[name=media] {
        display: var(--media-slot-display, none);
      }

      
      :host([${T.AUDIO}]) [part~=layer][part~=gesture-layer] {
        height: 0;
        display: block;
      }

      
      :host(:not([${T.AUDIO}])[${T.GESTURES_DISABLED}]) ::slotted([slot=gestures-chrome]),
          :host(:not([${T.AUDIO}])[${T.GESTURES_DISABLED}]) media-gesture-receiver[slot=gestures-chrome] {
        display: none;
      }

      
      ::slotted(:not([slot=media]):not([slot=poster]):not(media-loading-indicator):not([role=dialog]):not([hidden])) {
        pointer-events: auto;
      }

      :host(:not([${T.AUDIO}])) *[part~=layer][part~=centered-layer] {
        align-items: center;
        justify-content: center;
      }

      :host(:not([${T.AUDIO}])) ::slotted(media-gesture-receiver[slot=gestures-chrome]),
      :host(:not([${T.AUDIO}])) media-gesture-receiver[slot=gestures-chrome] {
        align-self: stretch;
        flex-grow: 1;
      }

      slot[name=middle-chrome] {
        display: inline;
        flex-grow: 1;
        pointer-events: none;
        background: none;
      }

      
      ::slotted([slot=media]),
      ::slotted([slot=poster]) {
        width: 100%;
        height: 100%;
      }

      
      :host(:not([${T.AUDIO}])) .spacer {
        flex-grow: 1;
      }

      
      :host(:-webkit-full-screen) {
        
        width: 100% !important;
        height: 100% !important;
      }

      
      ::slotted(:not([slot=media]):not([slot=poster]):not([${T.NO_AUTOHIDE}]):not([hidden]):not([role=dialog])) {
        opacity: 1;
        transition: var(--media-control-transition-in, opacity 0.25s);
      }

      
      :host([${T.USER_INACTIVE}]:not([${o.MEDIA_PAUSED}]):not([${o.MEDIA_IS_AIRPLAYING}]):not([${o.MEDIA_IS_CASTING}]):not([${T.AUDIO}])) ::slotted(:not([slot=media]):not([slot=poster]):not([${T.NO_AUTOHIDE}]):not([role=dialog])) {
        opacity: 0;
        transition: var(--media-control-transition-out, opacity 1s);
      }

      :host([${T.USER_INACTIVE}]:not([${T.NO_AUTOHIDE}]):not([${o.MEDIA_PAUSED}]):not([${o.MEDIA_IS_CASTING}]):not([${T.AUDIO}])) ::slotted([slot=media]) {
        cursor: none;
      }

      :host([${T.USER_INACTIVE}][${T.AUTOHIDE_OVER_CONTROLS}]:not([${T.NO_AUTOHIDE}]):not([${o.MEDIA_PAUSED}]):not([${o.MEDIA_IS_CASTING}]):not([${T.AUDIO}])) * {
        --media-cursor: none;
        cursor: none;
      }


      ::slotted(media-control-bar)  {
        align-self: stretch;
      }

      
      :host(:not([${T.AUDIO}])[${o.MEDIA_HAS_PLAYED}]) slot[name=poster] {
        display: none;
      }

      ::slotted([role=dialog]) {
        width: 100%;
        height: 100%;
        align-self: center;
      }

      ::slotted([role=menu]) {
        align-self: end;
      }
    </style>

    <slot name="media" part="layer media-layer"></slot>
    <slot name="poster" part="layer poster-layer"></slot>
    <slot name="gestures-chrome" part="layer gesture-layer">
      <media-gesture-receiver slot="gestures-chrome">
        <template shadowrootmode="${Ii.shadowRootOptions.mode}">
          ${Ii.getTemplateHTML({})}
        </template>
      </media-gesture-receiver>
    </slot>
    <span part="layer vertical-layer">
      <slot name="top-chrome" part="top chrome"></slot>
      <slot name="middle-chrome" part="middle chrome"></slot>
      <slot name="centered-chrome" part="layer centered-layer center centered chrome"></slot>
      
      <slot part="bottom chrome"></slot>
    </span>
    <slot name="dialog" part="layer dialog-layer"></slot>
  `}function Gd(t){Wn(t.target,t.contentRect.width)}function Wn(t,e){var i;if(!t.isConnected)return;let a=(i=t.getAttribute(T.BREAKPOINTS))!=null?i:Kd,r=qd(a),n=Qd(r,e),s=!1;if(Object.keys(r).forEach(d=>{if(n.includes(d)){t.hasAttribute(`breakpoint${d}`)||(t.setAttribute(`breakpoint${d}`,""),s=!0);return}t.hasAttribute(`breakpoint${d}`)&&(t.removeAttribute(`breakpoint${d}`),s=!0)}),s){let d=new CustomEvent(Ze.BREAKPOINTS_CHANGE,{detail:n});t.dispatchEvent(d)}t.breakpointsComputed||(t.breakpointsComputed=!0,t.dispatchEvent(new CustomEvent(Ze.BREAKPOINTS_COMPUTED,{bubbles:!0,composed:!0})))}function qd(t){let e=t.split(/\s+/);return Object.fromEntries(e.map(i=>i.split(":")))}function Qd(t,e){return Object.keys(t).filter(i=>e>=parseInt(t[i]))}var Kr,X,ce,ye,Me,yi,ga,wt,Ct,Rt,$r,Lt,va,Wr,Bn,Vr,$n,Mi,_a,ba,Gr,Dt,ki,je,fa,T,Vd,Kd,et,Vn,qr=A(()=>{R();x();Hr();Ea();Q();P();Ea();Kr=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},X=(t,e,i)=>(Kr(t,e,"read from private field"),i?i.call(t):e.get(t)),ce=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},ye=(t,e,i,a)=>(Kr(t,e,"write to private field"),a?a.call(t,i):e.set(t,i),i),Me=(t,e,i)=>(Kr(t,e,"access private method"),i),T={AUDIO:"audio",AUTOHIDE:"autohide",BREAKPOINTS:"breakpoints",GESTURES_DISABLED:"gesturesdisabled",KEYBOARD_CONTROL:"keyboardcontrol",NO_AUTOHIDE:"noautohide",USER_INACTIVE:"userinactive",AUTOHIDE_OVER_CONTROLS:"autohideovercontrols"};Vd=Object.values(o),Kd="sm:384 md:576 lg:768 xl:960";et=class extends l.HTMLElement{constructor(){if(super(),ce(this,Wr),ce(this,Vr),ce(this,Mi),ce(this,ba),ce(this,Dt),ce(this,yi,void 0),ce(this,ga,0),ce(this,wt,null),ce(this,Ct,null),ce(this,Rt,void 0),this.breakpointsComputed=!1,ce(this,$r,e=>{let i=this.media;for(let a of e){if(a.type!=="childList")continue;let r=a.removedNodes;for(let n of r){if(n.slot!="media"||a.target!=this)continue;let s=a.previousSibling&&a.previousSibling.previousElementSibling;if(!s||!i)this.mediaUnsetCallback(n);else{let d=s.slot!=="media";for(;(s=s.previousSibling)!==null;)s.slot=="media"&&(d=!1);d&&this.mediaUnsetCallback(n)}}if(i)for(let n of a.addedNodes)n===i&&this.handleMediaUpdated(i)}}),ce(this,Lt,!1),ce(this,va,e=>{X(this,Lt)||(setTimeout(()=>{Gd(e),ye(this,Lt,!1)},0),ye(this,Lt,!0))}),ce(this,je,void 0),ce(this,fa,()=>{if(!X(this,je).assignedElements({flatten:!0}).length){X(this,wt)&&this.mediaUnsetCallback(X(this,wt));return}this.handleMediaUpdated(this.media)}),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=Z(this.attributes),i=this.constructor.getTemplateHTML(e);this.shadowRoot.setHTMLUnsafe?this.shadowRoot.setHTMLUnsafe(i):this.shadowRoot.innerHTML=i}ye(this,yi,new MutationObserver(X(this,$r)))}static get observedAttributes(){return[T.AUTOHIDE,T.GESTURES_DISABLED].concat(Vd).filter(e=>![o.MEDIA_RENDITION_LIST,o.MEDIA_AUDIO_TRACK_LIST,o.MEDIA_CHAPTERS_CUES,o.MEDIA_WIDTH,o.MEDIA_HEIGHT,o.MEDIA_ERROR,o.MEDIA_ERROR_MESSAGE].includes(e))}attributeChangedCallback(e,i,a){e.toLowerCase()==T.AUTOHIDE&&(this.autohide=a)}get media(){let e=this.querySelector(":scope > [slot=media]");return e?.nodeName=="SLOT"&&(e=e.assignedElements({flatten:!0})[0]),e}async handleMediaUpdated(e){e&&(ye(this,wt,e),e.localName.includes("-")&&await l.customElements.whenDefined(e.localName),this.mediaSetCallback(e))}connectedCallback(){var e;X(this,yi).observe(this,{childList:!0,subtree:!0}),da(this,X(this,va));let a=this.getAttribute(T.AUDIO)!=null?h("audio player"):h("video player");this.setAttribute("role","region"),this.setAttribute("aria-label",a),this.handleMediaUpdated(this.media),this.setAttribute(T.USER_INACTIVE,""),Wn(this,this.getBoundingClientRect().width);let r=this.querySelector(":scope > slot[slot=media]");r&&(ye(this,je,r),X(this,je).addEventListener("slotchange",X(this,fa))),this.addEventListener("pointerdown",this),this.addEventListener("pointermove",this),this.addEventListener("pointerup",this),this.addEventListener("mouseleave",this),this.addEventListener("keyup",this),(e=l.window)==null||e.addEventListener("mouseup",this)}disconnectedCallback(){var e;ca(this,X(this,va)),clearTimeout(X(this,Ct)),X(this,yi).disconnect(),this.media&&this.mediaUnsetCallback(this.media),(e=l.window)==null||e.removeEventListener("mouseup",this),this.removeEventListener("pointerdown",this),this.removeEventListener("pointermove",this),this.removeEventListener("pointerup",this),this.removeEventListener("mouseleave",this),this.removeEventListener("keyup",this),X(this,je)&&(X(this,je).removeEventListener("slotchange",X(this,fa)),ye(this,je,null)),ye(this,Lt,!1)}mediaSetCallback(e){}mediaUnsetCallback(e){ye(this,wt,null)}handleEvent(e){switch(e.type){case"pointerdown":ye(this,ga,e.timeStamp);break;case"pointermove":Me(this,Wr,Bn).call(this,e);break;case"pointerup":Me(this,Vr,$n).call(this,e);break;case"mouseleave":Me(this,Mi,_a).call(this);break;case"mouseup":this.removeAttribute(T.KEYBOARD_CONTROL);break;case"keyup":Me(this,Dt,ki).call(this),this.setAttribute(T.KEYBOARD_CONTROL,"");break}}set autohide(e){let i=Number(e);ye(this,Rt,isNaN(i)?0:i)}get autohide(){return(X(this,Rt)===void 0?2:X(this,Rt)).toString()}get breakpoints(){return D(this,T.BREAKPOINTS)}set breakpoints(e){C(this,T.BREAKPOINTS,e)}get audio(){return _(this,T.AUDIO)}set audio(e){b(this,T.AUDIO,e)}get gesturesDisabled(){return _(this,T.GESTURES_DISABLED)}set gesturesDisabled(e){b(this,T.GESTURES_DISABLED,e)}get keyboardControl(){return _(this,T.KEYBOARD_CONTROL)}set keyboardControl(e){b(this,T.KEYBOARD_CONTROL,e)}get noAutohide(){return _(this,T.NO_AUTOHIDE)}set noAutohide(e){b(this,T.NO_AUTOHIDE,e)}get autohideOverControls(){return _(this,T.AUTOHIDE_OVER_CONTROLS)}set autohideOverControls(e){b(this,T.AUTOHIDE_OVER_CONTROLS,e)}get userInteractive(){return _(this,T.USER_INACTIVE)}set userInteractive(e){b(this,T.USER_INACTIVE,e)}};yi=new WeakMap;ga=new WeakMap;wt=new WeakMap;Ct=new WeakMap;Rt=new WeakMap;$r=new WeakMap;Lt=new WeakMap;va=new WeakMap;Wr=new WeakSet;Bn=function(t){if(t.pointerType!=="mouse"&&t.timeStamp-X(this,ga)<250)return;Me(this,ba,Gr).call(this),clearTimeout(X(this,Ct));let e=this.hasAttribute(T.AUTOHIDE_OVER_CONTROLS);([this,this.media].includes(t.target)||e)&&Me(this,Dt,ki).call(this)};Vr=new WeakSet;$n=function(t){if(t.pointerType==="touch"){let e=!this.hasAttribute(T.USER_INACTIVE);[this,this.media].includes(t.target)&&e?Me(this,Mi,_a).call(this):Me(this,Dt,ki).call(this)}else t.composedPath().some(e=>["media-play-button","media-fullscreen-button"].includes(e?.localName))&&Me(this,Dt,ki).call(this)};Mi=new WeakSet;_a=function(){if(X(this,Rt)<0||this.hasAttribute(T.USER_INACTIVE))return;this.setAttribute(T.USER_INACTIVE,"");let t=new l.CustomEvent(Ze.USER_INACTIVE_CHANGE,{composed:!0,bubbles:!0,detail:!0});this.dispatchEvent(t)};ba=new WeakSet;Gr=function(){if(!this.hasAttribute(T.USER_INACTIVE))return;this.removeAttribute(T.USER_INACTIVE);let t=new l.CustomEvent(Ze.USER_INACTIVE_CHANGE,{composed:!0,bubbles:!0,detail:!1});this.dispatchEvent(t)};Dt=new WeakSet;ki=function(){Me(this,ba,Gr).call(this),clearTimeout(X(this,Ct));let t=parseInt(this.autohide);t<0||ye(this,Ct,setTimeout(()=>{Me(this,Mi,_a).call(this)},t*1e3))};je=new WeakMap;fa=new WeakMap;et.shadowRootOptions={mode:"open"};et.getTemplateHTML=Wd;l.customElements.get("media-container")||l.customElements.define("media-container",et);Vn=et});var Kn,re,wi,Aa,xt,Ot,Ta,ut,Qe,tt,Ut,Qr=A(()=>{Kn=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},re=(t,e,i)=>(Kn(t,e,"read from private field"),i?i.call(t):e.get(t)),wi=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},Aa=(t,e,i,a)=>(Kn(t,e,"write to private field"),a?a.call(t,i):e.set(t,i),i),Ut=class{constructor(e,i,{defaultValue:a}={defaultValue:void 0}){wi(this,Qe),wi(this,xt,void 0),wi(this,Ot,void 0),wi(this,Ta,void 0),wi(this,ut,new Set),Aa(this,xt,e),Aa(this,Ot,i),Aa(this,Ta,new Set(a))}[Symbol.iterator](){return re(this,Qe,tt).values()}get length(){return re(this,Qe,tt).size}get value(){var e;return(e=[...re(this,Qe,tt)].join(" "))!=null?e:""}set value(e){var i;e!==this.value&&(Aa(this,ut,new Set),this.add(...(i=e?.split(" "))!=null?i:[]))}toString(){return this.value}item(e){return[...re(this,Qe,tt)][e]}values(){return re(this,Qe,tt).values()}forEach(e,i){re(this,Qe,tt).forEach(e,i)}add(...e){var i,a;e.forEach(r=>re(this,ut).add(r)),!(this.value===""&&!((i=re(this,xt))!=null&&i.hasAttribute(`${re(this,Ot)}`)))&&((a=re(this,xt))==null||a.setAttribute(`${re(this,Ot)}`,`${this.value}`))}remove(...e){var i;e.forEach(a=>re(this,ut).delete(a)),(i=re(this,xt))==null||i.setAttribute(`${re(this,Ot)}`,`${this.value}`)}contains(e){return re(this,Qe,tt).has(e)}toggle(e,i){return typeof i<"u"?i?(this.add(e),!0):(this.remove(e),!1):this.contains(e)?(this.remove(e),!1):(this.add(e),!0)}replace(e,i){return this.remove(e),this.add(i),e===i}};xt=new WeakMap;Ot=new WeakMap;Ta=new WeakMap;ut=new WeakMap;Qe=new WeakSet;tt=function(){return re(this,ut).size?re(this,ut):re(this,Ta)}});var Yd,Gn,Yr,zr,zd,Li,Zd,qn,mt,ht,Qn,Pt=A(()=>{x();Yd=(t="")=>t.split(/\s+/),Gn=(t="")=>{let[e,i,a]=t.split(":"),r=a?decodeURIComponent(a):void 0;return{kind:e==="cc"?le.CAPTIONS:le.SUBTITLES,language:i,label:r}},Yr=(t="",e={})=>Yd(t).map(i=>{let a=Gn(i);return{...e,...a}}),zr=t=>t?Array.isArray(t)?t.map(e=>typeof e=="string"?Gn(e):e):typeof t=="string"?Yr(t):[t]:[],zd=({kind:t,label:e,language:i}={kind:"subtitles"})=>e?`${t==="captions"?"cc":"sb"}:${i}:${encodeURIComponent(e)}`:i,Li=(t=[])=>Array.prototype.map.call(t,zd).join(" "),Zd=(t,e)=>i=>i[t]===e,qn=t=>{let e=Object.entries(t).map(([i,a])=>Zd(i,a));return i=>e.every(a=>a(i))},mt=(t,e=[],i=[])=>{let a=zr(i).map(qn),r=n=>a.some(s=>s(n));Array.from(e).filter(r).forEach(n=>{n.mode=t})},ht=(t,e=()=>!0)=>{if(!t?.textTracks)return[];let i=typeof e=="function"?e:qn(e);return Array.from(t.textTracks).filter(i)},Qn=t=>{var e;return!!((e=t.mediaSubtitlesShowing)!=null&&e.length)||t.hasAttribute(o.MEDIA_SUBTITLES_SHOWING)}});var zn,Yn,Zn,Ri,Xd,Xn,Jd,Jn,Zr=A(()=>{x();P();R();zn=t=>{var e;let{media:i,fullscreenElement:a}=t;try{let r=a&&"requestFullscreen"in a?"requestFullscreen":a&&"webkitRequestFullScreen"in a?"webkitRequestFullScreen":void 0;if(r){let n=(e=a[r])==null?void 0:e.call(a);if(n instanceof Promise)return n.catch(()=>{})}else i?.webkitEnterFullscreen?i.webkitEnterFullscreen():i?.requestFullscreen&&i.requestFullscreen()}catch(r){console.error(r)}},Yn="exitFullscreen"in j?"exitFullscreen":"webkitExitFullscreen"in j?"webkitExitFullscreen":"webkitCancelFullScreen"in j?"webkitCancelFullScreen":void 0,Zn=t=>{var e;let{documentElement:i}=t;if(Yn){let a=(e=i?.[Yn])==null?void 0:e.call(i);if(a instanceof Promise)return a.catch(()=>{})}},Ri="fullscreenElement"in j?"fullscreenElement":"webkitFullscreenElement"in j?"webkitFullscreenElement":void 0,Xd=t=>{let{documentElement:e,media:i}=t,a=e?.[Ri];return!a&&"webkitDisplayingFullscreen"in i&&"webkitPresentationMode"in i&&i.webkitDisplayingFullscreen&&i.webkitPresentationMode===xr.FULLSCREEN?i:a},Xn=t=>{var e;let{media:i,documentElement:a,fullscreenElement:r=i}=t;if(!i||!a)return!1;let n=Xd(t);if(!n)return!1;if(n===r||n===i)return!0;if(n.localName.includes("-")){let s=n.shadowRoot;if(!(Ri in s))return Oe(n,r);for(;s?.[Ri];){if(s[Ri]===r)return!0;s=(e=s[Ri])==null?void 0:e.shadowRoot}}return!1},Jd="fullscreenEnabled"in j?"fullscreenEnabled":"webkitFullscreenEnabled"in j?"webkitFullscreenEnabled":void 0,Jn=t=>{let{documentElement:e,media:i}=t;return!!e?.[Jd]||i&&"webkitSupportsFullscreen"in i}});var Sa,Xr,jn,jd,ec,tc,Jr,jr,es,ts,is,as,rs=A(()=>{R();It();Zr();Xr=()=>{var t,e;return Sa||(Sa=(e=(t=j)==null?void 0:t.createElement)==null?void 0:e.call(t,"video"),Sa)},jn=async(t=Xr())=>{if(!t)return!1;let e=t.volume;t.volume=e/2+.1;let i=new AbortController,a=await Promise.race([jd(t,i.signal),ec(t,e)]);return i.abort(),a},jd=(t,e)=>new Promise(i=>{t.addEventListener("volumechange",()=>i(!0),{signal:e})}),ec=async(t,e)=>{for(let i=0;i<10;i++){if(t.volume===e)return!1;await oa(10)}return t.volume!==e},tc=/.*Version\/.*Safari\/.*/.test(l.navigator.userAgent),Jr=(t=Xr())=>l.matchMedia("(display-mode: standalone)").matches&&tc?!1:typeof t?.requestPictureInPicture=="function",jr=(t=Xr())=>Jn({documentElement:j,media:t}),es=jr(),ts=Jr(),is=!!l.WebKitPlaybackTargetAvailabilityEvent,as=!!l.chrome});var Nt,eo,Ia,ya,ic,Ma=A(()=>{x();Pt();R();Nt=t=>ht(t.media,e=>[le.SUBTITLES,le.CAPTIONS].includes(e.kind)).sort((e,i)=>e.kind>=i.kind?1:-1),eo=t=>ht(t.media,e=>e.mode===qe.SHOWING&&[le.SUBTITLES,le.CAPTIONS].includes(e.kind)),Ia=(t,e)=>{let i=Nt(t),a=eo(t),r=!!a.length;if(i.length){if(e===!1||r&&e!==!0)mt(qe.DISABLED,i,a);else if(e===!0||!r&&e!==!1){let n=i[0],{options:s}=t;if(!s?.noSubtitlesLangPref){let y=l.localStorage.getItem("media-chrome-pref-subtitles-lang"),I=y?[y,...l.navigator.languages]:l.navigator.languages,E=i.filter(p=>I.some(g=>p.language.toLowerCase().startsWith(g.split("-")[0]))).sort((p,g)=>{let v=I.findIndex(k=>p.language.toLowerCase().startsWith(k.split("-")[0])),w=I.findIndex(k=>g.language.toLowerCase().startsWith(k.split("-")[0]));return v-w});E[0]&&(n=E[0])}let{language:d,label:c,kind:M}=n;mt(qe.DISABLED,i,a),mt(qe.SHOWING,i,[{language:d,label:c,kind:M}])}}},ya=(t,e)=>t===e?!0:t==null||e==null||typeof t!=typeof e?!1:typeof t=="number"&&Number.isNaN(t)&&Number.isNaN(e)?!0:typeof t!="object"?!1:Array.isArray(t)?ic(t,e):Object.entries(t).every(([i,a])=>i in e&&ya(a,e[i])),ic=(t,e)=>{let i=Array.isArray(t),a=Array.isArray(e);return i!==a?!1:i||a?t.length!==e.length?!1:t.every((r,n)=>ya(r,e[n])):!0}});var ac,ka,rc,os,oc,nc,Ht,ns=A(()=>{R();x();P();Zr();rs();Ma();Pt();It();ac=Object.values(fe),rc=jn().then(t=>(ka=t,ka)),os=async(...t)=>{await Promise.all(t.filter(e=>e).map(async e=>{if(!("localName"in e&&e instanceof l.HTMLElement))return;let i=e.localName;if(!i.includes("-"))return;let a=l.customElements.get(i);a&&e instanceof a||(await l.customElements.whenDefined(i),l.customElements.upgrade(e))}))},oc=new l.DOMParser,nc=t=>t&&(oc.parseFromString(t,"text/html").body.textContent||t),Ht={mediaError:{get(t,e){let{media:i}=t;if(e?.type!=="playing")return i?.error},mediaEvents:["emptied","error","playing"]},mediaErrorCode:{get(t,e){var i;let{media:a}=t;if(e?.type!=="playing")return(i=a?.error)==null?void 0:i.code},mediaEvents:["emptied","error","playing"]},mediaErrorMessage:{get(t,e){var i,a;let{media:r}=t;if(e?.type!=="playing")return(a=(i=r?.error)==null?void 0:i.message)!=null?a:""},mediaEvents:["emptied","error","playing"]},mediaWidth:{get(t){var e;let{media:i}=t;return(e=i?.videoWidth)!=null?e:0},mediaEvents:["resize"]},mediaHeight:{get(t){var e;let{media:i}=t;return(e=i?.videoHeight)!=null?e:0},mediaEvents:["resize"]},mediaPaused:{get(t){var e;let{media:i}=t;return(e=i?.paused)!=null?e:!0},set(t,e){var i;let{media:a}=e;a&&(t?a.pause():(i=a.play())==null||i.catch(()=>{}))},mediaEvents:["play","playing","pause","emptied"]},mediaHasPlayed:{get(t,e){let{media:i}=t;return i?e?e.type==="playing":!i.paused:!1},mediaEvents:["playing","emptied"]},mediaEnded:{get(t){var e;let{media:i}=t;return(e=i?.ended)!=null?e:!1},mediaEvents:["seeked","ended","emptied"]},mediaPlaybackRate:{get(t){var e;let{media:i}=t;return(e=i?.playbackRate)!=null?e:1},set(t,e){let{media:i}=e;i&&Number.isFinite(+t)&&(i.playbackRate=+t)},mediaEvents:["ratechange","loadstart"]},mediaMuted:{get(t){var e;let{media:i}=t;return(e=i?.muted)!=null?e:!1},set(t,e){let{media:i,options:{noMutedPref:a}={}}=e;if(i){i.muted=t;try{let r=l.localStorage.getItem("media-chrome-pref-muted")!==null,n=i.hasAttribute("muted");if(a){r&&l.localStorage.removeItem("media-chrome-pref-muted");return}if(n&&!r)return;l.localStorage.setItem("media-chrome-pref-muted",t?"true":"false")}catch(r){console.debug("Error setting muted pref",r)}}},mediaEvents:["volumechange"],stateOwnersUpdateHandlers:[(t,e)=>{let{options:{noMutedPref:i}}=e,{media:a}=e;if(!(!a||a.muted||i))try{let r=l.localStorage.getItem("media-chrome-pref-muted")==="true";Ht.mediaMuted.set(r,e),t(r)}catch(r){console.debug("Error getting muted pref",r)}}]},mediaLoop:{get(t){let{media:e}=t;return e?.loop},set(t,e){let{media:i}=e;i&&(i.loop=t)},mediaEvents:["medialooprequest"]},mediaVolume:{get(t){var e;let{media:i}=t;return(e=i?.volume)!=null?e:1},set(t,e){let{media:i,options:{noVolumePref:a}={}}=e;if(i){try{t==null?l.localStorage.removeItem("media-chrome-pref-volume"):!i.hasAttribute("muted")&&!a&&l.localStorage.setItem("media-chrome-pref-volume",t.toString())}catch(r){console.debug("Error setting volume pref",r)}Number.isFinite(+t)&&(i.volume=+t)}},mediaEvents:["volumechange"],stateOwnersUpdateHandlers:[(t,e)=>{let{options:{noVolumePref:i}}=e;if(!i)try{let{media:a}=e;if(!a)return;let r=l.localStorage.getItem("media-chrome-pref-volume");if(r==null)return;Ht.mediaVolume.set(+r,e),t(+r)}catch(a){console.debug("Error getting volume pref",a)}}]},mediaVolumeLevel:{get(t){let{media:e}=t;return typeof e?.volume>"u"?"high":e.muted||e.volume===0?"off":e.volume<.5?"low":e.volume<.75?"medium":"high"},mediaEvents:["volumechange"]},mediaCurrentTime:{get(t){var e;let{media:i}=t;return(e=i?.currentTime)!=null?e:0},set(t,e){let{media:i}=e;!i||!St(t)||(i.currentTime=t)},mediaEvents:["timeupdate","loadedmetadata"]},mediaDuration:{get(t){let{media:e,options:{defaultDuration:i}={}}=t;return i&&(!e||!e.duration||Number.isNaN(e.duration)||!Number.isFinite(e.duration))?i:Number.isFinite(e?.duration)?e.duration:Number.NaN},mediaEvents:["durationchange","loadedmetadata","emptied"]},mediaLoading:{get(t){let{media:e}=t;return e?.readyState<3},mediaEvents:["waiting","playing","emptied"]},mediaSeekable:{get(t){var e;let{media:i}=t;if(!((e=i?.seekable)!=null&&e.length))return;let a=i.seekable.start(0),r=i.seekable.end(i.seekable.length-1);if(!(!a&&!r))return[Number(a.toFixed(3)),Number(r.toFixed(3))]},mediaEvents:["loadedmetadata","emptied","progress","seekablechange"]},mediaBuffered:{get(t){var e;let{media:i}=t,a=(e=i?.buffered)!=null?e:[];return Array.from(a).map((r,n)=>[Number(a.start(n).toFixed(3)),Number(a.end(n).toFixed(3))])},mediaEvents:["progress","emptied"]},mediaStreamType:{get(t){let{media:e,options:{defaultStreamType:i}={}}=t,a=[fe.LIVE,fe.ON_DEMAND].includes(i)?i:void 0;if(!e)return a;let{streamType:r}=e;if(ac.includes(r))return r===fe.UNKNOWN?a:r;let n=e.duration;return n===1/0?fe.LIVE:Number.isFinite(n)?fe.ON_DEMAND:a},mediaEvents:["emptied","durationchange","loadedmetadata","streamtypechange"]},mediaTargetLiveWindow:{get(t){let{media:e}=t;if(!e)return Number.NaN;let{targetLiveWindow:i}=e,a=Ht.mediaStreamType.get(t);return(i==null||Number.isNaN(i))&&a===fe.LIVE?0:i},mediaEvents:["emptied","durationchange","loadedmetadata","streamtypechange","targetlivewindowchange"]},mediaTimeIsLive:{get(t){let{media:e,options:{liveEdgeOffset:i=10}={}}=t;if(!e)return!1;if(typeof e.liveEdgeStart=="number")return Number.isNaN(e.liveEdgeStart)?!1:e.currentTime>=e.liveEdgeStart;if(!(Ht.mediaStreamType.get(t)===fe.LIVE))return!1;let r=e.seekable;if(!r)return!0;if(!r.length)return!1;let n=r.end(r.length-1)-i;return e.currentTime>=n},mediaEvents:["playing","timeupdate","progress","waiting","emptied"]},mediaSubtitlesList:{get(t){return Nt(t).map(({kind:e,label:i,language:a})=>({kind:e,label:i,language:a}))},mediaEvents:["loadstart"],textTracksEvents:["addtrack","removetrack"]},mediaSubtitlesShowing:{get(t){return eo(t).map(({kind:e,label:i,language:a})=>({kind:e,label:i,language:a}))},mediaEvents:["loadstart"],textTracksEvents:["addtrack","removetrack","change"],stateOwnersUpdateHandlers:[(t,e)=>{var i,a;let{media:r,options:n}=e;if(!r)return;let s=d=>{var c;!n.defaultSubtitles||d&&![le.CAPTIONS,le.SUBTITLES].includes((c=d?.track)==null?void 0:c.kind)||Ia(e,!0)};return r.addEventListener("loadstart",s),(i=r.textTracks)==null||i.addEventListener("addtrack",s),(a=r.textTracks)==null||a.addEventListener("removetrack",s),()=>{var d,c;r.removeEventListener("loadstart",s),(d=r.textTracks)==null||d.removeEventListener("addtrack",s),(c=r.textTracks)==null||c.removeEventListener("removetrack",s)}}]},mediaChaptersCues:{get(t){var e;let{media:i}=t;if(!i)return[];let[a]=ht(i,{kind:le.CHAPTERS});return Array.from((e=a?.cues)!=null?e:[]).map(({text:r,startTime:n,endTime:s})=>({text:nc(r),startTime:n,endTime:s}))},mediaEvents:["loadstart","loadedmetadata"],textTracksEvents:["addtrack","removetrack","change"],stateOwnersUpdateHandlers:[(t,e)=>{var i;let{media:a}=e;if(!a)return;let r=a.querySelector('track[kind="chapters"][default][src]'),n=(i=a.shadowRoot)==null?void 0:i.querySelector(':is(video,audio) > track[kind="chapters"][default][src]');return r?.addEventListener("load",t),n?.addEventListener("load",t),()=>{r?.removeEventListener("load",t),n?.removeEventListener("load",t)}}]},mediaIsPip:{get(t){var e,i;let{media:a,documentElement:r}=t;if(!a||!r||!r.pictureInPictureElement)return!1;if(r.pictureInPictureElement===a)return!0;if(r.pictureInPictureElement instanceof HTMLMediaElement)return(e=a.localName)!=null&&e.includes("-")?Oe(a,r.pictureInPictureElement):!1;if(r.pictureInPictureElement.localName.includes("-")){let n=r.pictureInPictureElement.shadowRoot;for(;n?.pictureInPictureElement;){if(n.pictureInPictureElement===a)return!0;n=(i=n.pictureInPictureElement)==null?void 0:i.shadowRoot}}return!1},set(t,e){let{media:i}=e;if(i)if(t){if(!j.pictureInPictureEnabled){console.warn("MediaChrome: Picture-in-picture is not enabled");return}if(!i.requestPictureInPicture){console.warn("MediaChrome: The current media does not support picture-in-picture");return}let a=()=>{console.warn("MediaChrome: The media is not ready for picture-in-picture. It must have a readyState > 0.")};i.requestPictureInPicture().catch(r=>{if(r.code===11){if(!i.src){console.warn("MediaChrome: The media is not ready for picture-in-picture. It must have a src set.");return}if(i.readyState===0&&i.preload==="none"){let n=()=>{i.removeEventListener("loadedmetadata",s),i.preload="none"},s=()=>{i.requestPictureInPicture().catch(a),n()};i.addEventListener("loadedmetadata",s),i.preload="metadata",setTimeout(()=>{i.readyState===0&&a(),n()},1e3)}else throw r}else throw r})}else j.pictureInPictureElement&&j.exitPictureInPicture()},mediaEvents:["enterpictureinpicture","leavepictureinpicture"]},mediaRenditionList:{get(t){var e;let{media:i}=t;return[...(e=i?.videoRenditions)!=null?e:[]].map(a=>({...a}))},mediaEvents:["emptied","loadstart"],videoRenditionsEvents:["addrendition","removerendition"]},mediaRenditionSelected:{get(t){var e,i,a;let{media:r}=t;return(a=(i=r?.videoRenditions)==null?void 0:i[(e=r.videoRenditions)==null?void 0:e.selectedIndex])==null?void 0:a.id},set(t,e){let{media:i}=e;if(!i?.videoRenditions){console.warn("MediaController: Rendition selection not supported by this media.");return}let a=t,r=Array.prototype.findIndex.call(i.videoRenditions,n=>n.id==a);i.videoRenditions.selectedIndex!=r&&(i.videoRenditions.selectedIndex=r)},mediaEvents:["emptied"],videoRenditionsEvents:["addrendition","removerendition","change"]},mediaAudioTrackList:{get(t){var e;let{media:i}=t;return[...(e=i?.audioTracks)!=null?e:[]]},mediaEvents:["emptied","loadstart"],audioTracksEvents:["addtrack","removetrack"]},mediaAudioTrackEnabled:{get(t){var e,i;let{media:a}=t;return(i=[...(e=a?.audioTracks)!=null?e:[]].find(r=>r.enabled))==null?void 0:i.id},set(t,e){let{media:i}=e;if(!i?.audioTracks){console.warn("MediaChrome: Audio track selection not supported by this media.");return}let a=t;for(let r of i.audioTracks)r.enabled=a==r.id},mediaEvents:["emptied"],audioTracksEvents:["addtrack","removetrack","change"]},mediaIsFullscreen:{get(t){return Xn(t)},set(t,e,i){var a,r;t?(zn(e),i.detail&&!((a=e.media)!=null&&a.inert)&&((r=e.media)==null||r.focus())):Zn(e)},rootEvents:["fullscreenchange","webkitfullscreenchange"],mediaEvents:["webkitbeginfullscreen","webkitendfullscreen","webkitpresentationmodechanged"]},mediaIsCasting:{get(t){var e;let{media:i}=t;return!i?.remote||((e=i.remote)==null?void 0:e.state)==="disconnected"?!1:i.remote.state==="connected"},set(t,e){var i,a;let{media:r}=e;if(r&&!(t&&((i=r.remote)==null?void 0:i.state)!=="disconnected")&&!(!t&&((a=r.remote)==null?void 0:a.state)!=="connected")){if(typeof r.remote.prompt!="function"){console.warn("MediaChrome: Casting is not supported in this environment");return}r.remote.prompt().catch(()=>{})}},remoteEvents:["connect","connecting","disconnect"]},mediaIsAirplaying:{get(){return!1},set(t,e){let{media:i}=e;if(i){if(!(i.webkitShowPlaybackTargetPicker&&l.WebKitPlaybackTargetAvailabilityEvent)){console.error("MediaChrome: received a request to select AirPlay but AirPlay is not supported in this environment");return}i.webkitShowPlaybackTargetPicker()}},mediaEvents:["webkitcurrentplaybacktargetiswirelesschanged"]},mediaFullscreenUnavailable:{get(t){let{media:e}=t;if(!es||!jr(e))return de.UNSUPPORTED}},mediaPipUnavailable:{get(t){let{media:e}=t;if(!ts||!Jr(e))return de.UNSUPPORTED;if(e?.disablePictureInPicture)return de.UNAVAILABLE}},mediaVolumeUnavailable:{get(t){let{media:e}=t;if(ka===!1||e?.volume==null)return de.UNSUPPORTED},stateOwnersUpdateHandlers:[t=>{ka==null&&rc.then(e=>t(e?void 0:de.UNSUPPORTED))}]},mediaCastUnavailable:{get(t,{availability:e="not-available"}={}){var i;let{media:a}=t;if(!as||!((i=a?.remote)!=null&&i.state))return de.UNSUPPORTED;if(!(e==null||e==="available"))return de.UNAVAILABLE},stateOwnersUpdateHandlers:[(t,e)=>{var i;let{media:a}=e;return a?(a.disableRemotePlayback||a.hasAttribute("disableremoteplayback")||(i=a?.remote)==null||i.watchAvailability(n=>{t({availability:n?"available":"not-available"})}).catch(n=>{n.name==="NotSupportedError"?t({availability:null}):t({availability:"not-available"})}),()=>{var n;(n=a?.remote)==null||n.cancelWatchAvailability().catch(()=>{})}):void 0}]},mediaAirplayUnavailable:{get(t,e){if(!is)return de.UNSUPPORTED;if(e?.availability==="not-available")return de.UNAVAILABLE},mediaEvents:["webkitplaybacktargetavailabilitychanged"],stateOwnersUpdateHandlers:[(t,e)=>{var i;let{media:a}=e;return a?(a.disableRemotePlayback||a.hasAttribute("disableremoteplayback")||(i=a?.remote)==null||i.watchAvailability(n=>{t({availability:n?"available":"not-available"})}).catch(n=>{n.name==="NotSupportedError"?t({availability:null}):t({availability:"not-available"})}),()=>{var n;(n=a?.remote)==null||n.cancelWatchAvailability().catch(()=>{})}):void 0}]},mediaRenditionUnavailable:{get(t){var e;let{media:i}=t;if(!i?.videoRenditions)return de.UNSUPPORTED;if(!((e=i.videoRenditions)!=null&&e.length))return de.UNAVAILABLE},mediaEvents:["emptied","loadstart"],videoRenditionsEvents:["addrendition","removerendition"]},mediaAudioTrackUnavailable:{get(t){var e,i;let{media:a}=t;if(!a?.audioTracks)return de.UNSUPPORTED;if(((i=(e=a.audioTracks)==null?void 0:e.length)!=null?i:0)<=1)return de.UNAVAILABLE},mediaEvents:["emptied","loadstart"],audioTracksEvents:["addtrack","removetrack"]},mediaLang:{get(t){let{options:{mediaLang:e}={}}=t;return e??"en"}}}});var ss,ls=A(()=>{R();x();Pt();Ma();ss={[m.MEDIA_PREVIEW_REQUEST](t,e,{detail:i}){var a,r,n;let{media:s}=e,d=i??void 0,c,M;if(s&&d!=null){let[p]=ht(s,{kind:le.METADATA,label:"thumbnails"}),g=Array.prototype.find.call((a=p?.cues)!=null?a:[],(v,w,k)=>w===0?v.endTime>d:w===k.length-1?v.startTime<=d:v.startTime<=d&&v.endTime>d);if(g){let v=/'^(?:[a-z]+:)?\/\//i.test(g.text)||(r=s?.querySelector('track[label="thumbnails"]'))==null?void 0:r.src,w=new URL(g.text,v);M=new URLSearchParams(w.hash).get("#xywh").split(",").map(z=>+z),c=w.href}}let y=t.mediaDuration.get(e),E=(n=t.mediaChaptersCues.get(e).find((p,g,v)=>g===v.length-1&&y===p.endTime?p.startTime<=d&&p.endTime>=d:p.startTime<=d&&p.endTime>d))==null?void 0:n.text;return i!=null&&E==null&&(E=""),{mediaPreviewTime:d,mediaPreviewImage:c,mediaPreviewCoords:M,mediaPreviewChapter:E}},[m.MEDIA_PAUSE_REQUEST](t,e){t["mediaPaused"].set(!0,e)},[m.MEDIA_PLAY_REQUEST](t,e){var i,a,r,n;let s="mediaPaused",c=t.mediaStreamType.get(e)===fe.LIVE,M=!((i=e.options)!=null&&i.noAutoSeekToLive),y=t.mediaTargetLiveWindow.get(e)>0;if(c&&M&&!y){let I=(a=t.mediaSeekable.get(e))==null?void 0:a[1];if(I){let E=(n=(r=e.options)==null?void 0:r.seekToLiveOffset)!=null?n:0,p=I-E;t.mediaCurrentTime.set(p,e)}}t[s].set(!1,e)},[m.MEDIA_PLAYBACK_RATE_REQUEST](t,e,{detail:i}){let a="mediaPlaybackRate",r=i;t[a].set(r,e)},[m.MEDIA_MUTE_REQUEST](t,e){t["mediaMuted"].set(!0,e)},[m.MEDIA_UNMUTE_REQUEST](t,e){let i="mediaMuted";t.mediaVolume.get(e)||t.mediaVolume.set(.25,e),t[i].set(!1,e)},[m.MEDIA_LOOP_REQUEST](t,e,{detail:i}){let a="mediaLoop",r=!!i;return t[a].set(r,e),{mediaLoop:r}},[m.MEDIA_VOLUME_REQUEST](t,e,{detail:i}){let a="mediaVolume",r=i;r&&t.mediaMuted.get(e)&&t.mediaMuted.set(!1,e),t[a].set(r,e)},[m.MEDIA_SEEK_REQUEST](t,e,{detail:i}){let a="mediaCurrentTime",r=i;t[a].set(r,e)},[m.MEDIA_SEEK_TO_LIVE_REQUEST](t,e){var i,a,r;let n="mediaCurrentTime",s=(i=t.mediaSeekable.get(e))==null?void 0:i[1];if(Number.isNaN(Number(s)))return;let d=(r=(a=e.options)==null?void 0:a.seekToLiveOffset)!=null?r:0,c=s-d;t[n].set(c,e)},[m.MEDIA_SHOW_SUBTITLES_REQUEST](t,e,{detail:i}){var a;let{options:r}=e,n=Nt(e),s=zr(i),d=(a=s[0])==null?void 0:a.language;d&&!r.noSubtitlesLangPref&&l.localStorage.setItem("media-chrome-pref-subtitles-lang",d),mt(qe.SHOWING,n,s)},[m.MEDIA_DISABLE_SUBTITLES_REQUEST](t,e,{detail:i}){let a=Nt(e),r=i??[];mt(qe.DISABLED,a,r)},[m.MEDIA_TOGGLE_SUBTITLES_REQUEST](t,e,{detail:i}){Ia(e,i)},[m.MEDIA_RENDITION_REQUEST](t,e,{detail:i}){let a="mediaRenditionSelected",r=i;t[a].set(r,e)},[m.MEDIA_AUDIO_TRACK_REQUEST](t,e,{detail:i}){let a="mediaAudioTrackEnabled",r=i;t[a].set(r,e)},[m.MEDIA_ENTER_PIP_REQUEST](t,e){let i="mediaIsPip";t.mediaIsFullscreen.get(e)&&t.mediaIsFullscreen.set(!1,e),t[i].set(!0,e)},[m.MEDIA_EXIT_PIP_REQUEST](t,e){t["mediaIsPip"].set(!1,e)},[m.MEDIA_ENTER_FULLSCREEN_REQUEST](t,e,i){let a="mediaIsFullscreen";t.mediaIsPip.get(e)&&t.mediaIsPip.set(!1,e),t[a].set(!0,e,i)},[m.MEDIA_EXIT_FULLSCREEN_REQUEST](t,e){t["mediaIsFullscreen"].set(!1,e)},[m.MEDIA_ENTER_CAST_REQUEST](t,e){let i="mediaIsCasting";t.mediaIsFullscreen.get(e)&&t.mediaIsFullscreen.set(!1,e),t[i].set(!0,e)},[m.MEDIA_EXIT_CAST_REQUEST](t,e){t["mediaIsCasting"].set(!1,e)},[m.MEDIA_AIRPLAY_REQUEST](t,e){t["mediaIsAirplaying"].set(!0,e)}}});var ds,cs=A(()=>{ns();Ma();ls();ds=({media:t,fullscreenElement:e,documentElement:i,stateMediator:a=Ht,requestMap:r=ss,options:n={},monitorStateOwnersOnlyWithSubscriptions:s=!0})=>{let d=[],c={options:{...n}},M=Object.freeze({mediaPreviewTime:void 0,mediaPreviewImage:void 0,mediaPreviewCoords:void 0,mediaPreviewChapter:void 0}),y=v=>{v!=null&&(ya(v,M)||(M=Object.freeze({...M,...v}),d.forEach(w=>w(M))))},I=()=>{let v=Object.entries(a).reduce((w,[k,{get:z}])=>(w[k]=z(c),w),{});y(v)},E={},p,g=async(v,w)=>{var k,z,me,he,F,q,te,S,W,xe,ct,Te,Qo,Yo,zo,Zo;let fd=!!p;if(p={...c,...p??{},...v},fd)return;await os(...Object.values(v));let At=d.length>0&&w===0&&s,Xo=c.media!==p.media,Jo=((k=c.media)==null?void 0:k.textTracks)!==((z=p.media)==null?void 0:z.textTracks),jo=((me=c.media)==null?void 0:me.videoRenditions)!==((he=p.media)==null?void 0:he.videoRenditions),en=((F=c.media)==null?void 0:F.audioTracks)!==((q=p.media)==null?void 0:q.audioTracks),tn=((te=c.media)==null?void 0:te.remote)!==((S=p.media)==null?void 0:S.remote),an=c.documentElement!==p.documentElement,rn=!!c.media&&(Xo||At),on=!!((W=c.media)!=null&&W.textTracks)&&(Jo||At),nn=!!((xe=c.media)!=null&&xe.videoRenditions)&&(jo||At),sn=!!((ct=c.media)!=null&&ct.audioTracks)&&(en||At),ln=!!((Te=c.media)!=null&&Te.remote)&&(tn||At),dn=!!c.documentElement&&(an||At),Rr=rn||on||nn||sn||ln||dn,Tt=d.length===0&&w===1&&s,cn=!!p.media&&(Xo||Tt),un=!!((Qo=p.media)!=null&&Qo.textTracks)&&(Jo||Tt),mn=!!((Yo=p.media)!=null&&Yo.videoRenditions)&&(jo||Tt),hn=!!((zo=p.media)!=null&&zo.audioTracks)&&(en||Tt),pn=!!((Zo=p.media)!=null&&Zo.remote)&&(tn||Tt),En=!!p.documentElement&&(an||Tt),vn=cn||un||mn||hn||pn||En;if(!(Rr||vn)){Object.entries(p).forEach(([B,bi])=>{c[B]=bi}),I(),p=void 0;return}Object.entries(a).forEach(([B,{get:bi,mediaEvents:gd=[],textTracksEvents:_d=[],videoRenditionsEvents:bd=[],audioTracksEvents:Ad=[],remoteEvents:Td=[],rootEvents:Sd=[],stateOwnersUpdateHandlers:Id=[]}])=>{E[B]||(E[B]={});let Ee=G=>{let J=bi(c,G);y({[B]:J})},ae;ae=E[B].mediaEvents,gd.forEach(G=>{ae&&rn&&(c.media.removeEventListener(G,ae),E[B].mediaEvents=void 0),cn&&(p.media.addEventListener(G,Ee),E[B].mediaEvents=Ee)}),ae=E[B].textTracksEvents,_d.forEach(G=>{var J,Se;ae&&on&&((J=c.media.textTracks)==null||J.removeEventListener(G,ae),E[B].textTracksEvents=void 0),un&&((Se=p.media.textTracks)==null||Se.addEventListener(G,Ee),E[B].textTracksEvents=Ee)}),ae=E[B].videoRenditionsEvents,bd.forEach(G=>{var J,Se;ae&&nn&&((J=c.media.videoRenditions)==null||J.removeEventListener(G,ae),E[B].videoRenditionsEvents=void 0),mn&&((Se=p.media.videoRenditions)==null||Se.addEventListener(G,Ee),E[B].videoRenditionsEvents=Ee)}),ae=E[B].audioTracksEvents,Ad.forEach(G=>{var J,Se;ae&&sn&&((J=c.media.audioTracks)==null||J.removeEventListener(G,ae),E[B].audioTracksEvents=void 0),hn&&((Se=p.media.audioTracks)==null||Se.addEventListener(G,Ee),E[B].audioTracksEvents=Ee)}),ae=E[B].remoteEvents,Td.forEach(G=>{var J,Se;ae&&ln&&((J=c.media.remote)==null||J.removeEventListener(G,ae),E[B].remoteEvents=void 0),pn&&((Se=p.media.remote)==null||Se.addEventListener(G,Ee),E[B].remoteEvents=Ee)}),ae=E[B].rootEvents,Sd.forEach(G=>{ae&&dn&&(c.documentElement.removeEventListener(G,ae),E[B].rootEvents=void 0),En&&(p.documentElement.addEventListener(G,Ee),E[B].rootEvents=Ee)});let ia=E[B].stateOwnersUpdateHandlers;if(ia&&Rr&&(Array.isArray(ia)?ia:[ia]).forEach(J=>{typeof J=="function"&&J()}),vn){let G=Id.map(J=>J(Ee,p)).filter(J=>typeof J=="function");E[B].stateOwnersUpdateHandlers=G.length===1?G[0]:G}else Rr&&(E[B].stateOwnersUpdateHandlers=void 0)}),Object.entries(p).forEach(([B,bi])=>{c[B]=bi}),I(),p=void 0};return g({media:t,fullscreenElement:e,documentElement:i,options:n}),{dispatch(v){let{type:w,detail:k}=v;if(r[w]&&M.mediaErrorCode==null){y(r[w](a,c,v));return}w==="mediaelementchangerequest"?g({media:k}):w==="fullscreenelementchangerequest"?g({fullscreenElement:k}):w==="documentelementchangerequest"?g({documentElement:k}):w==="optionschangerequest"&&(Object.entries(k??{}).forEach(([z,me])=>{c.options[z]=me}),I())},getState(){return M},subscribe(v){return g({},d.length+1),d.push(v),v(M),()=>{let w=d.indexOf(v);w>=0&&(g({},d.length-1),d.splice(w,1))}}}}});var oo,f,_e,ke,Ci,Ye,Di,O,Pe,xi,Ue,wa,Oi,La,to,Et,Ra,io,ao,fs,gs,us,ms,hs,sc,lc,u,Ca,dc,cc,_s,uc,ro,ps,Es,mc,hc,pt,vs,pc,bs,As=A(()=>{qr();R();Qr();It();Pt();x();P();cs();Q();oo=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},f=(t,e,i)=>(oo(t,e,"read from private field"),i?i.call(t):e.get(t)),_e=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},ke=(t,e,i,a)=>(oo(t,e,"write to private field"),a?a.call(t,i):e.set(t,i),i),Ci=(t,e,i)=>(oo(t,e,"access private method"),i),gs=["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Enter"," ","f","m","k","c","l","j",">","<","p"],us=10,ms=.025,hs=.25,sc=.25,lc=2,u={DEFAULT_SUBTITLES:"defaultsubtitles",DEFAULT_STREAM_TYPE:"defaultstreamtype",DEFAULT_DURATION:"defaultduration",FULLSCREEN_ELEMENT:"fullscreenelement",HOTKEYS:"hotkeys",KEYBOARD_BACKWARD_SEEK_OFFSET:"keyboardbackwardseekoffset",KEYBOARD_FORWARD_SEEK_OFFSET:"keyboardforwardseekoffset",KEYBOARD_DOWN_VOLUME_STEP:"keyboarddownvolumestep",KEYBOARD_UP_VOLUME_STEP:"keyboardupvolumestep",KEYS_USED:"keysused",LANG:"lang",LOOP:"loop",LIVE_EDGE_OFFSET:"liveedgeoffset",NO_AUTO_SEEK_TO_LIVE:"noautoseektolive",NO_DEFAULT_STORE:"nodefaultstore",NO_HOTKEYS:"nohotkeys",NO_MUTED_PREF:"nomutedpref",NO_SUBTITLES_LANG_PREF:"nosubtitleslangpref",NO_VOLUME_PREF:"novolumepref",SEEK_TO_LIVE_OFFSET:"seektoliveoffset"},Ca=class extends et{constructor(){super(),_e(this,La),_e(this,Ra),_e(this,ao),this.mediaStateReceivers=[],this.associatedElementSubscriptions=new Map,_e(this,Ye,new Ut(this,u.HOTKEYS)),_e(this,Di,void 0),_e(this,O,void 0),_e(this,Pe,null),_e(this,xi,void 0),_e(this,Ue,void 0),_e(this,wa,i=>{var a;(a=f(this,O))==null||a.dispatch(i)}),_e(this,Oi,void 0),_e(this,Et,i=>{let{key:a,shiftKey:r}=i;if(!(r&&(a==="/"||a==="?")||gs.includes(a))){this.removeEventListener("keyup",f(this,Et));return}this.keyboardShortcutHandler(i)}),this.associateElement(this);let e={};ke(this,xi,i=>{Object.entries(i).forEach(([a,r])=>{if(a in e&&e[a]===r)return;this.propagateMediaState(a,r);let n=a.toLowerCase(),s=new l.CustomEvent(Dr[n],{composed:!0,detail:r});this.dispatchEvent(s)}),e=i})}static get observedAttributes(){return super.observedAttributes.concat(u.NO_HOTKEYS,u.HOTKEYS,u.DEFAULT_STREAM_TYPE,u.DEFAULT_SUBTITLES,u.DEFAULT_DURATION,u.NO_MUTED_PREF,u.NO_VOLUME_PREF,u.LANG,u.LOOP,u.LIVE_EDGE_OFFSET,u.SEEK_TO_LIVE_OFFSET,u.NO_AUTO_SEEK_TO_LIVE)}get mediaStore(){return f(this,O)}set mediaStore(e){var i,a;if(f(this,O)&&((i=f(this,Ue))==null||i.call(this),ke(this,Ue,void 0)),ke(this,O,e),!f(this,O)&&!this.hasAttribute(u.NO_DEFAULT_STORE)){Ci(this,La,to).call(this);return}ke(this,Ue,(a=f(this,O))==null?void 0:a.subscribe(f(this,xi)))}get fullscreenElement(){var e;return(e=f(this,Di))!=null?e:this}set fullscreenElement(e){var i;this.hasAttribute(u.FULLSCREEN_ELEMENT)&&this.removeAttribute(u.FULLSCREEN_ELEMENT),ke(this,Di,e),(i=f(this,O))==null||i.dispatch({type:"fullscreenelementchangerequest",detail:this.fullscreenElement})}get defaultSubtitles(){return _(this,u.DEFAULT_SUBTITLES)}set defaultSubtitles(e){b(this,u.DEFAULT_SUBTITLES,e)}get defaultStreamType(){return D(this,u.DEFAULT_STREAM_TYPE)}set defaultStreamType(e){C(this,u.DEFAULT_STREAM_TYPE,e)}get defaultDuration(){return N(this,u.DEFAULT_DURATION)}set defaultDuration(e){$(this,u.DEFAULT_DURATION,e)}get noHotkeys(){return _(this,u.NO_HOTKEYS)}set noHotkeys(e){b(this,u.NO_HOTKEYS,e)}get keysUsed(){return D(this,u.KEYS_USED)}set keysUsed(e){C(this,u.KEYS_USED,e)}get liveEdgeOffset(){return N(this,u.LIVE_EDGE_OFFSET)}set liveEdgeOffset(e){$(this,u.LIVE_EDGE_OFFSET,e)}get noAutoSeekToLive(){return _(this,u.NO_AUTO_SEEK_TO_LIVE)}set noAutoSeekToLive(e){b(this,u.NO_AUTO_SEEK_TO_LIVE,e)}get noVolumePref(){return _(this,u.NO_VOLUME_PREF)}set noVolumePref(e){b(this,u.NO_VOLUME_PREF,e)}get noMutedPref(){return _(this,u.NO_MUTED_PREF)}set noMutedPref(e){b(this,u.NO_MUTED_PREF,e)}get noSubtitlesLangPref(){return _(this,u.NO_SUBTITLES_LANG_PREF)}set noSubtitlesLangPref(e){b(this,u.NO_SUBTITLES_LANG_PREF,e)}get noDefaultStore(){return _(this,u.NO_DEFAULT_STORE)}set noDefaultStore(e){b(this,u.NO_DEFAULT_STORE,e)}get resolvedLang(){return Ln()}attributeChangedCallback(e,i,a){var r,n,s,d,c,M,y,I,E,p,g,v;if(super.attributeChangedCallback(e,i,a),e===u.NO_HOTKEYS)a!==i&&a===""?(this.hasAttribute(u.HOTKEYS)&&console.warn("Media Chrome: Both `hotkeys` and `nohotkeys` have been set. All hotkeys will be disabled."),this.disableHotkeys()):a!==i&&a===null&&this.enableHotkeys();else if(e===u.HOTKEYS)f(this,Ye).value=a;else if(e===u.DEFAULT_SUBTITLES&&a!==i)(r=f(this,O))==null||r.dispatch({type:"optionschangerequest",detail:{defaultSubtitles:this.hasAttribute(u.DEFAULT_SUBTITLES)}});else if(e===u.DEFAULT_STREAM_TYPE)(s=f(this,O))==null||s.dispatch({type:"optionschangerequest",detail:{defaultStreamType:(n=this.getAttribute(u.DEFAULT_STREAM_TYPE))!=null?n:void 0}});else if(e===u.LIVE_EDGE_OFFSET&&a!==i)(d=f(this,O))==null||d.dispatch({type:"optionschangerequest",detail:{liveEdgeOffset:this.hasAttribute(u.LIVE_EDGE_OFFSET)?+this.getAttribute(u.LIVE_EDGE_OFFSET):void 0,seekToLiveOffset:this.hasAttribute(u.SEEK_TO_LIVE_OFFSET)?+this.getAttribute(u.SEEK_TO_LIVE_OFFSET):this.hasAttribute(u.LIVE_EDGE_OFFSET)?+this.getAttribute(u.LIVE_EDGE_OFFSET):void 0}});else if(e===u.SEEK_TO_LIVE_OFFSET&&a!==i)(c=f(this,O))==null||c.dispatch({type:"optionschangerequest",detail:{seekToLiveOffset:this.hasAttribute(u.SEEK_TO_LIVE_OFFSET)?+this.getAttribute(u.SEEK_TO_LIVE_OFFSET):this.hasAttribute(u.LIVE_EDGE_OFFSET)?+this.getAttribute(u.LIVE_EDGE_OFFSET):void 0}});else if(e===u.NO_AUTO_SEEK_TO_LIVE)(M=f(this,O))==null||M.dispatch({type:"optionschangerequest",detail:{noAutoSeekToLive:this.hasAttribute(u.NO_AUTO_SEEK_TO_LIVE)}});else if(e===u.FULLSCREEN_ELEMENT){let w=a?(y=this.getRootNode())==null?void 0:y.getElementById(a):void 0;ke(this,Di,w),(I=f(this,O))==null||I.dispatch({type:"fullscreenelementchangerequest",detail:this.fullscreenElement})}else e===u.LANG&&a!==i?(wn(a),(E=f(this,O))==null||E.dispatch({type:"optionschangerequest",detail:{mediaLang:a}})):e===u.LOOP&&a!==i?(p=f(this,O))==null||p.dispatch({type:m.MEDIA_LOOP_REQUEST,detail:a!=null}):e===u.NO_VOLUME_PREF&&a!==i?(g=f(this,O))==null||g.dispatch({type:"optionschangerequest",detail:{noVolumePref:this.hasAttribute(u.NO_VOLUME_PREF)}}):e===u.NO_MUTED_PREF&&a!==i&&((v=f(this,O))==null||v.dispatch({type:"optionschangerequest",detail:{noMutedPref:this.hasAttribute(u.NO_MUTED_PREF)}}))}connectedCallback(){var e,i,a;this.associateElement(this),!f(this,O)&&!this.hasAttribute(u.NO_DEFAULT_STORE)&&Ci(this,La,to).call(this),(e=f(this,O))==null||e.dispatch({type:"documentelementchangerequest",detail:j}),(i=f(this,O))==null||i.dispatch({type:"fullscreenelementchangerequest",detail:this.fullscreenElement}),super.connectedCallback(),f(this,O)&&!f(this,Ue)&&ke(this,Ue,(a=f(this,O))==null?void 0:a.subscribe(f(this,xi))),f(this,Oi)!==void 0&&f(this,O)&&this.media&&setTimeout(()=>{var r,n,s;(n=(r=this.media)==null?void 0:r.textTracks)!=null&&n.length&&((s=f(this,O))==null||s.dispatch({type:m.MEDIA_TOGGLE_SUBTITLES_REQUEST,detail:f(this,Oi)}))},0),this.hasAttribute(u.NO_HOTKEYS)?this.disableHotkeys():this.enableHotkeys()}disconnectedCallback(){var e,i,a,r,n,s;if((e=super.disconnectedCallback)==null||e.call(this),this.disableHotkeys(),f(this,O)){let d=f(this,O).getState();ke(this,Oi,!!((i=d.mediaSubtitlesShowing)!=null&&i.length)),(a=f(this,O))==null||a.dispatch({type:"fullscreenelementchangerequest",detail:void 0}),(r=f(this,O))==null||r.dispatch({type:"documentelementchangerequest",detail:void 0}),(n=f(this,O))==null||n.dispatch({type:m.MEDIA_TOGGLE_SUBTITLES_REQUEST,detail:!1})}f(this,Ue)&&((s=f(this,Ue))==null||s.call(this),ke(this,Ue,void 0)),this.unassociateElement(this),f(this,Pe)&&(f(this,Pe).remove(),ke(this,Pe,null))}mediaSetCallback(e){var i;super.mediaSetCallback(e),(i=f(this,O))==null||i.dispatch({type:"mediaelementchangerequest",detail:e}),e.hasAttribute("tabindex")||(e.tabIndex=-1)}mediaUnsetCallback(e){var i;super.mediaUnsetCallback(e),(i=f(this,O))==null||i.dispatch({type:"mediaelementchangerequest",detail:void 0})}propagateMediaState(e,i){vs(this.mediaStateReceivers,e,i)}associateElement(e){if(!e)return;let{associatedElementSubscriptions:i}=this;if(i.has(e))return;let a=this.registerMediaStateReceiver.bind(this),r=this.unregisterMediaStateReceiver.bind(this),n=pc(e,a,r);Object.values(m).forEach(s=>{e.addEventListener(s,f(this,wa))}),i.set(e,n)}unassociateElement(e){if(!e)return;let{associatedElementSubscriptions:i}=this;if(!i.has(e))return;i.get(e)(),i.delete(e),Object.values(m).forEach(r=>{e.removeEventListener(r,f(this,wa))})}registerMediaStateReceiver(e){if(!e)return;let i=this.mediaStateReceivers;i.indexOf(e)>-1||(i.push(e),f(this,O)&&Object.entries(f(this,O).getState()).forEach(([r,n])=>{vs([e],r,n)}))}unregisterMediaStateReceiver(e){let i=this.mediaStateReceivers,a=i.indexOf(e);a<0||i.splice(a,1)}enableHotkeys(){this.addEventListener("keydown",Ci(this,Ra,io))}disableHotkeys(){this.removeEventListener("keydown",Ci(this,Ra,io)),this.removeEventListener("keyup",f(this,Et))}get hotkeys(){return f(this,Ye)}set hotkeys(e){C(this,u.HOTKEYS,e)}keyboardShortcutHandler(e){var i,a,r,n,s,d,c,M,y;let I=e.target;if(((r=(a=(i=I.getAttribute(u.KEYS_USED))==null?void 0:i.split(" "))!=null?a:I?.keysUsed)!=null?r:[]).map(k=>k==="Space"?" ":k).filter(Boolean).includes(e.key))return;let p,g,v;if(!(f(this,Ye).contains(`no${e.key.toLowerCase()}`)||e.key===" "&&f(this,Ye).contains("nospace")||e.shiftKey&&(e.key==="/"||e.key==="?")&&f(this,Ye).contains("noshift+/")))switch(e.key){case" ":case"k":p=f(this,O).getState().mediaPaused?m.MEDIA_PLAY_REQUEST:m.MEDIA_PAUSE_REQUEST,this.dispatchEvent(new l.CustomEvent(p,{composed:!0,bubbles:!0}));break;case"m":p=this.mediaStore.getState().mediaVolumeLevel==="off"?m.MEDIA_UNMUTE_REQUEST:m.MEDIA_MUTE_REQUEST,this.dispatchEvent(new l.CustomEvent(p,{composed:!0,bubbles:!0}));break;case"f":p=this.mediaStore.getState().mediaIsFullscreen?m.MEDIA_EXIT_FULLSCREEN_REQUEST:m.MEDIA_ENTER_FULLSCREEN_REQUEST,this.dispatchEvent(new l.CustomEvent(p,{composed:!0,bubbles:!0}));break;case"c":this.dispatchEvent(new l.CustomEvent(m.MEDIA_TOGGLE_SUBTITLES_REQUEST,{composed:!0,bubbles:!0}));break;case"ArrowLeft":case"j":{let k=this.hasAttribute(u.KEYBOARD_BACKWARD_SEEK_OFFSET)?+this.getAttribute(u.KEYBOARD_BACKWARD_SEEK_OFFSET):us;g=Math.max(((n=this.mediaStore.getState().mediaCurrentTime)!=null?n:0)-k,0),v=new l.CustomEvent(m.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:g}),this.dispatchEvent(v);break}case"ArrowRight":case"l":{let k=this.hasAttribute(u.KEYBOARD_FORWARD_SEEK_OFFSET)?+this.getAttribute(u.KEYBOARD_FORWARD_SEEK_OFFSET):us;g=Math.max(((s=this.mediaStore.getState().mediaCurrentTime)!=null?s:0)+k,0),v=new l.CustomEvent(m.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:g}),this.dispatchEvent(v);break}case"ArrowUp":{let k=this.hasAttribute(u.KEYBOARD_UP_VOLUME_STEP)?+this.getAttribute(u.KEYBOARD_UP_VOLUME_STEP):ms;g=Math.min(((d=this.mediaStore.getState().mediaVolume)!=null?d:1)+k,1),v=new l.CustomEvent(m.MEDIA_VOLUME_REQUEST,{composed:!0,bubbles:!0,detail:g}),this.dispatchEvent(v);break}case"ArrowDown":{let k=this.hasAttribute(u.KEYBOARD_DOWN_VOLUME_STEP)?+this.getAttribute(u.KEYBOARD_DOWN_VOLUME_STEP):ms;g=Math.max(((c=this.mediaStore.getState().mediaVolume)!=null?c:1)-k,0),v=new l.CustomEvent(m.MEDIA_VOLUME_REQUEST,{composed:!0,bubbles:!0,detail:g}),this.dispatchEvent(v);break}case"<":{let k=(M=this.mediaStore.getState().mediaPlaybackRate)!=null?M:1;g=Math.max(k-hs,sc).toFixed(2),v=new l.CustomEvent(m.MEDIA_PLAYBACK_RATE_REQUEST,{composed:!0,bubbles:!0,detail:g}),this.dispatchEvent(v);break}case">":{let k=(y=this.mediaStore.getState().mediaPlaybackRate)!=null?y:1;g=Math.min(k+hs,lc).toFixed(2),v=new l.CustomEvent(m.MEDIA_PLAYBACK_RATE_REQUEST,{composed:!0,bubbles:!0,detail:g}),this.dispatchEvent(v);break}case"/":case"?":{e.shiftKey&&Ci(this,ao,fs).call(this);break}case"p":{p=this.mediaStore.getState().mediaIsPip?m.MEDIA_EXIT_PIP_REQUEST:m.MEDIA_ENTER_PIP_REQUEST,v=new l.CustomEvent(p,{composed:!0,bubbles:!0}),this.dispatchEvent(v);break}default:break}}};Ye=new WeakMap;Di=new WeakMap;O=new WeakMap;Pe=new WeakMap;xi=new WeakMap;Ue=new WeakMap;wa=new WeakMap;Oi=new WeakMap;La=new WeakSet;to=function(){var t;this.mediaStore=ds({media:this.media,fullscreenElement:this.fullscreenElement,options:{defaultSubtitles:this.hasAttribute(u.DEFAULT_SUBTITLES),defaultDuration:this.hasAttribute(u.DEFAULT_DURATION)?+this.getAttribute(u.DEFAULT_DURATION):void 0,defaultStreamType:(t=this.getAttribute(u.DEFAULT_STREAM_TYPE))!=null?t:void 0,liveEdgeOffset:this.hasAttribute(u.LIVE_EDGE_OFFSET)?+this.getAttribute(u.LIVE_EDGE_OFFSET):void 0,seekToLiveOffset:this.hasAttribute(u.SEEK_TO_LIVE_OFFSET)?+this.getAttribute(u.SEEK_TO_LIVE_OFFSET):this.hasAttribute(u.LIVE_EDGE_OFFSET)?+this.getAttribute(u.LIVE_EDGE_OFFSET):void 0,noAutoSeekToLive:this.hasAttribute(u.NO_AUTO_SEEK_TO_LIVE),noVolumePref:this.hasAttribute(u.NO_VOLUME_PREF),noMutedPref:this.hasAttribute(u.NO_MUTED_PREF),noSubtitlesLangPref:this.hasAttribute(u.NO_SUBTITLES_LANG_PREF)}})};Et=new WeakMap;Ra=new WeakSet;io=function(t){var e;let{metaKey:i,altKey:a,key:r,shiftKey:n}=t,s=n&&(r==="/"||r==="?");if(s&&((e=f(this,Pe))!=null&&e.open)){this.removeEventListener("keyup",f(this,Et));return}if(i||a||!s&&!gs.includes(r)){this.removeEventListener("keyup",f(this,Et));return}let d=t.target,c=d instanceof HTMLElement&&(d.tagName.toLowerCase()==="media-volume-range"||d.tagName.toLowerCase()==="media-time-range");[" ","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(r)&&!(f(this,Ye).contains(`no${r.toLowerCase()}`)||r===" "&&f(this,Ye).contains("nospace"))&&!c&&t.preventDefault(),this.addEventListener("keyup",f(this,Et),{once:!0})};ao=new WeakSet;fs=function(){f(this,Pe)||(ke(this,Pe,j.createElement("media-keyboard-shortcuts-dialog")),this.appendChild(f(this,Pe))),f(this,Pe).open=!0};dc=Object.values(o),cc=Object.values(ra),_s=t=>{var e,i,a,r;let{observedAttributes:n}=t.constructor;!n&&((e=t.nodeName)!=null&&e.includes("-"))&&(l.customElements.upgrade(t),{observedAttributes:n}=t.constructor);let s=(r=(a=(i=t?.getAttribute)==null?void 0:i.call(t,L.MEDIA_CHROME_ATTRIBUTES))==null?void 0:a.split)==null?void 0:r.call(a,/\s+/);return Array.isArray(n||s)?(n||s).filter(d=>dc.includes(d)):[]},uc=t=>{var e,i;return(e=t.nodeName)!=null&&e.includes("-")&&l.customElements.get((i=t.nodeName)==null?void 0:i.toLowerCase())&&!(t instanceof l.customElements.get(t.nodeName.toLowerCase()))&&l.customElements.upgrade(t),cc.some(a=>a in t)},ro=t=>uc(t)||!!_s(t).length,ps=t=>{var e;return(e=t?.join)==null?void 0:e.call(t,":")},Es={[o.MEDIA_SUBTITLES_LIST]:Li,[o.MEDIA_SUBTITLES_SHOWING]:Li,[o.MEDIA_SEEKABLE]:ps,[o.MEDIA_BUFFERED]:t=>t?.map(ps).join(" "),[o.MEDIA_PREVIEW_COORDS]:t=>t?.join(" "),[o.MEDIA_RENDITION_LIST]:Sn,[o.MEDIA_AUDIO_TRACK_LIST]:In},mc=async(t,e,i)=>{var a,r;if(t.isConnected||await oa(0),typeof i=="boolean"||i==null)return b(t,e,i);if(typeof i=="number")return $(t,e,i);if(typeof i=="string")return C(t,e,i);if(Array.isArray(i)&&!i.length)return t.removeAttribute(e);let n=(r=(a=Es[e])==null?void 0:a.call(Es,i))!=null?r:i;return t.setAttribute(e,n)},hc=t=>{var e;return!!((e=t.closest)!=null&&e.call(t,'*[slot="media"]'))},pt=(t,e)=>{if(hc(t))return;let i=(r,n)=>{var s,d;ro(r)&&n(r);let{children:c=[]}=r??{},M=(d=(s=r?.shadowRoot)==null?void 0:s.children)!=null?d:[];[...c,...M].forEach(I=>pt(I,n))},a=t?.nodeName.toLowerCase();if(a.includes("-")&&!ro(t)){l.customElements.whenDefined(a).then(()=>{i(t,e)});return}i(t,e)},vs=(t,e,i)=>{t.forEach(a=>{if(e in a){a[e]=i;return}let r=_s(a),n=e.toLowerCase();r.includes(n)&&mc(a,n,i)})},pc=(t,e,i)=>{pt(t,e);let a=y=>{var I;let E=(I=y?.composedPath()[0])!=null?I:y.target;e(E)},r=y=>{var I;let E=(I=y?.composedPath()[0])!=null?I:y.target;i(E)};t.addEventListener(m.REGISTER_MEDIA_STATE_RECEIVER,a),t.addEventListener(m.UNREGISTER_MEDIA_STATE_RECEIVER,r);let n=y=>{y.forEach(I=>{let{addedNodes:E=[],removedNodes:p=[],type:g,target:v,attributeName:w}=I;g==="childList"?(Array.prototype.forEach.call(E,k=>pt(k,e)),Array.prototype.forEach.call(p,k=>pt(k,i))):g==="attributes"&&w===L.MEDIA_CHROME_ATTRIBUTES&&(ro(v)?e(v):i(v))})},s=[],d=y=>{let I=y.target;I.name!=="media"&&(s.forEach(E=>pt(E,i)),s=[...I.assignedElements({flatten:!0})],s.forEach(E=>pt(E,e)))};t.addEventListener("slotchange",d);let c=new MutationObserver(n);return c.observe(t,{childList:!0,attributes:!0,subtree:!0}),()=>{pt(t,i),t.removeEventListener("slotchange",d),c.disconnect(),t.removeEventListener(m.REGISTER_MEDIA_STATE_RECEIVER,a),t.removeEventListener(m.UNREGISTER_MEDIA_STATE_RECEIVER,r)}};l.customElements.get("media-controller")||l.customElements.define("media-controller",Ca);bs=Ca});function Ec(t){return`
    <style>
      :host {
        --_tooltip-background-color: var(--media-tooltip-background-color, var(--media-secondary-color, rgba(20, 20, 30, .7)));
        --_tooltip-background: var(--media-tooltip-background, var(--_tooltip-background-color));
        --_tooltip-arrow-half-width: calc(var(--media-tooltip-arrow-width, 12px) / 2);
        --_tooltip-arrow-height: var(--media-tooltip-arrow-height, 5px);
        --_tooltip-arrow-background: var(--media-tooltip-arrow-color, var(--_tooltip-background-color));
        position: relative;
        pointer-events: none;
        display: var(--media-tooltip-display, inline-flex);
        justify-content: center;
        align-items: center;
        box-sizing: border-box;
        z-index: var(--media-tooltip-z-index, 1);
        background: var(--_tooltip-background);
        color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
        font: var(--media-font,
          var(--media-font-weight, 400)
          var(--media-font-size, 13px) /
          var(--media-text-content-height, var(--media-control-height, 18px))
          var(--media-font-family, helvetica neue, segoe ui, roboto, arial, sans-serif));
        padding: var(--media-tooltip-padding, .35em .7em);
        border: var(--media-tooltip-border, none);
        border-radius: var(--media-tooltip-border-radius, 5px);
        filter: var(--media-tooltip-filter, drop-shadow(0 0 4px rgba(0, 0, 0, .2)));
        white-space: var(--media-tooltip-white-space, nowrap);
      }

      :host([hidden]) {
        display: none;
      }

      img, svg {
        display: inline-block;
      }

      #arrow {
        position: absolute;
        width: 0px;
        height: 0px;
        border-style: solid;
        display: var(--media-tooltip-arrow-display, block);
      }

      :host(:not([placement])),
      :host([placement="top"]) {
        position: absolute;
        bottom: calc(100% + var(--media-tooltip-distance, 12px));
        left: 50%;
        transform: translate(calc(-50% - var(--media-tooltip-offset-x, 0px)), 0);
      }
      :host(:not([placement])) #arrow,
      :host([placement="top"]) #arrow {
        top: 100%;
        left: 50%;
        border-width: var(--_tooltip-arrow-height) var(--_tooltip-arrow-half-width) 0 var(--_tooltip-arrow-half-width);
        border-color: var(--_tooltip-arrow-background) transparent transparent transparent;
        transform: translate(calc(-50% + var(--media-tooltip-offset-x, 0px)), 0);
      }

      :host([placement="right"]) {
        position: absolute;
        left: calc(100% + var(--media-tooltip-distance, 12px));
        top: 50%;
        transform: translate(0, -50%);
      }
      :host([placement="right"]) #arrow {
        top: 50%;
        right: 100%;
        border-width: var(--_tooltip-arrow-half-width) var(--_tooltip-arrow-height) var(--_tooltip-arrow-half-width) 0;
        border-color: transparent var(--_tooltip-arrow-background) transparent transparent;
        transform: translate(0, -50%);
      }

      :host([placement="bottom"]) {
        position: absolute;
        top: calc(100% + var(--media-tooltip-distance, 12px));
        left: 50%;
        transform: translate(calc(-50% - var(--media-tooltip-offset-x, 0px)), 0);
      }
      :host([placement="bottom"]) #arrow {
        bottom: 100%;
        left: 50%;
        border-width: 0 var(--_tooltip-arrow-half-width) var(--_tooltip-arrow-height) var(--_tooltip-arrow-half-width);
        border-color: transparent transparent var(--_tooltip-arrow-background) transparent;
        transform: translate(calc(-50% + var(--media-tooltip-offset-x, 0px)), 0);
      }

      :host([placement="left"]) {
        position: absolute;
        right: calc(100% + var(--media-tooltip-distance, 12px));
        top: 50%;
        transform: translate(0, -50%);
      }
      :host([placement="left"]) #arrow {
        top: 50%;
        left: 100%;
        border-width: var(--_tooltip-arrow-half-width) 0 var(--_tooltip-arrow-half-width) var(--_tooltip-arrow-height);
        border-color: transparent transparent transparent var(--_tooltip-arrow-background);
        transform: translate(0, -50%);
      }
      
      :host([placement="none"]) #arrow {
        display: none;
      }
    </style>
    <slot></slot>
    <div id="arrow"></div>
  `}var Ft,Bt,Ui,no=A(()=>{P();R();Ft={PLACEMENT:"placement",BOUNDS:"bounds"};Bt=class extends l.HTMLElement{constructor(){if(super(),this.updateXOffset=()=>{var e;if(!ha(this,{checkOpacity:!1,checkVisibilityCSS:!1}))return;let i=this.placement;if(i==="left"||i==="right"){this.style.removeProperty("--media-tooltip-offset-x");return}let a=getComputedStyle(this),r=(e=Je(this,"#"+this.bounds))!=null?e:Nn(this);if(!r)return;let{x:n,width:s}=r.getBoundingClientRect(),{x:d,width:c}=this.getBoundingClientRect(),M=d+c,y=n+s,I=a.getPropertyValue("--media-tooltip-offset-x"),E=I?parseFloat(I.replace("px","")):0,p=a.getPropertyValue("--media-tooltip-container-margin"),g=p?parseFloat(p.replace("px","")):0,v=d-n+E-g,w=M-y+E+g;if(v<0){this.style.setProperty("--media-tooltip-offset-x",`${v}px`);return}if(w>0){this.style.setProperty("--media-tooltip-offset-x",`${w}px`);return}this.style.removeProperty("--media-tooltip-offset-x")},!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=Z(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}if(this.arrowEl=this.shadowRoot.querySelector("#arrow"),Object.prototype.hasOwnProperty.call(this,"placement")){let e=this.placement;delete this.placement,this.placement=e}}static get observedAttributes(){return[Ft.PLACEMENT,Ft.BOUNDS]}get placement(){return D(this,Ft.PLACEMENT)}set placement(e){C(this,Ft.PLACEMENT,e)}get bounds(){return D(this,Ft.BOUNDS)}set bounds(e){C(this,Ft.BOUNDS,e)}};Bt.shadowRootOptions={mode:"open"};Bt.getTemplateHTML=Ec;l.customElements.get("media-tooltip")||l.customElements.define("media-tooltip",Bt);Ui=Bt});function fc(t,e={}){return`
    <style>
      :host {
        position: relative;
        font: var(--media-font,
          var(--media-font-weight, bold)
          var(--media-font-size, 14px) /
          var(--media-text-content-height, var(--media-control-height, 24px))
          var(--media-font-family, helvetica neue, segoe ui, roboto, arial, sans-serif));
        color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
        background: var(--media-control-background, var(--media-secondary-color, rgb(20 20 30 / .7)));
        padding: var(--media-button-padding, var(--media-control-padding, 10px));
        justify-content: var(--media-button-justify-content, center);
        display: inline-flex;
        align-items: center;
        vertical-align: middle;
        box-sizing: border-box;
        transition: background .15s linear;
        pointer-events: auto;
        cursor: var(--media-cursor, pointer);
        -webkit-tap-highlight-color: transparent;
      }

      
      :host(:focus-visible) {
        box-shadow: var(--media-focus-box-shadow, inset 0 0 0 2px rgb(27 127 204 / .9));
        outline: 0;
      }
      
      :host(:where(:focus)) {
        box-shadow: none;
        outline: 0;
      }

      :host(:hover) {
        background: var(--media-control-hover-background, rgba(50 50 70 / .7));
      }

      slot[name="icon"] {
        display: inline-flex;
        align-items: center;
      }

      svg, img, ::slotted(svg), ::slotted(img) {
        width: var(--media-button-icon-width);
        height: var(--media-button-icon-height, var(--media-control-height, 24px));
        transform: var(--media-button-icon-transform);
        transition: var(--media-button-icon-transition);
        fill: var(--media-icon-color, var(--media-primary-color, rgb(238 238 238)));
        vertical-align: middle;
        max-width: 100%;
        max-height: 100%;
        min-width: 100%;
      }

      media-tooltip {
        
        max-width: 0;
        overflow-x: clip;
        opacity: 0;
        transition: opacity .3s, max-width 0s 9s;
      }

      :host(:hover) media-tooltip,
      :host(:focus-visible) media-tooltip {
        max-width: 100vw;
        opacity: 1;
        transition: opacity .3s;
      }

      :host([notooltip]) slot[name="tooltip"] {
        display: none;
      }
    </style>

    ${this.getSlotTemplateHTML(t,e)}

    <slot name="tooltip">
      <media-tooltip part="tooltip" aria-hidden="true">
        <template shadowrootmode="${Ui.shadowRootOptions.mode}">
          ${Ui.getTemplateHTML({})}
        </template>
        <slot name="tooltip-content">
          ${this.getTooltipContentHTML(t)}
        </slot>
      </media-tooltip>
    </slot>
  `}function gc(t,e){return`
    <slot></slot>
  `}function _c(){return""}var lo,ee,$t,Da,vc,Ne,Vt,at,Wt,xa,so,Ts,it,H,Ss,pe=A(()=>{x();no();P();R();lo=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},ee=(t,e,i)=>(lo(t,e,"read from private field"),i?i.call(t):e.get(t)),$t=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},Da=(t,e,i,a)=>(lo(t,e,"write to private field"),a?a.call(t,i):e.set(t,i),i),vc=(t,e,i)=>(lo(t,e,"access private method"),i),it={TOOLTIP_PLACEMENT:"tooltipplacement",DISABLED:"disabled",NO_TOOLTIP:"notooltip"};H=class extends l.HTMLElement{constructor(){if(super(),$t(this,so),$t(this,Ne,void 0),this.preventClick=!1,this.tooltipEl=null,$t(this,Vt,e=>{this.preventClick||this.handleClick(e),setTimeout(ee(this,at),0)}),$t(this,at,()=>{var e,i;(i=(e=this.tooltipEl)==null?void 0:e.updateXOffset)==null||i.call(e)}),$t(this,Wt,e=>{let{key:i}=e;if(!this.keysUsed.includes(i)){this.removeEventListener("keyup",ee(this,Wt));return}this.preventClick||this.handleClick(e)}),$t(this,xa,e=>{let{metaKey:i,altKey:a,key:r}=e;if(i||a||!this.keysUsed.includes(r)){this.removeEventListener("keyup",ee(this,Wt));return}this.addEventListener("keyup",ee(this,Wt),{once:!0})}),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=Z(this.attributes),i=this.constructor.getTemplateHTML(e);this.shadowRoot.setHTMLUnsafe?this.shadowRoot.setHTMLUnsafe(i):this.shadowRoot.innerHTML=i}this.tooltipEl=this.shadowRoot.querySelector("media-tooltip")}static get observedAttributes(){return["disabled",it.TOOLTIP_PLACEMENT,L.MEDIA_CONTROLLER,o.MEDIA_LANG]}enable(){this.addEventListener("click",ee(this,Vt)),this.addEventListener("keydown",ee(this,xa)),this.tabIndex=0}disable(){this.removeEventListener("click",ee(this,Vt)),this.removeEventListener("keydown",ee(this,xa)),this.removeEventListener("keyup",ee(this,Wt)),this.tabIndex=-1}attributeChangedCallback(e,i,a){var r,n,s,d,c;e===L.MEDIA_CONTROLLER?(i&&((n=(r=ee(this,Ne))==null?void 0:r.unassociateElement)==null||n.call(r,this),Da(this,Ne,null)),a&&this.isConnected&&(Da(this,Ne,(s=this.getRootNode())==null?void 0:s.getElementById(a)),(c=(d=ee(this,Ne))==null?void 0:d.associateElement)==null||c.call(d,this))):e==="disabled"&&a!==i?a==null?this.enable():this.disable():e===it.TOOLTIP_PLACEMENT&&this.tooltipEl&&a!==i?this.tooltipEl.placement=a:e===o.MEDIA_LANG&&(this.shadowRoot.querySelector('slot[name="tooltip-content"]').innerHTML=this.constructor.getTooltipContentHTML()),ee(this,at).call(this)}connectedCallback(){var e,i,a;let{style:r}=V(this.shadowRoot,":host");r.setProperty("display",`var(--media-control-display, var(--${this.localName}-display, inline-flex))`),this.hasAttribute("disabled")?this.disable():this.enable(),this.setAttribute("role","button");let n=this.getAttribute(L.MEDIA_CONTROLLER);n&&(Da(this,Ne,(e=this.getRootNode())==null?void 0:e.getElementById(n)),(a=(i=ee(this,Ne))==null?void 0:i.associateElement)==null||a.call(i,this)),l.customElements.whenDefined("media-tooltip").then(()=>vc(this,so,Ts).call(this))}disconnectedCallback(){var e,i;this.disable(),(i=(e=ee(this,Ne))==null?void 0:e.unassociateElement)==null||i.call(e,this),Da(this,Ne,null),this.removeEventListener("mouseenter",ee(this,at)),this.removeEventListener("focus",ee(this,at)),this.removeEventListener("click",ee(this,Vt))}get keysUsed(){return["Enter"," "]}get tooltipPlacement(){return D(this,it.TOOLTIP_PLACEMENT)}set tooltipPlacement(e){C(this,it.TOOLTIP_PLACEMENT,e)}get mediaController(){return D(this,L.MEDIA_CONTROLLER)}set mediaController(e){C(this,L.MEDIA_CONTROLLER,e)}get disabled(){return _(this,it.DISABLED)}set disabled(e){b(this,it.DISABLED,e)}get noTooltip(){return _(this,it.NO_TOOLTIP)}set noTooltip(e){b(this,it.NO_TOOLTIP,e)}handleClick(e){}};Ne=new WeakMap;Vt=new WeakMap;at=new WeakMap;Wt=new WeakMap;xa=new WeakMap;so=new WeakSet;Ts=function(){this.addEventListener("mouseenter",ee(this,at)),this.addEventListener("focus",ee(this,at)),this.addEventListener("click",ee(this,Vt));let t=this.tooltipPlacement;t&&this.tooltipEl&&(this.tooltipEl.placement=t)};H.shadowRootOptions={mode:"open"};H.getTemplateHTML=fc;H.getSlotTemplateHTML=gc;H.getTooltipContentHTML=_c;l.customElements.get("media-chrome-button")||l.customElements.define("media-chrome-button",H);Ss=H});function bc(t){return`
    <style>
      :host([${o.MEDIA_IS_AIRPLAYING}]) slot[name=icon] slot:not([name=exit]) {
        display: none !important;
      }

      
      :host(:not([${o.MEDIA_IS_AIRPLAYING}])) slot[name=icon] slot:not([name=enter]) {
        display: none !important;
      }

      :host([${o.MEDIA_IS_AIRPLAYING}]) slot[name=tooltip-enter],
      :host(:not([${o.MEDIA_IS_AIRPLAYING}])) slot[name=tooltip-exit] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="enter">${Is}</slot>
      <slot name="exit">${Is}</slot>
    </slot>
  `}function Ac(){return`
    <slot name="tooltip-enter">${h("start airplay")}</slot>
    <slot name="tooltip-exit">${h("stop airplay")}</slot>
  `}var Is,ys,Kt,Ms,ks=A(()=>{pe();R();x();Q();P();Is=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M22.13 3H3.87a.87.87 0 0 0-.87.87v13.26a.87.87 0 0 0 .87.87h3.4L9 16H5V5h16v11h-4l1.72 2h3.4a.87.87 0 0 0 .87-.87V3.87a.87.87 0 0 0-.86-.87Zm-8.75 11.44a.5.5 0 0 0-.76 0l-4.91 5.73a.5.5 0 0 0 .38.83h9.82a.501.501 0 0 0 .38-.83l-4.91-5.73Z"/>
</svg>
`;ys=t=>{let e=t.mediaIsAirplaying?h("stop airplay"):h("start airplay");t.setAttribute("aria-label",e)},Kt=class extends H{static get observedAttributes(){return[...super.observedAttributes,o.MEDIA_IS_AIRPLAYING,o.MEDIA_AIRPLAY_UNAVAILABLE]}connectedCallback(){super.connectedCallback(),ys(this)}attributeChangedCallback(e,i,a){super.attributeChangedCallback(e,i,a),e===o.MEDIA_IS_AIRPLAYING&&ys(this)}get mediaIsAirplaying(){return _(this,o.MEDIA_IS_AIRPLAYING)}set mediaIsAirplaying(e){b(this,o.MEDIA_IS_AIRPLAYING,e)}get mediaAirplayUnavailable(){return D(this,o.MEDIA_AIRPLAY_UNAVAILABLE)}set mediaAirplayUnavailable(e){C(this,o.MEDIA_AIRPLAY_UNAVAILABLE,e)}handleClick(){let e=new l.CustomEvent(m.MEDIA_AIRPLAY_REQUEST,{composed:!0,bubbles:!0});this.dispatchEvent(e)}};Kt.getSlotTemplateHTML=bc;Kt.getTooltipContentHTML=Ac;l.customElements.get("media-airplay-button")||l.customElements.define("media-airplay-button",Kt);Ms=Kt});function Ic(t){return`
    <style>
      :host([aria-checked="true"]) slot[name=off] {
        display: none !important;
      }

      
      :host(:not([aria-checked="true"])) slot[name=on] {
        display: none !important;
      }

      :host([aria-checked="true"]) slot[name=tooltip-enable],
      :host(:not([aria-checked="true"])) slot[name=tooltip-disable] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="on">${Tc}</slot>
      <slot name="off">${Sc}</slot>
    </slot>
  `}function yc(){return`
    <slot name="tooltip-enable">${h("Enable captions")}</slot>
    <slot name="tooltip-disable">${h("Disable captions")}</slot>
  `}var Tc,Sc,ws,Gt,Ls,Rs,Cs,Ds=A(()=>{pe();R();x();Pt();Q();Tc=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M22.83 5.68a2.58 2.58 0 0 0-2.3-2.5c-3.62-.24-11.44-.24-15.06 0a2.58 2.58 0 0 0-2.3 2.5c-.23 4.21-.23 8.43 0 12.64a2.58 2.58 0 0 0 2.3 2.5c3.62.24 11.44.24 15.06 0a2.58 2.58 0 0 0 2.3-2.5c.23-4.21.23-8.43 0-12.64Zm-11.39 9.45a3.07 3.07 0 0 1-1.91.57 3.06 3.06 0 0 1-2.34-1 3.75 3.75 0 0 1-.92-2.67 3.92 3.92 0 0 1 .92-2.77 3.18 3.18 0 0 1 2.43-1 2.94 2.94 0 0 1 2.13.78c.364.359.62.813.74 1.31l-1.43.35a1.49 1.49 0 0 0-1.51-1.17 1.61 1.61 0 0 0-1.29.58 2.79 2.79 0 0 0-.5 1.89 3 3 0 0 0 .49 1.93 1.61 1.61 0 0 0 1.27.58 1.48 1.48 0 0 0 1-.37 2.1 2.1 0 0 0 .59-1.14l1.4.44a3.23 3.23 0 0 1-1.07 1.69Zm7.22 0a3.07 3.07 0 0 1-1.91.57 3.06 3.06 0 0 1-2.34-1 3.75 3.75 0 0 1-.92-2.67 3.88 3.88 0 0 1 .93-2.77 3.14 3.14 0 0 1 2.42-1 3 3 0 0 1 2.16.82 2.8 2.8 0 0 1 .73 1.31l-1.43.35a1.49 1.49 0 0 0-1.51-1.21 1.61 1.61 0 0 0-1.29.58A2.79 2.79 0 0 0 15 12a3 3 0 0 0 .49 1.93 1.61 1.61 0 0 0 1.27.58 1.44 1.44 0 0 0 1-.37 2.1 2.1 0 0 0 .6-1.15l1.4.44a3.17 3.17 0 0 1-1.1 1.7Z"/>
</svg>`,Sc=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M17.73 14.09a1.4 1.4 0 0 1-1 .37 1.579 1.579 0 0 1-1.27-.58A3 3 0 0 1 15 12a2.8 2.8 0 0 1 .5-1.85 1.63 1.63 0 0 1 1.29-.57 1.47 1.47 0 0 1 1.51 1.2l1.43-.34A2.89 2.89 0 0 0 19 9.07a3 3 0 0 0-2.14-.78 3.14 3.14 0 0 0-2.42 1 3.91 3.91 0 0 0-.93 2.78 3.74 3.74 0 0 0 .92 2.66 3.07 3.07 0 0 0 2.34 1 3.07 3.07 0 0 0 1.91-.57 3.17 3.17 0 0 0 1.07-1.74l-1.4-.45c-.083.43-.3.822-.62 1.12Zm-7.22 0a1.43 1.43 0 0 1-1 .37 1.58 1.58 0 0 1-1.27-.58A3 3 0 0 1 7.76 12a2.8 2.8 0 0 1 .5-1.85 1.63 1.63 0 0 1 1.29-.57 1.47 1.47 0 0 1 1.51 1.2l1.43-.34a2.81 2.81 0 0 0-.74-1.32 2.94 2.94 0 0 0-2.13-.78 3.18 3.18 0 0 0-2.43 1 4 4 0 0 0-.92 2.78 3.74 3.74 0 0 0 .92 2.66 3.07 3.07 0 0 0 2.34 1 3.07 3.07 0 0 0 1.91-.57 3.23 3.23 0 0 0 1.07-1.74l-1.4-.45a2.06 2.06 0 0 1-.6 1.07Zm12.32-8.41a2.59 2.59 0 0 0-2.3-2.51C18.72 3.05 15.86 3 13 3c-2.86 0-5.72.05-7.53.17a2.59 2.59 0 0 0-2.3 2.51c-.23 4.207-.23 8.423 0 12.63a2.57 2.57 0 0 0 2.3 2.5c1.81.13 4.67.19 7.53.19 2.86 0 5.72-.06 7.53-.19a2.57 2.57 0 0 0 2.3-2.5c.23-4.207.23-8.423 0-12.63Zm-1.49 12.53a1.11 1.11 0 0 1-.91 1.11c-1.67.11-4.45.18-7.43.18-2.98 0-5.76-.07-7.43-.18a1.11 1.11 0 0 1-.91-1.11c-.21-4.14-.21-8.29 0-12.43a1.11 1.11 0 0 1 .91-1.11C7.24 4.56 10 4.49 13 4.49s5.76.07 7.43.18a1.11 1.11 0 0 1 .91 1.11c.21 4.14.21 8.29 0 12.43Z"/>
</svg>`;ws=t=>{t.setAttribute("aria-checked",Qn(t).toString())},Gt=class extends H{static get observedAttributes(){return[...super.observedAttributes,o.MEDIA_SUBTITLES_LIST,o.MEDIA_SUBTITLES_SHOWING]}connectedCallback(){super.connectedCallback(),this.setAttribute("role","button"),this.setAttribute("aria-label",h("closed captions")),ws(this)}attributeChangedCallback(e,i,a){super.attributeChangedCallback(e,i,a),e===o.MEDIA_SUBTITLES_SHOWING&&ws(this)}get mediaSubtitlesList(){return Ls(this,o.MEDIA_SUBTITLES_LIST)}set mediaSubtitlesList(e){Rs(this,o.MEDIA_SUBTITLES_LIST,e)}get mediaSubtitlesShowing(){return Ls(this,o.MEDIA_SUBTITLES_SHOWING)}set mediaSubtitlesShowing(e){Rs(this,o.MEDIA_SUBTITLES_SHOWING,e)}handleClick(){this.dispatchEvent(new l.CustomEvent(m.MEDIA_TOGGLE_SUBTITLES_REQUEST,{composed:!0,bubbles:!0}))}};Gt.getSlotTemplateHTML=Ic;Gt.getTooltipContentHTML=yc;Ls=(t,e)=>{let i=t.getAttribute(e);return i?Yr(i):[]},Rs=(t,e,i)=>{if(!i?.length){t.removeAttribute(e);return}let a=Li(i);t.getAttribute(e)!==a&&t.setAttribute(e,a)};l.customElements.get("media-captions-button")||l.customElements.define("media-captions-button",Gt);Cs=Gt});function wc(t){return`
    <style>
      :host([${o.MEDIA_IS_CASTING}]) slot[name=icon] slot:not([name=exit]) {
        display: none !important;
      }

      
      :host(:not([${o.MEDIA_IS_CASTING}])) slot[name=icon] slot:not([name=enter]) {
        display: none !important;
      }

      :host([${o.MEDIA_IS_CASTING}]) slot[name=tooltip-enter],
      :host(:not([${o.MEDIA_IS_CASTING}])) slot[name=tooltip-exit] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="enter">${Mc}</slot>
      <slot name="exit">${kc}</slot>
    </slot>
  `}function Lc(){return`
    <slot name="tooltip-enter">${h("Start casting")}</slot>
    <slot name="tooltip-exit">${h("Stop casting")}</slot>
  `}var Mc,kc,xs,qt,Os,Us=A(()=>{pe();R();x();Q();P();Mc='<svg aria-hidden="true" viewBox="0 0 24 24"><g><path class="cast_caf_icon_arch0" d="M1,18 L1,21 L4,21 C4,19.3 2.66,18 1,18 L1,18 Z"/><path class="cast_caf_icon_arch1" d="M1,14 L1,16 C3.76,16 6,18.2 6,21 L8,21 C8,17.13 4.87,14 1,14 L1,14 Z"/><path class="cast_caf_icon_arch2" d="M1,10 L1,12 C5.97,12 10,16.0 10,21 L12,21 C12,14.92 7.07,10 1,10 L1,10 Z"/><path class="cast_caf_icon_box" d="M21,3 L3,3 C1.9,3 1,3.9 1,5 L1,8 L3,8 L3,5 L21,5 L21,19 L14,19 L14,21 L21,21 C22.1,21 23,20.1 23,19 L23,5 C23,3.9 22.1,3 21,3 L21,3 Z"/></g></svg>',kc='<svg aria-hidden="true" viewBox="0 0 24 24"><g><path class="cast_caf_icon_arch0" d="M1,18 L1,21 L4,21 C4,19.3 2.66,18 1,18 L1,18 Z"/><path class="cast_caf_icon_arch1" d="M1,14 L1,16 C3.76,16 6,18.2 6,21 L8,21 C8,17.13 4.87,14 1,14 L1,14 Z"/><path class="cast_caf_icon_arch2" d="M1,10 L1,12 C5.97,12 10,16.0 10,21 L12,21 C12,14.92 7.07,10 1,10 L1,10 Z"/><path class="cast_caf_icon_box" d="M21,3 L3,3 C1.9,3 1,3.9 1,5 L1,8 L3,8 L3,5 L21,5 L21,19 L14,19 L14,21 L21,21 C22.1,21 23,20.1 23,19 L23,5 C23,3.9 22.1,3 21,3 L21,3 Z"/><path class="cast_caf_icon_boxfill" d="M5,7 L5,8.63 C8,8.6 13.37,14 13.37,17 L19,17 L19,7 Z"/></g></svg>';xs=t=>{let e=t.mediaIsCasting?h("stop casting"):h("start casting");t.setAttribute("aria-label",e)},qt=class extends H{static get observedAttributes(){return[...super.observedAttributes,o.MEDIA_IS_CASTING,o.MEDIA_CAST_UNAVAILABLE]}connectedCallback(){super.connectedCallback(),xs(this)}attributeChangedCallback(e,i,a){super.attributeChangedCallback(e,i,a),e===o.MEDIA_IS_CASTING&&xs(this)}get mediaIsCasting(){return _(this,o.MEDIA_IS_CASTING)}set mediaIsCasting(e){b(this,o.MEDIA_IS_CASTING,e)}get mediaCastUnavailable(){return D(this,o.MEDIA_CAST_UNAVAILABLE)}set mediaCastUnavailable(e){C(this,o.MEDIA_CAST_UNAVAILABLE,e)}handleClick(){let e=this.mediaIsCasting?m.MEDIA_EXIT_CAST_REQUEST:m.MEDIA_ENTER_CAST_REQUEST;this.dispatchEvent(new l.CustomEvent(e,{composed:!0,bubbles:!0}))}};qt.getSlotTemplateHTML=wc;qt.getTooltipContentHTML=Lc;l.customElements.get("media-cast-button")||l.customElements.define("media-cast-button",qt);Os=qt});function Rc(t){return`
    <style>
      :host {
        font: var(--media-font,
          var(--media-font-weight, normal)
          var(--media-font-size, 14px) /
          var(--media-text-content-height, var(--media-control-height, 24px))
          var(--media-font-family, helvetica neue, segoe ui, roboto, arial, sans-serif));
        color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
        display: var(--media-dialog-display, inline-flex);
        justify-content: center;
        align-items: center;
        
        transition-behavior: allow-discrete;
        visibility: hidden;
        opacity: 0;
        transform: translateY(2px) scale(.99);
        pointer-events: none;
      }

      :host([open]) {
        transition: display .2s, visibility 0s, opacity .2s ease-out, transform .15s ease-out;
        visibility: visible;
        opacity: 1;
        transform: translateY(0) scale(1);
        pointer-events: auto;
      }

      #content {
        display: flex;
        position: relative;
        box-sizing: border-box;
        width: min(320px, 100%);
        word-wrap: break-word;
        max-height: 100%;
        overflow: auto;
        text-align: center;
        line-height: 1.4;
      }
    </style>
    ${this.getSlotTemplateHTML(t)}
  `}function Cc(t){return`
    <slot id="content"></slot>
  `}var vo,ft,ze,fo,vt,Ua,Ni,gt,Oa,co,uo,Ps,mo,Ns,ho,Hs,po,Fs,Eo,Bs,Pi,we,$s,Pa=A(()=>{R();P();vo=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},ft=(t,e,i)=>(vo(t,e,"read from private field"),i?i.call(t):e.get(t)),ze=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},fo=(t,e,i,a)=>(vo(t,e,"write to private field"),a?a.call(t,i):e.set(t,i),i),vt=(t,e,i)=>(vo(t,e,"access private method"),i);Pi={OPEN:"open",ANCHOR:"anchor"},we=class extends l.HTMLElement{constructor(){super(),ze(this,Oa),ze(this,uo),ze(this,mo),ze(this,ho),ze(this,po),ze(this,Eo),ze(this,Ua,!1),ze(this,Ni,null),ze(this,gt,null)}static get observedAttributes(){return[Pi.OPEN,Pi.ANCHOR]}get open(){return _(this,Pi.OPEN)}set open(e){b(this,Pi.OPEN,e)}handleEvent(e){switch(e.type){case"invoke":vt(this,ho,Hs).call(this,e);break;case"focusout":vt(this,po,Fs).call(this,e);break;case"keydown":vt(this,Eo,Bs).call(this,e);break}}connectedCallback(){vt(this,Oa,co).call(this),this.role||(this.role="dialog"),this.addEventListener("invoke",this),this.addEventListener("focusout",this),this.addEventListener("keydown",this)}disconnectedCallback(){this.removeEventListener("invoke",this),this.removeEventListener("focusout",this),this.removeEventListener("keydown",this)}attributeChangedCallback(e,i,a){vt(this,Oa,co).call(this),e===Pi.OPEN&&a!==i&&(this.open?vt(this,uo,Ps).call(this):vt(this,mo,Ns).call(this))}focus(){fo(this,Ni,Fr());let e=!this.dispatchEvent(new Event("focus",{composed:!0,cancelable:!0})),i=!this.dispatchEvent(new Event("focusin",{composed:!0,bubbles:!0,cancelable:!0}));if(e||i)return;let a=this.querySelector('[autofocus], [tabindex]:not([tabindex="-1"]), [role="menu"]');a?.focus()}get keysUsed(){return["Escape","Tab"]}};Ua=new WeakMap;Ni=new WeakMap;gt=new WeakMap;Oa=new WeakSet;co=function(){if(!ft(this,Ua)&&(fo(this,Ua,!0),!this.shadowRoot)){this.attachShadow(this.constructor.shadowRootOptions);let t=Z(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(t),queueMicrotask(()=>{let{style:e}=V(this.shadowRoot,":host");e.setProperty("transition","display .15s, visibility .15s, opacity .15s ease-in, transform .15s ease-in")})}};uo=new WeakSet;Ps=function(){var t;(t=ft(this,gt))==null||t.setAttribute("aria-expanded","true"),this.dispatchEvent(new Event("open",{composed:!0,bubbles:!0})),this.addEventListener("transitionend",()=>this.focus(),{once:!0})};mo=new WeakSet;Ns=function(){var t;(t=ft(this,gt))==null||t.setAttribute("aria-expanded","false"),this.dispatchEvent(new Event("close",{composed:!0,bubbles:!0}))};ho=new WeakSet;Hs=function(t){fo(this,gt,t.relatedTarget),Oe(this,t.relatedTarget)||(this.open=!this.open)};po=new WeakSet;Fs=function(t){var e;Oe(this,t.relatedTarget)||((e=ft(this,Ni))==null||e.focus(),ft(this,gt)&&ft(this,gt)!==t.relatedTarget&&this.open&&(this.open=!1))};Eo=new WeakSet;Bs=function(t){var e,i,a,r,n;let{key:s,ctrlKey:d,altKey:c,metaKey:M}=t;d||c||M||this.keysUsed.includes(s)&&(t.preventDefault(),t.stopPropagation(),s==="Tab"?(t.shiftKey?(i=(e=this.previousElementSibling)==null?void 0:e.focus)==null||i.call(e):(r=(a=this.nextElementSibling)==null?void 0:a.focus)==null||r.call(a),this.blur()):s==="Escape"&&((n=ft(this,Ni))==null||n.focus(),this.open=!1))};we.shadowRootOptions={mode:"open"};we.getTemplateHTML=Rc;we.getSlotTemplateHTML=Cc;l.customElements.get("media-chrome-dialog")||l.customElements.define("media-chrome-dialog",we);$s=we});function Dc(t){return`
    <style>
      :host {
        --_focus-box-shadow: var(--media-focus-box-shadow, inset 0 0 0 2px rgb(27 127 204 / .9));
        --_media-range-padding: var(--media-range-padding, var(--media-control-padding, 10px));

        box-shadow: var(--_focus-visible-box-shadow, none);
        background: var(--media-control-background, var(--media-secondary-color, rgb(20 20 30 / .7)));
        height: calc(var(--media-control-height, 24px) + 2 * var(--_media-range-padding));
        display: inline-flex;
        align-items: center;
        
        vertical-align: middle;
        box-sizing: border-box;
        position: relative;
        width: 100px;
        transition: background .15s linear;
        cursor: var(--media-cursor, pointer);
        pointer-events: auto;
        touch-action: none; 
      }

      
      input[type=range]:focus {
        outline: 0;
      }
      input[type=range]:focus::-webkit-slider-runnable-track {
        outline: 0;
      }

      :host(:hover) {
        background: var(--media-control-hover-background, rgb(50 50 70 / .7));
      }

      #leftgap {
        padding-left: var(--media-range-padding-left, var(--_media-range-padding));
      }

      #rightgap {
        padding-right: var(--media-range-padding-right, var(--_media-range-padding));
      }

      #startpoint,
      #endpoint {
        position: absolute;
      }

      #endpoint {
        right: 0;
      }

      #container {
        
        width: var(--media-range-track-width, 100%);
        transform: translate(var(--media-range-track-translate-x, 0px), var(--media-range-track-translate-y, 0px));
        position: relative;
        height: 100%;
        display: flex;
        align-items: center;
        min-width: 40px;
      }

      #range {
        
        display: var(--media-time-range-hover-display, block);
        bottom: var(--media-time-range-hover-bottom, 0);
        height: var(--media-time-range-hover-height, max(100% , 25px));
        width: 100%;
        position: absolute;
        cursor: var(--media-cursor, pointer);

        -webkit-appearance: none; 
        -webkit-tap-highlight-color: transparent;
        background: transparent; 
        margin: 0;
        z-index: 1;
      }

      @media (hover: hover) {
        #range {
          bottom: var(--media-time-range-hover-bottom, 0);
          height: var(--media-time-range-hover-height, max(100%, 20px));
        }
      }

      
      
      #range::-webkit-slider-thumb {
        -webkit-appearance: none;
        background: transparent;
        width: .1px;
        height: .1px;
      }

      
      #range::-moz-range-thumb {
        background: transparent;
        border: transparent;
        width: .1px;
        height: .1px;
      }

      #appearance {
        height: var(--media-range-track-height, 4px);
        display: flex;
        flex-direction: column;
        justify-content: center;
        width: 100%;
        position: absolute;
        
        will-change: transform;
      }

      #track {
        background: var(--media-range-track-background, rgb(255 255 255 / .2));
        border-radius: var(--media-range-track-border-radius, 1px);
        border: var(--media-range-track-border, none);
        outline: var(--media-range-track-outline);
        outline-offset: var(--media-range-track-outline-offset);
        backdrop-filter: var(--media-range-track-backdrop-filter);
        -webkit-backdrop-filter: var(--media-range-track-backdrop-filter);
        box-shadow: var(--media-range-track-box-shadow, none);
        position: absolute;
        width: 100%;
        height: 100%;
        overflow: hidden;
      }

      #progress,
      #pointer {
        position: absolute;
        height: 100%;
        will-change: width;
      }

      #progress {
        background: var(--media-range-bar-color, var(--media-primary-color, rgb(238 238 238)));
        transition: var(--media-range-track-transition);
      }

      #pointer {
        background: var(--media-range-track-pointer-background);
        border-right: var(--media-range-track-pointer-border-right);
        transition: visibility .25s, opacity .25s;
        visibility: hidden;
        opacity: 0;
      }

      @media (hover: hover) {
        :host(:hover) #pointer {
          transition: visibility .5s, opacity .5s;
          visibility: visible;
          opacity: 1;
        }
      }

      #thumb,
      ::slotted([slot=thumb]) {
        width: var(--media-range-thumb-width, 10px);
        height: var(--media-range-thumb-height, 10px);
        transition: var(--media-range-thumb-transition);
        transform: var(--media-range-thumb-transform, none);
        opacity: var(--media-range-thumb-opacity, 1);
        translate: -50%;
        position: absolute;
        left: 0;
        cursor: var(--media-cursor, pointer);
      }

      #thumb {
        border-radius: var(--media-range-thumb-border-radius, 10px);
        background: var(--media-range-thumb-background, var(--media-primary-color, rgb(238 238 238)));
        box-shadow: var(--media-range-thumb-box-shadow, 1px 1px 1px transparent);
        border: var(--media-range-thumb-border, none);
      }

      :host([disabled]) #thumb {
        background-color: #777;
      }

      .segments #appearance {
        height: var(--media-range-segment-hover-height, 7px);
      }

      #track {
        clip-path: url(#segments-clipping);
      }

      #segments {
        --segments-gap: var(--media-range-segments-gap, 2px);
        position: absolute;
        width: 100%;
        height: 100%;
      }

      #segments-clipping {
        transform: translateX(calc(var(--segments-gap) / 2));
      }

      #segments-clipping:empty {
        display: none;
      }

      #segments-clipping rect {
        height: var(--media-range-track-height, 4px);
        y: calc((var(--media-range-segment-hover-height, 7px) - var(--media-range-track-height, 4px)) / 2);
        transition: var(--media-range-segment-transition, transform .1s ease-in-out);
        transform: var(--media-range-segment-transform, scaleY(1));
        transform-origin: center;
      }

      /* Visible label for accessibility - positioned off-screen but technically visible (Firefox requires visible labels) */
      #range-label {
        position: absolute;
        left: -10000px;
        background: var(--media-control-background, var(--media-secondary-color, rgb(20 20 30 / .7)));
        pointer-events: none;
      }
    </style>
    <div id="leftgap"></div>
    <div id="container">
      <div id="startpoint"></div>
      <div id="endpoint"></div>
      <div id="appearance">
        <div id="track" part="track">
          <div id="pointer"></div>
          <div id="progress" part="progress"></div>
        </div>
        <slot name="thumb">
          <div id="thumb" part="thumb"></div>
        </slot>
        <svg id="segments" aria-hidden="true"><clipPath id="segments-clipping"></clipPath></svg>
      </div>
        <input id="range" type="range" min="0" max="1" step="any" value="0">
        <label for="range" id="range-label"></label>

      ${this.getContainerTemplateHTML(t)}
    </div>
    <div id="rightgap"></div>
  `}function xc(t){return""}var Io,Y,se,rt,Le,He,qa,Na,Ha,Re,Ka,Fa,Ba,$a,yo,Ws,Wa,go,Va,_o,Ga,Mo,bo,Vs,Ao,Ks,To,Gs,So,qs,Ce,Qs,Qa=A(()=>{x();R();P();Hr();Io=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},Y=(t,e,i)=>(Io(t,e,"read from private field"),i?i.call(t):e.get(t)),se=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},rt=(t,e,i,a)=>(Io(t,e,"write to private field"),a?a.call(t,i):e.set(t,i),i),Le=(t,e,i)=>(Io(t,e,"access private method"),i);Ce=class extends l.HTMLElement{constructor(){if(super(),se(this,yo),se(this,Wa),se(this,Va),se(this,Ga),se(this,bo),se(this,Ao),se(this,To),se(this,So),se(this,He,void 0),se(this,qa,void 0),se(this,Na,void 0),se(this,Ha,void 0),se(this,Re,{}),se(this,Ka,[]),se(this,Fa,()=>{if(this.range.matches(":focus-visible")){let{style:e}=V(this.shadowRoot,":host");e.setProperty("--_focus-visible-box-shadow","var(--_focus-box-shadow)")}}),se(this,Ba,()=>{let{style:e}=V(this.shadowRoot,":host");e.removeProperty("--_focus-visible-box-shadow")}),se(this,$a,()=>{let e=this.shadowRoot.querySelector("#segments-clipping");e&&e.parentNode.append(e)}),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=Z(this.attributes),i=this.constructor.getTemplateHTML(e);this.shadowRoot.setHTMLUnsafe?this.shadowRoot.setHTMLUnsafe(i):this.shadowRoot.innerHTML=i}this.container=this.shadowRoot.querySelector("#container"),rt(this,Na,this.shadowRoot.querySelector("#startpoint")),rt(this,Ha,this.shadowRoot.querySelector("#endpoint")),this.range=this.shadowRoot.querySelector("#range"),this.appearance=this.shadowRoot.querySelector("#appearance")}static get observedAttributes(){return["disabled","aria-disabled",L.MEDIA_CONTROLLER]}attributeChangedCallback(e,i,a){var r,n,s,d,c;e===L.MEDIA_CONTROLLER?(i&&((n=(r=Y(this,He))==null?void 0:r.unassociateElement)==null||n.call(r,this),rt(this,He,null)),a&&this.isConnected&&(rt(this,He,(s=this.getRootNode())==null?void 0:s.getElementById(a)),(c=(d=Y(this,He))==null?void 0:d.associateElement)==null||c.call(d,this))):(e==="disabled"||e==="aria-disabled"&&i!==a)&&(a==null?(this.range.removeAttribute(e),Le(this,Wa,go).call(this)):(this.range.setAttribute(e,a),Le(this,Va,_o).call(this)))}connectedCallback(){var e,i,a;let{style:r}=V(this.shadowRoot,":host");r.setProperty("display",`var(--media-control-display, var(--${this.localName}-display, inline-flex))`),Y(this,Re).pointer=V(this.shadowRoot,"#pointer"),Y(this,Re).progress=V(this.shadowRoot,"#progress"),Y(this,Re).thumb=V(this.shadowRoot,'#thumb, ::slotted([slot="thumb"])'),Y(this,Re).activeSegment=V(this.shadowRoot,"#segments-clipping rect:nth-child(0)");let n=this.getAttribute(L.MEDIA_CONTROLLER);n&&(rt(this,He,(e=this.getRootNode())==null?void 0:e.getElementById(n)),(a=(i=Y(this,He))==null?void 0:i.associateElement)==null||a.call(i,this)),this.updateBar(),this.shadowRoot.addEventListener("focusin",Y(this,Fa)),this.shadowRoot.addEventListener("focusout",Y(this,Ba)),Le(this,Wa,go).call(this),da(this.container,Y(this,$a))}disconnectedCallback(){var e,i;Le(this,Va,_o).call(this),(i=(e=Y(this,He))==null?void 0:e.unassociateElement)==null||i.call(e,this),rt(this,He,null),this.shadowRoot.removeEventListener("focusin",Y(this,Fa)),this.shadowRoot.removeEventListener("focusout",Y(this,Ba)),ca(this.container,Y(this,$a))}updatePointerBar(e){var i;(i=Y(this,Re).pointer)==null||i.style.setProperty("width",`${this.getPointerRatio(e)*100}%`)}updateBar(){var e,i;let a=this.range.valueAsNumber*100;(e=Y(this,Re).progress)==null||e.style.setProperty("width",`${a}%`),(i=Y(this,Re).thumb)==null||i.style.setProperty("left",`${a}%`)}updateSegments(e){let i=this.shadowRoot.querySelector("#segments-clipping");if(i.textContent="",this.container.classList.toggle("segments",!!e?.length),!e?.length)return;let a=[...new Set([+this.range.min,...e.flatMap(n=>[n.start,n.end]),+this.range.max])];rt(this,Ka,[...a]);let r=a.pop();for(let[n,s]of a.entries()){let[d,c]=[n===0,n===a.length-1],M=d?"calc(var(--segments-gap) / -1)":`${s*100}%`,I=`calc(${((c?r:a[n+1])-s)*100}%${d||c?"":" - var(--segments-gap)"})`,E=j.createElementNS("http://www.w3.org/2000/svg","rect"),p=Br(this.shadowRoot,`#segments-clipping rect:nth-child(${n+1})`);p.style.setProperty("x",M),p.style.setProperty("width",I),i.append(E)}}getPointerRatio(e){return Hn(e.clientX,e.clientY,Y(this,Na).getBoundingClientRect(),Y(this,Ha).getBoundingClientRect())}get dragging(){return this.hasAttribute("dragging")}handleEvent(e){switch(e.type){case"pointermove":Le(this,So,qs).call(this,e);break;case"input":this.updateBar();break;case"pointerenter":Le(this,bo,Vs).call(this,e);break;case"pointerdown":Le(this,Ga,Mo).call(this,e);break;case"pointerup":Le(this,Ao,Ks).call(this);break;case"pointerleave":Le(this,To,Gs).call(this);break}}get keysUsed(){return["ArrowUp","ArrowRight","ArrowDown","ArrowLeft"]}};He=new WeakMap;qa=new WeakMap;Na=new WeakMap;Ha=new WeakMap;Re=new WeakMap;Ka=new WeakMap;Fa=new WeakMap;Ba=new WeakMap;$a=new WeakMap;yo=new WeakSet;Ws=function(t){let e=Y(this,Re).activeSegment;if(!e)return;let i=this.getPointerRatio(t),r=`#segments-clipping rect:nth-child(${Y(this,Ka).findIndex((n,s,d)=>{let c=d[s+1];return c!=null&&i>=n&&i<=c})+1})`;(e.selectorText!=r||!e.style.transform)&&(e.selectorText=r,e.style.setProperty("transform","var(--media-range-segment-hover-transform, scaleY(2))"))};Wa=new WeakSet;go=function(){this.hasAttribute("disabled")||!this.isConnected||(this.addEventListener("input",this),this.addEventListener("pointerdown",this),this.addEventListener("pointerenter",this))};Va=new WeakSet;_o=function(){var t,e;this.removeEventListener("input",this),this.removeEventListener("pointerdown",this),this.removeEventListener("pointerenter",this),this.removeEventListener("pointerleave",this),(t=l.window)==null||t.removeEventListener("pointerup",this),(e=l.window)==null||e.removeEventListener("pointermove",this)};Ga=new WeakSet;Mo=function(t){var e;rt(this,qa,t.composedPath().includes(this.range)),(e=l.window)==null||e.addEventListener("pointerup",this,{once:!0})};bo=new WeakSet;Vs=function(t){var e;t.pointerType!=="mouse"&&Le(this,Ga,Mo).call(this,t),this.addEventListener("pointerleave",this,{once:!0}),(e=l.window)==null||e.addEventListener("pointermove",this)};Ao=new WeakSet;Ks=function(){var t;(t=l.window)==null||t.removeEventListener("pointerup",this),this.toggleAttribute("dragging",!1),this.range.disabled=this.hasAttribute("disabled")};To=new WeakSet;Gs=function(){var t,e;this.removeEventListener("pointerleave",this),(t=l.window)==null||t.removeEventListener("pointermove",this),this.toggleAttribute("dragging",!1),this.range.disabled=this.hasAttribute("disabled"),(e=Y(this,Re).activeSegment)==null||e.style.removeProperty("transform")};So=new WeakSet;qs=function(t){t.pointerType==="pen"&&t.buttons===0||(this.toggleAttribute("dragging",t.buttons===1||t.pointerType!=="mouse"),this.updatePointerBar(t),Le(this,yo,Ws).call(this,t),this.dragging&&(t.pointerType!=="mouse"||!Y(this,qa))&&(this.range.disabled=!0,this.range.valueAsNumber=this.getPointerRatio(t),this.range.dispatchEvent(new Event("input",{bubbles:!0,composed:!0}))))};Ce.shadowRootOptions={mode:"open"};Ce.getTemplateHTML=Dc;Ce.getContainerTemplateHTML=xc;l.customElements.get("media-chrome-range")||l.customElements.define("media-chrome-range",Ce);Qs=Ce});function Uc(t){return`
    <style>
      :host {
        
        box-sizing: border-box;
        display: var(--media-control-display, var(--media-control-bar-display, inline-flex));
        color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
        --media-loading-indicator-icon-height: 44px;
      }

      ::slotted(media-time-range),
      ::slotted(media-volume-range) {
        min-height: 100%;
      }

      ::slotted(media-time-range),
      ::slotted(media-clip-selector) {
        flex-grow: 1;
      }

      ::slotted([role="menu"]) {
        position: absolute;
      }
    </style>

    <slot></slot>
  `}var Ys,Ya,Oc,za,Fe,Qt,zs,Zs=A(()=>{x();P();R();Ys=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},Ya=(t,e,i)=>(Ys(t,e,"read from private field"),i?i.call(t):e.get(t)),Oc=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},za=(t,e,i,a)=>(Ys(t,e,"write to private field"),a?a.call(t,i):e.set(t,i),i);Qt=class extends l.HTMLElement{constructor(){if(super(),Oc(this,Fe,void 0),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=Z(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}}static get observedAttributes(){return[L.MEDIA_CONTROLLER]}attributeChangedCallback(e,i,a){var r,n,s,d,c;e===L.MEDIA_CONTROLLER&&(i&&((n=(r=Ya(this,Fe))==null?void 0:r.unassociateElement)==null||n.call(r,this),za(this,Fe,null)),a&&this.isConnected&&(za(this,Fe,(s=this.getRootNode())==null?void 0:s.getElementById(a)),(c=(d=Ya(this,Fe))==null?void 0:d.associateElement)==null||c.call(d,this)))}connectedCallback(){var e,i,a;let r=this.getAttribute(L.MEDIA_CONTROLLER);r&&(za(this,Fe,(e=this.getRootNode())==null?void 0:e.getElementById(r)),(a=(i=Ya(this,Fe))==null?void 0:i.associateElement)==null||a.call(i,this))}disconnectedCallback(){var e,i;(i=(e=Ya(this,Fe))==null?void 0:e.unassociateElement)==null||i.call(e,this),za(this,Fe,null)}};Fe=new WeakMap;Qt.shadowRootOptions={mode:"open"};Qt.getTemplateHTML=Uc;l.customElements.get("media-control-bar")||l.customElements.define("media-control-bar",Qt);zs=Qt});function Nc(t,e={}){return`
    <style>
      :host {
        font: var(--media-font,
          var(--media-font-weight, normal)
          var(--media-font-size, 14px) /
          var(--media-text-content-height, var(--media-control-height, 24px))
          var(--media-font-family, helvetica neue, segoe ui, roboto, arial, sans-serif));
        color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
        background: var(--media-text-background, var(--media-control-background, var(--media-secondary-color, rgb(20 20 30 / .7))));
        padding: var(--media-control-padding, 10px);
        display: inline-flex;
        justify-content: center;
        align-items: center;
        vertical-align: middle;
        box-sizing: border-box;
        text-align: center;
        pointer-events: auto;
      }

      
      :host(:focus-visible) {
        box-shadow: var(--media-focus-box-shadow, inset 0 0 0 2px rgb(27 127 204 / .9));
        outline: 0;
      }

      
      :host(:where(:focus)) {
        box-shadow: none;
        outline: 0;
      }
    </style>

    ${this.getSlotTemplateHTML(t,e)}
  `}function Hc(t,e){return`
    <slot></slot>
  `}var Xs,Za,Pc,Xa,Be,ue,Js,Yt=A(()=>{x();P();R();Xs=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},Za=(t,e,i)=>(Xs(t,e,"read from private field"),i?i.call(t):e.get(t)),Pc=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},Xa=(t,e,i,a)=>(Xs(t,e,"write to private field"),a?a.call(t,i):e.set(t,i),i);ue=class extends l.HTMLElement{constructor(){if(super(),Pc(this,Be,void 0),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=Z(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}}static get observedAttributes(){return[L.MEDIA_CONTROLLER]}attributeChangedCallback(e,i,a){var r,n,s,d,c;e===L.MEDIA_CONTROLLER&&(i&&((n=(r=Za(this,Be))==null?void 0:r.unassociateElement)==null||n.call(r,this),Xa(this,Be,null)),a&&this.isConnected&&(Xa(this,Be,(s=this.getRootNode())==null?void 0:s.getElementById(a)),(c=(d=Za(this,Be))==null?void 0:d.associateElement)==null||c.call(d,this)))}connectedCallback(){var e,i,a;let{style:r}=V(this.shadowRoot,":host");r.setProperty("display",`var(--media-control-display, var(--${this.localName}-display, inline-flex))`);let n=this.getAttribute(L.MEDIA_CONTROLLER);n&&(Xa(this,Be,(e=this.getRootNode())==null?void 0:e.getElementById(n)),(a=(i=Za(this,Be))==null?void 0:i.associateElement)==null||a.call(i,this))}disconnectedCallback(){var e,i;(i=(e=Za(this,Be))==null?void 0:e.unassociateElement)==null||i.call(e,this),Xa(this,Be,null)}};Be=new WeakMap;ue.shadowRootOptions={mode:"open"};ue.getTemplateHTML=Nc;ue.getSlotTemplateHTML=Hc;l.customElements.get("media-text-display")||l.customElements.define("media-text-display",ue);Js=ue});function $c(t,e){return`
    <slot>${ge(e.mediaDuration)}</slot>
  `}var el,js,Fc,Bc,Hi,Fi,tl,il=A(()=>{Yt();R();Mt();x();P();el=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},js=(t,e,i)=>(el(t,e,"read from private field"),i?i.call(t):e.get(t)),Fc=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},Bc=(t,e,i,a)=>(el(t,e,"write to private field"),a?a.call(t,i):e.set(t,i),i);Fi=class extends ue{constructor(){var e;super(),Fc(this,Hi,void 0),Bc(this,Hi,this.shadowRoot.querySelector("slot")),js(this,Hi).textContent=ge((e=this.mediaDuration)!=null?e:0)}static get observedAttributes(){return[...super.observedAttributes,o.MEDIA_DURATION]}attributeChangedCallback(e,i,a){e===o.MEDIA_DURATION&&(js(this,Hi).textContent=ge(+a)),super.attributeChangedCallback(e,i,a)}get mediaDuration(){return N(this,o.MEDIA_DURATION)}set mediaDuration(e){$(this,o.MEDIA_DURATION,e)}};Hi=new WeakMap;Fi.getSlotTemplateHTML=$c;l.customElements.get("media-duration-display")||l.customElements.define("media-duration-display",Fi);tl=Fi});var Wc,Vc,Ja,al=A(()=>{Q();Wc={2:h("Network Error"),3:h("Decode Error"),4:h("Source Not Supported"),5:h("Encryption Error")},Vc={2:h("A network error caused the media download to fail."),3:h("A media error caused playback to be aborted. The media could be corrupt or your browser does not support this format."),4:h("An unsupported error occurred. The server or network failed, or your browser does not support this format."),5:h("The media is encrypted and there are no keys to decrypt it.")},Ja=t=>{var e,i;return t.code===1?null:{title:(e=Wc[t.code])!=null?e:`Error ${t.code}`,message:(i=Vc[t.code])!=null?i:t.message}}});function Qc(t){return`
    <style>
      :host {
        background: rgb(20 20 30 / .8);
      }

      #content {
        display: block;
        padding: 1.2em 1.5em;
      }

      h3,
      p {
        margin-block: 0 .3em;
      }
    </style>
    <slot name="error-${t.mediaerrorcode}" id="content">
      ${nl({code:+t.mediaerrorcode,message:t.mediaerrormessage})}
    </slot>
  `}function Yc(t){return t.code&&Ja(t)!==null}function nl(t){var e;let{title:i,message:a}=(e=Ja(t))!=null?e:{},r="";return i&&(r+=`<slot name="error-${t.code}-title"><h3>${i}</h3></slot>`),a&&(r+=`<slot name="error-${t.code}-message"><p>${a}</p></slot>`),r}var ol,Kc,Gc,qc,ja,rl,zt,sl,ll=A(()=>{R();x();al();Pa();P();ol=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},Kc=(t,e,i)=>(ol(t,e,"read from private field"),i?i.call(t):e.get(t)),Gc=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},qc=(t,e,i,a)=>(ol(t,e,"write to private field"),a?a.call(t,i):e.set(t,i),i);rl=[o.MEDIA_ERROR_CODE,o.MEDIA_ERROR_MESSAGE],zt=class extends we{constructor(){super(...arguments),Gc(this,ja,null)}static get observedAttributes(){return[...super.observedAttributes,...rl]}formatErrorMessage(e){return this.constructor.formatErrorMessage(e)}attributeChangedCallback(e,i,a){var r;if(super.attributeChangedCallback(e,i,a),!rl.includes(e))return;let n=(r=this.mediaError)!=null?r:{code:this.mediaErrorCode,message:this.mediaErrorMessage};if(this.open=Yc(n),this.open&&(this.shadowRoot.querySelector("slot").name=`error-${this.mediaErrorCode}`,this.shadowRoot.querySelector("#content").innerHTML=this.formatErrorMessage(n),!this.hasAttribute("aria-label"))){let{title:s}=Ja(n);s&&this.setAttribute("aria-label",s)}}get mediaError(){return Kc(this,ja)}set mediaError(e){qc(this,ja,e)}get mediaErrorCode(){return N(this,"mediaerrorcode")}set mediaErrorCode(e){$(this,"mediaerrorcode",e)}get mediaErrorMessage(){return D(this,"mediaerrormessage")}set mediaErrorMessage(e){C(this,"mediaerrormessage",e)}};ja=new WeakMap;zt.getSlotTemplateHTML=Qc;zt.formatErrorMessage=nl;l.customElements.get("media-error-dialog")||l.customElements.define("media-error-dialog",zt);sl=zt});function Zc(t){return`
    <style>
      :host {
        position: fixed;
        top: 0;
        left: 0;
        z-index: 9999;
        background: rgb(20 20 30 / .8);
        backdrop-filter: blur(10px);
      }

      #content {
        display: block;
        width: clamp(400px, 40vw, 700px);
        max-width: 90vw;
        text-align: left;
      }

      h2 {
        margin: 0 0 1.5rem 0;
        font-size: 1.5rem;
        font-weight: 500;
        text-align: center;
      }

      .shortcuts-table {
        width: 100%;
        border-collapse: collapse;
      }

      .shortcuts-table tr {
        border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      }

      .shortcuts-table tr:last-child {
        border-bottom: none;
      }

      .shortcuts-table td {
        padding: 0.75rem 0.5rem;
      }

      .shortcuts-table td:first-child {
        text-align: right;
        padding-right: 1rem;
        width: 40%;
        min-width: 120px;
      }

      .shortcuts-table td:last-child {
        padding-left: 1rem;
      }

      .key {
        display: inline-block;
        background: rgba(255, 255, 255, 0.15);
        border: 1px solid rgba(255, 255, 255, 0.2);
        border-radius: 4px;
        padding: 0.25rem 0.5rem;
        font-family: 'Courier New', monospace;
        font-size: 0.9rem;
        font-weight: 500;
        min-width: 1.5rem;
        text-align: center;
        margin: 0 0.2rem;
      }

      .description {
        color: rgba(255, 255, 255, 0.9);
        font-size: 0.95rem;
      }

      .key-combo {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: 0.3rem;
      }

      .key-separator {
        color: rgba(255, 255, 255, 0.5);
        font-size: 0.9rem;
      }
    </style>
    <slot id="content">
      ${Xc()}
    </slot>
  `}function Xc(){return`
    <h2>Keyboard Shortcuts</h2>
    <table class="shortcuts-table">${[{keys:["Space","k"],description:"Toggle Playback"},{keys:["m"],description:"Toggle mute"},{keys:["f"],description:"Toggle fullscreen"},{keys:["c"],description:"Toggle captions or subtitles, if available"},{keys:["p"],description:"Toggle Picture in Picture"},{keys:["\u2190","j"],description:"Seek back 10s"},{keys:["\u2192","l"],description:"Seek forward 10s"},{keys:["\u2191"],description:"Turn volume up"},{keys:["\u2193"],description:"Turn volume down"},{keys:["< (SHIFT+,)"],description:"Decrease playback rate"},{keys:["> (SHIFT+.)"],description:"Increase playback rate"}].map(({keys:i,description:a})=>`
      <tr>
        <td>
          <div class="key-combo">${i.map((n,s)=>s>0?`<span class="key-separator">or</span><span class="key">${n}</span>`:`<span class="key">${n}</span>`).join("")}</div>
        </td>
        <td class="description">${a}</td>
      </tr>
    `).join("")}</table>
  `}var zc,ot,dl,Zt,Xt,Bi,cl,ul=A(()=>{R();Pa();zc=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},ot=(t,e,i)=>(zc(t,e,"read from private field"),i?i.call(t):e.get(t)),dl=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)};Bi=class extends we{constructor(){super(...arguments),dl(this,Zt,e=>{var i;if(!this.open)return;let a=(i=this.shadowRoot)==null?void 0:i.querySelector("#content");if(!a)return;let r=e.composedPath(),n=r[0]===this||r.includes(this),s=r.includes(a);n&&!s&&(this.open=!1)}),dl(this,Xt,e=>{if(!this.open)return;let i=e.shiftKey&&(e.key==="/"||e.key==="?");(e.key==="Escape"||i)&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&(this.open=!1,e.preventDefault(),e.stopPropagation())})}connectedCallback(){super.connectedCallback(),this.open&&(this.addEventListener("click",ot(this,Zt)),document.addEventListener("keydown",ot(this,Xt)))}disconnectedCallback(){this.removeEventListener("click",ot(this,Zt)),document.removeEventListener("keydown",ot(this,Xt))}attributeChangedCallback(e,i,a){super.attributeChangedCallback(e,i,a),e==="open"&&(this.open?(this.addEventListener("click",ot(this,Zt)),document.addEventListener("keydown",ot(this,Xt))):(this.removeEventListener("click",ot(this,Zt)),document.removeEventListener("keydown",ot(this,Xt))))}};Zt=new WeakMap;Xt=new WeakMap;Bi.getSlotTemplateHTML=Zc;l.customElements.get("media-keyboard-shortcuts-dialog")||l.customElements.define("media-keyboard-shortcuts-dialog",Bi);cl=Bi});function au(t){return`
    <style>
      :host([${o.MEDIA_IS_FULLSCREEN}]) slot[name=icon] slot:not([name=exit]) {
        display: none !important;
      }

      
      :host(:not([${o.MEDIA_IS_FULLSCREEN}])) slot[name=icon] slot:not([name=enter]) {
        display: none !important;
      }

      :host([${o.MEDIA_IS_FULLSCREEN}]) slot[name=tooltip-enter],
      :host(:not([${o.MEDIA_IS_FULLSCREEN}])) slot[name=tooltip-exit] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="enter">${tu}</slot>
      <slot name="exit">${iu}</slot>
    </slot>
  `}function ru(){return`
    <slot name="tooltip-enter">${h("Enter fullscreen mode")}</slot>
    <slot name="tooltip-exit">${h("Exit fullscreen mode")}</slot>
  `}var hl,Jc,jc,eu,er,tu,iu,ml,Jt,pl,El=A(()=>{pe();R();x();Q();P();hl=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},Jc=(t,e,i)=>(hl(t,e,"read from private field"),i?i.call(t):e.get(t)),jc=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},eu=(t,e,i,a)=>(hl(t,e,"write to private field"),a?a.call(t,i):e.set(t,i),i),tu=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M16 3v2.5h3.5V9H22V3h-6ZM4 9h2.5V5.5H10V3H4v6Zm15.5 9.5H16V21h6v-6h-2.5v3.5ZM6.5 15H4v6h6v-2.5H6.5V15Z"/>
</svg>`,iu=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M18.5 6.5V3H16v6h6V6.5h-3.5ZM16 21h2.5v-3.5H22V15h-6v6ZM4 17.5h3.5V21H10v-6H4v2.5Zm3.5-11H4V9h6V3H7.5v3.5Z"/>
</svg>`;ml=t=>{let e=t.mediaIsFullscreen?h("exit fullscreen mode"):h("enter fullscreen mode");t.setAttribute("aria-label",e)},Jt=class extends H{constructor(){super(...arguments),jc(this,er,null)}static get observedAttributes(){return[...super.observedAttributes,o.MEDIA_IS_FULLSCREEN,o.MEDIA_FULLSCREEN_UNAVAILABLE]}connectedCallback(){super.connectedCallback(),ml(this)}attributeChangedCallback(e,i,a){super.attributeChangedCallback(e,i,a),e===o.MEDIA_IS_FULLSCREEN&&ml(this)}get mediaFullscreenUnavailable(){return D(this,o.MEDIA_FULLSCREEN_UNAVAILABLE)}set mediaFullscreenUnavailable(e){C(this,o.MEDIA_FULLSCREEN_UNAVAILABLE,e)}get mediaIsFullscreen(){return _(this,o.MEDIA_IS_FULLSCREEN)}set mediaIsFullscreen(e){b(this,o.MEDIA_IS_FULLSCREEN,e)}handleClick(e){eu(this,er,e);let i=Jc(this,er)instanceof PointerEvent,a=this.mediaIsFullscreen?new l.CustomEvent(m.MEDIA_EXIT_FULLSCREEN_REQUEST,{composed:!0,bubbles:!0}):new l.CustomEvent(m.MEDIA_ENTER_FULLSCREEN_REQUEST,{composed:!0,bubbles:!0,detail:i});this.dispatchEvent(a)}};er=new WeakMap;Jt.getSlotTemplateHTML=au;Jt.getTooltipContentHTML=ru;l.customElements.get("media-fullscreen-button")||l.customElements.define("media-fullscreen-button",Jt);pl=Jt});function lu(t){return`
    <style>
      :host { --media-tooltip-display: none; }
      
      slot[name=indicator] > *,
      :host ::slotted([slot=indicator]) {
        
        min-width: auto;
        fill: var(--media-live-button-icon-color, rgb(140, 140, 140));
        color: var(--media-live-button-icon-color, rgb(140, 140, 140));
      }

      :host([${tr}]:not([${$i}])) slot[name=indicator] > *,
      :host([${tr}]:not([${$i}])) ::slotted([slot=indicator]) {
        fill: var(--media-live-button-indicator-color, rgb(255, 0, 0));
        color: var(--media-live-button-indicator-color, rgb(255, 0, 0));
      }

      :host([${tr}]:not([${$i}])) {
        cursor: var(--media-cursor, not-allowed);
      }

      slot[name=text]{
        text-transform: uppercase;
      }

    </style>

    <slot name="indicator">${su}</slot>
    
    <slot name="spacer">&nbsp;</slot><slot name="text">${h("live")}</slot>
  `}var tr,$i,ou,nu,su,vl,Wi,fl,gl=A(()=>{pe();R();x();P();Q();({MEDIA_TIME_IS_LIVE:tr,MEDIA_PAUSED:$i}=o),{MEDIA_SEEK_TO_LIVE_REQUEST:ou,MEDIA_PLAY_REQUEST:nu}=m,su='<svg viewBox="0 0 6 12" aria-hidden="true"><circle cx="3" cy="6" r="2"></circle></svg>';vl=t=>{var e;let i=t.mediaPaused||!t.mediaTimeIsLive,a=i?h("seek to live"):h("playing live");t.setAttribute("aria-label",a);let r=(e=t.shadowRoot)==null?void 0:e.querySelector('slot[name="text"]');r&&(r.textContent=h("live")),i?t.removeAttribute("aria-disabled"):t.setAttribute("aria-disabled","true")},Wi=class extends H{static get observedAttributes(){return[...super.observedAttributes,tr,$i]}connectedCallback(){super.connectedCallback(),vl(this)}attributeChangedCallback(e,i,a){super.attributeChangedCallback(e,i,a),vl(this)}get mediaPaused(){return _(this,o.MEDIA_PAUSED)}set mediaPaused(e){b(this,o.MEDIA_PAUSED,e)}get mediaTimeIsLive(){return _(this,o.MEDIA_TIME_IS_LIVE)}set mediaTimeIsLive(e){b(this,o.MEDIA_TIME_IS_LIVE,e)}handleClick(){!this.mediaPaused&&this.mediaTimeIsLive||(this.dispatchEvent(new l.CustomEvent(ou,{composed:!0,bubbles:!0})),this.hasAttribute($i)&&this.dispatchEvent(new l.CustomEvent(nu,{composed:!0,bubbles:!0})))}};Wi.getSlotTemplateHTML=lu;l.customElements.get("media-live-button")||l.customElements.define("media-live-button",Wi);fl=Wi});function cu(t){return`
    <style>
      :host {
        display: var(--media-control-display, var(--media-loading-indicator-display, inline-block));
        vertical-align: middle;
        box-sizing: border-box;
        --_loading-indicator-delay: var(--media-loading-indicator-transition-delay, ${Al}ms);
      }

      #status {
        color: rgba(0,0,0,0);
        width: 0px;
        height: 0px;
      }

      :host slot[name=icon] > *,
      :host ::slotted([slot=icon]) {
        opacity: var(--media-loading-indicator-opacity, 0);
        transition: opacity 0.15s;
      }

      :host([${o.MEDIA_LOADING}]:not([${o.MEDIA_PAUSED}])) slot[name=icon] > *,
      :host([${o.MEDIA_LOADING}]:not([${o.MEDIA_PAUSED}])) ::slotted([slot=icon]) {
        opacity: var(--media-loading-indicator-opacity, 1);
        transition: opacity 0.15s var(--_loading-indicator-delay);
      }

      :host #status {
        visibility: var(--media-loading-indicator-opacity, hidden);
        transition: visibility 0.15s;
      }

      :host([${o.MEDIA_LOADING}]:not([${o.MEDIA_PAUSED}])) #status {
        visibility: var(--media-loading-indicator-opacity, visible);
        transition: visibility 0.15s var(--_loading-indicator-delay);
      }

      svg, img, ::slotted(svg), ::slotted(img) {
        width: var(--media-loading-indicator-icon-width);
        height: var(--media-loading-indicator-icon-height, 100px);
        fill: var(--media-icon-color, var(--media-primary-color, rgb(238 238 238)));
        vertical-align: middle;
      }
    </style>

    <slot name="icon">${du}</slot>
    <div id="status" role="status" aria-live="polite">${h("media loading")}</div>
  `}var bl,Vi,_l,Ki,$e,ar,ir,Al,du,jt,Tl,Sl=A(()=>{x();R();P();Q();bl=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},Vi=(t,e,i)=>(bl(t,e,"read from private field"),i?i.call(t):e.get(t)),_l=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},Ki=(t,e,i,a)=>(bl(t,e,"write to private field"),a?a.call(t,i):e.set(t,i),i),ir={LOADING_DELAY:"loadingdelay",NO_AUTOHIDE:"noautohide"},Al=500,du=`
<svg aria-hidden="true" viewBox="0 0 100 100">
  <path d="M73,50c0-12.7-10.3-23-23-23S27,37.3,27,50 M30.9,50c0-10.5,8.5-19.1,19.1-19.1S69.1,39.5,69.1,50">
    <animateTransform
       attributeName="transform"
       attributeType="XML"
       type="rotate"
       dur="1s"
       from="0 50 50"
       to="360 50 50"
       repeatCount="indefinite" />
  </path>
</svg>
`;jt=class extends l.HTMLElement{constructor(){if(super(),_l(this,$e,void 0),_l(this,ar,Al),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=Z(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}}static get observedAttributes(){return[L.MEDIA_CONTROLLER,o.MEDIA_PAUSED,o.MEDIA_LOADING,ir.LOADING_DELAY]}attributeChangedCallback(e,i,a){var r,n,s,d,c;e===ir.LOADING_DELAY&&i!==a?this.loadingDelay=Number(a):e===L.MEDIA_CONTROLLER&&(i&&((n=(r=Vi(this,$e))==null?void 0:r.unassociateElement)==null||n.call(r,this),Ki(this,$e,null)),a&&this.isConnected&&(Ki(this,$e,(s=this.getRootNode())==null?void 0:s.getElementById(a)),(c=(d=Vi(this,$e))==null?void 0:d.associateElement)==null||c.call(d,this)))}connectedCallback(){var e,i,a;let r=this.getAttribute(L.MEDIA_CONTROLLER);r&&(Ki(this,$e,(e=this.getRootNode())==null?void 0:e.getElementById(r)),(a=(i=Vi(this,$e))==null?void 0:i.associateElement)==null||a.call(i,this))}disconnectedCallback(){var e,i;(i=(e=Vi(this,$e))==null?void 0:e.unassociateElement)==null||i.call(e,this),Ki(this,$e,null)}get loadingDelay(){return Vi(this,ar)}set loadingDelay(e){Ki(this,ar,e);let{style:i}=V(this.shadowRoot,":host");i.setProperty("--_loading-indicator-delay",`var(--media-loading-indicator-transition-delay, ${e}ms)`)}get mediaPaused(){return _(this,o.MEDIA_PAUSED)}set mediaPaused(e){b(this,o.MEDIA_PAUSED,e)}get mediaLoading(){return _(this,o.MEDIA_LOADING)}set mediaLoading(e){b(this,o.MEDIA_LOADING,e)}get mediaController(){return D(this,L.MEDIA_CONTROLLER)}set mediaController(e){C(this,L.MEDIA_CONTROLLER,e)}get noAutohide(){return _(this,ir.NO_AUTOHIDE)}set noAutohide(e){b(this,ir.NO_AUTOHIDE,e)}};$e=new WeakMap;ar=new WeakMap;jt.shadowRootOptions={mode:"open"};jt.getTemplateHTML=cu;l.customElements.get("media-loading-indicator")||l.customElements.define("media-loading-indicator",jt);Tl=jt});function hu(t){return`
    <style>
      :host(:not([${o.MEDIA_VOLUME_LEVEL}])) slot[name=icon] slot:not([name=high]),
      :host([${o.MEDIA_VOLUME_LEVEL}=high]) slot[name=icon] slot:not([name=high]) {
        display: none !important;
      }

      :host([${o.MEDIA_VOLUME_LEVEL}=off]) slot[name=icon] slot:not([name=off]) {
        display: none !important;
      }

      :host([${o.MEDIA_VOLUME_LEVEL}=low]) slot[name=icon] slot:not([name=low]) {
        display: none !important;
      }

      :host([${o.MEDIA_VOLUME_LEVEL}=medium]) slot[name=icon] slot:not([name=medium]) {
        display: none !important;
      }

      :host(:not([${o.MEDIA_VOLUME_LEVEL}=off])) slot[name=tooltip-unmute],
      :host([${o.MEDIA_VOLUME_LEVEL}=off]) slot[name=tooltip-mute] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="off">${uu}</slot>
      <slot name="low">${Il}</slot>
      <slot name="medium">${Il}</slot>
      <slot name="high">${mu}</slot>
    </slot>
  `}function pu(){return`
    <slot name="tooltip-mute">${h("Mute")}</slot>
    <slot name="tooltip-unmute">${h("Unmute")}</slot>
  `}var uu,Il,mu,yl,ei,Ml,kl=A(()=>{pe();R();x();Q();P();uu=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M16.5 12A4.5 4.5 0 0 0 14 8v2.18l2.45 2.45a4.22 4.22 0 0 0 .05-.63Zm2.5 0a6.84 6.84 0 0 1-.54 2.64L20 16.15A8.8 8.8 0 0 0 21 12a9 9 0 0 0-7-8.77v2.06A7 7 0 0 1 19 12ZM4.27 3 3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25A6.92 6.92 0 0 1 14 18.7v2.06A9 9 0 0 0 17.69 19l2 2.05L21 19.73l-9-9L4.27 3ZM12 4 9.91 6.09 12 8.18V4Z"/>
</svg>`,Il=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M3 9v6h4l5 5V4L7 9H3Zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.47 4.47 0 0 0 2.5-4Z"/>
</svg>`,mu=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M3 9v6h4l5 5V4L7 9H3Zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.47 4.47 0 0 0 2.5-4ZM14 3.23v2.06a7 7 0 0 1 0 13.42v2.06a9 9 0 0 0 0-17.54Z"/>
</svg>`;yl=t=>{let i=t.mediaVolumeLevel==="off"?h("unmute"):h("mute");t.setAttribute("aria-label",i)},ei=class extends H{static get observedAttributes(){return[...super.observedAttributes,o.MEDIA_VOLUME_LEVEL]}connectedCallback(){super.connectedCallback(),yl(this)}attributeChangedCallback(e,i,a){super.attributeChangedCallback(e,i,a),e===o.MEDIA_VOLUME_LEVEL&&yl(this)}get mediaVolumeLevel(){return D(this,o.MEDIA_VOLUME_LEVEL)}set mediaVolumeLevel(e){C(this,o.MEDIA_VOLUME_LEVEL,e)}handleClick(){let e=this.mediaVolumeLevel==="off"?m.MEDIA_UNMUTE_REQUEST:m.MEDIA_MUTE_REQUEST;this.dispatchEvent(new l.CustomEvent(e,{composed:!0,bubbles:!0}))}};ei.getSlotTemplateHTML=hu;ei.getTooltipContentHTML=pu;l.customElements.get("media-mute-button")||l.customElements.define("media-mute-button",ei);Ml=ei});function Eu(t){return`
    <style>
      :host([${o.MEDIA_IS_PIP}]) slot[name=icon] slot:not([name=exit]) {
        display: none !important;
      }

      :host(:not([${o.MEDIA_IS_PIP}])) slot[name=icon] slot:not([name=enter]) {
        display: none !important;
      }

      :host([${o.MEDIA_IS_PIP}]) slot[name=tooltip-enter],
      :host(:not([${o.MEDIA_IS_PIP}])) slot[name=tooltip-exit] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="enter">${wl}</slot>
      <slot name="exit">${wl}</slot>
    </slot>
  `}function vu(){return`
    <slot name="tooltip-enter">${h("Enter picture in picture mode")}</slot>
    <slot name="tooltip-exit">${h("Exit picture in picture mode")}</slot>
  `}var wl,Ll,ti,Rl,Cl=A(()=>{pe();R();x();Q();P();wl=`<svg aria-hidden="true" viewBox="0 0 28 24">
  <path d="M24 3H4a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h20a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1Zm-1 16H5V5h18v14Zm-3-8h-7v5h7v-5Z"/>
</svg>`;Ll=t=>{let e=t.mediaIsPip?h("exit picture in picture mode"):h("enter picture in picture mode");t.setAttribute("aria-label",e)},ti=class extends H{static get observedAttributes(){return[...super.observedAttributes,o.MEDIA_IS_PIP,o.MEDIA_PIP_UNAVAILABLE]}connectedCallback(){super.connectedCallback(),Ll(this)}attributeChangedCallback(e,i,a){super.attributeChangedCallback(e,i,a),e===o.MEDIA_IS_PIP&&Ll(this)}get mediaPipUnavailable(){return D(this,o.MEDIA_PIP_UNAVAILABLE)}set mediaPipUnavailable(e){C(this,o.MEDIA_PIP_UNAVAILABLE,e)}get mediaIsPip(){return _(this,o.MEDIA_IS_PIP)}set mediaIsPip(e){b(this,o.MEDIA_IS_PIP,e)}handleClick(){let e=this.mediaIsPip?m.MEDIA_EXIT_PIP_REQUEST:m.MEDIA_ENTER_PIP_REQUEST;this.dispatchEvent(new l.CustomEvent(e,{composed:!0,bubbles:!0}))}};ti.getSlotTemplateHTML=Eu;ti.getTooltipContentHTML=vu;l.customElements.get("media-pip-button")||l.customElements.define("media-pip-button",ti);Rl=ti});function wo(t){return Math.round(t*100)/100}function bu(t){return`
    <style>
      :host {
        min-width: 5ch;
        padding: var(--media-button-padding, var(--media-control-padding, 10px 5px));
      }
    </style>
    <slot name="icon">${t.mediaplaybackrate?wo(+t.mediaplaybackrate):Gi}x</slot>
  `}function Au(){return h("Playback rate")}var fu,ii,gu,nt,ko,_u,Gi,ai,Dl,xl=A(()=>{pe();R();x();Qr();P();Q();fu=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},ii=(t,e,i)=>(fu(t,e,"read from private field"),i?i.call(t):e.get(t)),gu=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},ko={RATES:"rates"},_u=[1,1.2,1.5,1.7,2],Gi=1;ai=class extends H{constructor(){var e;super(),gu(this,nt,new Ut(this,ko.RATES,{defaultValue:_u})),this.container=this.shadowRoot.querySelector('slot[name="icon"]'),this.container.innerHTML=`${wo((e=this.mediaPlaybackRate)!=null?e:Gi)}x`}static get observedAttributes(){return[...super.observedAttributes,o.MEDIA_PLAYBACK_RATE,ko.RATES]}attributeChangedCallback(e,i,a){if(super.attributeChangedCallback(e,i,a),e===ko.RATES&&(ii(this,nt).value=a),e===o.MEDIA_PLAYBACK_RATE){let r=a?+a:Number.NaN,n=wo(Number.isNaN(r)?Gi:r);this.container.innerHTML=`${n}x`,this.setAttribute("aria-label",h("Playback rate {playbackRate}",{playbackRate:n}))}}get rates(){return ii(this,nt)}set rates(e){e?Array.isArray(e)?ii(this,nt).value=e.join(" "):typeof e=="string"&&(ii(this,nt).value=e):ii(this,nt).value=""}get mediaPlaybackRate(){return N(this,o.MEDIA_PLAYBACK_RATE,Gi)}set mediaPlaybackRate(e){$(this,o.MEDIA_PLAYBACK_RATE,e)}handleClick(){var e,i;let a=Array.from(ii(this,nt).values(),s=>+s).sort((s,d)=>s-d),r=(i=(e=a.find(s=>s>this.mediaPlaybackRate))!=null?e:a[0])!=null?i:Gi,n=new l.CustomEvent(m.MEDIA_PLAYBACK_RATE_REQUEST,{composed:!0,bubbles:!0,detail:r});this.dispatchEvent(n)}};nt=new WeakMap;ai.getSlotTemplateHTML=bu;ai.getTooltipContentHTML=Au;l.customElements.get("media-playback-rate-button")||l.customElements.define("media-playback-rate-button",ai);Dl=ai});function Iu(t){return`
    <style>
      :host([${o.MEDIA_PAUSED}]) slot[name=pause],
      :host(:not([${o.MEDIA_PAUSED}])) slot[name=play] {
        display: none !important;
      }

      :host([${o.MEDIA_PAUSED}]) slot[name=tooltip-pause],
      :host(:not([${o.MEDIA_PAUSED}])) slot[name=tooltip-play] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="play">${Tu}</slot>
      <slot name="pause">${Su}</slot>
    </slot>
  `}function yu(){return`
    <slot name="tooltip-play">${h("Play")}</slot>
    <slot name="tooltip-pause">${h("Pause")}</slot>
  `}var Tu,Su,Ol,ri,Ul,Pl=A(()=>{pe();R();x();Q();P();Tu=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="m6 21 15-9L6 3v18Z"/>
</svg>`,Su=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M6 20h4V4H6v16Zm8-16v16h4V4h-4Z"/>
</svg>`;Ol=t=>{let e=t.mediaPaused?h("play"):h("pause");t.setAttribute("aria-label",e)},ri=class extends H{static get observedAttributes(){return[...super.observedAttributes,o.MEDIA_PAUSED,o.MEDIA_ENDED]}connectedCallback(){super.connectedCallback(),Ol(this)}attributeChangedCallback(e,i,a){super.attributeChangedCallback(e,i,a),(e===o.MEDIA_PAUSED||e===o.MEDIA_LANG)&&Ol(this)}get mediaPaused(){return _(this,o.MEDIA_PAUSED)}set mediaPaused(e){b(this,o.MEDIA_PAUSED,e)}handleClick(){let e=this.mediaPaused?m.MEDIA_PLAY_REQUEST:m.MEDIA_PAUSE_REQUEST;this.dispatchEvent(new l.CustomEvent(e,{composed:!0,bubbles:!0}))}};ri.getSlotTemplateHTML=Iu;ri.getTooltipContentHTML=yu;l.customElements.get("media-play-button")||l.customElements.define("media-play-button",ri);Ul=ri});function Mu(t){return`
    <style>
      :host {
        pointer-events: none;
        display: var(--media-poster-image-display, inline-block);
        box-sizing: border-box;
      }

      img {
        max-width: 100%;
        max-height: 100%;
        min-width: 100%;
        min-height: 100%;
        background-repeat: no-repeat;
        background-position: var(--media-poster-image-background-position, var(--media-object-position, center));
        background-size: var(--media-poster-image-background-size, var(--media-object-fit, contain));
        object-fit: var(--media-object-fit, contain);
        object-position: var(--media-object-position, center);
      }
    </style>

    <img part="poster img" aria-hidden="true" id="image"/>
  `}var We,ku,wu,oi,Nl,Hl=A(()=>{R();P();We={PLACEHOLDER_SRC:"placeholdersrc",SRC:"src"};ku=t=>{t.style.removeProperty("background-image")},wu=(t,e)=>{t.style["background-image"]=`url('${e}')`},oi=class extends l.HTMLElement{static get observedAttributes(){return[We.PLACEHOLDER_SRC,We.SRC]}constructor(){if(super(),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=Z(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}this.image=this.shadowRoot.querySelector("#image")}attributeChangedCallback(e,i,a){e===We.SRC&&(a==null?this.image.removeAttribute(We.SRC):this.image.setAttribute(We.SRC,a)),e===We.PLACEHOLDER_SRC&&(a==null?ku(this.image):wu(this.image,a))}get placeholderSrc(){return D(this,We.PLACEHOLDER_SRC)}set placeholderSrc(e){C(this,We.SRC,e)}get src(){return D(this,We.SRC)}set src(e){C(this,We.SRC,e)}};oi.shadowRootOptions={mode:"open"};oi.getTemplateHTML=Mu;l.customElements.get("media-poster-image")||l.customElements.define("media-poster-image",oi);Nl=oi});var Fl,Lu,Ru,Cu,rr,or,Bl,Lo=A(()=>{Yt();R();x();P();Q();Fl=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},Lu=(t,e,i)=>(Fl(t,e,"read from private field"),i?i.call(t):e.get(t)),Ru=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},Cu=(t,e,i,a)=>(Fl(t,e,"write to private field"),a?a.call(t,i):e.set(t,i),i),or=class extends ue{constructor(){super(),Ru(this,rr,void 0),Cu(this,rr,this.shadowRoot.querySelector("slot"))}static get observedAttributes(){return[...super.observedAttributes,o.MEDIA_PREVIEW_CHAPTER,o.MEDIA_LANG]}attributeChangedCallback(e,i,a){if(super.attributeChangedCallback(e,i,a),(e===o.MEDIA_PREVIEW_CHAPTER||e===o.MEDIA_LANG)&&a!==i&&a!=null)if(Lu(this,rr).textContent=a,a!==""){let r=h("chapter: {chapterName}",{chapterName:a});this.setAttribute("aria-valuetext",r)}else this.removeAttribute("aria-valuetext")}get mediaPreviewChapter(){return D(this,o.MEDIA_PREVIEW_CHAPTER)}set mediaPreviewChapter(e){C(this,o.MEDIA_PREVIEW_CHAPTER,e)}};rr=new WeakMap;l.customElements.get("media-preview-chapter-display")||l.customElements.define("media-preview-chapter-display",or);Bl=or});function xu(t){return`
    <style>
      :host {
        box-sizing: border-box;
        display: var(--media-control-display, var(--media-preview-thumbnail-display, inline-block));
        overflow: hidden;
      }

      img {
        display: none;
        position: relative;
      }
    </style>
    <img crossorigin loading="eager" decoding="async">
  `}var $l,nr,Du,sr,Ve,ni,qi,lr=A(()=>{R();x();P();$l=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},nr=(t,e,i)=>($l(t,e,"read from private field"),i?i.call(t):e.get(t)),Du=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},sr=(t,e,i,a)=>($l(t,e,"write to private field"),a?a.call(t,i):e.set(t,i),i);ni=class extends l.HTMLElement{constructor(){if(super(),Du(this,Ve,void 0),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=Z(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}}static get observedAttributes(){return[L.MEDIA_CONTROLLER,o.MEDIA_PREVIEW_IMAGE,o.MEDIA_PREVIEW_COORDS]}connectedCallback(){var e,i,a;let r=this.getAttribute(L.MEDIA_CONTROLLER);r&&(sr(this,Ve,(e=this.getRootNode())==null?void 0:e.getElementById(r)),(a=(i=nr(this,Ve))==null?void 0:i.associateElement)==null||a.call(i,this))}disconnectedCallback(){var e,i;(i=(e=nr(this,Ve))==null?void 0:e.unassociateElement)==null||i.call(e,this),sr(this,Ve,null)}attributeChangedCallback(e,i,a){var r,n,s,d,c;[o.MEDIA_PREVIEW_IMAGE,o.MEDIA_PREVIEW_COORDS].includes(e)&&this.update(),e===L.MEDIA_CONTROLLER&&(i&&((n=(r=nr(this,Ve))==null?void 0:r.unassociateElement)==null||n.call(r,this),sr(this,Ve,null)),a&&this.isConnected&&(sr(this,Ve,(s=this.getRootNode())==null?void 0:s.getElementById(a)),(c=(d=nr(this,Ve))==null?void 0:d.associateElement)==null||c.call(d,this)))}get mediaPreviewImage(){return D(this,o.MEDIA_PREVIEW_IMAGE)}set mediaPreviewImage(e){C(this,o.MEDIA_PREVIEW_IMAGE,e)}get mediaPreviewCoords(){let e=this.getAttribute(o.MEDIA_PREVIEW_COORDS);if(e)return e.split(/\s+/).map(i=>+i)}set mediaPreviewCoords(e){if(!e){this.removeAttribute(o.MEDIA_PREVIEW_COORDS);return}this.setAttribute(o.MEDIA_PREVIEW_COORDS,e.join(" "))}update(){let e=this.mediaPreviewCoords,i=this.mediaPreviewImage;if(!(e&&i))return;let[a,r,n,s]=e,d=i.split("#")[0],c=getComputedStyle(this),{maxWidth:M,maxHeight:y,minWidth:I,minHeight:E}=c,p=c.getPropertyValue("--media-preview-thumbnail-object-fit").trim()||"contain",g,v;if(p==="fill"){let q=parseInt(M)/n,te=parseInt(y)/s,S=parseInt(I)/n,W=parseInt(E)/s;g=q<1?q:Math.max(q,S),v=te<1?te:Math.max(te,W)}else{let q=Math.min(parseInt(M)/n,parseInt(y)/s),te=Math.max(parseInt(I)/n,parseInt(E)/s),W=q<1?q:te>1?te:1;g=W,v=W}let{style:w}=V(this.shadowRoot,":host"),k=V(this.shadowRoot,"img").style,z=this.shadowRoot.querySelector("img"),he=Math.min(g,v)<1?"min":"max";w.setProperty(`${he}-width`,"initial","important"),w.setProperty(`${he}-height`,"initial","important"),w.width=`${n*g}px`,w.height=`${s*v}px`;let F=()=>{k.width=`${this.imgWidth*g}px`,k.height=`${this.imgHeight*v}px`,k.display="block"};z.src!==d&&(z.onload=()=>{this.imgWidth=z.naturalWidth,this.imgHeight=z.naturalHeight,F(),z.onload=null},z.src=d,F()),F(),k.transform=`translate(-${a*g}px, -${r*v}px)`}};Ve=new WeakMap;ni.shadowRootOptions={mode:"open"};ni.getTemplateHTML=xu;l.customElements.get("media-preview-thumbnail")||l.customElements.define("media-preview-thumbnail",ni);qi=ni});var Vl,Wl,Ou,Uu,Qi,dr,Kl,Ro=A(()=>{Yt();R();Mt();x();P();Vl=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},Wl=(t,e,i)=>(Vl(t,e,"read from private field"),i?i.call(t):e.get(t)),Ou=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},Uu=(t,e,i,a)=>(Vl(t,e,"write to private field"),a?a.call(t,i):e.set(t,i),i),dr=class extends ue{constructor(){super(),Ou(this,Qi,void 0),Uu(this,Qi,this.shadowRoot.querySelector("slot")),Wl(this,Qi).textContent=ge(0)}static get observedAttributes(){return[...super.observedAttributes,o.MEDIA_PREVIEW_TIME]}attributeChangedCallback(e,i,a){super.attributeChangedCallback(e,i,a),e===o.MEDIA_PREVIEW_TIME&&a!=null&&(Wl(this,Qi).textContent=ge(parseFloat(a)))}get mediaPreviewTime(){return N(this,o.MEDIA_PREVIEW_TIME)}set mediaPreviewTime(e){$(this,o.MEDIA_PREVIEW_TIME,e)}};Qi=new WeakMap;l.customElements.get("media-preview-time-display")||l.customElements.define("media-preview-time-display",dr);Kl=dr});function Nu(t,e){return`
    <slot name="icon">${Pu(e.seekOffset)}</slot>
  `}function Fu(){return h("Seek backward")}var si,Co,Pu,Hu,Bu,li,Gl,ql=A(()=>{pe();R();x();P();Q();si={SEEK_OFFSET:"seekoffset"},Co=30,Pu=t=>`
  <svg aria-hidden="true" viewBox="0 0 20 24">
    <defs>
      <style>.text{font-size:8px;font-family:Arial-BoldMT, Arial;font-weight:700;}</style>
    </defs>
    <text class="text value" transform="translate(2.18 19.87)">${t}</text>
    <path d="M10 6V3L4.37 7 10 10.94V8a5.54 5.54 0 0 1 1.9 10.48v2.12A7.5 7.5 0 0 0 10 6Z"/>
  </svg>`;Hu=(t,e)=>{t.setAttribute("aria-label",h("seek back {seekOffset} seconds",{seekOffset:e}))};Bu=0,li=class extends H{static get observedAttributes(){return[...super.observedAttributes,o.MEDIA_CURRENT_TIME,si.SEEK_OFFSET]}connectedCallback(){super.connectedCallback(),this.seekOffset=N(this,si.SEEK_OFFSET,Co)}attributeChangedCallback(e,i,a){super.attributeChangedCallback(e,i,a),Hu(this,this.seekOffset),e===si.SEEK_OFFSET&&(this.seekOffset=N(this,si.SEEK_OFFSET,Co))}get seekOffset(){return N(this,si.SEEK_OFFSET,Co)}set seekOffset(e){$(this,si.SEEK_OFFSET,e),this.setAttribute("aria-label",h("seek back {seekOffset} seconds",{seekOffset:this.seekOffset})),ua(ma(this,"icon"),this.seekOffset)}get mediaCurrentTime(){return N(this,o.MEDIA_CURRENT_TIME,Bu)}set mediaCurrentTime(e){$(this,o.MEDIA_CURRENT_TIME,e)}handleClick(){let e=Math.max(this.mediaCurrentTime-this.seekOffset,0),i=new l.CustomEvent(m.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:e});this.dispatchEvent(i)}};li.getSlotTemplateHTML=Nu;li.getTooltipContentHTML=Fu;l.customElements.get("media-seek-backward-button")||l.customElements.define("media-seek-backward-button",li);Gl=li});function Wu(t,e){return`
    <slot name="icon">${$u(e.seekOffset)}</slot>
  `}function Ku(){return h("Seek forward")}var di,Do,$u,Vu,Gu,ci,Ql,Yl=A(()=>{pe();R();x();P();Q();di={SEEK_OFFSET:"seekoffset"},Do=30,$u=t=>`
  <svg aria-hidden="true" viewBox="0 0 20 24">
    <defs>
      <style>.text{font-size:8px;font-family:Arial-BoldMT, Arial;font-weight:700;}</style>
    </defs>
    <text class="text value" transform="translate(8.9 19.87)">${t}</text>
    <path d="M10 6V3l5.61 4L10 10.94V8a5.54 5.54 0 0 0-1.9 10.48v2.12A7.5 7.5 0 0 1 10 6Z"/>
  </svg>`;Vu=(t,e)=>{t.setAttribute("aria-label",h("seek forward {seekOffset} seconds",{seekOffset:e}))};Gu=0,ci=class extends H{static get observedAttributes(){return[...super.observedAttributes,o.MEDIA_CURRENT_TIME,di.SEEK_OFFSET]}connectedCallback(){super.connectedCallback(),this.seekOffset=N(this,di.SEEK_OFFSET,Do)}attributeChangedCallback(e,i,a){super.attributeChangedCallback(e,i,a),Vu(this,this.seekOffset),e===di.SEEK_OFFSET&&(this.seekOffset=N(this,di.SEEK_OFFSET,Do))}get seekOffset(){return N(this,di.SEEK_OFFSET,Do)}set seekOffset(e){$(this,di.SEEK_OFFSET,e),this.setAttribute("aria-label",h("seek forward {seekOffset} seconds",{seekOffset:this.seekOffset})),ua(ma(this,"icon"),this.seekOffset)}get mediaCurrentTime(){return N(this,o.MEDIA_CURRENT_TIME,Gu)}set mediaCurrentTime(e){$(this,o.MEDIA_CURRENT_TIME,e)}handleClick(){let e=this.mediaCurrentTime+this.seekOffset,i=new l.CustomEvent(m.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:e});this.dispatchEvent(i)}};ci.getSlotTemplateHTML=Wu;ci.getTooltipContentHTML=Ku;l.customElements.get("media-seek-forward-button")||l.customElements.define("media-seek-forward-button",ci);Ql=ci});function Yu(t,e){return`
    <slot>${Oo(e)}</slot>
  `}var Uo,De,_t,Po,lt,ui,Ke,hr,No,Zl,mr,Ho,Yi,cr,ur,xo,st,zl,Xl,qu,Oo,Qu,zu,zi,Jl,jl=A(()=>{Yt();P();R();Mt();x();Q();Uo=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},De=(t,e,i)=>(Uo(t,e,"read from private field"),i?i.call(t):e.get(t)),_t=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},Po=(t,e,i,a)=>(Uo(t,e,"write to private field"),a?a.call(t,i):e.set(t,i),i),lt=(t,e,i)=>(Uo(t,e,"access private method"),i),st={REMAINING:"remaining",SHOW_DURATION:"showduration",NO_TOGGLE:"notoggle"},zl=[...Object.values(st),o.MEDIA_CURRENT_TIME,o.MEDIA_DURATION,o.MEDIA_SEEKABLE],Xl=["Enter"," "],qu="&nbsp;/&nbsp;",Oo=(t,{timesSep:e=qu}={})=>{var i,a;let r=(i=t.mediaCurrentTime)!=null?i:0,[,n]=(a=t.mediaSeekable)!=null?a:[],s=0;Number.isFinite(t.mediaDuration)?s=t.mediaDuration:Number.isFinite(n)&&(s=n);let d=t.remaining?ge(0-(s-r)):ge(r);return t.showDuration?`${d}${e}${ge(s)}`:d},Qu=t=>{var e;let i=t.mediaCurrentTime,[,a]=(e=t.mediaSeekable)!=null?e:[],r=null;if(Number.isFinite(t.mediaDuration)?r=t.mediaDuration:Number.isFinite(a)&&(r=a),i==null||r===null){t.setAttribute("aria-description",h("video not loaded, unknown time."));return}let n=t.remaining?Xe(0-(r-i)):Xe(i);if(!t.showDuration){t.setAttribute("aria-description",n);return}let s=Xe(r),d=h("{currentTime} of {totalTime}",{currentTime:n,totalTime:s});t.setAttribute("aria-description",d)};zu=t=>{t.setAttribute("aria-label",h("playback time"))},zi=class extends ue{constructor(){super(),_t(this,No),_t(this,mr),_t(this,Yi),_t(this,ur),_t(this,ui,void 0),_t(this,Ke,null),_t(this,hr,e=>{let{metaKey:i,altKey:a,key:r}=e;if(i||a||!Xl.includes(r)){this.removeEventListener("keyup",De(this,Ke));return}this.addEventListener("keyup",De(this,Ke))}),Po(this,ui,this.shadowRoot.querySelector("slot")),De(this,ui).innerHTML=`${Oo(this)}`}static get observedAttributes(){return[...super.observedAttributes,...zl,"disabled"]}connectedCallback(){let{style:e}=V(this.shadowRoot,":host(:hover:not([notoggle]))");e.setProperty("cursor","var(--media-cursor, pointer)"),e.setProperty("background","var(--media-control-hover-background, rgba(50 50 70 / .7))"),this.setAttribute("aria-label",h("playback time")),lt(this,Yi,cr).call(this),super.connectedCallback()}toggleTimeDisplay(){this.noToggle||(this.hasAttribute("remaining")?this.removeAttribute("remaining"):this.setAttribute("remaining",""))}disconnectedCallback(){this.disable(),lt(this,mr,Ho).call(this),super.disconnectedCallback()}attributeChangedCallback(e,i,a){zu(this),zl.includes(e)?this.update():e==="disabled"&&a!==i?a==null?lt(this,Yi,cr).call(this):lt(this,ur,xo).call(this):e===st.NO_TOGGLE&&a!==i&&(this.noToggle?lt(this,ur,xo).call(this):lt(this,Yi,cr).call(this)),super.attributeChangedCallback(e,i,a)}enable(){this.noToggle||(this.tabIndex=0)}disable(){this.tabIndex=-1}get remaining(){return _(this,st.REMAINING)}set remaining(e){b(this,st.REMAINING,e)}get showDuration(){return _(this,st.SHOW_DURATION)}set showDuration(e){b(this,st.SHOW_DURATION,e)}get noToggle(){return _(this,st.NO_TOGGLE)}set noToggle(e){b(this,st.NO_TOGGLE,e)}get mediaDuration(){return N(this,o.MEDIA_DURATION)}set mediaDuration(e){$(this,o.MEDIA_DURATION,e)}get mediaCurrentTime(){return N(this,o.MEDIA_CURRENT_TIME)}set mediaCurrentTime(e){$(this,o.MEDIA_CURRENT_TIME,e)}get mediaSeekable(){let e=this.getAttribute(o.MEDIA_SEEKABLE);if(e)return e.split(":").map(i=>+i)}set mediaSeekable(e){if(e==null){this.removeAttribute(o.MEDIA_SEEKABLE);return}this.setAttribute(o.MEDIA_SEEKABLE,e.join(":"))}update(){let e=Oo(this);Qu(this),e!==De(this,ui).innerHTML&&(De(this,ui).innerHTML=e)}};ui=new WeakMap;Ke=new WeakMap;hr=new WeakMap;No=new WeakSet;Zl=function(){De(this,Ke)||(Po(this,Ke,t=>{let{key:e}=t;if(!Xl.includes(e)){this.removeEventListener("keyup",De(this,Ke));return}this.toggleTimeDisplay()}),this.addEventListener("keydown",De(this,hr)),this.addEventListener("click",this.toggleTimeDisplay))};mr=new WeakSet;Ho=function(){De(this,Ke)&&(this.removeEventListener("keyup",De(this,Ke)),this.removeEventListener("keydown",De(this,hr)),this.removeEventListener("click",this.toggleTimeDisplay),Po(this,Ke,null))};Yi=new WeakSet;cr=function(){!this.noToggle&&!this.hasAttribute("disabled")&&(this.setAttribute("role","button"),this.enable(),lt(this,No,Zl).call(this))};ur=new WeakSet;xo=function(){this.removeAttribute("role"),this.disable(),lt(this,mr,Ho).call(this)};zi.getSlotTemplateHTML=Yu;l.customElements.get("media-time-display")||l.customElements.define("media-time-display",zi);Jl=zi});var ed,oe,Ge,ve,Zu,mi,pr,hi,Zi,Er,vr,fr,pi,bt,gr,_r,td=A(()=>{ed=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},oe=(t,e,i)=>(ed(t,e,"read from private field"),i?i.call(t):e.get(t)),Ge=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},ve=(t,e,i,a)=>(ed(t,e,"write to private field"),a?a.call(t,i):e.set(t,i),i),Zu=(t,e,i,a)=>({set _(r){ve(t,e,r,i)},get _(){return oe(t,e,a)}}),_r=class{constructor(e,i,a){Ge(this,mi,void 0),Ge(this,pr,void 0),Ge(this,hi,void 0),Ge(this,Zi,void 0),Ge(this,Er,void 0),Ge(this,vr,void 0),Ge(this,fr,void 0),Ge(this,pi,void 0),Ge(this,bt,0),Ge(this,gr,(r=performance.now())=>{ve(this,bt,requestAnimationFrame(oe(this,gr))),ve(this,Zi,performance.now()-oe(this,hi));let n=1e3/this.fps;if(oe(this,Zi)>n){ve(this,hi,r-oe(this,Zi)%n);let s=1e3/((r-oe(this,pr))/++Zu(this,Er)._),d=(r-oe(this,vr))/1e3/this.duration,c=oe(this,fr)+d*this.playbackRate;c-oe(this,mi).valueAsNumber>0?ve(this,pi,this.playbackRate/this.duration/s):(ve(this,pi,.995*oe(this,pi)),c=oe(this,mi).valueAsNumber+oe(this,pi)),this.callback(c)}}),ve(this,mi,e),this.callback=i,this.fps=a}start(){oe(this,bt)===0&&(ve(this,hi,performance.now()),ve(this,pr,oe(this,hi)),ve(this,Er,0),oe(this,gr).call(this))}stop(){oe(this,bt)!==0&&(cancelAnimationFrame(oe(this,bt)),ve(this,bt,0))}update({start:e,duration:i,playbackRate:a}){let r=e-oe(this,mi).valueAsNumber,n=Math.abs(i-this.duration);(r>0||r<-.03||n>=.5)&&this.callback(e),ve(this,fr,e),ve(this,vr,performance.now()),this.duration=i,this.playbackRate=a}};mi=new WeakMap;pr=new WeakMap;hi=new WeakMap;Zi=new WeakMap;Er=new WeakMap;vr=new WeakMap;fr=new WeakMap;pi=new WeakMap;bt=new WeakMap;gr=new WeakMap});function Ju(t){return`
    <style>
      :host {
        --media-box-border-radius: 4px;
        --media-box-padding-left: 10px;
        --media-box-padding-right: 10px;
        --media-preview-border-radius: var(--media-box-border-radius);
        --media-box-arrow-offset: var(--media-box-border-radius);
        --_control-background: var(--media-control-background, var(--media-secondary-color, rgb(20 20 30 / .7)));
        --_preview-background: var(--media-preview-background, var(--_control-background));

        
        contain: layout;
      }

      #buffered {
        background: var(--media-time-range-buffered-color, rgb(255 255 255 / .4));
        position: absolute;
        height: 100%;
        will-change: width;
      }

      #preview-rail,
      #current-rail {
        width: 100%;
        position: absolute;
        left: 0;
        bottom: 100%;
        pointer-events: none;
        will-change: transform;
      }

      [part~="box"] {
        width: min-content;
        
        position: absolute;
        bottom: 100%;
        flex-direction: column;
        align-items: center;
        transform: translateX(-50%);
      }

      [part~="current-box"] {
        display: var(--media-current-box-display, var(--media-box-display, flex));
        margin: var(--media-current-box-margin, var(--media-box-margin, 0 0 5px));
        visibility: hidden;
      }

      [part~="preview-box"] {
        display: var(--media-preview-box-display, var(--media-box-display, flex));
        margin: var(--media-preview-box-margin, var(--media-box-margin, 0 0 5px));
        transition-property: var(--media-preview-transition-property, visibility, opacity);
        transition-duration: var(--media-preview-transition-duration-out, .25s);
        transition-delay: var(--media-preview-transition-delay-out, 0s);
        visibility: hidden;
        opacity: 0;
      }

      :host(:is([${o.MEDIA_PREVIEW_IMAGE}], [${o.MEDIA_PREVIEW_TIME}])[dragging]) [part~="preview-box"] {
        transition-duration: var(--media-preview-transition-duration-in, .5s);
        transition-delay: var(--media-preview-transition-delay-in, .25s);
        visibility: visible;
        opacity: 1;
      }

      @media (hover: hover) {
        :host(:is([${o.MEDIA_PREVIEW_IMAGE}], [${o.MEDIA_PREVIEW_TIME}]):hover) [part~="preview-box"] {
          transition-duration: var(--media-preview-transition-duration-in, .5s);
          transition-delay: var(--media-preview-transition-delay-in, .25s);
          visibility: visible;
          opacity: 1;
        }
      }

      media-preview-thumbnail,
      ::slotted(media-preview-thumbnail) {
        visibility: hidden;
        
        transition: visibility 0s .25s;
        transition-delay: calc(var(--media-preview-transition-delay-out, 0s) + var(--media-preview-transition-duration-out, .25s));
        background: var(--media-preview-thumbnail-background, var(--_preview-background));
        box-shadow: var(--media-preview-thumbnail-box-shadow, 0 0 4px rgb(0 0 0 / .2));
        max-width: var(--media-preview-thumbnail-max-width, 180px);
        max-height: var(--media-preview-thumbnail-max-height, 160px);
        min-width: var(--media-preview-thumbnail-min-width, 120px);
        min-height: var(--media-preview-thumbnail-min-height, 80px);
        border: var(--media-preview-thumbnail-border);
        border-radius: var(--media-preview-thumbnail-border-radius,
          var(--media-preview-border-radius) var(--media-preview-border-radius) 0 0);
      }

      :host([${o.MEDIA_PREVIEW_IMAGE}][dragging]) media-preview-thumbnail,
      :host([${o.MEDIA_PREVIEW_IMAGE}][dragging]) ::slotted(media-preview-thumbnail) {
        transition-delay: var(--media-preview-transition-delay-in, .25s);
        visibility: visible;
      }

      @media (hover: hover) {
        :host([${o.MEDIA_PREVIEW_IMAGE}]:hover) media-preview-thumbnail,
        :host([${o.MEDIA_PREVIEW_IMAGE}]:hover) ::slotted(media-preview-thumbnail) {
          transition-delay: var(--media-preview-transition-delay-in, .25s);
          visibility: visible;
        }

        :host([${o.MEDIA_PREVIEW_TIME}]:hover) {
          --media-time-range-hover-display: block;
        }
      }

      media-preview-chapter-display,
      ::slotted(media-preview-chapter-display) {
        font-size: var(--media-font-size, 13px);
        line-height: 17px;
        min-width: 0;
        visibility: hidden;
        
        transition: min-width 0s, border-radius 0s, margin 0s, padding 0s, visibility 0s;
        transition-delay: calc(var(--media-preview-transition-delay-out, 0s) + var(--media-preview-transition-duration-out, .25s));
        background: var(--media-preview-chapter-background, var(--_preview-background));
        border-radius: var(--media-preview-chapter-border-radius,
          var(--media-preview-border-radius) var(--media-preview-border-radius)
          var(--media-preview-border-radius) var(--media-preview-border-radius));
        padding: var(--media-preview-chapter-padding, 3.5px 9px);
        margin: var(--media-preview-chapter-margin, 0 0 5px);
        text-shadow: var(--media-preview-chapter-text-shadow, 0 0 4px rgb(0 0 0 / .75));
      }

      :host([${o.MEDIA_PREVIEW_IMAGE}]) media-preview-chapter-display,
      :host([${o.MEDIA_PREVIEW_IMAGE}]) ::slotted(media-preview-chapter-display) {
        transition-delay: var(--media-preview-transition-delay-in, .25s);
        border-radius: var(--media-preview-chapter-border-radius, 0);
        padding: var(--media-preview-chapter-padding, 3.5px 9px 0);
        margin: var(--media-preview-chapter-margin, 0);
        min-width: 100%;
      }

      media-preview-chapter-display[${o.MEDIA_PREVIEW_CHAPTER}],
      ::slotted(media-preview-chapter-display[${o.MEDIA_PREVIEW_CHAPTER}]) {
        visibility: visible;
      }

      media-preview-chapter-display:not([aria-valuetext]),
      ::slotted(media-preview-chapter-display:not([aria-valuetext])) {
        display: none;
      }

      media-preview-time-display,
      ::slotted(media-preview-time-display),
      media-time-display,
      ::slotted(media-time-display) {
        font-size: var(--media-font-size, 13px);
        line-height: 17px;
        min-width: 0;
        
        transition: min-width 0s, border-radius 0s;
        transition-delay: calc(var(--media-preview-transition-delay-out, 0s) + var(--media-preview-transition-duration-out, .25s));
        background: var(--media-preview-time-background, var(--_preview-background));
        border-radius: var(--media-preview-time-border-radius,
          var(--media-preview-border-radius) var(--media-preview-border-radius)
          var(--media-preview-border-radius) var(--media-preview-border-radius));
        padding: var(--media-preview-time-padding, 3.5px 9px);
        margin: var(--media-preview-time-margin, 0);
        text-shadow: var(--media-preview-time-text-shadow, 0 0 4px rgb(0 0 0 / .75));
        transform: translateX(min(
          max(calc(50% - var(--_box-width) / 2),
          calc(var(--_box-shift, 0))),
          calc(var(--_box-width) / 2 - 50%)
        ));
      }

      :host([${o.MEDIA_PREVIEW_IMAGE}]) media-preview-time-display,
      :host([${o.MEDIA_PREVIEW_IMAGE}]) ::slotted(media-preview-time-display) {
        transition-delay: var(--media-preview-transition-delay-in, .25s);
        border-radius: var(--media-preview-time-border-radius,
          0 0 var(--media-preview-border-radius) var(--media-preview-border-radius));
        min-width: 100%;
      }

      :host([${o.MEDIA_PREVIEW_TIME}]:hover) {
        --media-time-range-hover-display: block;
      }

      [part~="arrow"],
      ::slotted([part~="arrow"]) {
        display: var(--media-box-arrow-display, inline-block);
        transform: translateX(min(
          max(calc(50% - var(--_box-width) / 2 + var(--media-box-arrow-offset)),
          calc(var(--_box-shift, 0))),
          calc(var(--_box-width) / 2 - 50% - var(--media-box-arrow-offset))
        ));
        
        border-color: transparent;
        border-top-color: var(--media-box-arrow-background, var(--_control-background));
        border-width: var(--media-box-arrow-border-width,
          var(--media-box-arrow-height, 5px) var(--media-box-arrow-width, 6px) 0);
        border-style: solid;
        justify-content: center;
        height: 0;
      }
    </style>
    <div id="preview-rail">
      <slot name="preview" part="box preview-box">
        <media-preview-thumbnail>
          <template shadowrootmode="${qi.shadowRootOptions.mode}">
            ${qi.getTemplateHTML({})}
          </template>
        </media-preview-thumbnail>
        <media-preview-chapter-display></media-preview-chapter-display>
        <media-preview-time-display></media-preview-time-display>
        <slot name="preview-arrow"><div part="arrow"></div></slot>
      </slot>
    </div>
    <div id="current-rail">
      <slot name="current" part="box current-box">
        
      </slot>
    </div>
  `}var Vo,K,ie,be,Ae,Ei,dt,Tr,Ji,Sr,Ar,ji,ea,vi,fi,Xi,Fo,id,Bo,Ir,Ko,yr,Go,Mr,qo,$o,ad,ta,kr,Wo,rd,Xu,br,od,gi,nd,sd=A(()=>{R();Qa();lr();Ro();Lo();x();It();Mt();P();td();P();Q();lr();Vo=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},K=(t,e,i)=>(Vo(t,e,"read from private field"),i?i.call(t):e.get(t)),ie=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},be=(t,e,i,a)=>(Vo(t,e,"write to private field"),a?a.call(t,i):e.set(t,i),i),Ae=(t,e,i)=>(Vo(t,e,"access private method"),i),Xu=t=>{let e=t.range,i=Xe(+od(t)),a=Xe(+t.mediaSeekableEnd),r=i&&a?h("{currentTime} of {totalTime}",{currentTime:i,totalTime:a}):h("video not loaded, unknown time.");e.setAttribute("aria-valuetext",r)};br=(t,e=t.mediaCurrentTime)=>{let i=Number.isFinite(t.mediaSeekableStart)?t.mediaSeekableStart:0,a=Number.isFinite(t.mediaDuration)?t.mediaDuration:t.mediaSeekableEnd;if(Number.isNaN(a))return 0;let r=(e-i)/(a-i);return Math.max(0,Math.min(r,1))},od=(t,e=t.range.valueAsNumber)=>{let i=Number.isFinite(t.mediaSeekableStart)?t.mediaSeekableStart:0,a=Number.isFinite(t.mediaDuration)?t.mediaDuration:t.mediaSeekableEnd;return Number.isNaN(a)?0:e*(a-i)+i},gi=class extends Ce{constructor(){super(),ie(this,Fo),ie(this,Ir),ie(this,yr),ie(this,Mr),ie(this,$o),ie(this,ta),ie(this,Wo),ie(this,Ei,null),ie(this,dt,void 0),ie(this,Tr,void 0),ie(this,Ji,void 0),ie(this,Sr,void 0),ie(this,Ar,void 0),ie(this,ji,void 0),ie(this,ea,void 0),ie(this,vi,void 0),ie(this,fi,void 0),ie(this,Xi,()=>{Ae(this,Fo,id).call(this)?K(this,dt).start():K(this,dt).stop()}),ie(this,Bo,a=>{this.dragging||(St(a)&&(this.range.valueAsNumber=a),K(this,fi)||this.updateBar())}),this.shadowRoot.querySelector("#track").insertAdjacentHTML("afterbegin",'<div id="buffered" part="buffered"></div>'),be(this,Tr,this.shadowRoot.querySelectorAll('[part~="box"]')),be(this,Sr,this.shadowRoot.querySelector('[part~="preview-box"]')),be(this,Ar,this.shadowRoot.querySelector('[part~="current-box"]'));let i=getComputedStyle(this);be(this,ji,parseInt(i.getPropertyValue("--media-box-padding-left"))),be(this,ea,parseInt(i.getPropertyValue("--media-box-padding-right"))),be(this,dt,new _r(this.range,K(this,Bo),60))}static get observedAttributes(){return[...super.observedAttributes,o.MEDIA_PAUSED,o.MEDIA_DURATION,o.MEDIA_SEEKABLE,o.MEDIA_CURRENT_TIME,o.MEDIA_PREVIEW_IMAGE,o.MEDIA_PREVIEW_TIME,o.MEDIA_PREVIEW_CHAPTER,o.MEDIA_BUFFERED,o.MEDIA_PLAYBACK_RATE,o.MEDIA_LOADING,o.MEDIA_ENDED]}connectedCallback(){var e;super.connectedCallback(),this.range.setAttribute("aria-label",h("seek")),K(this,Xi).call(this),be(this,Ei,this.getRootNode()),(e=K(this,Ei))==null||e.addEventListener("transitionstart",this)}disconnectedCallback(){var e;super.disconnectedCallback(),K(this,dt).stop(),(e=K(this,Ei))==null||e.removeEventListener("transitionstart",this),be(this,Ei,null)}attributeChangedCallback(e,i,a){super.attributeChangedCallback(e,i,a),i!=a&&(e===o.MEDIA_CURRENT_TIME||e===o.MEDIA_PAUSED||e===o.MEDIA_ENDED||e===o.MEDIA_LOADING||e===o.MEDIA_DURATION||e===o.MEDIA_SEEKABLE?(K(this,dt).update({start:br(this),duration:this.mediaSeekableEnd-this.mediaSeekableStart,playbackRate:this.mediaPlaybackRate}),K(this,Xi).call(this),Xu(this)):e===o.MEDIA_BUFFERED&&this.updateBufferedBar(),(e===o.MEDIA_DURATION||e===o.MEDIA_SEEKABLE)&&(this.mediaChaptersCues=K(this,vi),this.updateBar()))}get mediaChaptersCues(){return K(this,vi)}set mediaChaptersCues(e){var i;be(this,vi,e),this.updateSegments((i=K(this,vi))==null?void 0:i.map(a=>({start:br(this,a.startTime),end:br(this,a.endTime)})))}get mediaPaused(){return _(this,o.MEDIA_PAUSED)}set mediaPaused(e){b(this,o.MEDIA_PAUSED,e)}get mediaLoading(){return _(this,o.MEDIA_LOADING)}set mediaLoading(e){b(this,o.MEDIA_LOADING,e)}get mediaDuration(){return N(this,o.MEDIA_DURATION)}set mediaDuration(e){$(this,o.MEDIA_DURATION,e)}get mediaCurrentTime(){return N(this,o.MEDIA_CURRENT_TIME)}set mediaCurrentTime(e){$(this,o.MEDIA_CURRENT_TIME,e)}get mediaPlaybackRate(){return N(this,o.MEDIA_PLAYBACK_RATE,1)}set mediaPlaybackRate(e){$(this,o.MEDIA_PLAYBACK_RATE,e)}get mediaBuffered(){let e=this.getAttribute(o.MEDIA_BUFFERED);return e?e.split(" ").map(i=>i.split(":").map(a=>+a)):[]}set mediaBuffered(e){if(!e){this.removeAttribute(o.MEDIA_BUFFERED);return}let i=e.map(a=>a.join(":")).join(" ");this.setAttribute(o.MEDIA_BUFFERED,i)}get mediaSeekable(){let e=this.getAttribute(o.MEDIA_SEEKABLE);if(e)return e.split(":").map(i=>+i)}set mediaSeekable(e){if(e==null){this.removeAttribute(o.MEDIA_SEEKABLE);return}this.setAttribute(o.MEDIA_SEEKABLE,e.join(":"))}get mediaSeekableEnd(){var e;let[,i=this.mediaDuration]=(e=this.mediaSeekable)!=null?e:[];return i}get mediaSeekableStart(){var e;let[i=0]=(e=this.mediaSeekable)!=null?e:[];return i}get mediaPreviewImage(){return D(this,o.MEDIA_PREVIEW_IMAGE)}set mediaPreviewImage(e){C(this,o.MEDIA_PREVIEW_IMAGE,e)}get mediaPreviewTime(){return N(this,o.MEDIA_PREVIEW_TIME)}set mediaPreviewTime(e){$(this,o.MEDIA_PREVIEW_TIME,e)}get mediaEnded(){return _(this,o.MEDIA_ENDED)}set mediaEnded(e){b(this,o.MEDIA_ENDED,e)}updateBar(){super.updateBar(),this.updateBufferedBar(),this.updateCurrentBox()}updateBufferedBar(){var e;let i=this.mediaBuffered;if(!i.length)return;let a;if(this.mediaEnded)a=1;else{let n=this.mediaCurrentTime,[,s=this.mediaSeekableStart]=(e=i.find(([d,c])=>d<=n&&n<=c))!=null?e:[];a=br(this,s)}let{style:r}=V(this.shadowRoot,"#buffered");r.setProperty("width",`${a*100}%`)}updateCurrentBox(){if(!this.shadowRoot.querySelector('slot[name="current"]').assignedElements().length)return;let i=V(this.shadowRoot,"#current-rail"),a=V(this.shadowRoot,'[part~="current-box"]'),r=Ae(this,Ir,Ko).call(this,K(this,Ar)),n=Ae(this,yr,Go).call(this,r,this.range.valueAsNumber),s=Ae(this,Mr,qo).call(this,r,this.range.valueAsNumber);i.style.transform=`translateX(${n})`,i.style.setProperty("--_range-width",`${r.range.width}`),a.style.setProperty("--_box-shift",`${s}`),a.style.setProperty("--_box-width",`${r.box.width}px`),a.style.setProperty("visibility","initial")}handleEvent(e){switch(super.handleEvent(e),e.type){case"input":Ae(this,Wo,rd).call(this);break;case"pointermove":Ae(this,$o,ad).call(this,e);break;case"pointerup":K(this,fi)&&be(this,fi,!1);break;case"pointerdown":be(this,fi,!0);break;case"pointerleave":Ae(this,ta,kr).call(this,null);break;case"transitionstart":Oe(e.target,this)&&setTimeout(()=>K(this,Xi).call(this),0);break}}};Ei=new WeakMap;dt=new WeakMap;Tr=new WeakMap;Ji=new WeakMap;Sr=new WeakMap;Ar=new WeakMap;ji=new WeakMap;ea=new WeakMap;vi=new WeakMap;fi=new WeakMap;Xi=new WeakMap;Fo=new WeakSet;id=function(){return this.isConnected&&!this.mediaPaused&&!this.mediaLoading&&!this.mediaEnded&&this.mediaSeekableEnd>0&&ha(this)};Bo=new WeakMap;Ir=new WeakSet;Ko=function(t){var e;let a=((e=this.getAttribute("bounds")?Je(this,`#${this.getAttribute("bounds")}`):this.parentElement)!=null?e:this).getBoundingClientRect(),r=this.range.getBoundingClientRect(),n=t.offsetWidth,s=-(r.left-a.left-n/2),d=a.right-r.left-n/2;return{box:{width:n,min:s,max:d},bounds:a,range:r}};yr=new WeakSet;Go=function(t,e){let i=`${e*100}%`,{width:a,min:r,max:n}=t.box;if(!a)return i;if(Number.isNaN(r)||(i=`max(${`calc(1 / var(--_range-width) * 100 * ${r}% + var(--media-box-padding-left))`}, ${i})`),!Number.isNaN(n)){let d=`calc(1 / var(--_range-width) * 100 * ${n}% - var(--media-box-padding-right))`;i=`min(${i}, ${d})`}return i};Mr=new WeakSet;qo=function(t,e){let{width:i,min:a,max:r}=t.box,n=e*t.range.width;if(n<a+K(this,ji)){let s=t.range.left-t.bounds.left-K(this,ji);return`${n-i/2+s}px`}if(n>r-K(this,ea)){let s=t.bounds.right-t.range.right-K(this,ea);return`${n+i/2-s-t.range.width}px`}return 0};$o=new WeakSet;ad=function(t){let e=[...K(this,Tr)].some(y=>t.composedPath().includes(y));if(!this.dragging&&(e||!t.composedPath().includes(this))){Ae(this,ta,kr).call(this,null);return}let i=this.mediaSeekableEnd;if(!i)return;let a=V(this.shadowRoot,"#preview-rail"),r=V(this.shadowRoot,'[part~="preview-box"]'),n=Ae(this,Ir,Ko).call(this,K(this,Sr)),s=(t.clientX-n.range.left)/n.range.width;s=Math.max(0,Math.min(1,s));let d=Ae(this,yr,Go).call(this,n,s),c=Ae(this,Mr,qo).call(this,n,s);a.style.transform=`translateX(${d})`,a.style.setProperty("--_range-width",`${n.range.width}`),r.style.setProperty("--_box-shift",`${c}`),r.style.setProperty("--_box-width",`${n.box.width}px`);let M=Math.round(K(this,Ji))-Math.round(s*i);Math.abs(M)<1&&s>.01&&s<.99||(be(this,Ji,s*i),Ae(this,ta,kr).call(this,K(this,Ji)))};ta=new WeakSet;kr=function(t){this.dispatchEvent(new l.CustomEvent(m.MEDIA_PREVIEW_REQUEST,{composed:!0,bubbles:!0,detail:t}))};Wo=new WeakSet;rd=function(){K(this,dt).stop();let t=od(this);this.dispatchEvent(new l.CustomEvent(m.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:t}))};gi.shadowRootOptions={mode:"open"};gi.getContainerTemplateHTML=Ju;l.customElements.get("media-time-range")||l.customElements.define("media-time-range",gi);nd=gi});var ju,ld,em,wr,tm,im,am,Lr,dd,cd=A(()=>{R();Qa();x();Q();P();ju=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},ld=(t,e,i)=>(ju(t,e,"read from private field"),i?i.call(t):e.get(t)),em=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},tm=1,im=t=>t.mediaMuted?0:t.mediaVolume,am=t=>`${Math.round(t*100)}%`,Lr=class extends Ce{constructor(){super(...arguments),em(this,wr,()=>{let e=this.range.value,i=new l.CustomEvent(m.MEDIA_VOLUME_REQUEST,{composed:!0,bubbles:!0,detail:e});this.dispatchEvent(i)})}static get observedAttributes(){return[...super.observedAttributes,o.MEDIA_VOLUME,o.MEDIA_MUTED,o.MEDIA_VOLUME_UNAVAILABLE]}connectedCallback(){super.connectedCallback(),this.range.setAttribute("aria-label",h("volume")),this.range.addEventListener("input",ld(this,wr))}disconnectedCallback(){this.range.removeEventListener("input",ld(this,wr)),super.disconnectedCallback()}attributeChangedCallback(e,i,a){super.attributeChangedCallback(e,i,a),(e===o.MEDIA_VOLUME||e===o.MEDIA_MUTED)&&(this.range.valueAsNumber=im(this),this.range.setAttribute("aria-valuetext",am(this.range.valueAsNumber)),this.updateBar())}get mediaVolume(){return N(this,o.MEDIA_VOLUME,tm)}set mediaVolume(e){$(this,o.MEDIA_VOLUME,e)}get mediaMuted(){return _(this,o.MEDIA_MUTED)}set mediaMuted(e){b(this,o.MEDIA_MUTED,e)}get mediaVolumeUnavailable(){return D(this,o.MEDIA_VOLUME_UNAVAILABLE)}set mediaVolumeUnavailable(e){C(this,o.MEDIA_VOLUME_UNAVAILABLE,e)}};wr=new WeakMap;l.customElements.get("media-volume-range")||l.customElements.define("media-volume-range",Lr);dd=Lr});function rm(t){return`
      <style>
        :host {
          min-width: 4ch;
          padding: var(--media-button-padding, var(--media-control-padding, 10px 5px));
          width: 100%;
          display: grid;
          grid-template-columns: 1fr auto;
          gap: 1rem;
          font-weight: var(--media-button-font-weight, normal);
        }

        #checked-indicator {
          display: none;
        }

        :host([${o.MEDIA_LOOP}]) #checked-indicator {
          display: block;
        }
      </style>
      
      <span id="icon">
     </span>

      <div id="checked-indicator">
        <svg aria-hidden="true" viewBox="0 1 24 24" part="checked-indicator indicator">
          <path d="m10 15.17 9.193-9.191 1.414 1.414-10.606 10.606-6.364-6.364 1.414-1.414 4.95 4.95Z"/>
        </svg>
      </div>
    `}function om(){return h("Loop")}var _i,ud,md=A(()=>{pe();R();x();P();Q();_i=class extends H{constructor(){super(...arguments),this.container=null}static get observedAttributes(){return[...super.observedAttributes,o.MEDIA_LOOP]}connectedCallback(){var e;super.connectedCallback(),this.container=((e=this.shadowRoot)==null?void 0:e.querySelector("#icon"))||null,this.container&&(this.container.textContent=h("Loop"))}attributeChangedCallback(e,i,a){super.attributeChangedCallback(e,i,a),e===o.MEDIA_LOOP&&this.container&&this.setAttribute("aria-checked",this.mediaLoop?"true":"false")}get mediaLoop(){return _(this,o.MEDIA_LOOP)}set mediaLoop(e){b(this,o.MEDIA_LOOP,e)}handleClick(){let e=!this.mediaLoop,i=new l.CustomEvent(m.MEDIA_LOOP_REQUEST,{composed:!0,bubbles:!0,detail:e});this.dispatchEvent(i)}};_i.getSlotTemplateHTML=rm;_i.getTooltipContentHTML=om;l.customElements.get("media-loop-button")||l.customElements.define("media-loop-button",_i);ud=_i});var hd={};Cr(hd,{MediaAirplayButton:()=>Ms,MediaCaptionsButton:()=>Cs,MediaCastButton:()=>Os,MediaChromeButton:()=>Ss,MediaChromeDialog:()=>$s,MediaChromeRange:()=>Qs,MediaContainer:()=>Vn,MediaControlBar:()=>zs,MediaController:()=>bs,MediaDurationDisplay:()=>tl,MediaErrorDialog:()=>sl,MediaFullscreenButton:()=>pl,MediaGestureReceiver:()=>Ii,MediaKeyboardShortcutsDialog:()=>cl,MediaLiveButton:()=>fl,MediaLoadingIndicator:()=>Tl,MediaLoopButton:()=>ud,MediaMuteButton:()=>Ml,MediaPipButton:()=>Rl,MediaPlayButton:()=>Ul,MediaPlaybackRateButton:()=>Dl,MediaPosterImage:()=>Nl,MediaPreviewChapterDisplay:()=>Bl,MediaPreviewThumbnail:()=>qi,MediaPreviewTimeDisplay:()=>Kl,MediaSeekBackwardButton:()=>Gl,MediaSeekForwardButton:()=>Ql,MediaTextDisplay:()=>Js,MediaTimeDisplay:()=>Jl,MediaTimeRange:()=>nd,MediaTooltip:()=>Ui,MediaVolumeRange:()=>dd,constants:()=>Or,t:()=>h,timeUtils:()=>Ur});var pd=A(()=>{x();Mt();Q();As();ks();Ds();Us();pe();Pa();Qa();Zs();il();ll();ul();El();Ea();gl();Sl();kl();Cl();xl();Pl();Hl();Lo();lr();Ro();ql();Yl();jl();sd();no();cd();qr();Yt();md()});var fn="manimgx_animation";var gn=["720p30","1080p60"],_n={"720p30":{width:1280,height:720,fps:30,label:"720p \xB7 30 fps"},"1080p60":{width:1920,height:1080,fps:60,label:"1080p \xB7 60 fps"}},bn="uv tool install --python 3.14 manimgx",pm=1024*1024;var aa={maxIterations:{min:2,max:50},inspectTimeoutSec:{min:10,max:1800},renderTimeoutSec:{min:30,max:3600},maxDurationSec:{min:5,max:600}};function An(t,e){let{min:i,max:a}=aa[t];if(typeof e!="number"||!Number.isInteger(e))return"Enter a whole number";if(e<i||e>a)return`Must be between ${i} and ${a}`}function U(t,e,i,a){let r=t.createElement(e);return i&&(r.className=i),a!==void 0&&(r.textContent=a),r}function nm(t){let e=t;return!!e&&typeof e=="object"&&typeof e.chatId=="string"&&typeof e.title=="string"&&(e.failed===!0?typeof e.notes=="string":!!e.media&&typeof e.media=="object")}function Ed(t){return t.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,60)||"animation"}function sm(t){let e=atob(t),i=new Uint8Array(e.length);for(let a=0;a<e.length;a++)i[a]=e.charCodeAt(a);return i}function vd(t,e,i){let a=U(t,"a");a.href=e,a.download=i,a.rel="noopener",t.body.append(a),a.click(),a.remove()}var lm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V3"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/></svg>',dm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="m10 13-2 2 2 2"/><path d="m14 17 2-2-2-2"/></svg>';function cm(t,e,i){let a=e.ownerDocument,{signal:r}=i,n=U(a,"div","lh-manimgx");e.append(n);let s=[],d=()=>{for(let F of s)URL.revokeObjectURL(F);e.replaceChildren()};if(!i.background){let F=i.input?.title,q=U(a,"div","lh-manimgx-header");q.append(U(a,"span","lh-manimgx-kind","animation")),typeof F=="string"&&q.append(U(a,"span","lh-manimgx-title",F)),n.append(q);let te=i.state==="output-error"?i.errorText||"The animation could not be dispatched.":i.state==="output-available"?"Making an animation\u2026 it plays here in the lesson when ready.":"Preparing the animation\u2026";return n.append(U(a,"p","lh-manimgx-note",te)),d}let c=i.output;if(!nm(c))return n.append(U(a,"p","lh-manimgx-note","Animation finished, but the result could not be displayed.")),d;let M=U(a,"div","lh-manimgx-header"),y=U(a,"div","lh-manimgx-heading");y.append(U(a,"span","lh-manimgx-kind","animation"),U(a,"span","lh-manimgx-title",c.title));let I=U(a,"div","lh-manimgx-actions");if(M.append(y,I),n.append(M),"failed"in c){let F=U(a,"p","lh-manimgx-note");return F.append(U(a,"span","lh-manimgx-failed",c.status==="cancelled"?"cancelled":"failed"),a.createTextNode(c.notes)),n.append(F),d}let{media:E,chatId:p}=c,g={chatId:p,mediaId:E.id},v=U(a,"span"),w=U(a,"span");I.append(v,w),t.ui.mountButton(v,{label:"Download scene (.py)",icon:dm,iconOnly:!0,variant:"ghost",size:"icon-sm",title:"Download scene (.py)",onClick:async()=>{let F=await t.call("sceneSource",g),q=URL.createObjectURL(new Blob([F],{type:"text/x-python"}));s.push(q),vd(a,q,`${Ed(c.title)}.py`)}},{signal:r});let k=t.ui.mountButton(w,{label:"Download video (.mp4)",icon:lm,iconOnly:!0,variant:"ghost",size:"icon-sm",title:"Download video (.mp4)",disabled:!0,onClick:()=>{he&&vd(a,he,`${Ed(c.title)}.mp4`)}},{signal:r}),z=U(a,"div","lh-manimgx-stage");z.style.aspectRatio=`${E.width} / ${E.height}`;let me=U(a,"p","lh-manimgx-loading","Loading video\u2026");z.append(me),n.append(z);let he=null;return(async()=>{try{let F=await t.call("mediaInfo",g),q=[];for(let Te=0;Te<F.chunks;Te++){if(r.aborted)return;q.push(sm(await t.call("mediaChunk",{...g,index:Te}))),me.textContent=`Loading video\u2026 ${Math.round((Te+1)/F.chunks*100)}%`}if(await Promise.resolve().then(()=>(pd(),hd)),r.aborted)return;he=URL.createObjectURL(new Blob(q,{type:"video/mp4"})),s.push(he);let te=U(a,"media-controller","lh-manimgx-player"),S=U(a,"video");S.slot="media",S.src=he,S.preload="metadata",S.playsInline=!0,S.muted=!0;let W=U(a,"media-control-bar"),xe=U(a,"media-playback-rate-button");xe.setAttribute("rates","0.5 0.75 1 1.25 1.5");let ct=U(a,"media-time-display");ct.setAttribute("showduration",""),W.append(U(a,"media-play-button"),U(a,"media-time-range"),ct,xe,U(a,"media-fullscreen-button")),te.append(S,W),z.replaceChildren(te),k.update({disabled:!1})}catch(F){if(r.aborted)return;me.textContent=`The video could not be loaded: ${F instanceof Error?F.message:String(F)}`}})(),d}function um(t,e,i){let a=e.ownerDocument,r=U(a,"div","lh-manimgx-settings");e.append(r);let n=U(a,"div"),s=U(a,"div","lh-manimgx-row"),d=U(a,"div","lh-manimgx-model"),c=U(a,"div","lh-manimgx-label","Animation model"),M=U(a,"p","lh-manimgx-hint"),y=U(a,"div"),I=U(a,"div","lh-manimgx-row");d.append(c,M,y,I);let E=U(a,"div"),p=U(a,"p","lh-manimgx-error");r.append(n,s,d,E,p);let g=null,v=t.ui.mountMarkdown(n,{text:"Checking for manimgx\u2026"},{signal:i}),w=S=>S.available?`**manimgx found** \u2014 ${S.version??"version unknown"}${S.binary?` (\`${S.binary}\`)`:""}. The teacher can dispatch animations.`:`**manimgx not found** \u2014 the animation tool is withheld from the teacher.

Install it with \`${bn}\`, then re-check.${S.reason?`

Reason: ${S.reason}`:""}`;t.ui.mountButton(s,{label:"Re-check",variant:"outline",size:"sm",onClick:async()=>q(await t.call("recheck"))},{signal:i});let k=t.ui.mountModelPicker(y,{value:void 0,onChange:async S=>{await te({model:{provider:S.provider,id:S.id}})}},{signal:i}),z=t.ui.mountButton(I,{label:"Use the vision slot",variant:"outline",size:"sm",disabled:!0,onClick:()=>te({model:null})},{signal:i}),me=(S,W,xe,ct)=>({key:S,type:"number",label:W,description:xe,value:ct[S],min:aa[S].min,max:aa[S].max,step:1,validate:Te=>An(S,Te),onChange:async Te=>{await te({[S]:Te})}}),he=S=>[{key:"quality",type:"dropdown",label:"Final quality",description:"Resolution and frame rate of the rendered video (new animations only).",value:S.quality,options:gn.map(W=>({value:W,label:_n[W].label})),onChange:async W=>{await te({quality:W})}},me("maxIterations","Model iterations","Most assistant turns the animation maker may take, including corrections.",S),me("inspectTimeoutSec","Inspect timeout (s)","Wall-clock limit for one `manimgx inspect` run.",S),me("renderTimeoutSec","Render timeout (s)","Wall-clock limit for the final `manimgx render`.",S),me("maxDurationSec","Maximum length (s)","Longest animation the maker may deliver.",S)],F=null;function q(S){if(i.aborted)return;g=S,v.update({text:w(S.status)}),p.textContent=S.error?`Settings file could not be read and will not be overwritten: ${S.error}`:"";let W=S.settings,xe=S.vision?`${S.vision.provider} / ${S.vision.id}`:"not set";if(M.textContent=W?.model?`Using the model chosen here. Clear it to use the vision slot (currently ${xe}).`:`Using the vision slot (currently ${xe}). Choose a model to override it for animations only.`,k.update({value:W?.model??void 0,disabled:!W}),z.update({disabled:!W?.model}),!W){F?.dispose(),F=null;return}F?F.update({rows:he(W)}):F=t.ui.mountSettingsRows(E,{rows:he(W)},{signal:i})}async function te(S){let W=await t.call("setSettings",S);g&&q({...g,settings:W})}return t.call("getSettings").then(q,S=>{i.aborted||(p.textContent=`Could not load settings: ${S instanceof Error?S.message:String(S)}`)}),()=>e.replaceChildren()}function vf(t){t.registerToolRenderer({toolName:fn,backgroundPresentation:"card",mount:(e,i)=>cm(t,e,i)}),t.registerSettings((e,i)=>um(t,e,i))}export{vf as activate};
