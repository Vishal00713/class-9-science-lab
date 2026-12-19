const blocks=['Aluminium • A','Iron • B','Copper • C']
labs.push(
['Reflection of sound','Locate the strongest reflected sound.','Two sound tubes, reflector, normal and angle scale','Set the incident tube angle from the normal.|Move the receiver in steps and sample the signal.|Find the peak for each of three incident angles.','Record both angles at peak intensity. This is an illustrative directional response in relative units.','Use a quiet source and keep tubes away from ears.',{Incidence:[15,70,5,35,'°'],Receiver:[10,80,5,55,'°']},['Measure signal']],
['Density of a solid','Find density using displacement.','Spring balance, thread and 250 mL cylinder','Check the empty balance and note its signed error.|Suspend a dry solid and read the scale. Note the bottom of the water meniscus at eye level.|Immerse the solid completely and read the new level.|Repeat three times and compare mean mass with mean volume.','Subtract the zero error from the indicated gf. At standard gravity this gives the same numerical mass in g. One division represents 1 gf or 1 mL. Density = mass ÷ (V₂ − V₁). 1 mL = 1 cm³.','Avoid trapped air. Lower the solid gently and keep it clear of glass.',{Solid:blocks,'Initial level':[90,180,5,120,'mL'],'Zero error':[-4,4,1,2,'gf']},['Weigh in air','Immerse solid']],
['Archimedes’ principle','Compare apparent loss of weight with the weight of overflow.','Spring balance, overflow can, thread, collecting beaker','Check zero. Weigh the dry solid and empty beaker.|Fill the can to its spout. Wait for dripping to stop.|Immerse the bob and collect every drop. Weigh the filled beaker.|Repeat with a second solid and both liquids.','Compare W₁ − W₂ with P₂ − P₁ in gram-force. Model liquid densities are 1.00 and 1.20 g/mL. The spring balance is zeroed.','Keep the bob off the bottom. Dry spills and empty the collector between runs.',{Solid:blocks,Liquid:['Tap water','Strong salt water']},['Weigh in air','Immerse','Weigh overflow']],
['Pressure on sand','Compare pressure for three faces of one iron block.','Iron cuboid, sand tray and ruler','Level the sand.|Choose a face and place the block gently.|Compare the impressions for all orientations.','Area = length × breadth. Convert cm² to m² by dividing by 10,000. Pressure = weight ÷ area. Indentation is illustrative.','Keep fingers clear and avoid raising dust.',{Face:['10 × 5 cm','10 × 2 cm','5 × 2 cm']},['Place block']],
['Weight and friction','Find the force required to just start motion.','Block, weights and horizontal spring balance','Choose the total weight and surface.|Increase the pull to the instant motion starts.|Record the peak and repeat with more weight.','Compare limiting friction with weight. The model uses F = μW for a horizontal pull.','Check the scale capacity and secure the loads.',{Weight:[1,10,1,4,'N'],Surface:['Smooth wood','Rough wood']},['Pull to threshold']],
['Mixture or compound','Compare iron mixed with sulfur and prepared iron sulfide.','Sealed samples, hand lens and magnet','Inspect colour and uniformity.|Bring the magnet close to the sealed sample.|Repeat with the other sample.','Look for iron grains moving separately. Prepared FeS behaves differently from its constituents.','Use teacher-prepared sealed specimens. Do not heat or add acid.',{Sample:['Iron + sulfur','Iron sulfide']},['Apply magnet']],
['Changes and reactions','Classify five teacher demonstrations by evidence of new substances.','Virtual reaction vessels and observation tray','Select a demonstration.|Compare initial and final appearance.|Record the evidence and classify the change.','Distinguish a deposit, gas, precipitate, oxidation and water loss. A colour change alone is insufficient evidence.','Virtual demonstrations only. Barium salts are toxic, hydrogen is flammable and burning magnesium can injure eyes. Do not reproduce independently.',{Reaction:['Iron + copper sulfate','Magnesium in air','Zinc + dilute sulfuric acid','Hydrated copper sulfate heated','Sodium sulfate + barium chloride']},['Observe change']],
['Melting and boiling','Identify two constant-temperature regions for pure water at 1 atm.','Ice, beaker, hotplate, thermometer','Choose a heating interval.|Advance the model and record temperature at each stage.|Find where the phase changes at steady temperature.','Read at eye level with the bulb away from glass. Time is illustrative. At 1 atm pure ice melts near 0 °C and water boils near 100 °C.','Teacher supervision required. Use eye protection and tongs. Avoid steam and never seal heated glass.',{'Time step':[1,3,1,1,'min']},Array(16).fill('Heat')],
['Three-part separation','Recover ammonium chloride, sand and common salt.','Virtual sublimation funnel, filter and dish','Observe the teacher demonstration of sublimation.|Dissolve the remaining salt in water and filter.|Recover salt from the filtrate.','Identify the cool deposit, filter residue and recovered crystals. Compare their total dry mass with the initial mixture.','Heating is a teacher demonstration in a fume hood. Never inhale fumes.',{Sand:[2,8,1,4,'g']},['Observe sublimation','Dissolve and filter','Recover crystals']],
['Food tests','Interpret starch and metanil yellow screening tests.','Virtual reference samples and colour controls','Choose a sample.|Compare its simulated colour with the untreated sample.|Record the result alongside a negative control.','Blue-black with iodine suggests starch. Pink in the simulated acid screen suggests metanil yellow. Screening alone cannot certify safety.','Acid test is virtual only. Do not handle concentrated acid or taste tested food.',{Sample:['Potato','Water control','Dal • reference','Dal • adulterated model']},['View test']],
['Osmosis in raisins','Measure water uptake by raisins.','Balance, dry raisins, water and tissue','Weigh the dry sample.|Soak for the chosen interval.|Blot surface water gently and reweigh.','Percentage gain = 100 × (wet mass − dry mass) ÷ dry mass. Water uptake follows an illustrative curve.','Use clean equipment and do not eat lab samples.',{'Dry mass':[5,20,1,10,'g'],Duration:[1,12,1,4,'h']},['Soak','Blot and weigh']],
['Monocots and dicots','Compare two flowering plant models.','Plant models and lens','Select a plant.|Inspect roots, stem, venation and flower.|Sketch and compare the two examples.','Record root type, stem branching, veins and number of floral parts. Traits are typical examples.','Avoid pollen and unfamiliar plants.',{Plant:['Lily','Mustard']},['Identify traits']],
['Mosquito life cycle','Identify four stages from models.','Enlarged stage models','Select a stage.|Inspect body shape and habitat.|Record the sequence and identify the flying stage.','Distinguish eggs, worm-like larvae, comma-shaped pupae and winged adults. Sizes are schematic.','Use illustrations only. Never collect or rear mosquitoes.',{Stage:['Eggs','Larva','Pupa','Adult']},['Identify stage']],
['Plant kingdom','Compare five plant and algal specimens.','Prepared models and slides','Choose a specimen.|Examine the enlarged view.|Sketch and label two features.','Record support structures and reproductive features where visible.','Use prepared material only.',{Model:['Spirogyra','Moss','Fern','Pine cone','Flowering plant']},['Identify group']],
['Animal kingdom','Relate animal structures to habitat.','Specimen models','Select an animal.|Inspect its body and appendages.|Record its group and an adaptation.','Sketch a phylum characteristic and explain how a feature helps movement in the habitat.','Observe models only. Do not capture animals.',{Model:['Earthworm','Cockroach','Bony fish','Bird']},['Identify group']])

