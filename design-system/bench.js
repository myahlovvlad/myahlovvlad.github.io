(()=>{
const observer=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
 if(isIntersecting){target.classList.add('running');observer.unobserve(target)}
}),{threshold:0.08});
document.querySelectorAll('.plot,.process,.proof').forEach(el=>observer.observe(el));
document.querySelectorAll('[data-shift]').forEach(input=>{
 const root=input.closest('figure'), ru=document.documentElement.lang==='ru';
 function draw(){
  const delta=Number(input.value)/10;
  const values=[-.1,0,.1].map(v=>v+delta);
  const points=values.map((v,i)=>[145+180*i,155-v*92]);
  root.querySelector('polyline').setAttribute('points',points.map(p=>p.join(',')).join(' '));
  root.querySelectorAll('circle').forEach((c,i)=>c.setAttribute('cy',points[i][1]));
  root.querySelector('output').textContent=(ru?'Отклонения, нм: ':'Errors, nm: ')+values.map(v=>v.toFixed(1)).join(' / ')+(ru?' · Среднее ':' · Mean ')+delta.toFixed(1);
 }
 input.addEventListener('input',draw);draw()
})
const run=document.querySelector('[data-run]');
if(run){
 const t=(a,b)=>document.documentElement.lang==='ru'?a:b;
 const buttons=[...run.querySelectorAll('button')],log=run.querySelector('ol');
 let active=false,confirmed=false,offline=false;
 function show(event){
  const branch=confirmed?[2,4]:offline?[3,5]:[];
  const path=active?[0,1,...branch]:[0];
  run.querySelectorAll('[data-node]').forEach(n=>{
   n.classList.toggle('selected',path.includes(Number(n.dataset.node)));
  });
  run.querySelectorAll('[data-edge]').forEach(e=>{
   e.classList.toggle('selected',path.includes(Number(e.dataset.edge)+1));
  });
  const item=document.createElement('li');item.textContent=event;log.append(item);
  run.querySelector('[role=status]').textContent=event;
  [active,!active||offline||confirmed,!active||offline,!active||offline,!active,false].forEach((v,i)=>buttons[i].disabled=v);
 }
 function reset(){active=confirmed=offline=false;log.replaceChildren();show(t('Ожидание запуска','Ready'))}
 buttons.forEach((btn,i)=>btn.onclick=()=>{
  switch(i){
   case 0:active=true;show(t('R42 · 0,482 · ждём подтверждения','R42 · 0.482 · awaiting confirmation'));break;
   case 1:confirmed=true;show(t('Подтверждение R42 сохранено','R42 confirmation saved'));break;
   case 2:offline=true;show(t('Связь потеряна. Данные сохранены локально','Disconnected. Local record retained'));break;
   case 3:show(t('R41 отклонён. Запись R42 не изменилась','R41 rejected. R42 unchanged'));break;
   case 4:show(confirmed?t('Отчёт · A17 / R42 · 0,482','Report · A17 / R42 · 0.482'):t('Выпуск заблокирован. Нет подтверждения R42','Release blocked. R42 unconfirmed'));break;
   default:reset()
  }
 });
 reset();
}
})();
