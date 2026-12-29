(()=>{
const fig=document.querySelector('[data-spectrum]');
if(!fig)return;
const slider=fig.querySelector('input'),out=fig.querySelector('output');
const ru=document.documentElement.lang==='ru';
function draw(){
 const width=Number(slider.value)/10;
 const sigma=Math.hypot(0.65,width/Math.sqrt(8*Math.log(2)));
 const ys=Array.from({length:321},(_,i)=>{
  const x=492+i/20;
  return [498,502].reduce((s,m)=>s+.65/sigma*Math.exp(-.5*((x-m)/sigma)**2),0)
 });
 const n=ys.filter((v,i)=>v>ys[i-1]&&v>=ys[i+1]).length;
 fig.querySelector('[data-line]').setAttribute('d',ys.map((y,i)=>(i?'L':'M')+(64+i*1.75)+' '+(278-y*225).toFixed(2)).join(' '));
 const v=width.toFixed(1);
 out.textContent=ru?'Полоса '+v.replace('.',',')+' нм · '+(n===2?'два максимума различимы':'максимумы слились в один'):'Bandwidth '+v+' nm · '+(n===2?'two distinct maxima':'one merged maximum');
 slider.setAttribute('aria-valuetext',out.textContent);
}
slider.addEventListener('input',draw);draw()
})();
