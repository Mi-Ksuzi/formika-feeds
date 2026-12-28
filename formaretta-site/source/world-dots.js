// Draws world.json once. Needs: npm i world-atlas topojson-client d3-geo
const t=require('topojson-client'),w=require('world-atlas/countries-50m.json'),g=require('d3-geo'),fs=require('fs');
const N={}; // numeric ISO to letters
for(const l of 'UA804 US840 CA124 GB826 IE372 FR250 DE276 IT380 ES724 PT620 NL528 BE056 LU442 CH756 AT040 PL616 CZ203 SK703 HU348 RO642 BG100 GR300 HR191 SI705 RS688 LT440 LV428 EE233 FI246 SE752 NO578 DK208 IS352 MD498 GE268 TR792 IL376 AE784 JP392 KR410 AU036 NZ554 MX484 BR076 ZA710 AR032 CL152 IN356 SG702 CY196 MT470'.split(' '))N[l.slice(2)]=l.slice(0,2);
const F=t.feature(w,w.objects.countries).features.filter(f=>f.id!=='010').map(f=>({f,c:N[f.id]||'',b:g.geoBounds(f)}));
const R=Math.PI/180,Y=a=>1.25*Math.log(Math.tan(Math.PI/4+.4*a*R)),inv=y=>(Math.atan(Math.exp(y/1.25))-Math.PI/4)/.4/R;
const W=1000,L0=-170,L1=190,k=W/((L1-L0)*R),T=Y(76),H=Math.round((T-Y(-56))*k),S=9;
const out={};let n=0;
for(let r=0,y=S/2;y<H;y+=S*.866,r++)for(let x=S/2+(r%2)*S/2;x<W;x+=S){let lo=x/k/R+L0;if(lo>180)lo-=360;const la=inv(T-y/k);
let h=F.find(({f,b})=>la>=b[0][1]-.1&&la<=b[1][1]+.1&&(b[0][0]>b[1][0]||lo>=b[0][0]-.1&&lo<=b[1][0]+.1)&&g.geoContains(f,[lo,la]));
if(!h)continue;let c=h.c;if(lo>32.3&&lo<36.8&&la>44.2&&la<46.3)c='UA';(out[c]=out[c]||[]).push([+x.toFixed(1),+y.toFixed(1)]);n++}
console.log(n,H,Object.keys(out).length,'UA',out.UA?.length,'crimea',out.UA?.filter(([x,y])=>inv(T-y/k)<46.3).length,'FR',out.FR?.length,'GB',out.GB?.length);
fs.writeFileSync(__dirname+'/world.json',JSON.stringify({w:W,h:H,dots:out}));
