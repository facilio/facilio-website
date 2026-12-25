(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,9080,e=>{"use strict";var t=e.i(73857),n=e.i(71645),r=e.i(68379);e.s(["CompareGroups",0,function({groups:e}){let[o,i]=(0,n.useState)(0),a=(0,n.useId)();return e.map((e,n)=>{let s=o===n;return(0,t.j)("div",{className:`cmp-g${s?" on":""}`,children:[(0,t.s)("h3",{children:(0,t.j)("button",{type:"button",id:`${a}b${n}`,"aria-expanded":s,"aria-controls":`${a}p${n}`,onClick:e=>((e,t)=>{if(null!==o&&o<e){let e=t.closest(".cmp-b").querySelector(".cmp-bh"),n=document.documentElement,r=performance.now()+560,o=!0,i=()=>o=!1;addEventListener("wheel",i,{once:!0,passive:!0}),addEventListener("touchstart",i,{once:!0,passive:!0}),n.style.overflowAnchor="none";let a=()=>{let s=t.getBoundingClientRect().top-e.getBoundingClientRect().bottom;if(o&&s<0&&scrollBy({top:s,behavior:"instant"}),o&&performance.now()<r)return requestAnimationFrame(a);n.style.overflowAnchor="",removeEventListener("wheel",i),removeEventListener("touchstart",i)};requestAnimationFrame(a)}i(o===e?null:e)})(n,e.currentTarget),children:[(0,t.j)("span",{className:"cmp-gn",children:[(0,t.s)(r.f,{d:e.icon}),(0,t.s)("span",{children:e.name}),(0,t.s)("i",{"aria-hidden":"true"})]}),[0,1].map(n=>(0,t.s)("span",{className:"cmp-dots","aria-hidden":"true",children:e.dots.map((e,r)=>(0,t.s)("i",{className:e[n]},r))},n))]})}),(0,t.s)("div",{id:`${a}p${n}`,className:"cmp-gp",role:"region","aria-labelledby":`${a}b${n}`,inert:!s,children:(0,t.s)("div",{children:e.table})})]},e.name)})}])},83103,e=>{"use strict";var t=e.i(73857),n=e.i(71645);let r={teal:[".035, .098, .108",".052, .088, .112",".05, .125, .13",".2, .115, .08"],night:[".022, .036, .106",".042, .036, .122",".035, .085, .3",".19, .09, .23"]};e.s(["Silk",0,function({tone:e="teal",className:o="vlb-silk"}){let i=(0,n.useRef)(null);return(0,n.useEffect)(()=>{let t=i.current,n=matchMedia("(prefers-reduced-motion: reduce)").matches,o=null,a=()=>{},s=()=>{},l=22,c=!1,h=0,d=0,m=e=>{h=requestAnimationFrame(m),e-d<32||(l+=1.1*Math.min((e-d)/1e3,.1),d=e,a())},p=()=>{cancelAnimationFrame(h),c&&o&&!n&&(h=requestAnimationFrame(m))},u=()=>{if(!(o??=t.getContext("webgl",{antialias:!1,depth:!1,powerPreference:"low-power"}))||o.isContextLost())return;let n=o,i=n.createProgram();for(let[t,o]of[[n.VERTEX_SHADER,"attribute vec2 p; void main() { gl_Position = vec4(p, 0., 1.); }"],[n.FRAGMENT_SHADER,(([e,t,n,r])=>`
precision highp float;
uniform vec2 size;
uniform float t;
float hash(vec2 p) { vec3 q = fract(p.xyx * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
// the height of the cloth: long folds falling to the right, each bent by the one before, finer ones riding on them
float cloth(vec2 p) {
  p = mat2(.79, -.61, .61, .79) * p * 1.25;
  p.x += .42 * sin(p.y * 1.3 + t * .1) + .17 * sin(p.y * 2.9 - t * .14 + 1.7);
  p.y += .34 * sin(p.x * 1.1 - t * .08 + .8);
  float h = sin(p.x * 3.4 + t * .12);
  h += .5 * sin(p.x * 6.1 - p.y * 1.5 - t * .16 + 2.1);
  h += .2 * sin(p.x * 12.3 + p.y * 2.4 + t * .2 + .4);
  h += .07 * sin(p.x * 23. - p.y * 4.1 - t * .24);
  return h * .5;
}
void main() {
  vec2 u = gl_FragCoord.xy / size.y;
  float e = .004;
  float h = cloth(u);
  vec3 n = normalize(vec3((h - cloth(u + vec2(e, 0.))) / e, (h - cloth(u + vec2(0., e))) / e, 3.1));
  float lit = .5 + .5 * dot(n, normalize(vec3(-.6, .6, .5)));
  float shine = pow(max(dot(n, normalize(vec3(-.42, .44, .8))), 0.), 14.);
  vec3 c = mix(vec3(${e}), vec3(${t}), smoothstep(.2, 1.5, u.x + .3 * n.x)); // the heroes' night teal, a little greyer further on
  c *= .3 + 1.3 * pow(lit, 1.9);
  c += shine * mix(vec3(${n}), vec3(${r}), smoothstep(.3, 1.3, u.x * .8 + .5 * u.y + .3 * sin(t * .06))) * .62; // a breath of lamplight on the crests
  c += (hash(gl_FragCoord.xy + fract(t)) - .5) / 110.; // no bands
  gl_FragColor = vec4(c, 1.);
}`)(r[e])]]){let e=n.createShader(t);n.shaderSource(e,o),n.compileShader(e),n.attachShader(i,e)}if(n.linkProgram(i),!n.getProgramParameter(i,n.LINK_STATUS))return;n.useProgram(i),n.bindBuffer(n.ARRAY_BUFFER,n.createBuffer()),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),n.STATIC_DRAW);let c=n.getAttribLocation(i,"p");n.enableVertexAttribArray(c),n.vertexAttribPointer(c,2,n.FLOAT,!1,0,0);let h=n.getUniformLocation(i,"size"),d=n.getUniformLocation(i,"t");a=()=>{n.uniform1f(d,l),n.drawArrays(n.TRIANGLES,0,3)},(s=()=>{let e=Math.min(1,1100/Math.max(1,t.clientWidth));t.width=Math.round(t.clientWidth*e),t.height=Math.round(t.clientHeight*e),n.viewport(0,0,t.width,t.height),n.uniform2f(h,t.width,t.height),a()})(),t.classList.add("on"),p()},v=new ResizeObserver(()=>o&&!o.isContextLost()&&s());v.observe(t);let f=new IntersectionObserver(([e])=>{(c=e.isIntersecting)&&!o?u():p()},{rootMargin:"300px 0px"});f.observe(t);let g=null,b=()=>{cancelAnimationFrame(h),g=o&&!o.isContextLost()?o.getExtension("WEBGL_lose_context"):null,g?.loseContext()},x=e=>e.persisted&&g?.restoreContext(),A=e=>{e.preventDefault(),cancelAnimationFrame(h),t.classList.remove("on")};return addEventListener("pagehide",b),addEventListener("pageshow",x),t.addEventListener("webglcontextlost",A),t.addEventListener("webglcontextrestored",u),()=>{cancelAnimationFrame(h),v.disconnect(),f.disconnect(),removeEventListener("pagehide",b),removeEventListener("pageshow",x),t.removeEventListener("webglcontextlost",A),t.removeEventListener("webglcontextrestored",u)}},[e]),(0,t.s)("canvas",{ref:i,className:o,"aria-hidden":"true"})}])}]);