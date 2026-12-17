(function(){var T='<svg aria-hidden="true" height="16" viewBox="0 0 16 16" version="1.1" width="16" data-view-component="true"><path fill-rule="evenodd" d="M0 6.75C0 5.784.784 5 1.75 5h1.5a.75.75 0 010 1.5h-1.5a.25.25 0 00-.25.25v7.5c0 .138.112.25.25.25h7.5a.25.25 0 00.25-.25v-1.5a.75.75 0 011.5 0v1.5A1.75 1.75 0 019.25 16h-7.5A1.75 1.75 0 010 14.25v-7.5z"></path><path fill-rule="evenodd" d="M5 1.75C5 .784 5.784 0 6.75 0h7.5C15.216 0 16 .784 16 1.75v7.5A1.75 1.75 0 0114.25 11h-7.5A1.75 1.75 0 015 9.25v-7.5zm1.75-.25a.25.25 0 00-.25.25v7.5c0 .138.112.25.25.25h7.5a.25.25 0 00.25-.25v-7.5a.25.25 0 00-.25-.25h-7.5z"></path></svg>',M='<svg aria-hidden="true" height="16" viewBox="0 0 16 16" version="1.1" width="16" data-view-component="true"><path fill-rule="evenodd" fill="rgb(63, 185, 80)" d="M13.78 4.22a.75.75 0 010 1.06l-7.25 7.25a.75.75 0 01-1.06 0L2.22 9.28a.75.75 0 011.06-1.06L6 10.94l6.72-6.72a.75.75 0 011.06 0z"></path></svg>',y=()=>{let h=document.getElementsByTagName("pre");for(let x=0;x<h.length;x++){let w=h[x];if(!w)continue;let _=w.getElementsByTagName("code")[0];if(_){let C=(_.dataset.clipboard?JSON.parse(_.dataset.clipboard):_.innerText).replace(/\n\n/g,`
`),S=document.createElement("button");S.className="clipboard-button",S.type="button",S.innerHTML=T,S.ariaLabel="Copy source";let c=()=>{navigator.clipboard.writeText(C).then(()=>{S.blur(),S.innerHTML=M,setTimeout(()=>{S.innerHTML=T,S.style.borderColor=""},2e3)},f=>console.error(f))};S.addEventListener("click",c),window.addCleanup(()=>S.removeEventListener("click",c)),w.prepend(S)}}};document.addEventListener("nav",y),document.addEventListener("render",y)})(),(function(){function T(h){return h.document.body.dataset.slug}var M=h=>`${T(window)}-checkbox-${h}`,y=()=>{document.querySelectorAll("input.checkbox-toggle").forEach((h,x)=>{let w=M(x),_=C=>{let S=C.target?.checked?"true":"false";localStorage.setItem(w,S)};h.addEventListener("change",_),window.addCleanup(()=>h.removeEventListener("change",_)),localStorage.getItem(w)==="true"&&(h.checked=!0)})};document.addEventListener("nav",y),document.addEventListener("render",y)})(),(function(){function T(){let y=this.parentElement;y.classList.toggle("is-collapsed");let h=y.getElementsByClassName("callout-content")[0];if(!h)return;let x=y.classList.contains("is-collapsed");h.style.gridTemplateRows=x?"0fr":"1fr"}function M(){let y=document.getElementsByClassName("callout is-collapsible");for(let h of y){let x=h.getElementsByClassName("callout-title")[0],w=h.getElementsByClassName("callout-content")[0];if(!x||!w)continue;x.addEventListener("click",T),window.addCleanup(()=>x.removeEventListener("click",T));let _=h.classList.contains("is-collapsed");w.style.gridTemplateRows=_?"0fr":"1fr"}}document.addEventListener("nav",M),document.addEventListener("render",M)})(),(function(){var T=Object.defineProperty,M=(c,f,E)=>f in c?T(c,f,{enumerable:!0,configurable:!0,writable:!0,value:E}):c[f]=E,y=(c,f,E)=>M(c,typeof f!="symbol"?f+"":f,E);function h(c,f){if(!c)return;function E(b){b.target===this&&(b.preventDefault(),b.stopPropagation(),f())}function F(b){b.key.startsWith("Esc")&&(b.preventDefault(),f())}c?.addEventListener("click",E),window.addCleanup(()=>c?.removeEventListener("click",E)),document.addEventListener("keydown",F),window.addCleanup(()=>document.removeEventListener("keydown",F))}function x(c){for(;c.firstChild;)c.removeChild(c.firstChild)}var w=class{constructor(c,f){y(this,"container",c),y(this,"content",f),y(this,"isDragging",!1),y(this,"startPan",{x:0,y:0}),y(this,"currentPan",{x:0,y:0}),y(this,"scale",1),y(this,"MIN_SCALE",.5),y(this,"MAX_SCALE",3),y(this,"cleanups",[]),this.setupEventListeners(),this.setupNavigationControls(),this.resetTransform()}setupEventListeners(){let c=this.onMouseDown.bind(this),f=this.onMouseMove.bind(this),E=this.onMouseUp.bind(this),F=this.onTouchStart.bind(this),b=this.onTouchMove.bind(this),R=this.onTouchEnd.bind(this),q=this.resetTransform.bind(this);this.container.addEventListener("mousedown",c),document.addEventListener("mousemove",f),document.addEventListener("mouseup",E),this.container.addEventListener("touchstart",F,{passive:!1}),document.addEventListener("touchmove",b,{passive:!1}),document.addEventListener("touchend",R),window.addEventListener("resize",q),this.cleanups.push(()=>this.container.removeEventListener("mousedown",c),()=>document.removeEventListener("mousemove",f),()=>document.removeEventListener("mouseup",E),()=>this.container.removeEventListener("touchstart",F),()=>document.removeEventListener("touchmove",b),()=>document.removeEventListener("touchend",R),()=>window.removeEventListener("resize",q))}cleanup(){for(let c of this.cleanups)c()}setupNavigationControls(){let c=document.createElement("div");c.className="mermaid-controls";let f=this.createButton("+",()=>this.zoom(.1)),E=this.createButton("-",()=>this.zoom(-.1)),F=this.createButton("Reset",()=>this.resetTransform());c.appendChild(E),c.appendChild(F),c.appendChild(f),this.container.appendChild(c)}createButton(c,f){let E=document.createElement("button");return E.textContent=c,E.className="mermaid-control-button",E.addEventListener("click",f),window.addCleanup(()=>E.removeEventListener("click",f)),E}onMouseDown(c){c.button===0&&(this.isDragging=!0,this.startPan={x:c.clientX-this.currentPan.x,y:c.clientY-this.currentPan.y},this.container.style.cursor="grabbing")}onMouseMove(c){this.isDragging&&(c.preventDefault(),this.currentPan={x:c.clientX-this.startPan.x,y:c.clientY-this.startPan.y},this.updateTransform())}onMouseUp(){this.isDragging=!1,this.container.style.cursor="grab"}onTouchStart(c){if(c.touches.length!==1)return;this.isDragging=!0;let f=c.touches[0];this.startPan={x:f.clientX-this.currentPan.x,y:f.clientY-this.currentPan.y}}onTouchMove(c){if(!this.isDragging||c.touches.length!==1)return;c.preventDefault();let f=c.touches[0];this.currentPan={x:f.clientX-this.startPan.x,y:f.clientY-this.startPan.y},this.updateTransform()}onTouchEnd(){this.isDragging=!1}zoom(c){let f=Math.min(Math.max(this.scale+c,this.MIN_SCALE),this.MAX_SCALE),E=this.content.getBoundingClientRect(),F=E.width/2,b=E.height/2,R=f-this.scale;this.currentPan.x-=F*R,this.currentPan.y-=b*R,this.scale=f,this.updateTransform()}updateTransform(){this.content.style.transform=`translate(${this.currentPan.x}px, ${this.currentPan.y}px) scale(${this.scale})`}resetTransform(){let c=this.content.querySelector("svg").getBoundingClientRect(),f=c.width/this.scale,E=c.height/this.scale;this.scale=1,this.currentPan={x:(this.container.clientWidth-f)/2,y:(this.container.clientHeight-E)/2},this.updateTransform()}},_=["--secondary","--tertiary","--gray","--light","--lightgray","--highlight","--dark","--darkgray","--codeFont"],C;async function S(){let c=document.querySelector(".center").querySelectorAll("code.mermaid");if(c.length===0)return;C||(C=await import("https://cdnjs.cloudflare.com/ajax/libs/mermaid/11.4.0/mermaid.esm.min.mjs"));let f=C.default,E=new WeakMap;for(let b of c)E.set(b,b.innerText);async function F(){for(let q of c){q.removeAttribute("data-processed");let O=E.get(q);O&&(q.innerHTML=O)}let b=_.reduce((q,O)=>(q[O]=window.getComputedStyle(document.documentElement).getPropertyValue(O),q),{}),R=document.documentElement.getAttribute("saved-theme")==="dark";f.initialize({startOnLoad:!1,securityLevel:"loose",theme:R?"dark":"base",themeVariables:{fontFamily:b["--codeFont"],primaryColor:b["--light"],primaryTextColor:b["--darkgray"],primaryBorderColor:b["--tertiary"],lineColor:b["--darkgray"],secondaryColor:b["--secondary"],tertiaryColor:b["--tertiary"],clusterBkg:b["--light"],edgeLabelBackground:b["--highlight"]}}),await f.run({nodes:c})}await F(),document.addEventListener("themechange",F),window.addCleanup(()=>document.removeEventListener("themechange",F));for(let b=0;b<c.length;b++){let R=c[b],q=R.parentElement,O=q.querySelector(".clipboard-button"),de=q.querySelector(".expand-button"),ue=window.getComputedStyle(O),ne=O.offsetWidth+parseFloat(ue.marginLeft||"0")+parseFloat(ue.marginRight||"0");de.style.right=`calc(${ne}px + 0.3rem)`,q.prepend(de);let $=q.querySelector("#mermaid-container");if(!$)return;let oe=null,re=()=>{let le=$.querySelector("#mermaid-space"),he=$.querySelector(".mermaid-content");if(!he)return;x(he);let Ce=R.querySelector("svg").cloneNode(!0);he.appendChild(Ce),$.classList.add("active"),le.style.cursor="grab",oe=new w(le,he)},me=()=>{$.classList.remove("active"),oe?.cleanup(),oe=null};de.addEventListener("click",re),h($,me),window.addCleanup(()=>{oe?.cleanup(),de.removeEventListener("click",re)})}}document.addEventListener("nav",S),document.addEventListener("render",S)})(),(function(){var T="note-properties-collapsed";function M(){let y=document.querySelector("details.note-properties");if(!y)return;let h=localStorage.getItem(T);if(h!==null){let w=h==="true";y.open=!w}let x=()=>{localStorage.setItem(T,String(!y.open))};y.addEventListener("toggle",x),typeof window<"u"&&window.addCleanup&&window.addCleanup(()=>{y.removeEventListener("toggle",x)})}document.addEventListener("nav",()=>{M()}),document.addEventListener("render",()=>{M()})})(),(function(){var T=new IntersectionObserver(x=>{for(let w of x){let _=w.target.id,C=document.querySelectorAll(`a[data-for="${_}"]`),S=w.rootBounds?.height;S&&C.length>0&&(w.boundingClientRect.y<S?C.forEach(c=>c.classList.add("in-view")):C.forEach(c=>c.classList.remove("in-view")))}});function M(){this.classList.toggle("collapsed"),this.setAttribute("aria-expanded",this.getAttribute("aria-expanded")==="true"?"false":"true");let x=this.nextElementSibling;x&&x.classList.toggle("collapsed")}function y(){let x=Array.from(document.getElementsByClassName("toc"));for(let w of x){let _=w.querySelector(".toc-header"),C=w.querySelector(".toc-content");if(!_||!C)return;_.addEventListener("click",M);let S=()=>_.removeEventListener("click",M);window.addCleanup&&window.addCleanup(S)}}function h(){y(),T.disconnect(),document.querySelectorAll("h1[id], h2[id], h3[id], h4[id], h5[id], h6[id]").forEach(x=>T.observe(x))}document.addEventListener("nav",h),document.addEventListener("render",h)})(),(function(){document.addEventListener("nav",T=>{const M=new IntersectionObserver(w=>{for(const _ of w){const C=_.target.parentElement;if(!C)return;_.isIntersecting?C.classList.remove("gradient-active"):C.classList.add("gradient-active")}}),y=document.getElementById("list-0");if(!y)return;const h=y.querySelector(".overflow-end");if(!h)return;M.observe(h);const x=()=>M.disconnect();window.addCleanup&&window.addCleanup(x)})})(),(function(){function T(){let M=document.getElementById("skyLakeBackdrop"),y=document.getElementById("skyCrown"),h=document.getElementById("glCanvas"),x=document.getElementById("stage"),w=document.getElementById("mediumToggle"),_=document.getElementById("soundToggle"),C=document.getElementById("themeToggle"),S=window.matchMedia("(prefers-reduced-motion: reduce)").matches,c=null,f=!0;try{f=localStorage.getItem("nill-csw-sound")!=="off"}catch{f=!0}function E(){_&&(_.textContent=f?"sound":"muted",_.setAttribute("aria-pressed",String(f)))}E();function F(){if(!f)return null;if(!c){let e=window.AudioContext||window.webkitAudioContext;if(!e)return null;c=new e}return c.state==="suspended"&&c.resume().catch(()=>{}),c}let b=[293.66,329.63,369.99,440,493.88,587.33,659.25];function R(e=.5){let n=F();if(!n)return;let t=n.currentTime,a=Math.max(0,Math.min(1,e)),i=n.createOscillator(),u=n.createGain();i.type="sine",i.frequency.setValueAtTime(1480+a*420,t),i.frequency.exponentialRampToValueAtTime(980+a*280,t+.045),u.gain.setValueAtTime(1e-4,t),u.gain.linearRampToValueAtTime(.007,t+.004),u.gain.exponentialRampToValueAtTime(1e-4,t+.05),i.connect(u),u.connect(n.destination),i.start(t),i.stop(t+.055)}function q(e=.5,n=1,t=3.2){let a=F();if(!a)return;let i=a.currentTime,u=Math.max(0,Math.min(1,e)),g=Math.max(.45,Math.min(1.15,3.2/Math.max(1.8,t))),d=a.createGain();if(d.gain.setValueAtTime(.58*n*g,i),a.createStereoPanner){let N=a.createStereoPanner();N.pan.setValueAtTime((u-.5)*.72,i),d.connect(N),N.connect(a.destination)}else d.connect(a.destination);let l=a.createOscillator(),v=a.createGain();l.type="sine",l.frequency.setValueAtTime(185+u*42,i),l.frequency.exponentialRampToValueAtTime(82,i+.026),v.gain.setValueAtTime(1e-4,i),v.gain.linearRampToValueAtTime(.022,i+.004),v.gain.exponentialRampToValueAtTime(1e-4,i+.03),l.connect(v),v.connect(d),l.start(i),l.stop(i+.034);let s=i+.042,r=520+u*350+(t-3.2)*38+(Math.random()-.5)*55,m=a.createOscillator(),p=a.createGain();m.type="sine",m.frequency.setValueAtTime(Math.max(360,r),s),m.frequency.exponentialRampToValueAtTime(Math.max(700,r*1.94),s+.054),p.gain.setValueAtTime(1e-4,s),p.gain.linearRampToValueAtTime(.044,s+.006),p.gain.exponentialRampToValueAtTime(1e-4,s+.085),m.connect(p),p.connect(d),m.start(s),m.stop(s+.09);let P=Math.min(b.length-1,Math.floor(u*b.length)),k=b[P];[2,3,4].forEach((N,Le)=>{let j=i+.055+Le*.036,te=a.createOscillator(),ae=a.createGain();te.type="sine",te.frequency.setValueAtTime(k*N,j),ae.gain.setValueAtTime(1e-4,j),ae.gain.linearRampToValueAtTime(.0072/(Le+1),j+.006),ae.gain.exponentialRampToValueAtTime(1e-4,j+.24),te.connect(ae),ae.connect(d),te.start(j),te.stop(j+.26)});let A=i+.06,L=a.createOscillator(),B=a.createOscillator(),D=a.createBiquadFilter(),z=a.createGain(),U=a.createGain();L.type="sine",B.type="sine",L.frequency.setValueAtTime(k,A),B.frequency.setValueAtTime(k*1.5,A),U.gain.setValueAtTime(.28,A),D.type="lowpass",D.frequency.setValueAtTime(1320,A),D.frequency.exponentialRampToValueAtTime(480,A+1.45),z.gain.setValueAtTime(1e-4,A),z.gain.linearRampToValueAtTime(.013,A+.055),z.gain.exponentialRampToValueAtTime(1e-4,A+1.5),L.connect(D),B.connect(U),U.connect(D),D.connect(z),z.connect(d),L.start(A),B.start(A),L.stop(A+1.55),B.stop(A+1.55)}_?.addEventListener("click",e=>{e.stopPropagation(),f=!f;try{localStorage.setItem("nill-csw-sound",f?"on":"off")}catch{}E(),f&&R(.5)});let O=.34,de=.068,ue=.56,ne=1.45,$=3.6,oe=8,re=900,me=11,le=6,he=.055,Ce=220,gt=.64,ie=document.body.classList.contains("compact-crown"),ge=document.documentElement.dataset.theme==="dusk"?1:0,I=[],Q=[],V=[],fe=null,xe=null,xt=performance.now(),Ee=0,J=ge,ve=ge,ye=0,Pe=0,Z=ie?1:0,Ae=ie?1:0,Se={from:ge,to:ge,startSec:0},Ne={from:0,to:0,startSec:0},Oe={from:Z,to:Ae,startSec:0};function we(){return(performance.now()-xt)*.001}function We(){return O+(de-O)*Z}function yt(e){let n=Math.max(0,Math.min(1,e));if(n===0||n===1)return n;let t=.25,a=.08,i=.2,u=1,g=1-3*i+3*t,d=3*i-6*t,l=3*t,v=1-3*u+3*a,s=3*u-6*a,r=3*a,m=n;for(let p=0;p<6;p++){let P=((g*m+d)*m+l)*m-n,k=(3*g*m+2*d)*m+l;if(Math.abs(k)<1e-6)break;m=Math.max(0,Math.min(1,m-P/k))}return((v*m+s)*m+r)*m}function Te(e,n,t){e.to!==t&&(e.from=n,e.to=t,e.startSec=we())}function Be(e,n){if(S||e.from===e.to)return e.to;let t=(n-e.startSec)/gt;return t>=1?(e.from=e.to,e.to):e.from+(e.to-e.from)*yt(t)}function se(e,n,t,a){if(t<=.25)return null;let i=ne/t,u=e*i,g=(n-ue)*i,d=.5+u/(2*a),l=We()-g*.5;return{ndcX:d*2-1,ndcY:1-l*2,uvX:d,uvY:l,scale:i,depth:t}}let wt=`
attribute vec2 a_pos;
varying vec2 v_uv;
void main(){v_uv=a_pos*0.5+0.5;v_uv.y=1.0-v_uv.y;gl_Position=vec4(a_pos,0.0,1.0);}`,bt=`
precision highp float;
varying vec2 v_uv;
uniform vec2 u_res;
uniform float u_time;
uniform float u_dusk;
uniform float u_md;
uniform float u_compact;
uniform float u_idleScale;
uniform int u_splashCount;
uniform vec4 u_splashes[8];
const float HORIZON_FULL=0.34;
const float HORIZON_COMPACT=0.068;
const float CAM_H=0.56;
const float FOCAL=1.45;
float hash(vec2 p){vec3 p3=fract(vec3(p.xyx)*0.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
float noise(vec2 p){vec2 i=floor(p);vec2 f=fract(p);vec2 u=f*f*(3.0-2.0*f);return mix(mix(hash(i),hash(i+vec2(1.0,0.0)),u.x),mix(hash(i+vec2(0.0,1.0)),hash(i+vec2(1.0,1.0)),u.x),u.y);}
float fbm3(vec2 p){float v=0.0;float a=0.56;mat2 rot=mat2(0.84,0.54,-0.54,0.84);for(int i=0;i<3;i++){v+=a*noise(p);p=rot*p*1.9+vec2(2.7,1.9);a*=0.46;}return v;}
float bayer4(vec2 cell){vec2 p=mod(floor(cell),4.0);float x=p.x;float y=p.y;float idx=0.0;if(y<0.5){idx=x<0.5?0.0:(x<1.5?8.0:(x<2.5?2.0:10.0));}else if(y<1.5){idx=x<0.5?12.0:(x<1.5?4.0:(x<2.5?14.0:6.0));}else if(y<2.5){idx=x<0.5?3.0:(x<1.5?11.0:(x<2.5?1.0:9.0));}else{idx=x<0.5?15.0:(x<1.5?7.0:(x<2.5?13.0:5.0));}return(idx+0.5)/16.0;}
vec3 sampleSkyBase(float az,float elev,float breath,float dusk){
  float alt=clamp(elev/0.88,0.0,1.0);
  float hBlend=pow(1.0-alt,0.68);
  float sunSide=smoothstep(-1.35,1.45,az);
  float sunGlow=sunSide*pow(1.0-alt,1.35);
  vec3 mZenith=mix(vec3(0.735,0.838,0.932),vec3(0.835,0.892,0.946),sunSide*0.72);
  vec3 mHoriz=mix(vec3(0.922,0.945,0.962),vec3(0.976,0.964,0.946),sunSide);
  vec3 mCol=mix(mZenith,mHoriz+breath,hBlend);
  float blushBand=exp(-pow((alt-0.11)/0.16,2.0))*(0.28+0.72*sunSide);
  mCol=mix(mCol,vec3(0.976,0.938,0.922),blushBand*0.22);
  mCol=mix(mCol,vec3(0.988,0.980,0.966),sunGlow*0.22);
  vec3 dZenith=mix(vec3(0.020,0.038,0.078),vec3(0.032,0.048,0.092),sunSide*0.72);
  vec3 dHoriz=mix(vec3(0.048,0.076,0.132),vec3(0.072,0.090,0.146),sunSide);
  vec3 dCol=mix(dZenith,dHoriz+breath*0.35,hBlend);
  float dBlush=exp(-pow((alt-0.08)/0.14,2.0))*(0.25+0.75*sunSide);
  dCol=mix(dCol,vec3(0.104,0.092,0.148),dBlush*0.22);
  return mix(mCol,dCol,dusk);
}
vec3 applySkyMist(vec3 base,float az,float elev,float tDrift,float dusk){
  float alt=clamp(elev/0.88,0.0,1.0);
  float seamFade=smoothstep(0.02,0.28,alt);
  vec3 col=base;
  if(seamFade>0.002){
    vec2 cp=vec2(az*0.56+alt*0.22+tDrift*0.012,alt*1.10-tDrift*0.004);
    float veil=fbm3(cp+vec2(0.5,tDrift*0.005));
    float mist=smoothstep(0.36,0.90,veil)*seamFade;
    vec3 mistCol=mix(vec3(0.996,0.992,0.984),vec3(0.420,0.560,0.740),dusk);
    col=mix(col,mistCol,mist*mix(0.14,0.032,dusk));
  }
  if(dusk>0.02&&elev>0.04){
    vec2 sUv=vec2(az*10.5,elev*18.0);
    vec2 cell=floor(sUv);
    vec2 f=fract(sUv);
    float rnd=hash(cell+vec2(17.3,9.1));
    float cluster=noise(cell*0.28+vec2(4.2,1.7));
    float thresh=mix(0.988,0.968,smoothstep(0.32,0.78,cluster));
    if(rnd>thresh){
      vec2 center=vec2(0.15+0.70*hash(cell+vec2(3.7,1.9)),0.15+0.70*hash(cell+vec2(8.2,5.4)));
      float d=length(f-center);
      float core=exp(-d*d*760.0)+0.12*exp(-d*d*140.0);
      float u=clamp((rnd-thresh)/max(0.001,1.0-thresh),0.0,1.0);
      float mag=mix(0.18,0.92,pow(u,2.4));
      float twinkle=0.78+0.22*sin(tDrift*(0.7+u*1.6)+rnd*62.8);
      float elevMask=smoothstep(0.05,0.24,elev);
      vec3 starTint=hash(cell+vec2(4.1,7.3))>0.72?vec3(0.99,0.93,0.85):vec3(0.86,0.94,1.00);
      col+=starTint*core*twinkle*elevMask*mag*dusk;
    }
  }
  return col;
}
vec3 thinFilm(float phase,float dusk){
  vec3 iris=0.5+0.5*cos(phase+vec3(0.0,2.08,4.18));
  return iris*mix(vec3(0.93,0.97,1.00),vec3(0.72,0.88,1.00),dusk);
}
vec3 applyRippleColor(vec3 col,vec3 br,float bayer,float cellFrame,float sx,float qWz,float negSy,float tDrift,float dusk){
  float pixCrest=step(bayer,br.y*0.80)*smoothstep(0.08,0.22,br.y)*cellFrame;
  float pixTrough=step(bayer,br.z*0.72)*smoothstep(0.08,0.22,br.z)*cellFrame;
  if(pixCrest+pixTrough<0.001)return col;
  float sunSide=smoothstep(-1.25,1.35,sx);
  float nearDepth=smoothstep(0.06,0.42,negSy);
  vec3 pearl=thinFilm(qWz*1.45+sx*1.3-tDrift*0.28,dusk);
  vec3 mCrest=mix(mix(vec3(0.92,0.96,1.00),vec3(1.00,0.96,0.91),sunSide),pearl,0.24);
  vec3 mTrough=mix(vec3(0.36,0.62,0.82),vec3(0.56,0.64,0.78),sunSide);
  vec3 dCrest=mix(mix(vec3(0.54,0.78,0.96),vec3(0.78,0.66,0.84),sunSide),pearl,0.28);
  vec3 dTrough=mix(vec3(0.014,0.036,0.086),vec3(0.062,0.042,0.105),sunSide);
  float depthAmp=mix(0.62,1.12,nearDepth);
  col=mix(col,mix(mTrough,dTrough,dusk),pixTrough*mix(0.24,0.28,dusk)*depthAmp);
  col=mix(col,mix(mCrest,dCrest,dusk),pixCrest*mix(0.28,0.24,dusk)*depthAmp);
  return col;
}
vec3 travellingLakeBreeze(float wx,float wz,float negSy,float tDrift,float idleScale){
  if(idleScale<0.01)return vec3(0.0);
  float band=smoothstep(0.025,0.14,negSy)*smoothstep(0.62,0.22,negSy);
  if(band<0.002)return vec3(0.0);
  float travelZ=wz+tDrift*0.22;
  float travelX=wx-tDrift*0.11;
  float patch1=smoothstep(0.52,0.84,noise(vec2(travelX*0.48,travelZ*0.55)));
  float patch2=smoothstep(0.56,0.86,noise(vec2(travelX*0.38+9.2,travelZ*0.44-5.1)));
  float gust=clamp(patch1+patch2*0.7,0.0,1.0)*band;
  if(gust<0.01)return vec3(0.0);
  float phase1=travelZ*15.5+travelX*1.4+sin(travelX*2.1+travelZ*0.9)*1.35;
  float phase2=travelZ*24.0-travelX*1.8+cos(travelX*3.1-travelZ*1.2)*1.1;
  float arcBreak=smoothstep(0.28,0.78,noise(vec2(travelX*1.65,travelZ*2.1)));
  float wave=(sin(phase1)*0.65+sin(phase2)*0.35)*arcBreak;
  return vec3(wave*0.028*gust,smoothstep(0.24,0.86,wave)*gust,smoothstep(0.24,0.86,-wave)*gust);
}
vec3 waveTrain3D(float r,float dt,float speed,float k,float width0,float spread,float dampT,float dampR){
  if(dt<=0.0)return vec3(0.0);
  float dr=r-dt*speed;
  float w=width0+dt*spread;
  float dr2=(dr*dr)/(w*w);
  if(dr2>6.5)return vec3(0.0);
  float env=exp(-dr2-dt*dampT-r*dampR);
  if(env<0.0005)return vec3(0.0);
  float phase=r*k-dt*(speed*k*1.08);
  float s=sin(phase);
  return vec3(s*env,cos(phase)*env,-s*env);
}
vec3 sampleSplashAtmosphere(float sx,float sy,float tNow,int splashCount){
  float halo=0.0;float wave=0.0;float phaseAcc=0.0;
  for(int i=0;i<8;i++){
    if(i>=splashCount)break;
    vec4 sp=u_splashes[i];
    float dt=tNow-sp.z;
    if(dt<=0.0||dt>5.2)continue;
    float invZ=FOCAL/max(0.5,sp.y);
    vec2 origin=vec2(sp.x*invZ,-CAM_H*invZ);
    vec2 dp=vec2(sx,sy)-origin;
    float yScale=mix(1.22,0.86,smoothstep(-0.28,0.36,dp.y));
    float rad=length(vec2(dp.x,dp.y*yScale));
    float ringR=dt*0.48;
    float ringW=0.30+dt*0.22;
    float ring=exp(-pow((rad-ringR)/ringW,2.0));
    float bloom=exp(-(rad*rad)/(0.18+dt*0.36))*0.58;
    float timeEnv=smoothstep(0.0,0.16,dt)*exp(-dt*0.88)*sp.w;
    float e=(ring+bloom)*timeEnv;
    halo+=e;
    float ph=rad*7.2-dt*4.2;
    wave+=sin(ph)*ring*timeEnv;
    phaseAcc+=ph*e;
  }
  return vec3(halo,wave,phaseAcc/max(halo,0.0001));
}
void main(){
  vec2 uv=v_uv;
  float aspect=u_res.x/max(1.0,u_res.y);
  float tDrift=u_time*u_idleScale;
  float breath=sin(tDrift*0.34)*0.007;
  float horizY=mix(HORIZON_FULL,HORIZON_COMPACT,u_compact);
  float fadeEnd=mix(0.95,0.225,u_compact);
  float fadeStart=mix(0.44,0.095,u_compact);
  float fadePow=mix(0.72,1.05,u_compact);
  float alpha=pow(smoothstep(fadeEnd,fadeStart,uv.y),fadePow);
  if(alpha<0.001){gl_FragColor=vec4(0.0);return;}
  float sx=(uv.x-0.5)*2.0*aspect;
  float sy=(horizY-uv.y)*2.0;
  float cellPx=max(2.0,floor(min(u_res.x,u_res.y)/380.0));
  vec2 cellIdx=floor(gl_FragCoord.xy/cellPx);
  vec2 cellLocal=fract(gl_FragCoord.xy/cellPx);
  float cellFrame=smoothstep(0.0,0.06,cellLocal.x)*smoothstep(1.0,0.94,cellLocal.x)*smoothstep(0.0,0.06,cellLocal.y)*smoothstep(1.0,0.94,cellLocal.y);
  vec2 qUv=(cellIdx+0.5)*cellPx/u_res;
  qUv.y=1.0-qUv.y;
  float qSx=(qUv.x-0.5)*2.0*aspect;
  float qSy=(horizY-qUv.y)*2.0;
  float bayer=bayer4(cellIdx);
  if(u_splashCount==0){
    vec3 col;
    if(sy>=0.0){
      col=applySkyMist(sampleSkyBase(sx,sy,breath,u_dusk),sx,sy,tDrift,u_dusk);
    }else{
      float negSy=max(0.008,-sy);
      float qNegSy=max(0.008,-qSy);
      float tHitQ=CAM_H/qNegSy;
      float qWz=tHitQ*FOCAL;
      float qWx=qSx*tHitQ;
      vec3 br=travellingLakeBreeze(qWx,qWz,qNegSy,tDrift,u_idleScale);
      float morningEase=mix(1.0,0.32,smoothstep(0.14,0.64,negSy)*(1.0-u_dusk));
      float reflElev=max(0.0,negSy*morningEase+br.x*mix(0.65,1.35,u_dusk));
      col=applySkyMist(sampleSkyBase(sx,reflElev,breath,u_dusk),sx,reflElev,tDrift,u_dusk);
      float fresnelDrop=smoothstep(0.0,0.36,negSy)*mix(0.025,0.11,u_dusk);
      vec3 deepWater=mix(vec3(0.88,0.92,0.95),vec3(0.014,0.026,0.050),u_dusk);
      col=mix(col,deepWater,fresnelDrop);
      col=applyRippleColor(col,br,bayer,cellFrame,sx,qWz,negSy,tDrift,u_dusk);
    }
    col+=(hash(gl_FragCoord.xy)-0.5)*0.0035;
    gl_FragColor=vec4(clamp(col,0.0,1.0)*alpha,alpha);
    return;
  }
  vec3 col;
  vec3 atm=sampleSplashAtmosphere(sx,sy,u_time,u_splashCount);
  if(sy>=0.0){
    col=applySkyMist(sampleSkyBase(sx,sy,breath,u_dusk),sx,sy,tDrift,u_dusk);
  }else{
    float qNegSy=max(0.006,-qSy);
    float tHit=CAM_H/qNegSy;
    float wz=tHit*FOCAL;
    float wx=qSx*tHit;
    float distFade=exp(-max(0.0,wz-6.5)*0.16)*smoothstep(0.006,0.055,qNegSy);
    float totalH=0.0;vec2 totalGrad=vec2(0.0);float totalLap=0.0;float totalEnergy=0.0;float activeCount=0.0;
    for(int i=0;i<8;i++){
      if(i>=u_splashCount)break;
      vec4 sp=u_splashes[i];
      float dt=u_time-sp.z;
      if(dt<=0.0||dt>6.4)continue;
      float str=sp.w*smoothstep(6.4,5.2,dt);
      if(str<0.001)continue;
      vec2 diff=vec2(wx-sp.x,wz-sp.y);
      float r=length(diff);
      if(r>dt*2.2+1.1)continue;
      vec2 dir=diff/max(r,0.0001);
      float cavEnv=exp(-dt*10.5)*str;
      if(cavEnv>0.003&&r<0.85){
        float cav=(-1.15*exp(-r*r*14.0)+0.65*exp(-pow((r-0.22-dt*0.9)/0.16,2.0)))*cavEnv;
        totalH+=cav*0.55;totalGrad+=dir*(cav*0.65);totalEnergy+=abs(cav)*0.7;
      }
      vec3 cap=waveTrain3D(r,dt,2.15,16.5,0.22,0.26,1.18,0.30)*0.36;
      vec3 mainW=waveTrain3D(r,dt,1.32,8.2,0.34,0.30,0.56,0.19)*0.88;
      vec3 grav=waveTrain3D(r,dt,0.78,4.1,0.48,0.28,0.44,0.16)*0.46;
      vec3 reb=waveTrain3D(r,dt-0.25,1.18,10.2,0.30,0.28,0.68,0.22)*0.48;
      vec3 sumW=(cap+mainW+grav+reb)*str*distFade;
      float e=abs(sumW.x)+abs(sumW.y)*0.52;
      if(e>0.075)activeCount+=1.0;
      totalH+=sumW.x;totalGrad+=dir*sumW.y;totalLap+=sumW.z;totalEnergy+=e;
    }
    float negSyC=max(0.008,-sy);
    float fresnelDrop=smoothstep(0.0,0.36,negSyC)*mix(0.025,0.11,u_dusk);
    vec3 deepWater=mix(vec3(0.88,0.92,0.95),vec3(0.014,0.026,0.050),u_dusk);
    float morningEase=mix(1.0,0.32,smoothstep(0.14,0.64,negSyC)*(1.0-u_dusk));
    vec3 br=travellingLakeBreeze(wx,wz,qNegSy,tDrift,u_idleScale);
    if(totalEnergy<0.004){
      float reflElev=max(0.0,negSyC*morningEase+br.x*mix(0.65,1.35,u_dusk));
      col=applySkyMist(sampleSkyBase(sx,reflElev,breath,u_dusk),sx,reflElev,tDrift,u_dusk);
      col=mix(col,deepWater,fresnelDrop);
      col=applyRippleColor(col,br,bayer,cellFrame,sx,wz,negSyC,tDrift,u_dusk);
    }else{
      float slopeMag=length(totalGrad);
      float interferenceBoost=smoothstep(1.1,2.0,activeCount)*smoothstep(0.08,0.62,abs(totalH));
      float quantMask=smoothstep(0.04,0.42,totalEnergy);
      float baseSx=mix(sx,qSx,quantMask*0.78);
      float baseElev=mix(-sy,-qSy,quantMask*0.78)*morningEase;
      float tiltZ=totalGrad.y+br.x*0.8;
      float tiltX=totalGrad.x;
      float ch=0.22*(1.0-0.3*u_md);
      float reflAz=baseSx+tiltX*0.20;
      vec3 skyRGB=vec3(
        sampleSkyBase(reflAz+tiltX*0.04,max(0.0,baseElev+tiltZ*0.50*(1.0+ch)),breath,u_dusk).r,
        sampleSkyBase(reflAz,max(0.0,baseElev+tiltZ*0.50),breath,u_dusk).g,
        sampleSkyBase(reflAz-tiltX*0.04,max(0.0,baseElev+tiltZ*0.50*(1.0-ch)),breath,u_dusk).b
      );
      col=applySkyMist(skyRGB,reflAz,max(0.0,baseElev+tiltZ*0.50),tDrift,u_dusk);
      float grazing=pow(1.0-clamp(-sy*0.9,0.0,1.0),2.4);
      vec3 skyGlare=mix(vec3(0.996,0.998,1.0),vec3(0.76,0.89,1.0),u_dusk);
      vec3 lakeDepthCol=mix(vec3(0.56,0.72,0.84),vec3(0.03,0.06,0.11),u_dusk);
      float energyRamp=smoothstep(0.03,0.38,totalEnergy);
      col=mix(col,skyGlare,clamp(-tiltZ*0.95,0.0,1.0)*(0.28+0.38*grazing)*energyRamp);
      col=mix(col,lakeDepthCol,clamp(tiltZ*0.95,0.0,1.0)*mix(0.24,0.36,u_dusk)*energyRamp);
      float caustic=smoothstep(0.05,0.92,max(0.0,-totalLap));
      float crestSignal=clamp(caustic*0.68+slopeMag*0.56+interferenceBoost*0.62,0.0,1.0);
      float pixLit=step(bayer,crestSignal*0.92)*smoothstep(0.05,0.15,crestSignal);
      float filmPhase=totalH*3.8+slopeMag*3.2+wx*0.8+tDrift*0.12;
      vec3 pearl=thinFilm(filmPhase,u_dusk);
      vec3 mPixCol=mix(vec3(0.22,0.48,0.68),pearl,0.56+interferenceBoost*0.28);
      vec3 dPixCol=mix(vec3(0.62,0.84,0.98),pearl,0.52+interferenceBoost*0.28);
      vec3 pixCol=mix(mix(mPixCol,dPixCol,u_dusk),skyGlare,interferenceBoost*0.58);
      float pixAlpha=pixLit*cellFrame*mix(0.28,0.44,u_dusk)*(0.65+0.55*crestSignal);
      col=mix(col,pixCol,clamp(pixAlpha,0.0,0.62));
      float idleKeep=1.0-smoothstep(0.015,0.24,totalEnergy);
      col=mix(col,deepWater,mix(fresnelDrop,fresnelDrop*0.65,1.0-idleKeep));
      if(idleKeep>0.005){
        col=applyRippleColor(col,vec3(br.x,br.y*idleKeep,br.z*idleKeep),bayer,cellFrame,sx,wz,negSyC,tDrift,u_dusk);
      }
    }
  }
  if(atm.x>0.0005){
    vec3 pearl=thinFilm(atm.z*0.55+sx*1.1+tDrift*0.12,u_dusk);
    vec3 airGlow=mix(vec3(0.992,0.996,1.0),vec3(0.68,0.85,0.99),u_dusk);
    vec3 atmCol=mix(airGlow,pearl,mix(0.52,0.56,u_dusk));
    float waveMod=0.82+0.18*clamp(atm.y,-1.0,1.0);
    float atmAmt=(1.0-exp(-atm.x*0.30))*mix(0.18,0.22,u_dusk)*waveMod;
    col=mix(col,atmCol,atmAmt);
  }
  col+=(hash(gl_FragCoord.xy)-0.5)*0.0035;
  gl_FragColor=vec4(clamp(col,0.0,1.0)*alpha,alpha);
}`,Lt=`
attribute vec2 a_corner;
attribute vec2 a_screenPos;
attribute vec3 a_cov;
attribute vec4 a_color;
uniform vec2 u_res;
varying vec2 v_centerPx;
varying vec3 v_cov;
varying vec4 v_color;
void main(){
  float c=cos(a_cov.z);float s=sin(a_cov.z);
  vec2 scaled=a_corner*a_cov.xy*2.4;
  vec2 rotPx=vec2(scaled.x*c-scaled.y*s,scaled.x*s+scaled.y*c);
  v_centerPx=(a_screenPos*0.5+0.5)*u_res;
  v_cov=a_cov;v_color=a_color;
  gl_Position=vec4(a_screenPos+(rotPx/u_res)*2.0,0.0,1.0);
}`,Et=`
precision highp float;
varying vec2 v_centerPx;
varying vec3 v_cov;
varying vec4 v_color;
uniform vec2 u_res;
float bayer4(vec2 cell){vec2 p=mod(floor(cell),4.0);float x=p.x;float y=p.y;float idx=0.0;if(y<0.5){idx=x<0.5?0.0:(x<1.5?8.0:(x<2.5?2.0:10.0));}else if(y<1.5){idx=x<0.5?12.0:(x<1.5?4.0:(x<2.5?14.0:6.0));}else if(y<2.5){idx=x<0.5?3.0:(x<1.5?11.0:(x<2.5?1.0:9.0));}else{idx=x<0.5?15.0:(x<1.5?7.0:(x<2.5?13.0:5.0));}return(idx+0.5)/16.0;}
void main(){
  float cellPx=max(2.0,floor(min(u_res.x,u_res.y)/380.0));
  vec2 cellIdx=floor(gl_FragCoord.xy/cellPx);
  vec2 cellLocal=fract(gl_FragCoord.xy/cellPx);
  vec2 cellCenterPx=(cellIdx+0.5)*cellPx;
  vec2 dPx=cellCenterPx-v_centerPx;
  float c=cos(-v_cov.z);float s=sin(-v_cov.z);
  vec2 normP=vec2(dPx.x*c-dPx.y*s,dPx.x*s+dPx.y*c)/max(v_cov.xy,vec2(1.0));
  float r2=dot(normP,normP);
  if(r2>5.76)discard;
  float g=exp(-0.5*r2);
  float bayer=bayer4(cellIdx);
  float coreMask=smoothstep(0.32,0.62,g);
  float fringeDensity=g*v_color.a;
  float fringeLit=step(bayer,fringeDensity*1.15)*smoothstep(0.07,0.22,fringeDensity);
  float presence=max(coreMask,fringeLit*0.72);
  if(presence<0.04)discard;
  float cellFrame=smoothstep(0.0,0.06,cellLocal.x)*smoothstep(1.0,0.94,cellLocal.x)*smoothstep(0.0,0.06,cellLocal.y)*smoothstep(1.0,0.94,cellLocal.y);
  float a=clamp((0.28+0.64*g)*v_color.a*presence*cellFrame,0.0,0.82);
  if(a<0.01)discard;
  gl_FragColor=vec4(v_color.rgb*a,a);
}`,o=h?h.getContext("webgl",{alpha:!0,premultipliedAlpha:!0,antialias:!0,preserveDrawingBuffer:!1}):null,H=null,G={},ze=null,Re=-1,ee=null,Ze={},Fe=null,Y={},X=new Float32Array(re*le*me);function Ge(e,n){if(!o)return null;let t=o.createShader(e);return t?(o.shaderSource(t,n),o.compileShader(t),o.getShaderParameter(t,o.COMPILE_STATUS)?t:(console.error("Shader compile error:",o.getShaderInfoLog(t)),null)):null}function je(e,n){if(!o)return null;let t=Ge(o.VERTEX_SHADER,e),a=Ge(o.FRAGMENT_SHADER,n);if(!t||!a)return null;let i=o.createProgram();return i?(o.attachShader(i,t),o.attachShader(i,a),o.linkProgram(i),o.getProgramParameter(i,o.LINK_STATUS)?i:(console.error("Program link error:",o.getProgramInfoLog(i)),null)):null}function At(){return!o||(H=je(wt,bt),ee=je(Lt,Et),!H||!ee)?!1:(ze=o.createBuffer(),o.bindBuffer(o.ARRAY_BUFFER,ze),o.bufferData(o.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),o.STATIC_DRAW),Re=o.getAttribLocation(H,"a_pos"),G={res:o.getUniformLocation(H,"u_res"),time:o.getUniformLocation(H,"u_time"),dusk:o.getUniformLocation(H,"u_dusk"),md:o.getUniformLocation(H,"u_md"),compact:o.getUniformLocation(H,"u_compact"),idleScale:o.getUniformLocation(H,"u_idleScale"),splashCount:o.getUniformLocation(H,"u_splashCount"),splashes:o.getUniformLocation(H,"u_splashes[0]")},Fe=o.createBuffer(),o.bindBuffer(o.ARRAY_BUFFER,Fe),o.bufferData(o.ARRAY_BUFFER,X.byteLength,o.DYNAMIC_DRAW),Y={corner:o.getAttribLocation(ee,"a_corner"),screenPos:o.getAttribLocation(ee,"a_screenPos"),cov:o.getAttribLocation(ee,"a_cov"),color:o.getAttribLocation(ee,"a_color")},Ze={res:o.getUniformLocation(ee,"u_res")},!0)}let Me=At();function Ke(){return Math.min(window.devicePixelRatio||1,2)}function pe(){Me&&(xe!==null&&(clearTimeout(xe),xe=null),fe===null&&(Ee=we(),fe=requestAnimationFrame(qe)))}function $e(){if(!M||!h)return;let e=M.getBoundingClientRect(),n=Ke(),t=Math.max(1,Math.round(e.width*n)),a=Math.max(1,Math.round(e.height*n));(h.width!==t||h.height!==a)&&(h.width=t,h.height=a),Me&&o&&o.viewport(0,0,t,a),pe()}function Qe(e,n){return e>.5?n==="drop"?[.76,.9,1]:n==="interfere"?[.86,.94,1]:n==="jet"?[.84,.94,1]:[.64,.84,.98]:n==="drop"?[.42,.68,.86]:n==="interfere"?[.34,.62,.8]:n==="jet"?[.96,.985,1]:[.44,.7,.86]}function Je(e,n,t,a=1,i=!0){let u=we(),g=Math.round(18*a);for(let v=0;v<g;v++){let s=v/g*Math.PI*2+(Math.random()-.5)*.14,r=(.36+Math.random()*.3)*a,m=(.38+Math.random()*.34)*a;V.push({x:e+Math.cos(s)*.04,y:.008,z:n+Math.sin(s)*.04,vx:Math.cos(s)*r,vy:m,vz:Math.sin(s)*r,age:0,delay:Math.random()*.022,life:.36+Math.random()*.24,major:(1.65+Math.random()*1.15)*a,minor:(1+Math.random()*.42)*a,alpha:(.46+Math.random()*.24)*a,kind:"crown",hueShift:Math.random()*6.28,gravity:3.4})}let d=Math.round(10*a);for(let v=0;v<d;v++){let s=v/Math.max(1,d-1),r=(.48+s*.74)*a,m=(1-s*.65)*.045,p=Math.random()*Math.PI*2;V.push({x:e+Math.cos(p)*.01,y:.004,z:n+Math.sin(p)*.01,vx:Math.cos(p)*m,vy:r,vz:Math.sin(p)*m,age:0,delay:.048+s*.036,life:.34+s*.24,major:(1.5+(1-s)*1.1)*a,minor:(.95+s*.35)*a,alpha:(.54+s*.24)*a,kind:"jet",hueShift:s*2.4,gravity:3.9})}let l=Math.round(14*a);for(let v=0;v<l;v++){let s=v/l*Math.PI*2+Math.random()*.1,r=(.78+Math.random()*.38)*a;V.push({x:e,y:.004,z:n,vx:Math.cos(s)*r,vy:.025*Math.random(),vz:Math.sin(s)*r,age:0,delay:.03+Math.random()*.04,life:.84+Math.random()*.56,major:(2.4+Math.random()*1.45)*a,minor:.95*a,alpha:.36*a,kind:"surface",hueShift:s,gravity:.2})}V.length>re*.48&&V.splice(0,V.length-Math.floor(re*.48)),I.push({wx:e,wz:n,t0:u,strength:a,lastInterfereEmit:0}),I.length>oe&&I.shift(),i&&q(t,a,n),pe()}function St(e,n,t=1,a=!0){if(!h)return;let i=h.width/Math.max(1,h.height),u=(e-.5)*2*i,g=(We()-n)*2;if(g>.035){let d=$+Z*2.2+(Math.random()-.5)*.25,l=u*(d/ne),v=Math.max(.18,ue+g*(d/ne));Q.push({wx:l,wz:d,y:v,vy:-.22,startY:v,normX:e,strength:Math.min(1.25,t*(.92+v*.12)),withAudio:a,age:0,trail:[]}),a&&R(e),pe()}else{let d=Math.max(.085,-g),l=6.4+Z*2.2,v=Math.max(2,Math.min(l,ue*ne/d)),s=u*(v/ne);Je(s,v,e,t,a)}}function Mt(e){if(I.length<2)return;let n=1.32;for(let t=0;t<I.length;t++){let a=I[t],i=e-a.t0;if(i<.08||i>3.6)continue;let u=i*n;for(let g=t+1;g<I.length;g++){let d=I[g],l=e-d.t0;if(l<.08||l>3.6||e-d.lastInterfereEmit<.085)continue;let v=l*n,s=d.wx-a.wx,r=d.wz-a.wz,m=Math.hypot(s,r);if(m>.12&&m<u+v&&m>Math.abs(u-v)){d.lastInterfereEmit=e;let p=(u*u-v*v+m*m)/(2*m),P=Math.sqrt(Math.max(0,u*u-p*p)),k=a.wx+p*s/m,A=a.wz+p*r/m,L=-r/m,B=s/m;for(let D of[-1,1]){let z=k+D*P*L,U=A+D*P*B;U<1.2||U>10||V.push({x:z,y:.014,z:U,vx:(Math.random()-.5)*.1,vy:.28+Math.random()*.26,vz:(Math.random()-.5)*.1,age:0,delay:0,life:.38+Math.random()*.2,major:2.1+Math.random()*1.3,minor:1,alpha:.56*Math.exp(-(i+l)*.32),kind:"interfere",hueShift:e*2.5+D,gravity:2.3})}}}}}let et=[[-1,-1],[1,-1],[-1,1],[-1,1],[1,-1],[1,1]];function _t(e,n,t,a,i,u,g,d,l,v){let s=e*le*me;for(let r=0;r<6;r++)X[s++]=et[r][0],X[s++]=et[r][1],X[s++]=n,X[s++]=t,X[s++]=a,X[s++]=i,X[s++]=u,X[s++]=g,X[s++]=d,X[s++]=l,X[s++]=v}let tt=!1;function qe(){if(fe=null,!Me||!o||!h)return;let e=we(),n=Math.min(.05,Math.max(.001,e-Ee));Ee=e,J=Be(Se,e),ye=Be(Ne,e),Z=Be(Oe,e),I=I.filter(d=>e-d.t0<6.5);let t=h.width/Math.max(1,h.height),a=[];for(let d=0;d<Q.length;d++){let l=Q[d];l.age+=n,l.trail.unshift({y:l.y,age:0}),l.trail.length>4&&l.trail.pop();for(let v=0;v<l.trail.length;v++)l.trail[v].age+=n;l.vy-=7.8*n,l.y+=l.vy*n,l.y<=0?Je(l.wx,l.wz,l.normX,l.strength,l.withAudio):a.push(l)}Q=a,Mt(e);let i=[];for(let d=0;d<V.length;d++){let l=V[d];if(l.delay>0){l.delay-=n,i.push(l);continue}l.age+=n,!(l.age>=l.life)&&(l.vy-=l.gravity*n,l.vx*=1-n*.72,l.vz*=1-n*.72,l.x+=l.vx*n,l.y+=l.vy*n,l.z+=l.vz*n,l.y<0&&(l.y=0,l.vy=0,l.vx*=.6,l.vz*=.6),i.push(l))}V=i,o.disable(o.BLEND),o.clearColor(0,0,0,0),o.clear(o.COLOR_BUFFER_BIT);let u=new Float32Array(oe*4);for(let d=0;d<I.length;d++){let l=I[d];u[d*4+0]=l.wx,u[d*4+1]=l.wz,u[d*4+2]=l.t0,u[d*4+3]=l.strength}if(o.useProgram(H),o.bindBuffer(o.ARRAY_BUFFER,ze),o.enableVertexAttribArray(Re),o.vertexAttribPointer(Re,2,o.FLOAT,!1,0,0),o.uniform2f(G.res,h.width,h.height),o.uniform1f(G.time,e),o.uniform1f(G.dusk,J),o.uniform1f(G.md,ye),o.uniform1f(G.compact,Z),o.uniform1f(G.idleScale,S?0:1),o.uniform1i(G.splashCount,I.length),o.uniform4fv(G.splashes,u),o.drawArrays(o.TRIANGLES,0,6),V.length>0||Q.length>0){let d=Ke(),l=[];for(let s=0;s<Q.length;s++){let r=Q[s],m=Qe(J,"drop"),p=J>.5?[.96,.99,1]:[.99,.996,1],P=Math.min(2.6,1.25+Math.abs(r.vy)*.26);if(r.age<.11){let L=se(r.wx,r.startY,r.wz,t);if(L){let B=r.age/.11,D=L.scale*d*1.45,z=(2.8-B*1.9)*D;l.push({depth:L.depth+.02,ndcX:L.ndcX,ndcY:L.ndcY,majorPx:z,minorPx:z,angle:0,r:p[0],g:p[1],b:p[2],a:Math.sin(B*Math.PI)*.42})}}let k=se(r.wx,r.y,r.wz,t);if(k){let L=k.scale*d*1.75;l.push({depth:k.depth+.005,ndcX:k.ndcX,ndcY:k.ndcY,majorPx:3.35*P*L,minorPx:1.38*L,angle:Math.PI*.5,r:m[0],g:m[1],b:m[2],a:.88}),l.push({depth:k.depth,ndcX:k.ndcX,ndcY:k.ndcY,majorPx:2.1*P*L,minorPx:1.02*L,angle:Math.PI*.5,r:p[0],g:p[1],b:p[2],a:.98})}let A=se(r.wx,-r.y*.48,r.wz,t);if(A&&A.uvY<=.92){let L=A.scale*d*1.7,B=Math.max(0,Math.min(1,(.9-A.uvY)/.22));l.push({depth:A.depth+.015,ndcX:A.ndcX,ndcY:A.ndcY,majorPx:3.05*P*L,minorPx:1.32*L,angle:Math.PI*.5,r:m[0],g:m[1],b:m[2],a:.54*B}),l.push({depth:A.depth+.01,ndcX:A.ndcX,ndcY:A.ndcY,majorPx:1.8*P*L,minorPx:.95*L,angle:Math.PI*.5,r:p[0],g:p[1],b:p[2],a:.68*B})}for(let L=1;L<r.trail.length;L++){let B=r.trail[L],D=Math.pow(1-L/r.trail.length,1.85),z=se(r.wx,B.y,r.wz,t);if(z){let U=z.scale*d*1.6;l.push({depth:z.depth+.02,ndcX:z.ndcX,ndcY:z.ndcY,majorPx:1.65*U,minorPx:.85*U,angle:Math.PI*.5,r:p[0],g:p[1],b:p[2],a:.46*D})}}}for(let s=0;s<V.length;s++){let r=V[s];if(r.delay>0)continue;let m=r.age/r.life,p=Math.sin(Math.min(1,m)*Math.PI)*Math.pow(1-m,.55);if(p<.01)continue;let P=se(r.x,r.y,r.z,t);if(!P)continue;let k=se(r.x+r.vx*.04,r.y+r.vy*.04,r.z+r.vz*.04,t),A=0,L=1;if(k){let K=(k.ndcX-P.ndcX)*h.width,ke=(k.ndcY-P.ndcY)*h.height,pt=Math.hypot(K,ke);pt>.25&&(A=Math.atan2(ke,K),L=Math.min(1.85,1+pt*.025))}let B=Qe(J,r.kind),D=.5+.5*Math.cos(r.hueShift+m*2.4),z=.5+.5*Math.cos(r.hueShift+m*2.4+2.08),U=.5+.5*Math.cos(r.hueShift+m*2.4+4.18),N=r.kind==="interfere"?.36:.24,Le=B[0]*(1-N)+D*N,j=B[1]*(1-N)+z*N,te=B[2]*(1-N)+U*N,ae=P.scale*d*1.8,ht=r.major*L*ae,ft=r.minor*ae,vt=r.alpha*p*(1-.28*ye);if(l.push({depth:P.depth,ndcX:P.ndcX,ndcY:P.ndcY,majorPx:ht,minorPx:ft,angle:A,r:Le,g:j,b:te,a:vt}),r.y>.004){let K=se(r.x,-r.y*.88,r.z,t);if(K&&K.uvY<=1.05){let ke=Math.max(0,Math.min(1,(1.02-K.uvY)/.22));l.push({depth:K.depth+.01,ndcX:K.ndcX,ndcY:K.ndcY,majorPx:ht*1.15,minorPx:ft*1.08,angle:-A,r:Le,g:j,b:te,a:vt*.44*ke})}}}l.sort((s,r)=>r.depth-s.depth);let v=Math.min(re,l.length);for(let s=0;s<v;s++){let r=l[s];_t(s,r.ndcX,r.ndcY,r.majorPx,r.minorPx,r.angle,r.r,r.g,r.b,r.a)}if(v>0){o.enable(o.BLEND),o.blendFunc(o.ONE,o.ONE_MINUS_SRC_ALPHA),o.useProgram(ee),o.uniform2f(Ze.res,h.width,h.height),o.bindBuffer(o.ARRAY_BUFFER,Fe),o.bufferSubData(o.ARRAY_BUFFER,0,X.subarray(0,v*le*me));let s=me*4;o.enableVertexAttribArray(Y.corner),o.vertexAttribPointer(Y.corner,2,o.FLOAT,!1,s,0),o.enableVertexAttribArray(Y.screenPos),o.vertexAttribPointer(Y.screenPos,2,o.FLOAT,!1,s,8),o.enableVertexAttribArray(Y.cov),o.vertexAttribPointer(Y.cov,3,o.FLOAT,!1,s,16),o.enableVertexAttribArray(Y.color),o.vertexAttribPointer(Y.color,4,o.FLOAT,!1,s,28),o.drawArrays(o.TRIANGLES,0,v*le),o.disableVertexAttribArray(Y.corner),o.disableVertexAttribArray(Y.screenPos),o.disableVertexAttribArray(Y.cov),o.disableVertexAttribArray(Y.color),o.disable(o.BLEND)}}tt||(tt=!0,M?.classList.add("gl-active"));let g=I.length>0||Q.length>0||V.length>0||J!==ve||ye!==Pe||Z!==Ae;document.hidden||(g?fe=requestAnimationFrame(qe):S||(xe=window.setTimeout(()=>{xe=null,!document.hidden&&fe===null&&(Ee=we(),fe=requestAnimationFrame(qe))},he*1e3)))}document.addEventListener("visibilitychange",()=>{document.hidden||pe()});let kt=".head-left, .head-right, footer, nav, a, button, .bands-wrap, .reading-grid, .md-plane";function at(e){if(!M||!Me)return null;let n=e.target;if(!n||n.closest(kt))return null;let t=M.getBoundingClientRect();if(t.width<=0||t.height<=0)return null;let a=(e.clientX-t.left)/t.width,i=(e.clientY-t.top)/t.height,u=.88+(.2-.88)*Z;return a<0||a>1||i<0||i>u?null:{normX:a,normY:i}}document.addEventListener("mousedown",e=>{e.detail>1&&at(e)&&e.preventDefault()}),document.addEventListener("click",e=>{let n=window.getSelection?.();if(n&&n.toString().trim().length>0)return;let t=at(e);t&&St(t.normX,t.normY,1.08,!0)}),window.addEventListener("resize",$e);function nt(e,n=!1){let t=e==="dusk",a=document.documentElement;a.dataset.theme=e,a.setAttribute("saved-theme",t?"dark":"light"),a.style.backgroundColor=t?"#101721":"#f3f5f1",a.style.colorScheme=t?"dark":"light",C&&(C.textContent=t?"dawn":"dusk",C.setAttribute("aria-pressed",String(t))),ve=t?1:0,n?(J=ve,Se.from=ve,Se.to=ve):Te(Se,J,ve);try{localStorage.setItem("nill-theme",e),localStorage.setItem("theme",t?"dark":"light")}catch{}pe()}nt(ge?"dusk":"morning",!0),C?.addEventListener("click",e=>{e.stopPropagation();let n=document.documentElement.dataset.theme==="dusk"?"morning":"dusk";nt(n,!1)});let ce="read",W=0,De=null,Ie=new Map,Ve=new Map,Ct=new DOMParser,ot=document.querySelector(".meridian-header .wordmark"),be=e=>e.replace(/\/index\.html$/,"/").replace(/\/+$/,"")||"/",rt=e=>`${be(e.pathname)}${e.search}`,lt=rt(new URL(window.location.href)),Pt=ot?be(new URL(ot.href,window.location.href).pathname):"/";function Tt(e){return be(e.pathname)===Pt}function Ye(e){return!(e.origin!==window.location.origin||/\.(md|txt|xml|json|pdf|png|jpe?g|gif|webp|svg|ico|zip)$/i.test(e.pathname))}function it(e){return new URL(e,window.location.href).href}function st(e){let n=it(e),t=Ie.get(n);return t||(t=fetch(n).then(a=>{if(!a.ok)throw new Error(String(a.status));return a.text()}),t.catch(()=>Ie.delete(n)),Ie.set(n,t)),t}function ct(e){let n=it(e),t=Ve.get(n);return t||(t=fetch(n).then(a=>{if(!a.ok)throw new Error(String(a.status));let i=a.headers.get("content-type")||"";if(i&&!i.includes("text/html"))throw new Error("non-html");return a.text()}),t.catch(()=>Ve.delete(n)),Ve.set(n,t)),t}function Xe(){return S?Promise.resolve():new Promise(e=>window.setTimeout(e,Ce))}function _e(e,n){document.documentElement.dataset.medium=e?"md":"read",w?.setAttribute("aria-checked",String(e)),Pe=e?1:0,Te(Ne,ye,Pe);let t=n??(ie||e);Ae=t?1:0,Te(Oe,Z,Ae),y?.classList.toggle("compact",t),document.body.classList.toggle("compact-crown",t),pe()}function dt(){De?.(),De=null;let e=new Map;if(document.querySelectorAll("#readingTocList a[href^='#']").forEach(n=>{let t=decodeURIComponent(n.getAttribute("href")?.slice(1)||"");t&&e.set(t,n)}),e.size>0){let n=Array.from(document.querySelectorAll(".reading-body :is(h2, h3, h4)[id]")),t=!1,a=()=>{t=!1;let u=null;for(let g of n)if(g.getBoundingClientRect().top<=130)u=g;else break;e.forEach(g=>g.classList.remove("is-active")),u&&e.get(u.id)?.classList.add("is-active")},i=()=>{t||(t=!0,requestAnimationFrame(a))};window.addEventListener("scroll",i,{passive:!0}),De=()=>window.removeEventListener("scroll",i),a()}document.querySelectorAll(".footnotes li").forEach(n=>{let t=n.querySelector(":scope > a[data-footnote-backref], :scope > .data-footnote-backref"),a=n.querySelector(":scope > p:last-of-type");t&&a&&a.append(" ",t)})}async function ut(e,n){let t=++W;ce="md",_e(!0,!0),x?.classList.add("fading");try{let[a]=await Promise.all([st(e),Xe()]);if(t!==W)return;let i=document.getElementById("entranceView"),u=document.getElementById("readingView"),g=document.getElementById("mdView"),d=document.getElementById("mdPathLabel"),l=document.getElementById("mdPre");i?.classList.add("hidden"),u?.classList.remove("active"),d&&(d.textContent=n),l&&(l.textContent=a),g?.classList.add("active"),window.scrollTo({top:0,behavior:"instant"}),requestAnimationFrame(()=>{t===W&&x?.classList.remove("fading")})}catch{t===W&&window.location.assign(e)}}async function He(){if(ce==="read")return;let e=++W;if(ce="read",_e(!1,ie),x?.classList.add("fading"),await Xe(),e!==W)return;let n=document.getElementById("entranceView"),t=document.getElementById("readingView");document.getElementById("mdView")?.classList.remove("active"),n?.classList.remove("hidden"),t?.classList.add("active"),window.scrollTo({top:0,behavior:"instant"}),requestAnimationFrame(()=>{e===W&&x?.classList.remove("fading")})}async function Ue(e,n=!0){let t=rt(e);if(t===lt){ce==="md"?He():e.hash?document.getElementById(decodeURIComponent(e.hash.slice(1)))?.scrollIntoView({behavior:S?"auto":"smooth"}):window.scrollTo({top:0,behavior:S?"auto":"smooth"});return}let a=++W,i=!Tt(e);ce="read",_e(!1,i),x?.classList.add("fading");try{let[u]=await Promise.all([ct(e.href),Xe()]);if(a!==W)return;let g=Ct.parseFromString(u,"text/html"),d=g.getElementById("stage");if(!x||!d){window.location.assign(e.href);return}n&&history.pushState(null,"",e.href),lt=t,document.title=g.title||document.title,ie=g.body.classList.contains("compact-crown"),ie!==i&&_e(!1,ie);for(let r of["slug","pageKind","form","longform"]){let m=g.body.dataset[r];m!==void 0?document.body.dataset[r]=m:delete document.body.dataset[r]}let l=document.querySelectorAll(".meridian-header .head-left a"),v=g.querySelectorAll(".meridian-header .head-left a");l.forEach((r,m)=>{let p=v[m];if(!p)return;let P=p.getAttribute("href");P!==null&&r.setAttribute("href",P);let k=p.getAttribute("aria-current");k!==null?r.setAttribute("aria-current",k):r.removeAttribute("aria-current")});let s=g.getElementById("mediumToggle");if(w&&s){let r=s.getAttribute("href");r!==null&&w.setAttribute("href",r),s.dataset.mdHref&&(w.dataset.mdHref=s.dataset.mdHref),s.dataset.mdLabel&&(w.dataset.mdLabel=s.dataset.mdLabel)}if(x.innerHTML=d.innerHTML,dt(),e.hash){let r=document.getElementById(decodeURIComponent(e.hash.slice(1)));r?r.scrollIntoView({behavior:"instant"}):window.scrollTo({top:0,behavior:"instant"})}else window.scrollTo({top:0,behavior:"instant"});requestAnimationFrame(()=>{a===W&&x.classList.remove("fading")})}catch{a===W&&window.location.assign(e.href)}}let Bt=!!navigator.connection?.saveData;function mt(e){if(Bt||!e)return;let n=e.closest("#mediumToggle, .band-md, #marginOpenMd");if(n){let i=n.dataset.mdHref||n.getAttribute("href");i&&st(i).catch(()=>{});return}let t=e.closest(".band-row"),a=e.closest("a[href]")?.getAttribute("href")||t?.dataset.rowHref;if(!(!a||a.startsWith("#")))try{let i=new URL(a,window.location.href);Ye(i)&&be(i.pathname)!==be(window.location.pathname)&&ct(i.href).catch(()=>{})}catch{}}document.addEventListener("pointerover",e=>mt(e.target),{passive:!0}),document.addEventListener("focusin",e=>mt(e.target)),w?.addEventListener("click",e=>{if(!(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey))if(e.preventDefault(),e.stopPropagation(),R(.68),ce==="md")He();else{let n=w.dataset.mdHref||w.getAttribute("href")||"",t=w.dataset.mdLabel||"/llms.txt";n&&ut(n,t)}}),document.addEventListener("click",e=>{if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;let n=e.target;if(!n)return;let t=n.closest(".band-md, #marginOpenMd");if(t){e.preventDefault(),e.stopPropagation(),R(.32);let u=t.dataset.mdHref||t.getAttribute("href")||"",g=t.dataset.mdLabel||t.textContent?.trim()||"/llms.txt";u&&ut(u,g);return}let a=n.closest("a[href]");if(a){if(a===w||a.target==="_blank"||a.hasAttribute("download")||a.getAttribute("href")?.startsWith("#"))return;try{let u=new URL(a.href,window.location.href);if(!Ye(u))return;e.preventDefault(),e.stopPropagation(),R(.5),Ue(u,!0)}catch{}return}let i=n.closest(".band-row");if(i?.dataset.rowHref){e.preventDefault(),e.stopPropagation(),R(.5);try{let u=new URL(i.dataset.rowHref,window.location.href);Ye(u)?Ue(u,!0):window.location.assign(u.href)}catch{window.location.assign(i.dataset.rowHref)}}}),window.addEventListener("popstate",()=>{Ue(new URL(window.location.href),!1)}),document.addEventListener("keydown",e=>{e.key==="Escape"&&ce==="md"&&He()}),dt(),$e()}document.addEventListener("nav",T)})(),(function(){window.spaNavigate=(M,y)=>window.location.assign(M),window.addCleanup=()=>{};const T=new CustomEvent("nav",{detail:{url:document.body.dataset.slug}});document.dispatchEvent(T)})();
