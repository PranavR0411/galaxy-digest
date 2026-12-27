/* Shared player for deep dives. A page calls Deep({id,fields,credit,scenes}); each scene is
   {h, ref, pts:[...], fig, draw(k,t)} where t is seconds since the scene opened. */
const TAU=Math.PI*2,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const sp={};function spr(c){if(sp[c])return sp[c];const k=document.createElement('canvas');k.width=k.height=64;const g=k.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,c);r.addColorStop(.18,c+'cc');r.addColorStop(.45,c+'40');r.addColorStop(1,c+'00');g.fillStyle=r;g.fillRect(0,0,64,64);return sp[c]=k}
const R=(()=>{let s=77;const a=[];for(let i=0;i<6000;i++){s=s*16807%2147483647;a.push(s/2147483647)}return i=>a[((i%6000)+6000)%6000]})(),G=i=>Math.sqrt(-2*Math.log(R(i)+1e-6))*Math.cos(TAU*R(i+3001));
const S=(t,a,b)=>{t=Math.max(0,Math.min(1,(t-a)/(b-a)));return t*t*(3-2*t)};
function kit(x,w,h){const K={x,w,h,
 g(X,Y,r,c,a=1){x.globalCompositeOperation='lighter';x.globalAlpha=Math.max(0,Math.min(1,a));x.drawImage(spr(c),X-r,Y-r,2*r,2*r);x.globalAlpha=1;x.globalCompositeOperation='source-over'},
 t(s,X,Y,z=15,al='center',c='#fff5ea',wt=650,a=1){x.globalAlpha=a;x.font=wt+' '+z+'px "Sofia Sans Variable"';x.textAlign=al;x.fillStyle=c;x.fillText(s,X,Y);x.globalAlpha=1},
 l(p,c,lw=2,a=1,dash=[]){x.globalAlpha=a;x.strokeStyle=c;x.lineWidth=lw;x.lineCap='round';x.lineJoin='round';x.setLineDash(dash);x.beginPath();p.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.stroke();x.setLineDash([]);x.globalAlpha=1},
 dot(X,Y,r,c,a=1){x.globalAlpha=a;x.fillStyle=c;x.beginPath();x.arc(X,Y,r,0,TAU);x.fill();x.globalAlpha=1},
 bg(t,n=60){for(let i=0;i<n;i++)K.g(R(i)*w,R(i+500)*h,2+3*R(i+900),'#ffffff',.25+.3*Math.sin(t*(.4+R(i))+i))},
 /* plot frame: r=[x0,x1,y0,y1], b=[left,right,top,bottom] as fractions; returns data-to-pixel functions */
 ax(r,b,xl,yl,xt=[],yt=[],f=String){const[L,Q,T,B]=[b[0]*w,b[1]*w,b[2]*h,b[3]*h],X=v=>L+(v-r[0])/(r[1]-r[0])*(Q-L),Y=v=>B-(v-r[2])/(r[3]-r[2])*(B-T);K.l([[L,T],[L,B],[Q,B]],'#ffffff70',1.3);xt.forEach(v=>{K.l([[X(v),B],[X(v),B+4]],'#ffffff70',1.3);K.t(f(v),X(v),B+18,12.5,'center','#ffffffc0',500)});yt.forEach(v=>{K.l([[L-4,Y(v)],[L,Y(v)]],'#ffffff70',1.3);K.t(f(v),L-8,Y(v)+4,12.5,'right','#ffffffc0',500)});K.t(xl,(L+Q)/2,B+36,13.5,'center','#ffffffd0',600);K.t(yl,L,T-9,13.5,'left','#ffffffd0',600);return{X,Y,L,Q,T,B}},
 err(X,y0,y1,c,a=1){K.l([[X,y0],[X,y1]],c,1.6,a);K.l([[X-4,y0],[X+4,y0]],c,1.6,a);K.l([[X-4,y1],[X+4,y1]],c,1.6,a)},
 /* spiral galaxy, metal-rich centre to metal-poor edge */
 spiral(X,Y,Z,t,n=1300,tilt=.6,rot=-.4){const c=Math.cos(rot),d=Math.sin(rot);for(let i=0;i<n;i++){const q=Math.pow(R(i),.62),a=i%2*Math.PI+q*4.6+G(i)*(i%3?.3:.75)-t*.05,p=q+G(i+1500)*.035,u=Z*p*Math.cos(a),v=Z*p*Math.sin(a)*tilt;K.g(X+u*c-v*d,Y+u*d+v*c,Z*(.014+.05*R(i+70)**3),q<.35?'#ffe08a':i%3?'#ff9a5c':'#ff5f96',.35+.4*R(i+44))}K.g(X,Y,Z*.36,'#ffd9a0',.8);K.g(X,Y,Z*.13,'#ffffff',.9)},
 /* galaxy disc coloured by metallicity; g>0 richer outside, g<0 richer in the centre */
 disc(X,Y,Z,g,t,n=420,tilt=.8,a=.6){for(let i=0;i<n;i++){const q=Math.sqrt(R(i)),th=R(i+900)*TAU+t*.22/(q+.35),m=.5+(q-.55)*g+G(i+70)*.07;K.g(X+Z*q*Math.cos(th),Y+Z*q*Math.sin(th)*tilt,Z*.12,m>.62?'#ffe08a':m>.4?'#ff9a5c':'#e0357a',a*(1.05-q*.55))}K.g(X,Y,Z*.4,g<-.25?'#ffe9b0':g>.25?'#ff5f96':'#ffc090',.8)}};return K}
