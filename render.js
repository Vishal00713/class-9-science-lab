
const T=THREE,scene=new T.Scene(),camera=new T.PerspectiveCamera(35,1,.05,80),renderer=new T.WebGLRenderer({canvas:$('view'),antialias:true}),bench=new T.Group(),navy=0x22364b,steel=0x9cacb5,blue=0x117e91,gold=0xffae30,white=0xffffff
renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
scene.background=new T.Color(0xcfe2e4);scene.fog=new T.Fog(0xdce9ec,10,22)
let sun=new T.DirectionalLight(0xfff6df,2.2);sun.position.set(-4,8,4);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.bias=-.0004;scene.add(bench,sun,new T.HemisphereLight(0xffffff,0xdce6fc,1.85))
let group=scene,moving,rope,yaw,pitch,scale,dirty=true
function mesh(geo,c,x,y,z,opacity=1){let m=new T.Mesh(geo,new T.MeshStandardMaterial({color:c,roughness:.34,metalness:c==steel||c==gold?.48:.05,transparent:opacity<1,opacity,depthWrite:opacity==1}));m.position.set(x,y,z);m.castShadow=opacity==1;m.receiveShadow=true;group.add(m);return m}
function box(x,y,z,w,h,d,c,o){return mesh(new T.BoxGeometry(w,h,d),c,x,y,z,o)}
function cyl(x,y,z,r,h,c,o,r2=r){return mesh(new T.CylinderGeometry(r,r2,h,48),c,x,y,z,o)}
function ball(x,y,z,r,c){return mesh(new T.SphereGeometry(r,40,26),c,x,y,z)}
function rod(x,y,X,Y,r,c,z=0){let a=cyl((x+X)/2,(y+Y)/2,z,r,Math.hypot(X-x,Y-y),c);a.rotation.z=Math.atan2(x-X,Y-y);return a}
function room(){
box(0,-.15,0,16,.3,6,0xb5c7cc);box(0,-.32,0,16,.07,6,navy)
box(0,2,-8,32,12,.2,0xb8d6d6)
for(let i=-6;i<=6;i++){let x=i*1.65;box(x,-1,-5.8,1.62,3,2,0x589698);box(x,.05,-4.76,.67,.065,.08,steel)}
box(0,.55,-5.8,24,.18,2.3,navy)
for(let x of [-5.3,5.3]){
box(x,3.25,-7.7,4.4,4.8,.15,white)
for(let a of [-1,1])for(let b of [-1,1])box(x+a*1.04,3.25+b*1.14,-7.57,1.94,2.15,.1,0xbbe6ff)
cyl(x,.93,-5,.32,.58,0xbc7047,1,.24)
for(let i=-3;i<=3;i++){let m=ball(x+i*.095,1.52,-5,.14,0x338759);m.scale.y=3.3;m.rotation.z=-i*.36}}
for(let y of [1.6,3.05,4.5]){
box(0,y,-7,5.4,.12,1,0xb4865e)
for(let i=-5;i<=5;i++){let x=i*.46,h=.43+.12*((i+6)%3);cyl(x,y+h/2+.07,-6.85,.16,h,[0x397b89,0xa76535,0x71aeb0,0xe4eeea][(i+5)%4]);cyl(x,y+h+.14,-6.85,.12,.15,navy);box(x,y+.31,-6.69,.22,.18,.02,white)}}
for(let x of [-2.65,2.65])box(x,3,-7,.09,3,1,0x875f44)
}
room();group=bench
function home(){yaw=.18;pitch=.19;scale=1;dirty=true}
function zoom(f){scale=Math.max(.66,Math.min(2.3,scale*f));dirty=true}
let drag
$('stage').onpointerdown=e=>{if(e.target.closest('button'))return;drag=[e.clientX,e.clientY];$('stage').setPointerCapture(e.pointerId)}
$('stage').onpointermove=e=>{if(!drag)return;yaw-=(e.clientX-drag[0])*.008;pitch=Math.min(1.35,Math.max(.03,pitch+(e.clientY-drag[1])*.006));drag=[e.clientX,e.clientY];dirty=true}
$('stage').onpointerup=$('stage').onpointercancel=()=>drag=null
new ResizeObserver(()=>{dirty=true}).observe($('stage'))
function draw(){let w=$('stage').clientWidth,h=$('stage').clientHeight;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h,false);let d=Math.max(7.6,10/camera.aspect)/scale;camera.position.set(d*Math.sin(yaw)*Math.cos(pitch),1.67+d*Math.sin(pitch),d*Math.cos(yaw)*Math.cos(pitch));camera.lookAt(0,1.67,0);renderer.render(scene,camera);dirty=false}
function build(){
bench.traverse(m=>{m.geometry?.dispose();m.material?.dispose()});bench.clear();dirty=true;motion=[];until=performance.now()+3200
let [a,b,c]=p,bio=id>=4&&id<=8;$('scope').style.display=bio?'block':'none';$('graph').style.display=id==13?'block':'none'
if(subject(id)=='Chemistry'||id==23)station();if(id>=14){more();return}if(id==9){
box(-1.96,.11,0,1.35,.22,1.6,navy);cyl(-1.96,1.94,0,.066,3.7,steel);cyl(-1.96,.28,0,.18,.21,blue)
rod(-2.25,3.51,.24,3.51,.06,steel);box(-1.96,3.51,0,.33,.31,.32,blue);cyl(0,3.5,0,.12,.23,navy)
for(let i=-45;i<=45;i+=5){let q=i*Math.PI/180;rod(.45*Math.sin(q),3.42-.45*Math.cos(q),.54*Math.sin(q),3.42-.54*Math.cos(q),.012,navy,-.1)}
for(let i=0;i<23;i++)rod(0,3.4-i*a*.105,0,3.35-i*a*.105,.008,blue,-.03)
for(let i=-44;i<45;i+=3){let u=i*.01745,v=u+.029;rod(2.45*a*Math.sin(u),3.4-2.45*a*Math.cos(u),2.45*a*Math.sin(v),3.4-2.45*a*Math.cos(v),.014,blue)}
moving=new T.Group();bench.add(moving);group=moving;moving.position.y=3.4;rod(0,0,0,-2.45*a,.018,navy);ball(0,-2.45*a,0,.17+b*.00042,gold);group=bench
}else if(id==10){for(let x of [-2.45,2.45]){cyl(x,.1,0,.33,.2,navy);cyl(x,1,0,.055,2,steel)}rope=Array.from({length:100},(_,i)=>ball(-2.45+4.9*i/99,1.5,0,.044,blue))}
else if(id==11){cyl(0,.65,0,.06,1.3,navy,1,.6);let y=step?0:.18;rod(-2.4,1.32-2.4*y,2.4,1.32+2.4*y,.08,blue);box(-b*.045,1.6-b*.045*y,0,.46,.4,.45,gold);rod(c*.045,1.32+c*.045*y,c*.045,2.7,.03,navy);cyl(c*.045,2.7,0,.14,.7,blue)}
else if(id>=12){let q=id==12?0:a*Math.PI/180;moving=new T.Group();bench.add(moving);moving.position.set(-2.35,1.05+4.7*Math.sin(q),0);moving.rotation.z=-q;group=moving;box(2.35,0,0,4.9,.12,1,navy);for(let i=0;i<=30;i++)box(i*.155,.07,.4,.014,.015,i%5?.12:.25,white)
let cart=new T.Group();moving.add(cart);group=cart;box(0,.34,0,.75,.3,.65,blue);for(let x of [-.24,.24])for(let z of [-.32,.32])cyl(x,.2,z,.14,.1,navy).rotation.x=1.57;group=bench;moving=cart
for(let x of [-2,2])box(x,(1+(2.35-x)*Math.tan(q))/2,0,.15,1+(2.35-x)*Math.tan(q),.6,steel)
if(id==12){cyl(2.5,1.21,0,.2,.15,gold).rotation.x=1.57;rope=cyl(2.7,.93,0,.13,.22,navy);rod(2.7,.32,2.7,1.23,.016,navy)}
}else if(bio){
box(-1.32,.12,0,1.8,.24,1.5,navy);rod(-2,.2,-2,2.65,.19,0xd7e5ee);rod(-2,2.65,-1,2.65,.17,white);box(-1.35,1,0,1.65,.1,1,navy);box(-1,1.08,0,.81,.045,.34,0x7dcfdd);cyl(-1,2.38,0,.25,1.22,white);cyl(-1,3.15,0,.17,.54,navy);cyl(-1,1.62,0,.12,.43,steel);cyl(-2,1.7,.25,.25,.3,navy).rotation.x=1.57;cyl(-1,.5,0,.28,.31,blue);drawBio()
}else chemistry(a)}
function chemistry(a){
function glass(...args){return vessel(...args)}
let water=0x61c7ee
if(id==1){let s=a>=3&&a<6,col=[water,water,water,0x916046,0xeaeaea,0xd3af73,0xe3ecee,0xffefde,white][a]
glass(-.65,0,1,2.65,!step||s&&step>=3?water:col,1.92);if(s&&step>=3)cyl(-.65,.1,0,.99,.2,col)
if(step==2){box(1.7,1.25,0,.84,.38,.4,navy);box(.82,1.25,0,.99,.065,.065,gold);if(a>2)box(-.65,1.25,0,1.95,.08,.08,gold)}
if(step==4){glass(1.46,0,.62,1.45,s?water:col,1);cyl(1.46,1.85,0,.75,.8,white,1,.07);if(s)cyl(1.46,2.27,0,.64,.06,col)}}
if(id==2){if(a==0){glass(0,0,.67,1.2,water,step==2?.8:0);cyl(0,1.96,0,.83,1.25,step==2?0xcadddf:step?water:0xa5bd82,.75,.09);cyl(0,2.86,0,.83,.55,gold,.86);box(0,1.34,0,.58,.14,.2,navy)}
if(a==1){glass(0,0,1,2.7,water,.36);box(0,1.76,0,1.15,3.36,.05,white);for(let i=0;i<(step?3:1);i++)box(0,step?1.15+i*.6:.55,.04,.56,.14,.035,step?[0x2076b8,0xe34378,gold][i]:navy)}
if(a==2){cyl(0,.32,0,1.1,.64,navy);cyl(0,.69,0,1,.1,white);cyl(0,1.6,0,.15,1.8,0xaed9ec,.4,1.08);cyl(0,2.83,0,.15,.66,steel);if(step)cyl(0,1.97,0,.31,.52,white,1,.54)}
if(a==3){glass(0,0,1,2.6,step==2?water:0x996c47,2);if(step)cyl(0,.13,0,.98,.26,0x704b34)}}
if(id==3){box(0,.22,0,2.8,.44,2.4,navy);box(0,.23,1.21,1,.23,.03,0x61dfbd);glass(0,.45,.85,2.3,step?white:water,.5+a*.01);cyl(0,2.84,0,.86,.18,blue);if(!step)cyl(.38,2.27,0,.16,.72,0x8cdbf2)}}

