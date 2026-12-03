import { useState } from 'react';
import { Minus,Plus } from 'lucide-react';
export function IceDoseControl({current,maximum,onAdd}:{current:number;maximum:number;onAdd:(count:number)=>void}){
  const [count,setCount]=useState(Math.min(4,maximum));
  const clamp=(n:number)=>Math.max(0,Math.min(maximum,Math.floor(n)));
  return <><p className="sheet-note">已有 {current} 块冰 · 还可加入 {maximum} 块<br/>冰块间留有空隙，可继续按剩余容量加入酒液。</p>
    <div className="dose-control"><button className="icon-button" aria-label="减少一块冰" disabled={count<=0} onClick={()=>setCount(clamp(count-1))}><Minus/></button><label><input aria-label="加冰数量" type="number" inputMode="numeric" min="0" max={maximum} step="1" value={count} onChange={e=>setCount(clamp(Number(e.target.value)||0))}/><span>块</span></label><button className="icon-button" aria-label="增加一块冰" disabled={count>=maximum} onClick={()=>setCount(clamp(count+1))}><Plus/></button></div>
    <div className="dose-presets">{[2,4,6,8,12].filter(n=>n<=maximum).map(n=><button key={n} className={count===n?'active':''} onClick={()=>setCount(n)}>{n} 块</button>)}</div>
    <div className="secondary-actions"><button className="button secondary" disabled={maximum===0} onClick={()=>onAdd(maximum)}>加至满杯</button><button className="button primary" disabled={count===0} onClick={()=>onAdd(count)}>加入 {count} 块冰</button></div>
  </>;
}
