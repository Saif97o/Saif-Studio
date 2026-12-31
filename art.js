/* exported artwork */
// All samples are self-contained vector illustrations, in half-millimetre units.
function artwork(index, rotated){
 const orange='#ff5226', black='#1c1b1a', ivory='#fff5df'
 const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
 const group=(x,y,s)=>`<g transform="translate(${x} ${y})">${s}</g>`
 const box=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`
 const txt=(x,y,s,t,c=black)=>`<text x="${x}" y="${y}" fill="${c}" font-size="${s}" font-weight="700">${t}</text>`
 const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
 const bloom=(x,y,c)=>group(x,y,repeat(14,i=>`<ellipse cy="-22" rx="7" ry="24" fill="${c}" transform="rotate(${i*360/14})"/>`)+dot(0,0,8,ivory))
 function card(i){
  const invert=[1,2,5,6].includes(i),bg=invert?ivory:orange,fg=invert?orange:black
  return group(33+i%2*184,56+Math.floor(i/2)*124,`<svg width="170" height="110">${box(0,0,170,110,bg)}${bloom(139,74,fg)}
  <text x="9" y="34" font-size="32" font-weight="850" letter-spacing="-2">Forma</text>${txt(104,19,9,'®')}${txt(11,91,6,'DESIGN OFFICE')}${txt(11,100,6,'BAGHDAD  /  01')}</svg>
  <path stroke="#333" stroke-width=".8" d="M-9 0h6M0 -9v6M173 0h6M170 -9v6M-9 110h6M0 113v6M173 110h6M170 113v6"/>`)
 }
 let drawing=''
 switch(index){
 case 0:drawing=repeat(8,card);break
 case 1:drawing=repeat(20,i=>group(72+92*(i%4),97+100*Math.floor(i/4),dot(0,0,42,[orange,black,'#ffcf4b','#a8cdbc'][i%4])+bloom(0,0,i%2?orange:black)+dot(0,0,23,ivory)+txt(-17,4,12,'Flora')));break
 case 2:drawing=box(0,157,420,280,'#f0ebe1')+box(60,157,300,280,orange)+bloom(210,300,black)+txt(124,224,49,'Forma')+txt(8,305,12,'30 mm')+txt(368,305,12,'30 mm')+txt(165,409,24,'150 mm')+'<path d="M60 130v340M360 130v340" stroke="#111" stroke-dasharray="4 4"/>';break
 case 3:drawing=repeat(2,i=>group(39,60+240*i,box(0,0,342,216,i?'#d1e4e8':'#e6e4f5')+txt(20,36,17,'ID   /   SAMPLE')+ (i?repeat(53,j=>box(18+j*5,150,j%3+1,42,black)):box(20,56,100,135,'white')+dot(70,105,28,'#60728b')+'<path fill="#60728b" d="M24 191q45-104 92 0"/>')+repeat(4,j=>box(146,65+j*21,150-j*14,7,'#687a90'))));break
 case 4:drawing=txt(32,108,54,'Invoice',orange)+txt(302,104,18,'# 001')+txt(32,168,15,'ITEM')+txt(322,168,15,'IQD')+repeat(3,j=>box(32,188+61*j,356,1,black)+txt(32,226+61*j,16,['Layout','Printing','Finishing'][j])+txt(305,226+61*j,16,['10,000','25,000','5,000'][j]))+box(32,393,356,60,black)+txt(49,430,20,'TOTAL                  40,000',ivory);break
 case 5:drawing=box(32,45,356,504,'#f8e5df')+txt(66,103,32,'Hillah  +  Amarah')+'<path d="M93 203 Q190 126 217 236 T332 400" stroke="#b53c42" fill="none" stroke-dasharray="6 5" stroke-width="3"/>'+dot(93,203,8,black)+dot(332,400,8,black)+'<path fill="#b53c42" d="M218 328 C87 240 203 202 218 258 C240 202 338 242 218 328"/>'+txt(148,490,34,'266 km');break
 }
 const bars=['#00acdf','#ee2385','#ffdb00',black].map((c,i)=>box(33+17*i,25,17,8,c)).join('')
 const marks=repeat(2,i=>group(25+370*i,568,'<circle r="6" fill="none" stroke="black"/><path d="M-10 0H10M0 -10V10" stroke="black"/>'))
 return `<svg aria-hidden="true" viewBox="0 0 ${rotated?'594 420':'420 594'}" xmlns="http://www.w3.org/2000/svg" font-family="DM,Arial,sans-serif"><g transform="${rotated?'translate(594 0) rotate(90)':''}">${box(0,0,420,594,'white')+bars+txt(277,33,9,'SAIF STUDIO   /   PROOF 0'+(index+1))+drawing+marks+txt(167,571,9,'210 × 297 MM   /   A4')}</g></svg>`
}
