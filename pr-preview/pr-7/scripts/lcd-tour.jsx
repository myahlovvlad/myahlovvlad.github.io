import React,{useRef,useState,useEffect} from 'react'
import {createRoot} from 'react-dom/client'
import {Player} from '@remotion/player'
import {useCurrentFrame,interpolate,Easing,AbsoluteFill} from 'remotion'
const ru=document.documentElement.lang==='ru', t=(a,b)=>ru?a:b
const slides=[
[39,t('LCD-bitmap IDE','LCD-bitmap IDE'),t('Как проверить интерфейс прибора до сборки платы?','How can you test an instrument interface before the board is ready?')],
[8,t('Недоступная кнопка','A disabled button'),t('В главном меню нет перехода по ERR. Чтобы проверить экран ошибки, добавим прямой маршрут.','Main Menu has no ERR transition. A direct route lets us test the error screen on demand.')],
[23,t('Экран 128 × 64','128 × 64 display'),t('Добавляем метку RUN 01. По ней узнаем изменённый экран при возврате.','Add the RUN 01 label. It identifies the edited screen when we return.')],
[39,t('Один новый переход','One new transition'),t('Выбираем Error и событие ERR. Обратный путь по ESC уже есть. В графе теперь пять переходов.','Select Error and the ERR event. ESC already leads back. The graph now has five transitions.')],
[48,t('Проверка ошибки','Testing the error path'),t('Нажимаем ERR. На экране появляется Error. Журнал фиксирует переход из главного меню.','Press ERR. The error screen opens and the log records the transition from Main Menu.')],
[61,t('Возврат и запуск','Recovery and restart'),t('ESC возвращает меню с меткой RUN 01. START по-прежнему открывает Measurement.','ESC restores the menu with RUN 01. START still opens Measurement.')],
[76,t('33 байта для прошивки','33 bytes for firmware'),t('Метка 33 × 7 занимает один байт на столбец. Проверили экспорт в C. Испытания на плате остаются отдельным этапом.','The 33 × 7 label uses one byte per column. C export was checked. Hardware tests are a separate step.')]
]
const url=id=>'/assets/projects/lcd-bitmap-ide/frame'+id+'.jpg'
const step=150, reduced=matchMedia('(prefers-reduced-motion:reduce)').matches
function Film(){
 const frame=useCurrentFrame(),i=Math.floor(frame/step)
 return <AbsoluteFill style={{background:'#10171b'}}>{[i-1,i].filter(j=>j>=0).map(j=>{
 const f=frame-step*j,p=reduced||j===0?1:interpolate(f,[0,13],[0,1],{extrapolateRight:'clamp',easing:Easing.inOut(Easing.cubic)})
 return <AbsoluteFill key={j} style={{clipPath:'inset(0 '+(100-p*100)+'% 0 0)',background:'#10171b'}}><img src={url(slides[j][0])} style={{width:'100%',height:'100%',objectFit:'contain'}}/><div style={{position:'absolute',left:p*100+'%',height:'100%',width:7,background:'#67e1cc'}}/></AbsoluteFill>})}</AbsoluteFill>
}
function Deck(){
 const ref=useRef(),[i,set]=useState(0),[play,toggle]=useState(false)
 function go(j){const r=ref.current;r.pause();r.seekTo(Math.max(0,Math.min(6,j))*step+14)}
 useEffect(()=>{let r=ref.current;const on=e=>set(Math.floor(e.detail.frame/step)),start=()=>toggle(true),stop=()=>toggle(false)
 r.addEventListener('frameupdate',on);r.addEventListener('play',start);r.addEventListener('pause',stop);r.addEventListener('ended',stop)
 slides.forEach(([id])=>{new Image().src=url(id)})
 return ()=>{r.removeEventListener('frameupdate',on);r.removeEventListener('play',start);r.removeEventListener('pause',stop);r.removeEventListener('ended',stop)}},[])
 return <div className="lcd-tour"><div><Player ref={ref} component={Film} compositionWidth={1600} compositionHeight={900} durationInFrames={step*7} fps={25} style={{width:'100%'}} controls={false} clickToPlay={false}/></div><div><p className="index">0{i+1} / 07</p><div aria-live={play?'off':'polite'}><h3>{slides[i][1]}</h3><p>{slides[i][2]}</p></div><div className="actions"><button onClick={()=>play?ref.current.pause():ref.current.play()}>{play?t('Пауза','Pause'):t('Пуск','Play')}</button><button disabled={i===0} onClick={()=>go(i-1)}>{t('Назад','Back')}</button><button onClick={()=>go((i+1)%7)}>{i===6?t('Сначала','Restart'):t('Далее','Next')}</button></div><a href={url(slides[i][0])} target="_blank" rel="noopener">{t('Увеличить кадр','Open full frame')} ↗</a></div></div>
}
createRoot(document.querySelector('#lcd-player')).render(<Deck/>)