function drawBio(){
let ctx=$('scope').getContext('2d'),[a,b,c]=p,g='#4b9951',f='#ed967e',v='#774886',y='#f8bd44',brown='#91552d'
$('scope').style.filter='blur('+(id<7?Math.abs(c-65)*.11:0)+'px)'
ctx.clearRect(0,0,600,600);ctx.save();ctx.translate(300,300);let z=id<7?(b?1.75:1):b;ctx.scale(z,z);ctx.strokeStyle='#553d54'
function e(x,h,w,r,color=f,q=0){ctx.beginPath();ctx.ellipse(x,h,w,r,q,0,7);ctx.fillStyle=color;ctx.fill();ctx.lineWidth=3;ctx.stroke()}
function l(x,h,X,H,color=brown,w=6){ctx.beginPath();ctx.moveTo(x,h);ctx.lineTo(X,H);ctx.strokeStyle=color;ctx.lineWidth=w;ctx.stroke();ctx.strokeStyle='#553d54'}
function loop(n,fn){for(let i=0;i<n;i++)fn(i)}
function radial(n,fn){loop(n,i=>{ctx.save();ctx.rotate(i*6.283/n);fn(i);ctx.restore()})}
if(id==4||id==5&&a<3)loop(9,i=>loop(9,j=>{let x=(i-4)*110,h=(j-4)*83+(i%2)*30
if(id==4&&!a){ctx.fillStyle='#ffdfbb';ctx.fillRect(x-55,h-41,110,83);ctx.strokeRect(x-55,h-41,110,83)}
else if(id==5&&a==1){ctx.strokeRect(x-55,h-41,110,83);e(x-55,h-41,12,12,g)}
else{e(x,h,51,39,id==4?'#ebd6f9':a==2?'#b17a55':'#c9ebac',id==4?Math.sin(i*j)*.32:0);if(a==2)e(x,h,36,7,'#fff2b7')}
if(a!=2)e(x+17,h,12,10,v)}))
if(id==5&&a>=3)loop(7,i=>{let h=(i-3)*84;if(a==4){e(0,h,240,35,f,.1);e(0,h,31,10,v)}else{l(-300,h,300,h,f,55);if(a==5){l(-80,h,32,h-84,f,42);l(99,h-27,99,h+27,v,9)}loop(30,j=>l(j*20-300,h-25,j*20-300,h+25,'#b96077',4));e(-60,h+14,21,9,v)}})
if(id==6&&a==0)loop(8,i=>{let x=170*Math.sin(i*2.4),h=170*Math.cos(i*2.4);e(x,h,48,55,'#f6d68c');e(x+43,h-42,25,25,y);e(x,h,12,12,v)})
if(id==6&&a==1||id==8&&a==6){l(0,187,0,-95,g,58);l(0,57,83,-4,g,29);loop(7,i=>{l(0,-90,(i-3)*42,-180-40*Math.cos(i),g);l(83,-4,95+i*16,-40-15*Math.sin(i),g,4)})}
if(id==6&&a==2)loop(3,i=>{let x=(i-1)*134,h=-82+i*44;l(x,220,x,h);e(x,h,63,63,'#bb9971');loop(32,j=>e(x+Math.sqrt(j)*9*Math.sin(j*2.4),h+Math.sqrt(j)*9*Math.cos(j*2.4),6,6,brown))})
if(id==7){if(a<2){radial(5,()=>e(0,-128,40,124,g));ctx.rotate(.6);radial(5,()=>e(0,-105,70,116,'#f89eb4'))}
if(!a||a==2)radial(5,()=>{l(0,0,0,-126,g,9);e(0,-126,30,14,y)})
if(!a)e(0,0,42,42,g)
if(a==3){l(0,-160,0,72,g,28);e(0,-160,67,24,g);e(0,94,80,105,'#a3cc68');loop(5,i=>e(25*Math.sin(i*3.7),i*30+34,15,12,y))}}
if(id==8)switch(a){
case 0:loop(5,i=>ctx.strokeRect(-70,i*100-250,140,100));loop(500,i=>l(60*Math.sin(i*.063),i-250,60*Math.sin((i+1)*.063),i-249,g,13));break
case 1:e(0,72,51,143,'#edd7ba');e(0,-72,191,110,brown);e(0,-21,180,51,'#ffdfad');loop(21,i=>l(0,-50,(i-10)*16,12-i%3*5));break
case 2:case 3:loop(a==2?3:1,i=>{let x=a==2?i*130-130:0;l(x,200,x,-180,g);if(a==2)e(x,-190,23,42,brown,.55);loop(8,j=>{for(let d of [-1,1])e(x+d*(a==2?23:74),182-j*39,17,a==2?43:110,g,d*.94)})});break
case 4:e(0,0,138,206,brown);loop(8,i=>loop(5,j=>e((j-2)*(54-Math.abs(i-4)*4),i*47-166,26,36,'#bc824e')));break
case 5:radial(7,i=>e(0,-110,56,85+34*Math.sin(i), '#a7d8cb'));e(0,0,143,139,'#a7d8cb');e(40,-30,40,34,v);break
case 7:loop(14,i=>{ctx.fillStyle='#ffdc99';ctx.fillRect(-40,i*30-180,80,30);ctx.strokeRect(-40,i*30-180,80,30)});e(0,-195,46,44,y);break
case 8:case 9:loop(450,i=>{let x=72*Math.sin(i*.013);l(x,i-225,72*Math.sin((i+1)*.013),i-224,a==8?'#d79572':i%16==0?brown:f,a==8?40*Math.sin((i+1)/452*Math.PI):i>110&&i<175?62:47)});break
case 10:for(let d of [-1,1]){e(d*110,-71,83,142,y,d*.6);e(d*88,89,70,104,f,d*-.63);e(d*130,-95,28,34,v);l(0,-80,d*48,-191)}e(0,0,24,130,brown);break
case 11:e(0,102,206,45,'#c68a65');e(-40,-23,135,135,y);loop(180,i=>l(-40+i*.68*Math.cos(i/12),-23+i*.68*Math.sin(i/12),-40+(i+1)*.68*Math.cos((i+1)/12),-23+(i+1)*.68*Math.sin((i+1)/12)));for(let x of [135,198]){l(155,100,x,-20);e(x,-20,10,10,brown)}break
case 12:radial(5,()=>e(0,-110,52,142,f));e(0,0,77,77,f)}
ctx.restore()}
let last=0,stamp=0
function update(){
let [a,b,c]=p,r={},g=9.81,fix=(x,u='',n=3)=>x.toFixed(n)+' '+u
if(id==9){moving.rotation.z=angle;let h=a*(1-Math.cos(angle)),v=Math.abs(omega*a),m=b/1000
r={Time:fix(t,'s',2),Height:fix(h,'m'),Speed:fix(v,'m/s'),PE:fix(m*g*h,'J',4),KE:fix(m*v*v/2,'J',4),Total:fix(m*g*h+m*v*v/2,'J',4)}}
if(id==10){let v=Math.sqrt(b/.1);rope.forEach((m,i)=>m.position.y=1.5+.88*Math.exp(-(((i/99-t*v/a)*12)**2)));r={Distance:fix(t*v,'m'),Time:fix(t,'s'),Speed:t?fix(v,'m/s'):'—'}}
if(id==11)r={Load:a+' N',Effort:step?fix(a*b/c,'N',2):'—','Mechanical advantage':step?fix(c/b,'',2):'—'}
if(id>=14)r=extra;if(id>=12&&id<=13){let acc=id==12?g*b/(a+b):g*Math.sin(a*Math.PI/180),s=acc*t*t/2;moving.position.x=.42+3.96*s/(id==12?.6:3);r={Time:fix(t,'s'),Distance:fix(s,'m'),Velocity:fix(acc*t,'m/s'),Acceleration:fix(acc,'m/s²')}
if(id==12){rope.position.y=.93-s;r.Force=fix(b*g/1000,'N');r['Total mass']=fix((a+b)/1000,'kg')}else plot(acc)}
if(id==1){let j=a<3?0:a<6?1:2;r={Clarity:step?['Clear','Cloudy','Translucent'][j]:'Water',Beam:step>=2?j?'Scattered':'Invisible':'—',Sediment:step>=3?j==1?'Yes':'None':'—',Residue:step>=4?j==1?'Retained':'None':'—',Class:step>=4?['Solution','Suspension','Colloid'][j]:'—'}}
if(id==2)r={Observation:[['Oil above water','Two layers','60 mL water collected • 40 mL oil remains'],['One ink spot','Dyes 2, 4, 6 cm • water front 8 cm • Rf 0.25, 0.50, 0.75'],['Mixed crystals','NH₄Cl on cool funnel • salt in dish'],['Turbid water','Flocs forming','Sediment below clearer water']][a][step]}
if(id==3)r={Initial:(80+a)+' g',Final:step?(80+a)+' g':'—',Change:step?'0 g':'—',Appearance:step?'White precipitate':'Clear'}
if(id>=4&&id<=8)r={Observation:id<7&&Math.abs(c-65)>10?'Adjust focus':features[id][a]}
reading=r
if(!playing||performance.now()-stamp>50){$('values').innerHTML=Object.entries(r).map(([k,v])=>'<div><small>'+k+'</small><b>'+v+'</b></div>').join('');stamp=performance.now()}
$('status').textContent=playing?(id==9?'Running':'Running • ½ speed'):done?'Finished':t?'Paused':'3D simulation';dirty=true}
function plot(a){let c=$('graph').getContext('2d'),end=Math.sqrt(6/a);c.clearRect(0,0,760,230);c.font='17px Segoe UI';for(let i of [0,1]){let x=55+i*380;c.fillStyle='#25445a';c.fillText(i?'Velocity (m/s)':'Distance (m)',x,22);c.fillText((i?a*end:3).toFixed(2),x-47,55);c.fillText('0',x-20,190);c.fillText('Time (s)',x+102,215);c.fillText(end.toFixed(2),x+264,215);c.strokeStyle='#728598';c.lineWidth=2;c.beginPath();c.moveTo(x,49);c.lineTo(x,185);c.lineTo(x+297,185);c.stroke();c.beginPath();c.strokeStyle=i?'#3572ca':'#048777';c.lineWidth=4;for(let j=0;j<=100;j++){let q=j*t/end/100;c.lineTo(x+295*q,185-135*(i?q:q*q))}c.stroke()}}
function frame(now){
let dt=Math.min(.05,(now-last)/1000);last=now
if(playing){let [a,b]=p;t+=dt*(id==9?1:.5)
if(id==9){let d=dt/24;for(let i=0;i<24;i++){omega-=4.905*Math.sin(angle)*d/a;angle+=omega*d;omega-=4.905*Math.sin(angle)*d/a}}
else{let end=id==10?a/Math.sqrt(b/.1):id==12?Math.sqrt(1.2*(a+b)/(9.81*b)):Math.sqrt(6/(9.81*Math.sin(a*Math.PI/180)));if(t>=end){t=end;playing=false;done=true;refresh()}}
update()}
if(now<until&&motion.length){motion.forEach(f=>f(now));dirty=true}if(dirty)draw();requestAnimationFrame(frame)}