let motion=[],until=0,extra={}
function vessel(x,y,r,h,color,level){
let wall=mesh(new T.CylinderGeometry(r,r,h,64,1,true),0xd5f5ff,x,y+h/2,0,.19)
wall.material.side=T.DoubleSide;wall.material.roughness=.07
for(let k of [0,h])mesh(new T.TorusGeometry(r,.023,10,60),0xdaf9ff,x,y+k,0,.75).rotation.x=1.571
for(let i=1;i<10;i++)box(x-.15,y+h*i/10,r,.08+.09*(i%2),.016,.012,navy)
for(let k of [-.67,.82])box(x+k*r,y+.52*h,r*Math.sqrt(1-k*k),.037,h*.85,.012,white,.63)
if(level>0){
let m=cyl(x,y+level/2,0,r*.98,level,color,.66)
m.material.roughness=.1
mesh(new T.TorusGeometry(.955*r,.021,8,48),0xb7f6ff,x,y+level,0,.76).rotation.x=1.571
return m}}
function bubbles(x,y,r){for(let i=0;i<26;i++){let m=mesh(new T.SphereGeometry(.018+i%4*.01,10,8),white,x+Math.cos(17*i)*r*.7,y,Math.sin(i*17)*r*.7,.72);motion.push(q=>m.position.y=y+(i*.181+q*.001)%1.06)}}
function station(){
box(0,.015,0,5.5,.03,2.6,0x374f5b)
for(let i=0;i<3;i++){let x=-2.28+i*.38;cyl(x,.36,-.98,.151,.65,[0x924715,0x147e88,0x325f8c][i]);cyl(x,.76,-.98,.084,.17,navy);box(x,.39,-.833,.2,.24,.015,white)}
box(2.02,.34,-.9,1.18,.08,.53,0xcc976a)
for(let i=0;i<3;i++){let x=1.62+i*.38,n=bench.children.length;vessel(x,.09,.13,1.24,[0x006dcc,0xff9900,0x3fbea6][i],.54+i*.12);bench.children.slice(n).forEach(o=>o.position.z-=.9)}
box(2.02,.067,-.9,1.18,.08,.53,0xb27a48)
if(id==1&&step==1){
 let stick=rod(-.65,.25,.02,3.6,.042,white),origin=performance.now()
 motion.push(q=>{let u=Math.min(1,Math.max(0,(q-origin)/2700));stick.position.x=-.65+.38*Math.cos(u*17);stick.position.z=.36*Math.sin(u*17);stick.rotation.z=-.2*Math.cos(u*17)})
 for(let i=0;i<54;i++){let m=ball(0,.2,0,.042,[white,white,white,0x815537,white,0xcda67a,white,white,white][p[0]])
 motion.push(q=>{let u=Math.max(0,(q-origin)/2700);m.position.set(-.65+.75*Math.cos(i+14*u),.22+1.53*Math.abs(Math.sin(i*4+u*3)),.75*Math.sin(i+14*u));if(p[0]<3)m.scale.setScalar(Math.max(0,1-u*1.6))})}}
if(id==2&&!p[0]&&step==2){let stream=cyl(0,1.05,0,.041,.54,0x409be4,.85),start=performance.now();motion.push(q=>stream.visible=q-start<1550)}
for(let x of [1.48,2.56])box(x,.32,-.9,.065,.65,.41,steel)
}
function more(){
let [a,b,c]=p,s=step,water=0x329dda,r={},blank='—',v=[30,20,15][a],m=[81,157,134][a],f=n=>+n.toFixed(3)
if(id==14){
box(0,1.34,-1.6,5,2.65,.1,steel);box(0,1.25,0,.024,.025,3,white)
for(let k of [-1,1]){let q=(k<0?a:b)*Math.PI/180;let tube=cyl(k*1.24*Math.sin(q),1.25,1.24*Math.cos(q)-1.5,.18,2.2,k<0?blue:gold);tube.rotation.order='YXZ';tube.rotation.x=1.57;tube.rotation.y=k*q}
r={Signal:s?f(100*Math.exp(-(((a-b)/14)**2)))+' %':blank,'Angle gap':Math.abs(a-b)+'°'}}
if(id==15||id==16){
let d=id==15,w=v*(b?1.2:1),wet=s>=2,x=d?-.75:0
cyl(-1.6,1.98,0,.05,3.95,steel);rod(-1.6,3.88,x,3.88,.06,navy);cyl(x,3.24,0,.192,1.24,blue)
for(let i=0;i<=10;i++)box(x,3.73-i*.094,.19,.11,.012,.015,white)
box(x,3.73-.94*((s?m:0)+(d?c:wet?-w:0))/200,.21,.33,.04,.025,gold)
if(s){let xx=d&&wet?1:x,h=wet?.55:2.13;rod(xx,h,xx,2.64,.012,navy);ball(xx,h,0,.205,[steel,navy,0xb85a35][a])}
if(d){vessel(1,0,.52,2.36,water,(b+(wet?v:0))*.00944);r={'Balance':(s?m+c:c)+' gf','Mass':s?m+' g':blank,'V₁':b+' mL','V₂':wet?b+v+' mL':blank,Density:wet?f(m/v)+' g/cm³':blank}}
else{vessel(0,0,.85,1.76,water,1.43);rod(.8,1.43,1.61,1.18,.069,steel);vessel(1.62,0,.45,.94,water,wet?v*.02:0)
r={'Air W₁':s?m+' gf':blank,'Immersed W₂':wet?m-w+' gf':blank,'Empty P₁':'40 gf','Full P₂':s==3?40+w+' gf':blank,'Loss':wet?w+' gf':blank,'Overflow':s==3?w+' gf':blank}}}
if(id==17){let area=[50,20,10][a],height=[.55,1.375,2.75][a];box(0,.36,0,4.8,.72,2.6,0xe2bf86);box(0,.72+height/2+(s?-.8/area*4:.44),0,a==2?1.375:2.75,height,a?.55:1.375,steel);r={Weight:'7.7 N',Area:area+' cm²',Pressure:s?77000/area+' Pa':blank}}
if(id==18){box(0,.48,0,5,.96,1.8,b?0xac7542:steel);box(-1.3+s*.5,1.37,0,1.4,.82,1,blue);rod(-.6+s*.5,1.31,1.46,1.31,.03,navy);rod(1,1.31,2.33,1.31,.15,gold);r={Peak:s?f(a*(b?.55:.28))+' N':blank}}
if(id==19){vessel(0,0,1,1.53,0,0);cyl(0,1.57,0,1.03,.09,0x6195a6,.54);let start=performance.now();for(let i=0;i<116;i++){let k=!a&&i%2&&s,x=Math.sin(i*32.77)*.76,h=.15+i%5*.075,m=ball(x,h,Math.cos(i*21.72)*.47,a?.089:.07,a?0x282533:i%2?steel:gold);if(k)motion.push(q=>{let u=Math.max(0,Math.min(1,(q-start-i*6)/1100));m.position.x=x+(-.81-x)*u;m.position.y=h+(.64+i%13*.05-h)*u*u})}
if(s){box(-1.34,1.1,0,.48,.73,.43,0xbf2719);box(-1.34,1.64,0,.48,.35,.43,navy)}
r={Sample:a?'Uniform dark solid':'Yellow and grey grains',Result:s?a?'No separate grains':'Iron moves toward magnet':blank}}
if(id==20||id==23){let food=id==23
let color=food?(s?[0x241748,0xa55315,0xd9ab30,0xe74382]:[0xffedbb,water,gold,gold]):s?[0x61b786,white,0x94cde6,white,white]:[0x1685e2,steel,0x91c9e4,0x0b8fe7,0xc1e7ff]
vessel(0,0,.81,2.5,color[a],!food&&(a==1||a==3)?.35:1.33)
if(!food&&a==0)rod(-.38,.14,.31,1.97,.078,s?0xb74c24:steel)
if(!food&&a==2){box(0,.13,0,.65,.16,.32,steel);if(s)bubbles(0,.17,.8)}
if(!food&&a==4&&s)cyl(0,.24,0,.79,.46,white)
if(food){let drop=cyl(0,3.21,0,.07,.85,steel);ball(0,3.72,0,.17,navy);if(s){let bead=ball(0,2.7,0,.068,color[a]);motion.push(q=>bead.position.y=2.78-(q%800)*.0018)}}
r={Observation:s?(food?['Blue-black • starch detected','Brown • negative','No pink • negative','Pink • suspected dye']:['Copper coating and green liquid • displacement','White MgO ash • combination','Hydrogen bubbles • displacement','White anhydrous salt • dehydration','White BaSO₄ • precipitation'])[a]:blank}}
if(id==21){let time=Math.min(16,s*a),temp=Math.max(0,Math.min(100,(time-3)*10))
box(0,.22,0,2.4,.44,1.95,navy);cyl(0,.49,0,.95,.11,s?0xe16721:steel);vessel(0,.57,.87,2.18,water,1.28)
for(let i=0;i<3-time;i++)box(-.4+i*.39,1.86,0,.34,.33,.34,0xe5fbff,.9).rotation.z=.4
cyl(.45,2.38,0,.083,2.8,white,.6);let h=.4+temp*.021;cyl(.45,1+h/2,.055,.033,h,0xd43425);if(temp==100)bubbles(0,.72,.77)
r={Time:time+' min',Temperature:temp+' °C',Phase:time<3?'Ice and water':temp==100?'Boiling':'Liquid'}}
if(id==22){vessel(-1,0,.69,1.12,0xb99462,.42);if(s<2)cyl(-1,1.8,0,.11,1.5,s?white:0xbbeeff,.62,.83);if(s>=2){vessel(.89,0,.64,1.4,s==3?white:water,s==3?.23:.86);cyl(.89,1.83,0,.69,.85,white,1,.08);cyl(.89,2.29,0,.58,.12,0xba9156)}r={Initial:a+8+' g',Deposit:s?'3 g NH₄Cl':blank,Residue:s>=2?a+' g sand':blank,Salt:s==3?'5 g':blank}}
if(id==24){let gain=.65*(1-Math.exp(-b/4));vessel(0,0,1.05,1.73,water,s==1?1.4:0);for(let i=0;i<10;i++)ball(.69*Math.cos(i*2.4),.22+i%3*.17,.69*Math.sin(i*2.4),s?.16*(1+gain)**.333:.16,0x67402e).scale.y=1.32
r={'Final mass':s==2?f(a*(1+gain))+' g':blank,Gain:s==2?f(100*gain)+' %':blank}}
if(id>=25)r=specimen(a,s)
extra=r}

