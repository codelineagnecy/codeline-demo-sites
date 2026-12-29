// Een croissant die echt wordt opgerold: een driehoek deeg volgt een spiraal, buigt, rijst en bakt.
// Volledig berekend, geen foto's of ingekochte modellen.
import * as T from './three.module.min.js';
export const cl=(x,a=0,b=1)=>x<a?a:x>b?b:x,mix=(a,b,k)=>a+(b-a)*k,glad=x=>{x=cl(x);return x*x*(3-2*x)};
const licht=innerWidth<=820,NS=licht?260:340,NX=licht?40:52,L=13.4,W0=6.2,R0=.13;
let sd=17;const rnd=()=>(sd=sd*16807%2147483647)/2147483647;
export function maakCroissant(canvas,opt={}){
 const R=new T.WebGLRenderer({canvas,antialias:true,alpha:true,preserveDrawingBuffer:!!opt.shot});R.setPixelRatio(Math.min(devicePixelRatio||1,opt.dpr||1.75));R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.05;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
 const S=new T.Scene(),cam=new T.PerspectiveCamera(28,1,.1,100);
 {const e=new T.Scene();e.background=new T.Color('#6b5140');const pl=(c,i,x,y,z,w,h)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);e.add(m)};pl('#fff4e0',7,-5,7,4,6,4);pl('#ffe2b8',3,7,3,2,3,6);pl('#ffffff',2.5,0,5,-8,9,2);pl('#ffcf9a',1.2,0,-6,0,14,14);const p=new T.PMREMGenerator(R);S.environment=p.fromScene(e,.05).texture;S.environmentIntensity=.62}
 const zon=new T.DirectionalLight('#fff0d8',3.1);zon.position.set(-5,9,5);zon.castShadow=true;zon.shadow.mapSize.set(licht?1024:2048,licht?1024:2048);Object.assign(zon.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:1,far:25});zon.shadow.bias=-.0008;zon.shadow.normalBias=.035;zon.shadow.radius=6;S.add(zon);const rand=new T.DirectionalLight('#ffd9a0',1.1);rand.position.set(6,4,-6);S.add(rand);
 /* fijne korst: bladerige strepen + blaasjes als bump */
 const tex=(f,srgb)=>{const c=document.createElement('canvas');c.width=c.height=1024;f(c.getContext('2d'));const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;if(srgb)t.colorSpace=T.SRGBColorSpace;return t};
 const bump=tex(g=>{g.fillStyle='#808080';g.fillRect(0,0,1024,1024);for(let i=0;i<2600;i++){const y=rnd()*1024,x=rnd()*1024,l=40+rnd()*240,v=rnd()>.5?255:0;g.strokeStyle=`rgba(${v},${v},${v},${.03+rnd()*.1})`;g.lineWidth=.6+rnd()*2.6;g.beginPath();g.moveTo(y,x);g.bezierCurveTo(y+(rnd()-.5)*7,x+l*.3,y+(rnd()-.5)*7,x+l*.7,y+(rnd()-.5)*9,x+l);g.stroke()}for(let i=0;i<900;i++){const r=1+rnd()*7;g.fillStyle=`rgba(255,255,255,${.05+rnd()*.14})`;g.beginPath();g.ellipse(rnd()*1024,rnd()*1024,r*1.9,r,0,0,7);g.fill()}});
 const vlek=tex(g=>{g.fillStyle='#fff';g.fillRect(0,0,1024,1024);for(let i=0;i<1500;i++){const d=rnd()>.45;g.fillStyle=d?`rgba(150,84,30,${.012+rnd()*.05})`:`rgba(255,244,214,${.04+rnd()*.1})`;g.beginPath();g.ellipse(rnd()*1024,rnd()*1024,1+rnd()*5,14+rnd()*90,(rnd()-.5)*.12,0,7);g.fill()}},1);
 bump.repeat.set(2,4);vlek.repeat.set(2,3);
 const mat=new T.MeshPhysicalMaterial({vertexColors:true,map:vlek,bumpMap:bump,bumpScale:1.6,roughness:.6,clearcoat:0,clearcoatRoughness:.42,sheen:.2,sheenColor:new T.Color('#ffe7bd'),side:T.DoubleSide});
 const NV=(NS+1)*(NX+1),pos=new Float32Array(NV*6),kl=new Float32Array(NV*6),uv=new Float32Array(NV*4),ix=[];
 for(let k=0;k<2;k++)for(let i=0;i<=NS;i++)for(let j=0;j<=NX;j++){const v=k*NV+i*(NX+1)+j;uv[v*2]=j/NX;uv[v*2+1]=i/NS;if(i<NS&&j<NX){const a=v,b=v+1,c=v+NX+1,d=c+1;k?ix.push(a,b,c,b,d,c):ix.push(a,c,b,b,c,d)}}
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(pos,3));geo.setAttribute('color',new T.BufferAttribute(kl,3));geo.setAttribute('uv',new T.BufferAttribute(uv,2));geo.setIndex(ix);
 const deeg=new T.Mesh(geo,mat);deeg.castShadow=deeg.receiveShadow=true;deeg.frustumCulled=false;const G=new T.Group();G.add(deeg);S.add(G);
 const grond=new T.Mesh(new T.PlaneGeometry(60,60),new T.ShadowMaterial({opacity:.26,color:'#4a1608'}));grond.rotation.x=-Math.PI/2;grond.receiveShadow=true;S.add(grond);
 /* kruimels */
 const kr=new T.InstancedMesh(new T.TetrahedronGeometry(.07,0),new T.MeshStandardMaterial({color:'#d9923b',roughness:.7}),46);kr.castShadow=true;S.add(kr);const KR=[...Array(46)].map(()=>[rnd()*6.28,1.9+rnd()*2.2,rnd()*6,.35+rnd()*1.1,rnd()]);
 const D=new T.Color('#f4e3bd'),D2=new T.Color('#fff3d6'),B1=new T.Color('#ecae52'),B2=new T.Color('#c9772a'),B3=new T.Color('#7a3a12'),c=new T.Color(),st={rol:1,buig:1,rijs:1,bak:1,az:.5,pol:1.05,af:15,sx:0,sy:0,ly:.8,draai:0};let vorig='';
 const ruis=(a,b)=>Math.sin(a*3.1+b*1.7)*.5+Math.sin(a*7.3-b*4.1)*.3+Math.sin(a*13.7+b*9.2)*.2;
 function vorm(){const sl=[st.rol,st.buig,st.rijs,st.bak].map(v=>v.toFixed(4)).join();if(sl===vorig)return;vorig=sl;
  const t=mix(.1,.168,st.rijs)*mix(1,1.17,st.bak),r0=R0*mix(1,1.05,st.rijs),A=2*Math.PI/t,fi=s=>A*(-r0+Math.sqrt(r0*r0+t*s/Math.PI)),Sr=st.rol*L,F=fi(Sr),rho=r0+t*F/(2*Math.PI),b=st.buig*.33,kr2=st.buig;let my=9;
  for(let k=0;k<2;k++)for(let i=0;i<=NS;i++){const s=i/NS*L,w=(1-s/L)*W0*.5+.04,rl=s<Sr,f=rl?fi(s):0,al=F-f,rs=r0+t*f/(2*Math.PI),e=Math.min(1,Math.min(s,L-s)/.22),es=Math.sqrt(Math.max(0,1-(1-e)*(1-e)));
   for(let j=0;j<=NX;j++){const u=j/NX*2-1,x0=u*w,kant=Math.sqrt(Math.max(0,1-Math.pow(Math.abs(u),14))),d=(k?-1:1)*t*.47*kant*es*mix(.86,1,st.rijs);
    // de buitenste lagen bollen op tussen de randen: zo ontstaan de ribbels
    const bol=st.rijs*.085*(1-Math.pow(Math.abs(u),2.6))*(rl?1:0)+st.bak*(.02*ruis(x0*2.2,s*.9)+.012*Math.sin(x0*23+ruis(x0,s)*2));let y,z;const rr=rs-d+bol;
    if(rl){z=Sr-rr*Math.sin(al);y=rho-rr*Math.cos(al)}else{z=s;y=t*.5+d}
    z-=Sr;const plat=st.rijs*.1;if(rl)y=y*(1-plat*(1-y/(2.2*rho+.01))*.6);
    const pu=Math.pow(Math.max(0,1-Math.pow(Math.abs(x0)/(W0*.5+.05),2.3)),.42),pk=mix(1,pu,(rl?1:0)*mix(.25,1,st.buig)*st.rol);y*=mix(1,pk,1);z*=pk;let X=x0,Z=z;if(b>.001){const a=x0*b,R1=1/b-z;X=Math.sin(a)*R1;Z=1/b-Math.cos(a)*R1}
    const v=(k*NV+i*(NX+1)+j)*3;pos[v]=X;pos[v+1]=y;pos[v+2]=Z;if(y<my)my=y;
    // kleur: buitenlaag bakt het donkerst, randen van elke laag lichter blad en dan een donker randje
    const buiten=rl?cl(1-(rho-rs)/(t*2.4)):.6,rk=Math.abs(u),hoog=cl(y/(2*rho)),n=.5+.5*ruis(x0*6.1,s*.8);let q=st.bak*(.34+.34*hoog+.2*buiten+.18*n);
    q+=st.bak*.42*Math.pow(rk,12)-st.bak*.26*Math.exp(-Math.pow((rk-.86)/.06,2))+st.bak*.1*Math.sin(x0*31+ruis(s,x0)*2.4);c.copy(D).lerp(D2,hoog*.6);const g1=cl(q/.42),g2=cl((q-.42)/.32),g3=cl((q-.78)/.4);c.lerp(B1,glad(g1)).lerp(B2,glad(g2)).lerp(B3,glad(g3)*.85);kl[v]=c.r;kl[v+1]=c.g;kl[v+2]=c.b}}
  for(let i=1;i<pos.length;i+=3)pos[i]-=my;geo.attributes.position.needsUpdate=geo.attributes.color.needsUpdate=true;geo.computeVertexNormals();
  // zijkanten van het deeg netjes laten aansluiten
  mat.clearcoat=st.bak*.34;mat.roughness=mix(.82,.6,st.bak);mat.bumpScale=mix(.15,3.4,st.bak);
  const m=new T.Matrix4(),q=new T.Quaternion(),ee=new T.Euler();KR.forEach((o,i)=>{const z=glad((st.bak-.55-o[4]*.3)/.15)*o[3];ee.set(o[2],o[0],o[2]*2);q.setFromEuler(ee);m.compose(new T.Vector3(Math.cos(o[0])*o[1]*1.15,.03,Math.sin(o[0])*o[1]*.75-.1),q,new T.Vector3(z,z*.5,z));kr.setMatrixAt(i,m)});kr.instanceMatrix.needsUpdate=true}
 let W=0,H=0;function teken(){const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;if(w!==W||h!==H){W=w;H=h;R.setSize(w,h,false)}vorm();G.rotation.y=st.draai;const a=w/h,f=a<1?1+(1-a)*1.05:1;cam.aspect=a;const d=st.af*f;cam.position.set(Math.sin(st.az)*Math.sin(st.pol)*d,st.ly+Math.cos(st.pol)*d,Math.cos(st.az)*Math.sin(st.pol)*d);cam.lookAt(0,st.ly,0);cam.setViewOffset(w,h,-st.sx*w,-st.sy*h,w,h);cam.updateProjectionMatrix();R.render(S,cam)}
 return{st,teken}}
