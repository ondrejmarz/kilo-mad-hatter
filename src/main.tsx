import {createRoot} from 'react-dom/client'
import {core} from './model'
import './style.css'
const labels={bench:'Benč',squat:'Dřep',deadlift:'Mrtvola'}
function App(){
 return <main><header>KILO <small>VERZE 0.1 · NÁHLED</small></header>
 <h1>Moje síla</h1>
 <section><small>POWERLIFTING TOTAL</small><h2>— <span>kg</span></h2>
 <p>Součet se zobrazí po prvním výkonu ve všech třech cvicích.</p></section>
 <h3>Osobní rekordy</h3>
 {core.map(id=><article key={id}>{labels[id]}<span>— kg</span></article>)}
 </main>
}
createRoot(document.getElementById('root')!).render(<App/>)