function specimen(a,s){
let leaf=0x40933b,red=0xe0613f,body=0x8b492e
function oval(x,y,w,h,c,q=0,z=0){let o=ball(x,y,z,.25,c);o.scale.set(w*4,h*4,.65);o.rotation.z=q}
let desc=[
['Fibrous roots, unbranched stem, parallel veins, six tepals','Taproot, branching stem, netted veins, four petals'],
['Eggs on the surface','Aquatic larva with long body','Curved aquatic pupa','Winged adult with six legs'],
['Alga • spiral chloroplasts in a filament','Bryophyte • leafy shoots and capsules','Fern • divided frond and leaflets','Gymnosperm • overlapping cone scales','Angiosperm • petals and reproductive centre'],
['Annelid • segments and flexible body for burrowing','Arthropod • jointed legs for running','Chordate • backbone and fins for swimming','Chordate • backbone and feathered wings for flight']][id-25][a]
if(id==27&&a<4||id==28&&!a){let orig=id;id=8;p[0]=orig==28?9:[0,2,3,4][a];build();id=orig;p[0]=a}
else if(id==25||id==27){let dic=a==1;rod(0,.8,0,2.68,.05,leaf)
for(let k=-3;k<=3;k++)rod(0,.85,k*.18,.16+Math.abs(k)*.12,dic&&!k?.09:.022,body)
for(let k of [-1,1]){rod(0,1.25,k*.85,2,.027,leaf);oval(k*.54,1.72,dic?.33:.19,.73,leaf,-k*.87)
for(let j=-2;j<=2;j++)rod(k*.51+j*.046,1.7-j*.04,k*(dic?.79:1)+j*.045,2.12+(dic?j*.13:-j*.05),.012,0xb7de69,.17)}
for(let i=0;i<(dic?4:6);i++){let q=i*6.283/(dic?4:6);oval(.44*Math.sin(q),2.85+.44*Math.cos(q),.22,.44,dic?gold:white,-q)}ball(0,2.85,.2,.22,red)}
else if(id==26&&a<3){vessel(0,0,1.47,2.54,0x71c9e3,2)
for(let i=0;i<11;i++){let q=i*.22;oval(!a?(i-5)*.18:a==1?.21*Math.sin(q*3):.5*Math.cos(q),!a?2:a==1?1.93-i*.14:1.34+.56*Math.sin(q),i==9&&a==2?.28:.088,.125,body)}}
else if(id==28&&a>1){oval(0,1.65,1.2,.61,a==2?blue:body);oval(-1.28,1.66,.24,.62,blue,.47);oval(.16,1.72,.64,.31,steel,.36,.3);if(a==3){ball(.92,2.19,0,.42,body);rod(1.19,2.12,1.77,2.12,.1,gold);for(let k of [-1,1])rod(.29*k,.39,.29*k,1.24,.035,gold)}ball(.95,a==3?2.25:1.84,.39,.092,navy)}
else{oval(0,1.71,.32,.85,body);ball(0,2.54,0,.24,navy)
for(let k of [-1,1]){oval(k*.52,2,.29,.84,steel,-k*.77);rod(0,2.67,.55*k,3.39,.02,navy);for(let i=0;i<3;i++){let h=1.28+i*.34;rod(0,h,.89*k,h+.12,.027,navy);rod(.89*k,h+.12,1.32*k,h-.25,.027,navy)}}}
return {Observation:s?desc:'Inspect the model before identifying it.'}}

