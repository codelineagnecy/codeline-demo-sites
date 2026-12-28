// 3D-maquette van een huis dat stap voor stap wordt verbouwd. Eigen ontwerp, volledig in code getekend.
import * as T from './three.module.min.js';
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,k)=>a+(b-a)*k,ease=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,out=x=>1-Math.pow(1-x,3);
let seed=11;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
function tex(w,h,draw,rx,ry){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}
const brickTex=(base,joint)=>tex(512,512,(g,w,h)=>{g.fillStyle=joint;g.fillRect(0,0,w,h);const R=16,C=6,bh=h/R,bw=w/C;for(let r=0;r<R;r++)for(let c=-1;c<=C;c++){const v=(rnd()-.5)*26;g.fillStyle=`rgb(${base.map(b=>Math.round(b+v)).join()})`;g.fillRect(c*bw+(r%2?bw/2:0)+2,r*bh+2,bw-4,bh-4)}},.42,.42);

export function maakHuis(canvas,opts={}){
 const R=new T.WebGLRenderer({canvas,antialias:true,alpha:true,preserveDrawingBuffer:!!opts.shot});
 R.setPixelRatio(Math.min(devicePixelRatio||1,opts.dpr||1.75));R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.08;
 const S=new T.Scene(),cam=new T.PerspectiveCamera(26,1,.5,200);
 const M=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.85,...o});
 R.localClippingEnabled=true;const knip=new T.Plane(new T.Vector3(0,-1,0),0);
 const m={brick:M('#fff',{map:brickTex([176,139,98],'#cfc4b2')}),plaster:M('#f3efe8'),white:M('#f7f6f2',{roughness:.6}),roof:M('#fff',{map:tex(256,256,(g,w,h)=>{g.fillStyle='#23252b';g.fillRect(0,0,w,h);for(let r=0;r<8;r++)for(let c=0;c<8;c++){const v=38+rnd()*16;g.fillStyle=`rgb(${v},${v+2},${v+8})`;g.beginPath();g.roundRect(c*32+(r%2?16:0)-16,r*32+1,30,35,8);g.fill()}},.55,.55)}),
  oud:M('#8a6a49',{roughness:1}),nieuw:M('#7d7143',{roughness:.45}),wit:M('#f5f5f1',{roughness:.5}),noot:M('#6d4632',{roughness:.7}),noot2:M('#7c5139',{roughness:.7}),zwart:M('#17181b',{roughness:.6}),gras:M('#5c6f40'),steen:M('#a9a49b'),basis:M('#2b2d36',{roughness:.7}),blad:M('#4f6b3c',{flatShading:true}),blad2:M('#64803f',{flatShading:true}),stam:M('#5b4636'),water:M('#4f7d90',{roughness:.12,metalness:.25}),voeg:M('#cbbfaa',{side:T.DoubleSide,clippingPlanes:[knip]}),stof:M('#8d5a44'),kleed:M('#d8cfc0'),
  vloer:M('#fff',{roughness:.5,map:(()=>{const t=tex(512,512,g=>{const n=16,c=32,L=4,kl={};for(let y=0;y<n;y++)for(let x=0;x<n;x++){const s=(((x-y)%8)+8)%8,hor=s<L,o=hor?s:7-s,id=(hor?'h':'v')+((x-(hor?o:0)+16)%16)+'_'+((y-(hor?0:o)+16)%16);const v=kl[id]??=(rnd()-.5)*34;g.fillStyle=`rgb(${172+v|0},${135+v|0},${98+v|0})`;g.fillRect(x*c,y*c,c,c);g.fillStyle='rgba(70,45,28,.65)';if(hor){g.fillRect(x*c,y*c,c,2);if(!o)g.fillRect(x*c,y*c,2,c)}else{g.fillRect(x*c,y*c,2,c);if(!o)g.fillRect(x*c,y*c,c,2)}}},2.2,2.6);t.rotation=Math.PI/4;return t})()}),
  glas:new T.MeshStandardMaterial({color:'#9db8c4',roughness:.08,metalness:.4,transparent:true,opacity:.5,emissive:'#ffcf86',emissiveIntensity:0}),nis:M('#fff2d8',{emissive:'#ffc566',emissiveIntensity:1.6}),vuur:M('#200',{emissive:'#ff6a1f',emissiveIntensity:2}),lamp:M('#fff',{emissive:'#ffd596',emissiveIntensity:.3})};
 const add=(g,mat,x=0,y=0,z=0,p=S)=>{const k=new T.Mesh(g,mat);k.position.set(x,y,z);k.castShadow=k.receiveShadow=true;p.add(k);return k};
 const box=(w,h,d,mat,x,y,z,p)=>add(new T.BoxGeometry(w,h,d),mat,x,y,z,p);
 const grp=(p=S)=>{const g=new T.Group();p.add(g);return g};
 const poly=(pts,holes=[],dik=.25)=>{const s=new T.Shape(pts.map(p=>new T.Vector2(...p)));holes.forEach(([x0,y0,x1,y1])=>s.holes.push(new T.Path([[x0,y0],[x1,y0],[x1,y1],[x0,y1]].map(p=>new T.Vector2(...p)))));return new T.ExtrudeGeometry(s,{depth:dik,bevelEnabled:false})};
 const rect=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]];
 /* --- plateau --- */
 add(new T.CylinderGeometry(10.6,10.2,.7,96),m.basis,1.6,-.4,.4);add(new T.CylinderGeometry(10.35,10.35,.1,96),m.gras,1.6,-.02,.4);
 {const s=new T.Shape();const a0=Math.asin(.66);s.absarc(0,0,10.3,-Math.PI+a0,-a0,false);const w=add(new T.ShapeGeometry(s,64),m.water,1.6,.045,.4);w.rotation.x=-Math.PI/2;w.castShadow=false}
 box(1.7,.06,2.6,m.steen,-1.75,.05,5.35);for(let i=0;i<4;i++)for(let j=0;j<3;j++)box(1.02,.05,1.02,m.steen,4.0+i*1.06,.05,3.75+j*1.06);
 const boom=(x,z,s)=>{const g=grp();g.position.set(x,0,z);g.scale.setScalar(s);add(new T.CylinderGeometry(.1,.17,1.8,8),m.stam,0,.9,0,g);[[0,2.6,0,1.15],[.65,2.2,.2,.75],[-.6,2.25,-.2,.8],[.1,3.35,.1,.7]].forEach((b,i)=>{const k=add(new T.IcosahedronGeometry(b[3],1),i%2?m.blad2:m.blad,b[0],b[1],b[2],g);k.rotation.set(i,i*2,0)})};
 boom(-5.7,-2.6,1.15);boom(-6.0,2.6,.85);boom(9.2,-3.6,1.05);boom(3.4,-7.2,1.25);
 for(let i=0;i<9;i++)box(.09,.8,.05,m.wit,-6.9+i*.42,.4,6.2);box(3.6,.06,.04,m.wit,-5.2,.6,6.22);box(3.6,.06,.04,m.wit,-5.2,.28,6.22);
 [[-3.6,4.4],[-3.6,3.2],[-3.6,2.0]].forEach(p=>box(.7,.7,1.1,m.blad,p[0],.35,p[1]));
 /* --- huis, begane grond --- */
 const H=2.8,onder=grp(),boven=grp();
 add(poly(rect(-3,0,3,H),[[-2.35,.02,-1.2,2.3],[-.55,.5,2.35,2.3]]),m.brick,0,0,3.75,onder);
 add(poly(rect(-3,0,3,H)),m.brick,0,0,-4,onder);
 const zij=(x,y0,y1,p,h=[])=>{const w=add(poly(rect(-3.75,y0,3.75,y1),h),m.brick,x,0,0,p);w.rotation.y=Math.PI/2};
 zij(-3,0,H,onder);zij(2.75,0,H,onder);
 box(5.5,.08,7.5,m.vloer,0,.06,0,onder);box(5.5,2.7,.05,m.plaster,0,1.42,-3.72,onder);box(.05,2.7,7.45,m.plaster,-2.72,1.42,0,onder);box(.05,2.7,7.45,m.plaster,2.72,1.42,0,onder);
 /* cinewall */
 {const g=grp(onder);g.position.set(0,.1,-3.45);box(4.3,2.6,.12,m.white,0,1.3,-.16,g);const z=.1;[[-1.93,.44],[1.93,.44],[-1.02,.3],[1.02,.3]].forEach(([x,w])=>box(w,2.6,.4,m.white,x,1.3,z,g));box(1.75,.3,.4,m.white,0,2.45,z,g);box(1.75,.22,.4,m.white,0,.98,z,g);box(1.75,.28,.4,m.white,0,.14,z,g);box(1.75,.12,.4,m.white,0,1.2,z,g);
  [-1,1].forEach(s=>{for(let i=0;i<3;i++){box(.56,.62,.06,m.nis,s*1.44,.56+i*.78,-.06,g).castShadow=false}for(let i=0;i<4;i++)box(.56,.13,.4,m.white,s*1.44,.16+i*.78,z,g)});
  box(1.62,.98,.06,m.zwart,0,1.78,.18,g);box(1,.07,.06,m.zwart,0,1.09,.33,g);box(1.75,.6,.1,m.zwart,0,.58,-.02,g);box(1.6,.13,.08,m.vuur,0,.38,.06,g).castShadow=false}
 box(2.6,.03,2,m.kleed,0,.12,-1.1,onder);box(2.5,.42,.95,m.stof,0,.36,.75,onder);box(2.5,.55,.25,m.stof,0,.75,1.12,onder);[-1.2,1.2].forEach(x=>box(.22,.62,.95,m.stof,x,.46,.75,onder));add(new T.CylinderGeometry(.42,.42,.07,32),m.noot,0,.45,-1.1,onder);add(new T.CylinderGeometry(.05,.05,.35,8),m.zwart,0,.26,-1.1,onder);
 add(new T.CylinderGeometry(.02,.02,1.5,6),m.zwart,-2.1,.85,1.3,onder);add(new T.SphereGeometry(.2,20,14),m.lamp,-2.1,1.65,1.3,onder);add(new T.CylinderGeometry(.2,.15,.36,16),m.zwart,2.2,.28,-2.6,onder);add(new T.IcosahedronGeometry(.42,1),m.blad,2.2,.85,-2.6,onder);
 /* --- verdieping + dak (tilt op) --- */
 const punt=[[-3,H],[3,H],[3,5.2],[0,8.2],[-3,5.2]];
 add(poly(punt,[[-1.15,3.6,1.15,5.1]]),m.brick,0,0,3.75,boven);add(poly(punt),m.brick,0,0,-4,boven);zij(-3,H,5.2,boven,[[-1.2,3.6,.2,4.7]]);zij(2.75,H,5.2,boven,[[-2.4,3.7,-1.2,4.7],[1.2,3.7,2.4,4.7]]);box(5.5,.16,7.5,m.plaster,0,H+.08,0,boven);
 [-1,1].forEach(s=>{const L=4.72,g=grp(boven);g.position.set(s*1.53,6.78,0);g.rotation.z=-s*Math.PI/4;const d=box(L,.2,8.7,m.roof,s*.0,0,0,g);const u=d.geometry.attributes.uv,p=d.geometry.attributes.position;for(let i=0;i<u.count;i++)u.setXY(i,p.getZ(i),p.getX(i));[4.36,-4.36].forEach(z=>box(L,.3,.07,m.wit,0,-.03,z,g));const gt=add(new T.CylinderGeometry(.1,.1,8.7,12),m.steen,s*(L/2+.02),-.1,0,g);gt.rotation.x=Math.PI/2});
 const nok=add(new T.CylinderGeometry(.13,.13,8.7,12),m.basis,0,8.43,0,boven);nok.rotation.x=Math.PI/2;box(.75,1.7,.75,m.brick,1.35,8.1,-2,boven);box(.9,.12,.9,m.steen,1.35,8.98,-2,boven);
 /* --- kozijnen: oud eruit, nieuw erin --- */
 const wissel=[];
 const raam=(w,h,st,mat,deur)=>{const g=new T.Group(),d=.1;box(w,d,.14,mat,0,h/2-d/2,0,g);box(w,d,.14,mat,0,-h/2+d/2,0,g);[-1,1].forEach(s=>box(d,h,.14,mat,s*(w/2-d/2),0,0,g));st.forEach(f=>box(.08,h,.12,mat,-w/2+w*f,0,0,g));if(deur){box(w-.2,h-.2,.08,mat,0,0,0,g);box(.18,h-.7,.1,m.glas,w*.18,0,.02,g)}else{const v=box(w-.1,h-.1,.03,m.glas,0,0,0,g);v.castShadow=false}return g};
 const plek=(p,x,y,z,ry,w,h,st,deur)=>{const n=grp(p);n.position.set(x,y,z);n.rotation.y=ry;const a=raam(w,h,st,m.oud,deur),b=raam(w,h,st,m.nieuw,deur);n.add(a,b);wissel.push([a,b])};
 plek(onder,-1.775,1.16,3.92,0,1.15,2.28,[],1);plek(onder,.9,1.4,3.92,0,2.9,1.8,[.333,.666]);plek(boven,0,4.35,3.92,0,2.3,1.5,[.5]);plek(boven,-2.92,4.15,.5,-Math.PI/2,1.4,1.1,[.5]);plek(boven,2.92,4.2,1.8,Math.PI/2,1.2,1,[.5]);plek(boven,2.92,4.2,-1.8,Math.PI/2,1.2,1,[.5]);
 [[-1.775,2.4,1.4],[.9,2.4,3.1]].forEach(([x,y,w])=>box(w,.18,.12,m.steen,x,y,4.0,onder));box(3.1,.08,.25,m.steen,.9,.46,4.08,onder);
 /* --- gevelbekleding --- */
 const latten=[],plaat=add(poly([[-2.98,2.78],[2.98,2.78],[2.98,5.05],[0,8.02],[-2.98,5.05]],[[-1.2,3.55,1.2,5.15]],.04),m.zwart,0,0,4.01,boven);
 for(let x=-2.86,i=0;x<=2.9;x+=.2,i++){const top=8.02-Math.abs(x)-.12,segs=Math.abs(x)<1.24?[[2.8,3.52],[5.18,top]]:[[2.8,top]];segs.forEach(([a,b])=>{const k=box(.145,b-a,.08,i%3?m.noot:m.noot2,x,(a+b)/2,4.1,boven);latten.push([k,i/29,k.position.y])})}
 /* --- aanbouw, steen voor steen --- */
 const X0=3.02,X1=7.4,Z0=-3.5,Z1=3,AH=2.95,ext=grp();const bl=.44,bh=.147,stenen=[];
 const rij=(len,at,open,rot)=>{const n=Math.round(len/bl);for(let r=0;r<20;r++)for(let i=0;i<n+(r%2);i++){let a=Math.max(0,(i-(r%2?.5:0))*bl),b=Math.min(len,(i+(r%2?.5:1))*bl);const y=(r+.5)*bh;open.forEach(o=>{if(y>o[2]&&y<o[3]){if(a>=o[0]&&b<=o[1])b=a;else if(a<o[0]&&b>o[0])b=o[0];else if(a<o[1]&&b>o[1])a=o[1]}});if(b-a<.05)continue;const u=(a+b)/2;stenen.push({r,p:at(u,y),rot,s:(b-a)/bl})}};
 rij(X1-X0,(u,y)=>[X0+u,y,Z1],[[.9,3.5,0,2.32]],0);rij(Z1-Z0,(u,y)=>[X1,y,Z1-u],[[1.0,1.5,.5,2.35],[3,3.5,.5,2.35],[5,5.5,.5,2.35]],Math.PI/2);rij(X1-X0,(u,y)=>[X0+u,y,Z0],[],0);
 const IM=new T.InstancedMesh(new T.BoxGeometry(bl-.02,bh-.016,.2),M('#fff',{roughness:.9}),stenen.length);IM.castShadow=IM.receiveShadow=true;IM.frustumCulled=false;ext.add(IM);
 stenen.forEach((s,i)=>{const v=(rnd()-.5)*.09,c=new T.Color(s.r<5?'#5d3127':'#cda566');c.offsetHSL(0,0,v*.8);IM.setColorAt(i,c);s.o=[(rnd()-.5)*5,3.5+rnd()*4,(rnd()-.5)*5];s.a=rnd()*6;s.t=(s.r+rnd()*1.6)/21.6});
 const kern=grp(ext);add(poly(rect(X0,0,X1,AH),[[X0+.86,.01,X0+3.54,2.34]],.1),m.voeg,0,0,Z1-.05,kern);{const w=add(poly(rect(-Z1,0,-Z0,AH),[[-2.0,.48,-1.5,2.37],[0,.48,.5,2.37],[2,.48,2.5,2.37]],.1),m.voeg,X1-.05,0,0,kern);w.rotation.y=Math.PI/2}add(poly(rect(X0,0,X1,AH),[],.1),m.voeg,0,0,Z0-.05,kern);
 const evl=box(X1-X0-.1,.08,Z1-Z0-.1,m.vloer,(X0+X1)/2,.05,(Z0+Z1)/2,ext),edak=grp(ext);box(X1-X0+.4,.34,Z1-Z0+.45,m.wit,(X0+X1)/2+.02,AH+.17,(Z0+Z1)/2,edak);box(X1-X0+.2,.06,Z1-Z0+.25,m.basis,(X0+X1)/2,AH+.36,(Z0+Z1)/2,edak);box(1.1,.16,1.1,m.wit,5.2,AH+.45,-.6,edak);box(.9,.06,.9,m.glas,5.2,AH+.54,-.6,edak);
 const eram=grp(ext),pui=raam(2.62,2.3,[.3,.7],m.wit);pui.position.set(X0+2.2,1.17,Z1);eram.add(pui);[1.75,-.25,-2.25].forEach(z=>{const r=raam(.5,1.86,[],m.wit);r.position.set(X1,1.43,z);r.rotation.y=Math.PI/2;eram.add(r)});
 /* --- licht --- */
 const zon=new T.DirectionalLight('#fff3df',3.2);zon.position.set(11,17,14);zon.castShadow=true;zon.shadow.mapSize.set(2048,2048);Object.assign(zon.shadow.camera,{left:-14,right:14,top:14,bottom:-14,near:1,far:50});zon.shadow.bias=-.0004;zon.shadow.normalBias=.03;S.add(zon);
 const hemel=new T.HemisphereLight('#dcebff','#8d8468',1.5);S.add(hemel);const vul=new T.DirectionalLight('#9fb6ff',.5);vul.position.set(-12,8,6);S.add(vul);
 const p1=new T.PointLight('#ffb765',0,11,1.6),p2=new T.PointLight('#ffb765',0,10,1.6),p3=new T.PointLight('#ffb765',0,9,1.6);p1.position.set(0,2.2,0);p2.position.set(5.2,2.2,0);p3.position.set(0,4.4,1);S.add(p1,p2,p3);
 const buiten=new T.PointLight('#ffb765',0,9,1.5);buiten.position.set(5.2,1.8,5);S.add(buiten);
 /* --- stand toepassen --- */
 const st={aan:1,gevel:1,koz:1,til:0,nacht:1,az:.62,pol:1.16,af:36,lx:1.7,ly:2.9,lz:0,sx:0,sy:0};
 const q=new T.Quaternion(),e=new T.Euler(),v=new T.Vector3(),sc=new T.Vector3(),mt=new T.Matrix4(),A=new T.Color(),Bc=new T.Color();let vorig=-1;
 function pas(){
  if(st.aan!==vorig){vorig=st.aan;const b=cl(st.aan/.82);stenen.forEach((s,i)=>{const k=cl((b*1.22-s.t)/.2),w=1-out(k);v.set(s.p[0]+s.o[0]*w,s.p[1]+s.o[1]*w,s.p[2]+s.o[2]*w);e.set(s.a*w,s.rot+s.a*w,0);q.setFromEuler(e);const z=k<=0?0:Math.min(1,k*4);sc.set(s.s*z,z,z);mt.compose(v,q,sc);IM.setMatrixAt(i,mt)});IM.instanceMatrix.needsUpdate=true;ext.visible=st.aan>.001;knip.constant=Math.max(0,cl(b*1.22-.2)*3.05);evl.visible=b>.05;const d=out(cl((st.aan-.76)/.18));edak.visible=d>0;edak.position.y=(1-d)*5;const r=out(cl((st.aan-.84)/.16));eram.visible=r>0;eram.position.set((1-r)*1.6,0,(1-r)*1.6)}
  const g=st.gevel;plaat.visible=g>.01;plaat.scale.y=1;latten.forEach(([k,o,y])=>{const t=out(cl((g*1.45-o*1.05)/.4));k.visible=t>0;k.position.y=y+(1-t)*.9;k.position.z=4.1+(1-t)*2.2;k.rotation.y=(1-t)*1.4});plaat.material.opacity=1;plaat.visible=g>.04;
  wissel.forEach(([a,b],i)=>{const o=i*.07,t1=ease(cl((st.koz-o)/.35)),t2=out(cl((st.koz-o-.22)/.38));a.visible=t1<1;a.position.set(0,-t1*1.2,t1*2.4);a.rotation.x=t1*1.1;a.scale.setScalar(1-t1*.95);b.visible=t2>0;b.position.z=(1-t2)*2.4+(st.gevel>0&&i==2?.12*st.gevel:0);b.scale.setScalar(mix(.7,1,t2))});
  boven.position.y=ease(st.til)*11;boven.rotation.y=ease(st.til)*-.12;
  const n=st.nacht,L=ease(n);zon.intensity=mix(3.2,.55,L);zon.color.lerpColors(A.set('#fff1dc'),Bc.set('#ff9d6b'),L);hemel.intensity=mix(1.5,.8,L);hemel.color.lerpColors(A.set('#dcebff'),Bc.set('#6f78c0'),L);vul.intensity=mix(.5,1.9,L);m.glas.emissiveIntensity=L*1.25;m.glas.opacity=mix(.5,.82,L);m.lamp.emissiveIntensity=mix(.3,2,L);p1.intensity=Math.max(L*16,st.til*9);p2.intensity=st.aan>.9?L*14:0;p3.intensity=L*(1-st.til)*8;buiten.intensity=st.aan>.9?L*10:0;m.nis.emissiveIntensity=mix(1.2,2,L);
 }
 let W=0,HH=0;
 function maat(){const w=canvas.clientWidth,h=canvas.clientHeight;if(w!==W||h!==HH){W=w;HH=h;R.setSize(w,h,false)}}
 function teken(){maat();if(!W||!HH)return;pas();const asp=W/HH,f=asp<1?1.0+(1-asp)*1.35:asp<1.4?1.12:1;const d=st.af*f;cam.aspect=asp;cam.position.set(st.lx+Math.sin(st.az)*Math.sin(st.pol)*d,st.ly+Math.cos(st.pol)*d,st.lz+Math.cos(st.az)*Math.sin(st.pol)*d);cam.lookAt(st.lx,st.ly,st.lz);cam.setViewOffset(W,HH,-st.sx*W,-st.sy*HH,W,HH);cam.updateProjectionMatrix();R.render(S,cam)}
 return{st,teken,canvas,klaar:()=>R.compile(S,cam)};
}
export{cl,mix,ease};
