import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

// Everything here is constructed at runtime: geometry, surface maps, lettering,
// room, lights and particles. No models or code from the reference are used.
export function createScene(canvas, reducedMotion) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias:true, alpha:true, powerPreference:'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6));
  renderer.setClearColor(0x000000,1);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, .1, 100);
  camera.position.set(0,0,14);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new RoomEnvironment();
  const bluePanel = new THREE.Mesh(new THREE.PlaneGeometry(7,9),new THREE.MeshBasicMaterial({color:new THREE.Color(0.04,0.09,2.2)}));
  bluePanel.position.set(-3,0,3); envScene.add(bluePanel);
  const orangePanel = new THREE.Mesh(new THREE.PlaneGeometry(5,8),new THREE.MeshBasicMaterial({color:new THREE.Color(1.3,.45,.15)}));
  orangePanel.position.set(5,1,-2); orangePanel.rotation.y=-Math.PI/2; envScene.add(orangePanel);
  const envTarget = pmrem.fromScene(envScene,.03); scene.environment=envTarget.texture;
  pmrem.dispose(); envScene.dispose();

  let seed = 23;
  function random(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;}
  const mapCanvas=document.createElement('canvas'); mapCanvas.width=mapCanvas.height=1024;
  const ctx=mapCanvas.getContext('2d');
  ctx.fillStyle='#5c626e';ctx.fillRect(0,0,1024,1024);
  for(let i=0;i<620;i++){
    const x=random()*1024,y=random()*1024,w=4+random()*170,h=2+random()*75;
    const c=Math.round(18+random()*125);ctx.fillStyle=`rgba(${c},${c},${c+10},${.15+random()*.7})`;ctx.fillRect(x,y,w,h);
    ctx.strokeStyle=`rgba(205,218,235,${random()*.18})`;ctx.lineWidth=.4+random()*2;
    ctx.strokeRect(x,y,w,h);
  }
  for(let i=0;i<3800;i++){
    ctx.strokeStyle=`rgba(220,230,255,${random()*.18})`;ctx.lineWidth=random()*1.5;
    const x=random()*1024,y=random()*1024;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+random()*24,y+random()*2);ctx.stroke();
  }
  for(let i=0;i<26000;i++){
    const x=random()*1024,y=random()*1024;ctx.strokeStyle=`rgba(185,198,220,${random()*.23})`;ctx.lineWidth=.2+random()*1.2;
    ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+random()*8,y+random()*10);ctx.stroke();
  }
  for(let i=0;i<1500;i++){
    const x=random()*1024,y=random()*1024,w=5+random()*70,h=3+random()*35;
    ctx.strokeStyle=`rgba(2,4,9,${random()*.7})`;ctx.lineWidth=2+random()*7;ctx.strokeRect(x,y,w,h);
    ctx.strokeStyle=`rgba(205,217,237,${random()*.45})`;ctx.lineWidth=.3+random()*1.6;ctx.strokeRect(x-1,y-1,w,h);
  }
  const metalMap=new THREE.CanvasTexture(mapCanvas); metalMap.wrapS=metalMap.wrapT=THREE.RepeatWrapping;
  metalMap.repeat.set(.14,.14); metalMap.colorSpace=THREE.SRGBColorSpace;
  const metal=new THREE.MeshPhysicalMaterial({color:0x404957,metalness:1,roughness:.4,map:metalMap,bumpMap:metalMap,bumpScale:.24,envMapIntensity:.55,clearcoat:.3,clearcoatRoughness:.2,iridescence:.35,iridescenceIOR:1.3,iridescenceThicknessRange:[100,430]});
  const sideMetal=new THREE.MeshStandardMaterial({color:0x303b48,metalness:1,roughness:.35,envMapIntensity:.5});
  const group = new THREE.Group(); scene.add(group);
  const points=[[-3.8,3.3],[-1.1,3.3],[0,2.3],[1.1,3.3],[3.8,3.3],[3.8,1.1],[2.6,0],[3.8,-1.1],[3.8,-3.3],[1.1,-3.3],[0,-2.3],[-1.1,-3.3],[-3.8,-3.3],[-3.8,-1.1],[-2.6,0],[-3.8,1.1]];
  const shape=new THREE.Shape();points.forEach(([x,y],i)=>i?shape.lineTo(x,y):shape.moveTo(x,y));shape.closePath();
  const geometry=new THREE.ExtrudeGeometry(shape,{depth:.44,bevelEnabled:true,bevelSegments:3,steps:1,bevelSize:.075,bevelThickness:.065});
  geometry.translate(0,0,-.22);
  const xMesh=new THREE.Mesh(geometry,[metal,sideMetal]);group.add(xMesh);
  const edge=new THREE.LineSegments(new THREE.EdgesGeometry(geometry,35),new THREE.LineBasicMaterial({color:0x5b77c1,transparent:true,opacity:.15}));group.add(edge);
  const letterCanvas=document.createElement('canvas');letterCanvas.width=2048;letterCanvas.height=512;
  const lc=letterCanvas.getContext('2d',{willReadFrequently:true});
  function paintLetters(){
    lc.clearRect(0,0,2048,512);lc.fillStyle='#fff';
    const polygon=(points)=>{lc.beginPath();points.forEach(([x,y],i)=>i?lc.lineTo(x,y):lc.moveTo(x,y));lc.closePath();lc.fill();};
    lc.save();lc.translate(15,21);
    polygon([[0,0],[180,0],[240,95],[300,0],[480,0],[330,235],[480,470],[300,470],[240,375],[180,470],[0,470],[150,235]]);
    lc.translate(510,0);lc.fillRect(0,0,450,110);lc.fillRect(0,0,130,470);lc.fillRect(0,180,410,105);lc.fillRect(0,360,450,110);
    lc.translate(510,0);polygon([[0,0],[450,0],[450,260],[320,260],[470,470],[300,470],[190,300],[130,300],[130,470],[0,470]]);
    lc.clearRect(130,105,190,90);
    lc.translate(510,0);lc.fillRect(0,0,450,470);lc.clearRect(110,105,230,260);lc.restore();
    const pixels=lc.getImageData(0,0,2048,512),source=new Uint8ClampedArray(pixels.data);
    for(let y=16;y<496;y++)for(let x=16;x<2032;x++){
      const a=(y*2048+x)*4+3;if(!source[a])continue;
      const edge=[-12,-6,6,12].some(d=>!source[(y*2048+x+d)*4+3]||!source[((y+d)*2048+x)*4+3]);
      if(edge&&random()>.54)pixels.data[a]=Math.round(random()*150);
    }
    lc.putImageData(pixels,0,0);
    lc.globalCompositeOperation='destination-out';
    for(let i=0;i<19000;i++){const x=random()*2048,y=random()*512;lc.fillStyle=`rgba(0,0,0,${random()*.7})`;lc.fillRect(x,y,1+random()*4,1+random()*3)}
    for(let i=0;i<200;i++){const x=random()*2048,y=random()*512;lc.fillStyle=`rgba(0,0,0,${.3+random()*.6})`;lc.fillRect(x,y,2+random()*5,10+random()*22)}
    lc.globalCompositeOperation='source-over';
  }
  paintLetters();
  const lettersTexture=new THREE.CanvasTexture(letterCanvas);lettersTexture.colorSpace=THREE.SRGBColorSpace;
  const letterMaterial=new THREE.MeshBasicMaterial({map:lettersTexture,transparent:true,color:new THREE.Color(1.65,1.7,1.8),depthWrite:false,toneMapped:false});
  const letters=new THREE.Mesh(new THREE.PlaneGeometry(10.6,2.56),letterMaterial);letters.position.z=.305;group.add(letters);
  document.fonts.ready.then(()=>{paintLetters();lettersTexture.needsUpdate=true;});

  const ambient=new THREE.HemisphereLight(0x91a7f8,0x070707,.25);scene.add(ambient);
  const key=new THREE.DirectionalLight(0xa1b8ff,.75);key.position.set(-3,6,5);scene.add(key);
  const rim=new THREE.PointLight(0x1535ff,70,20,2);rim.position.set(3,-2,4);scene.add(rim);
  const warm=new THREE.PointLight(0xff7935,25,20,2);warm.position.set(-5,3,2);scene.add(warm);

  // Concave cylindrical grid: the room has actual depth, not a flat CSS grid.
  const room=new THREE.Group();scene.add(room);
  const gridVertices=[];const majorVertices=[];
  const radius=12,centerZ=1.5;
  function wallPoint(a,y){return [Math.sin(a)*radius,y,-Math.cos(a)*radius+centerZ]}
  for(let i=-54;i<=54;i++){
    const a=i*.024; const target=i%9===0?majorVertices:gridVertices;
    target.push(...wallPoint(a,-20),...wallPoint(a,20));
  }
  for(let y=-20;y<=20;y+=.42){for(let i=-54;i<54;i++)gridVertices.push(...wallPoint(i*.024,y),...wallPoint((i+1)*.024,y));}
  const gridGeo=new THREE.BufferGeometry();gridGeo.setAttribute('position',new THREE.Float32BufferAttribute(gridVertices,3));
  const gridMat=new THREE.LineBasicMaterial({color:0x465363,transparent:true,opacity:.075});
  room.add(new THREE.LineSegments(gridGeo,gridMat));
  const majorGeo=new THREE.BufferGeometry();majorGeo.setAttribute('position',new THREE.Float32BufferAttribute(majorVertices,3));
  room.add(new THREE.LineSegments(majorGeo,new THREE.LineBasicMaterial({color:0xb3a383,transparent:true,opacity:.12})));
  const crosses=[];
  for(let i=0;i<80;i++){const a=(random()-.5)*2.5,y=(random()-.5)*26;const [x,yy,z]=wallPoint(a,y);const s=.045;crosses.push(x-s,yy,z+.03,x+s,yy,z+.03,x,yy-s,z+.03,x,yy+s,z+.03)}
  const crossGeo=new THREE.BufferGeometry();crossGeo.setAttribute('position',new THREE.Float32BufferAttribute(crosses,3));
  room.add(new THREE.LineSegments(crossGeo,new THREE.LineBasicMaterial({color:0xb4c3cb,transparent:true,opacity:.25})));
  const wordCanvas=document.createElement('canvas');wordCanvas.width=1024;wordCanvas.height=1024;
  const wc=wordCanvas.getContext('2d');wc.font='500 115px IBM Plex Mono, monospace';wc.textAlign='center';wc.fillStyle='#d4dfe4';
  ['WORKS','WE MAKE','IT WORK','XERO'].forEach((w,i)=>wc.fillText(w,512,180+i*225));
  const wordTex=new THREE.CanvasTexture(wordCanvas);
  const wordMat=new THREE.MeshBasicMaterial({map:wordTex,transparent:true,opacity:.04,depthWrite:false});
  const wordPlane=new THREE.Mesh(new THREE.PlaneGeometry(11,11),wordMat);wordPlane.position.z=-9;scene.add(wordPlane);

  const particles=new THREE.Group();scene.add(particles);
  const digitCanvas=document.createElement('canvas');digitCanvas.width=64;digitCanvas.height=128;
  const dc=digitCanvas.getContext('2d');dc.font='36px monospace';dc.textAlign='center';dc.fillStyle='#92f1fa';dc.fillText('0',32,48);dc.fillText('1',32,108);
  const digitTex=new THREE.CanvasTexture(digitCanvas);
  const digitMat=new THREE.SpriteMaterial({map:digitTex,transparent:true,opacity:.65,depthTest:false});
  const sprites=[];
  for(let i=0;i<80;i++){const sprite=new THREE.Sprite(digitMat);sprite.scale.set(.10,.20,1);sprite.userData={x:(random()-.5)*1.5,y:(random()-.5)*7,speed:.15+random()*.4};sprite.position.set(sprite.userData.x,sprite.userData.y,2+random());particles.add(sprite);sprites.push(sprite)}

  const composer=new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene,camera));
  const bloom=new UnrealBloomPass(new THREE.Vector2(1,1),.065,.0,1.45);composer.addPass(bloom);composer.addPass(new OutputPass());
  let width=1,height=1,mobile=false,pointer={x:0,y:0},pointerSmooth={x:0,y:0},last=0,visible=true;
  function resize(){width=innerWidth;height=innerHeight;mobile=width<=760;renderer.setSize(width,height);room.scale.set(mobile?.42:1,1,mobile?.6:1);camera.aspect=width/height;camera.updateProjectionMatrix();composer.setSize(width,height);}
  resize();addEventListener('resize',resize);
  addEventListener('pointermove',e=>{pointer.x=(e.clientX/width-.5);pointer.y=(e.clientY/height-.5);},{passive:true});
  document.addEventListener('visibilitychange',()=>{visible=!document.hidden});
  const clamp=(n,a=0,b=1)=>Math.min(b,Math.max(a,n));
  function render(time,p){
    if(!visible)return;
    if(time-last<(mobile?31:16))return;last=time;
    pointerSmooth.x+=(pointer.x-pointerSmooth.x)*.035;pointerSmooth.y+=(pointer.y-pointerSmooth.y)*.035;
    const intro=clamp(p/1.6),demand=clamp((p-1.6)/2.1),proof=clamp((p-3.7)/7.7);
    let scale,rx,ry,rz,px=0,py=0;
    if(p<1.6){scale=THREE.MathUtils.lerp(mobile?.54:1.04,mobile?.35:.73,intro);rx=.015;ry=Math.sin(intro*Math.PI)*.16;rz=0;py=mobile?.3:-.2;}
    else if(p<3.7){scale=mobile?.47:.82;rx=demand*.55;ry=demand*2.15;rz=demand*.45;py=mobile?1.5:.1;px=mobile?0:.9;}
    else{scale=mobile?.5:.76;rx=.6+proof*.75;ry=2.15+proof*Math.PI*3.8;rz=.45+proof*.8;py=mobile?.3:.15;}
    const quiet=clamp((p-10.7)/.7);scale*=1-quiet*.7;
    group.visible=p<11.4;
    group.scale.setScalar(scale);group.position.set(px,py,0);
    const sway=reducedMotion?0:Math.sin(time*.00016)*.016;
    group.rotation.set(rx+(mobile||reducedMotion?0:pointerSmooth.y*.035)+sway,ry+(mobile||reducedMotion?0:pointerSmooth.x*.055),rz);
    const blueMix=p<1.6?1:Math.max(0,1-demand*2);
    metal.color.setRGB(.028,.034,.045+blueMix*.10);metal.envMapIntensity=.55+blueMix*.15;
    rim.intensity=p<1.6?28:15;warm.intensity=p<3.7?7:20+Math.sin(proof*7)*10;
    letters.position.y=mobile?0:.64;letters.scale.set(mobile?.64:1,mobile?.74:1,1);letterMaterial.opacity=1-clamp((p-.8)/2.3);letters.visible=p<3.1;
    room.position.y=p<11.4?-(p*.13)%2:0;room.rotation.y=Math.sin(p*.18)*.035;
    wordMat.opacity=p>1.3&&p<10.8?.045:0;
    particles.visible=p>2.5&&p<11.4;
    if(!reducedMotion)sprites.forEach((s,i)=>{s.position.y=((s.userData.y+time*.0003*s.userData.speed+4)%8)-4;s.position.x=s.userData.x+Math.sin(time*.0003+i)*.06;});
    const lightMode=p>=11.4&&p<17.6;
    canvas.style.opacity=lightMode?'0':p>23.4?'0':'1';
    if(!lightMode&&p<23.6)composer.render();
  }
  return {render,resize};
}
