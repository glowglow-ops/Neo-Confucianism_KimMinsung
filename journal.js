const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],grid=$('#grid'),toc=$('#toc'),viewer=$('#viewer'),inside=$('#inside'),zoom=$('#zoom')
let n=0,d=0,f=0,slide=0
const pad=x=>String(x).padStart(2,'0'),date=i=>'12. '+pad(i+5)
days.forEach(day=>day.ids=day.times.map(()=>++n))
function showCover(k){slide=(slide+k+4)%4;$('#cover').src='p/'+[13,1,6,22][slide]+'.jpg';$('#cover').alt=['겨울 하늘과 잔가지','비 내리는 밤','잘린 가지의 흔적','마지막 날의 가로수'][slide];$('#counter').textContent=pad(slide+1)+'　/　04'}
$('#prev').onclick=()=>showCover(-1);$('#next').onclick=()=>showCover(1)
for(let h of all('section h2,footer h3')){let a=document.createElement('a');a.href='#'+h.parentNode.id;a.textContent=h.innerText.replace(/\n/g,' ');a.onclick=()=>toc.close();toc.append(a)}
$('#menu').onclick=$('#float').onclick=()=>toc.showModal()
onscroll=()=>$('#float').style.display=scrollY>innerHeight*.75?'block':'none';onscroll()
for(let b of all('.close'))b.onclick=()=>b.parentNode.close()
for(let b of all('dialog'))b.onclick=e=>{if(e.target===b&&b!==toc)b.close()}
function gallery(cal=false){
 grid.className=cal?'calendar':''
 $('#book').setAttribute('aria-pressed',!cal);$('#cal').setAttribute('aria-pressed',cal)
 grid.innerHTML=cal?'<b style="grid-column:1/-1">2026년 12월</b>'+[...'일월화수목금토'].map(x=>'<span>'+x+'</span>').join('')+'<span></span><span></span>'+[1,2,3,4].map(x=>'<span>'+x+'</span>').join(''):''
 days.forEach((day,i)=>{
 const b=document.createElement('button');b.className='tile';b.ariaLabel=date(i)+' '+day.title
 b.innerHTML='<div>'+(day.ids.length?'<img loading="lazy" src="p/t'+day.ids[0]+'.jpg" alt="">':'<span>사진 없는 하루</span>')+'</div><strong>'+(cal?i+5:date(i))+'</strong><span>'+day.title+'</span>';b.onclick=()=>openDay(i);grid.append(b)
 })
}
gallery();$('#book').onclick=()=>gallery();$('#cal').onclick=()=>gallery(true)
function openPic(id){let i=days.findIndex(x=>x.ids.includes(id));openDay(i,days[i].ids.indexOf(id))}
all('[data-id]').forEach(el=>{let id=+el.dataset.id,i=days.findIndex(x=>x.ids.includes(id));el.textContent='2026. '+date(i)+'　·　'+days[i].times[days[i].ids.indexOf(id)]})
function photo(day,j){
 return '<div class="picture">'+(day.ids.length?'<button aria-label="사진 확대" onclick="enlarge('+day.ids[j]+')"><img src="p/'+day.ids[j]+'.jpg" alt="'+day.title+' '+day.times[j]+'"></button><div>'+day.times.map((x,k)=>'<button aria-pressed="'+(k===j)+'" onclick="change('+k+')">'+x+'</button>').join('')+'</div>':'<span>이날은 사진을 남기지 못했다.</span>')+'</div>'
}
function change(k){f=k;inside.firstElementChild.outerHTML=photo(days[d],k);inside.querySelector('[aria-pressed=true]').focus({preventScroll:true})}
function openDay(i,j=0){
 d=i;f=j;const day=days[i]
 inside.innerHTML=photo(day,j)+'<div class="note"><small>2026. '+date(i)+'　 ·　'+(day.ids.length?day.ids.length+'장':'사진 없음')+'</small><h3>'+day.title+'</h3><p>'+day.text.replaceAll('\n\n','</p><p>')+'</p><div class="move"><button '+(!i?'disabled':'')+' onclick="openDay(d-1)">이전 날짜</button><button '+(i===12?'disabled':'')+' onclick="openDay(d+1)">다음 날짜</button></div></div>'
 viewer.ariaLabel=day.title;if(!viewer.open)viewer.showModal();viewer.scrollTop=0;viewer.querySelector('.close').focus({preventScroll:true})
}
function enlarge(id){zoom.className='';zoom.querySelector('img').src='p/'+id+'.jpg';zoom.showModal();zoom.scrollTop=zoom.scrollLeft=0}
zoom.querySelector('img').onclick=()=>zoom.classList.toggle('big')
$('#compare').onclick=()=>{inside.innerHTML=[0,12].map(i=>'<div class="picture"><button onclick="enlarge('+days[i].ids[1]+')"><img src="p/'+days[i].ids[1]+'.jpg" alt="'+days[i].title+'"></button>'+date(i)+'　'+days[i].times[1]+'</div>').join('');viewer.ariaLabel='첫날과 마지막 날';viewer.showModal();viewer.scrollTop=0}
document.addEventListener('keydown',e=>{if(!viewer.open||zoom.open||!$('.note'))return;let k=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(!k)return;e.preventDefault();if(days[d].ids[f+k])change(f+k);else if(days[d+k])openDay(d+k,k>0?0:Math.max(0,days[d+k].ids.length-1))})