const repo="https://github.com/Vishal00713/class-9-science-lab"
const safe=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;")
let drafts=[],catalog={hidden:[],lessons:[]},custom=null
const labels=['Experiment name','Aim','Apparatus','Procedure • one step per line','Taking readings','Safety']
function valid(d){return d&&Number.isInteger(d.base)&&labs[d.base]&&Array.isArray(d.text)&&d.text.length===6&&d.text.every(v=>typeof v==='string'&&v.length<3000&&v.trim())}
try{drafts=JSON.parse(localStorage.labTemplates||'[]').filter(valid)}catch{}
function startLesson(d){
custom=d;choose(d.base,true);$('title').textContent=d.text[0];$('meta').textContent=subject(id)+' / Teacher activity';lab=[...d.text.map(safe),...lab.slice(6)];guide(0);$('modal').close()}
function teacher(n=-1){
let d=drafts[n]||{base:id,text:labs[id].slice(0,6)}
dialog('Teacher studio','<p class=note>Adapt an existing simulation. The selected model supplies its controls, calculations and apparatus. Drafts stay in this browser.</p><div id=drafts></div><button onclick="teacher()">＋ New from current lab</button><button onclick="document.getElementById(\'importer\').click()">Import JSON</button><input hidden type=file id=importer accept=".json"><hr><label>Simulation template<select id=base>'+labs.map((l,i)=>i?'<option value="'+i+'">'+safe(l[0])+'</option>':'').join('')+'</select></label>'+labels.map((x,i)=>'<label>'+x+'<textarea id=f'+i+' maxlength=2999 rows="'+(i==3?4:2)+'"></textarea></label>').join('')+'<div class=row><button id=keep class=primary>Save draft</button><button id=try>Preview</button><button id=export>Export</button></div>')
$('drafts').innerHTML=drafts.map((x,i)=>'<article><b>'+safe(x.text[0])+'</b><br><button onclick="teacher('+i+')">Edit</button><button onclick="startLesson(drafts['+i+'])">Run</button><button onclick="dropDraft('+i+')">Remove</button></article>').join('')
function fill(x){$('base').value=x.base;x.text.forEach((v,i)=>$('f'+i).value=i==3?v.replaceAll('|','\n'):v)}
fill(d);$('base').onchange=()=>{let i=+$('base').value;fill({base:i,text:labs[i].slice(0,6)})}
function read(){let x={base:+$('base').value,text:labels.map((_,i)=>$('f'+i).value.trim().replaceAll('\n',i==3?'|':' '))};if(valid(x))return x;alert('Fill all six fields.')}
$('keep').onclick=()=>{let x=read();if(x){drafts[n<0?drafts.length:n]=x;saveDrafts();teacher(drafts.indexOf(x))}}
$('try').onclick=()=>{let x=read();if(x)startLesson(x)}
$('export').onclick=()=>{let x=read();if(x)exportJSON(x,'lesson.json')}
$('importer').onchange=async e=>{try{let file=e.target.files[0];if(file.size>80000)throw Error();let x=JSON.parse(await file.text());if(!valid(x))throw Error();teacher();fill(x)}catch{alert('Choose a valid lesson JSON file.')}}
}
function saveDrafts(){try{localStorage.labTemplates=JSON.stringify(drafts)}catch{alert('Local storage unavailable. Export your work.')}}
function dropDraft(n){if(confirm('Remove this local draft?')){drafts.splice(n,1);saveDrafts();teacher()}}
function exportJSON(x,name){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(x,null,2)],{type:'application/json'}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}
function admin(){
if(location.pathname!='/manage'){
 dialog('Admin sign-in','<p class=note>Shared changes require GitHub sign-in and write permission. Use the local password-protected manager to choose which activities appear, then publish catalog.json through GitHub.</p><a href="'+repo+'/edit/main/catalog.json" target=_blank rel=noopener>Sign in to GitHub to edit the catalogue ↗</a><h3>Local administrator</h3>Run <code>node admin.mjs</code> in the ScienceLab folder. Open the address printed in the terminal and use its temporary password. <p><a href="'+repo+'/settings/access" target=_blank rel=noopener>Repository permissions ↗</a></p>')
 return}
dialog('Admin · catalogue manager','<p class=note>Prepare a catalogue here. Only a signed-in GitHub account with repository write access can publish changes. Use your GitHub password or passkey and two-factor authentication on github.com.</p><a href="'+repo+'/settings/access" target=_blank rel=noopener>Manage access on GitHub ↗</a><h3>Student menu</h3>Clear a box to hide an activity from the menu. All built-in content remains public.<div id=checks></div><h3>Teacher activities</h3><div id=lessons></div><button id=make class=primary>Prepare catalogue</button><div id=out></div>')
$('checks').innerHTML=groups.map(g=>'<h3>'+g+'</h3>'+labs.map((l,i)=>i&&subject(i)==g?'<label style="display:block"><input type=checkbox style="width:auto" value="'+i+'" '+(catalog.hidden.includes(i)?'':'checked')+'> '+l[0]+'</label>':'').join('')).join('')
let options=[...catalog.lessons,...drafts]
$('lessons').innerHTML=options.map((d,i)=>'<label style="display:block"><input type=checkbox style="width:auto" '+(i<catalog.lessons.length?'checked':'')+'> '+safe(d.text[0])+(i<catalog.lessons.length?' • published':' • draft')+'</label>').join('')||'Save a lesson in Teacher mode first.'
$('make').onclick=()=>{let hidden=[...document.querySelectorAll('#checks input:not(:checked)')].map(el=>+el.value),lessons=options.filter((_,i)=>$('lessons').querySelectorAll('input')[i].checked)
if(hidden.length>=labs.length-1)return alert('Keep at least one built-in lab visible.')
$('out').innerHTML='<p>Copy the JSON below. Sign in to GitHub, replace the contents of catalog.json, review and commit. This publishes the selected activities publicly.</p><textarea readonly rows=6 id=json></textarea><button id=copy>Copy JSON</button><a target=_blank rel=noopener href="'+repo+'/edit/main/catalog.json">Sign in and publish on GitHub ↗</a>'
$('json').value=JSON.stringify({hidden,lessons},null,2);$('copy').onclick=async()=>{$('json').select();try{await navigator.clipboard.writeText($('json').value);$('copy').textContent='Copied'}catch{alert('Use Ctrl+C to copy.')}}}}
function applyCatalog(o){if(!Array.isArray(o.hidden)||!o.hidden.every(i=>Number.isInteger(i)&&labs[i])||!Array.isArray(o.lessons)||!o.lessons.every(valid))throw Error()
catalog=o;list();if(o.hidden.includes(id))choose(labs.findIndex((l,i)=>l&&!o.hidden.includes(i))||9)}
if(location.protocol.startsWith('http'))fetch('catalog.json',{cache:'no-store'}).then(r=>r.json()).then(o=>{applyCatalog(o);if(location.pathname==='/manage'){admin();let button=document.createElement('button');button.textContent='Save catalogue locally';button.onclick=async()=>{if(!document.getElementById('json'))return alert('Prepare the catalogue first.');let result=await fetch('/manage',{method:'POST',headers:{'Content-Type':'application/json'},body:$('json').value});if(result.ok)location.reload();else alert('Save failed. Check your login.Stats '+result.status)};$('make').after(button)}}).catch(()=>console.warn('Using built-in lessons'))