function record(){
let data=[...document.querySelectorAll('#inputs label')].map(l=>l.firstChild.textContent+' '+(l.querySelector('select')?.value||l.querySelector('output').textContent)).concat(Object.entries(reading).map(([k,v])=>k+' '+v)).join(' · ')
rows.push({id,data:custom?safe(custom.text[0])+' · '+data:data,note:''});persist();if(tab==1)guide(1);$('toast').hidden=false;$('toast').textContent='Reading saved to Notebook';clearTimeout(timer);timer=setTimeout(()=>$('toast').hidden=true,1900)}
function dialog(title,body){$('modal').innerHTML='<div class=between><h2>'+title+'</h2><button onclick="window.print()">Print</button><button class=line onclick="$(\'modal\').close()">Close ×</button></div>'+body;$('modal').showModal();$('modal').scrollTop=0}
function manual(){dialog('Class 9 lab manual','<p style="margin:16px 0"><a target=_blank href="https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart1/ScienceSt_SecP1_2026-27.pdf#page=19">CBSE Science 2026–27 • page 19</a> · <a target=_blank href="https://www.acs.org/content/dam/acsorg/education/policies/guidelines-teaching-mshs-chemistry/mshs-guidelines-final-2018.pdf#page=23">ACS safety guidance</a> · <a target=_blank href="https://www.cbsetuts.com/ncert-class-9-science-lab-manual/">CBSE Tuts supplementary practicals</a></p>'+safety+'<p>These independent simulations use idealised models and illustrative observations. Complete real practicals under teacher supervision.</p>'+labs.map((l,i)=>l?'<article><button class="primary" onclick="$(\'modal\').close();choose('+i+')">Open '+num(i)+' ↗</button><h2>'+subject(i)+(i>13?' • Extra practice • ':' · ')+l[0]+'</h2>'+method(l)+'<h3>Taking readings</h3>'+l[4]+'<div class="note warn">'+l[5]+'</div></article>':'').join(''))}
function notes(){dialog('Notebook','<p class=note>Simulated readings are stored in this browser. Export to keep a copy.</p><button class=primary style="margin:12px 0" onclick="download()" '+(rows.length?'':'disabled')+'>Export CSV</button>'+(rows.length?rows.map((r,i)=>'<article><div class=between><b>#'+(i+1)+' · '+labs[r.id][0]+'</b><button onclick="removeRow('+i+')">Delete</button></div><p>'+r.data+'</p><textarea placeholder="My observations and conclusion" oninput="rows['+i+'].note=this.value;persist()"></textarea></article>').join(''):'<p>Choose Record reading during an experiment to add your first trial.</p>'));document.querySelectorAll('textarea').forEach((el,i)=>el.value=rows[i].note)}
function removeRow(i){if(confirm('Delete this reading?')){rows.splice(i,1);persist();notes();guide(tab)}}
function download(){let csv=[['Trial','Experiment','Settings and simulated readings','Observations'],...rows.map((r,i)=>[i+1,labs[r.id][0],r.data,r.note])].map(row=>row.map(x=>'"'+String(x).replace(/^\s*[=+@-]/,"'$&").replaceAll('"','""')+'"').join(',')).join('\r\n'),a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv'}));a.download='Class-9-lab.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
countRows();choose(19);requestAnimationFrame(frame)