function Deep(o){const E=(t,p={},...k)=>{const e=Object.assign(document.createElement(t),p);e.append(...k);return e},home=o.home||'../#'+o.id;
 const rich=(e,s)=>{s.split(/([_^](?:\([^)]*\)|★|[A-Za-z0-9]+))/).forEach(q=>/^[_^]/.test(q)?e.append(E(q[0]=='_'?'sub':'sup',{textContent:q.slice(1).replace(/^\(|\)$/g,'')})):e.append(q));return e};
 document.body.style.setProperty('--f',o.field);document.body.style.setProperty('--a',o.accent);
 const dk=E('div',{id:'deck'}),bar=E('div',{id:'bar'},...o.scenes.map(()=>E('i'))),img=E('img'),cap=E('p'),fig=E('div',{id:'fig'},E('div',{},img),cap,E('button',{textContent:'Close figure',onclick:()=>fig.classList.remove('on')}));
 img.onclick=()=>img.classList.toggle('z');document.body.append(dk,bar,E('div',{id:'nav'},E('a',{href:home,textContent:'‹ Digest'})),fig);
 let at=0,t0=performance.now(),st=null,moved=false,wl=0;
 const V=o.scenes.map((s,i)=>{const cv=E('canvas'),tx=E('div',{className:'tx'},rich(E(i?'h2':'h1'),s.h));cv.setAttribute('aria-hidden','true');if(s.ref)tx.append(E('div',{className:'ref',textContent:s.ref}));tx.append(E('ul',{},...s.pts.map(p=>rich(E('li',{className:p[0]=='#'?'hd':p[0]=='~'?'no':''}),p.replace(/^[#~]/,'')))));
  const act=E('div',{className:'act'});if(s.fig)act.append(E('button',{className:'m',textContent:'See original figure',onclick:()=>{img.src=s.fig.src;img.alt=s.fig.alt;img.className='';cap.textContent=s.fig.name+'. '+o.credit+' Tap the figure to enlarge it.';fig.classList.add('on')}}));if(s.link)act.append(E('a',{className:'m',href:s.link,target:'_blank',rel:'noopener',textContent:'Open on arXiv'}),E('a',{href:home,textContent:'Back to digest'}));else if(i)act.append(E('button',{textContent:'Replay',onclick:()=>t0=performance.now()}));if(act.children.length)tx.append(act);
  const el=E('section',{className:'sc'},E('div',{className:'art'},cv),tx);dk.append(el);return{el,cv,tx,s}});
 function fit(){V.forEach(v=>{let z=17.5;const lim=v.el.clientHeight*(v.s.tall||.5);do{v.el.style.setProperty('--fs',z+'px');z-=.25}while(v.tx.offsetHeight>lim&&z>=13);const q=Math.min(2,devicePixelRatio||1);v.w=v.cv.clientWidth;v.h=v.cv.clientHeight;v.cv.width=v.w*q;v.cv.height=v.h*q;v.q=q})}
 function draw(i,t){const v=V[i];if(!v||!v.w)return;const x=v.cv.getContext('2d');x.setTransform(v.q,0,0,v.q,0,0);x.clearRect(0,0,v.w,v.h);x.translate(0,58);v.s.draw(kit(x,v.w,v.h-62),t)}
 function place(dy,an){const p=-dy/innerHeight;V.forEach((v,i)=>{const e=v.el,d=i-at,on=Math.abs(d)<2;e.style.visibility=on?'visible':'hidden';e.inert=!!d;e.style.zIndex=100-i;e.style.transition=an&&!still?'transform .34s cubic-bezier(.2,.75,.25,1),filter .34s':'none';if(!on)return;if(!d){e.style.transform=p>0?`translateY(${-p*100}%)`:`scale(${1+p*.08})`;e.style.filter='none'}if(d==1){e.style.transform=`scale(${.92+.08*Math.max(0,p)})`;e.style.filter=`brightness(${.5+.5*Math.max(0,p)})`}if(d==-1){e.style.transform=`translateY(${-100+Math.max(0,-p)*100}%)`;e.style.filter='none'}});[...bar.children].forEach((b,i)=>b.classList.toggle('on',i<=at));draw(at-1,99);draw(at+1,still?99:0);if(still)draw(at,99)}
 function go(s){const n=Math.max(0,Math.min(V.length-1,at+s));if(n!=at){at=n;t0=performance.now()}place(0,true)}
 dk.addEventListener('pointerdown',e=>{if(!e.button){st={x:e.clientX,y:e.clientY,t:e.timeStamp,id:e.pointerId};moved=false}});
 addEventListener('pointermove',e=>{if(!st||st.id!=e.pointerId)return;const y=e.clientY-st.y;if(Math.hypot(y,e.clientX-st.x)>9)moved=true;if(moved)place((y<0&&at==V.length-1)||(y>0&&!at)?y*.12:y)});
 const up=e=>{if(!st)return;const y=e.clientY-st.y,v=y/(e.timeStamp-st.t+1);st=null;if(moved)e.type!='pointercancel'&&(Math.abs(y)>innerHeight*.16||Math.abs(v)>.45)?go(y<0?1:-1):place(0,true)};addEventListener('pointerup',up);addEventListener('pointercancel',up);
 dk.addEventListener('click',e=>{if(moved){e.preventDefault();e.stopPropagation();moved=false}},true);dk.addEventListener('dragstart',e=>e.preventDefault());
 dk.addEventListener('wheel',e=>{const n=Date.now();if(n-wl>650&&Math.abs(e.deltaY)>12){wl=n;go(e.deltaY>0?1:-1)}},{passive:true});
 addEventListener('keydown',e=>{if(e.key=='Escape')fig.classList.remove('on');if(fig.classList.contains('on'))return;if(e.key=='ArrowDown')go(1);if(e.key=='ArrowUp')go(-1)});
 addEventListener('resize',()=>{fit();place(0)});fit();place(0);document.fonts.ready.then(()=>{fit();place(0)});
 let last=0;if(!still)requestAnimationFrame(function loop(n){if(n-last>30){last=n;draw(at,Math.max(0,(n-t0)/1000))}requestAnimationFrame(loop)})}
