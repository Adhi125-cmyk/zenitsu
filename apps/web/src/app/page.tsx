import Link from 'next/link';
import {Section} from '@/components/Section';
import {Status} from '@/components/Status';
const levels=[['01','Foundation','₹100–₹200'],['02','Beginner','₹200–₹500'],['03','Developing','₹1,000–₹3,000'],['04','Intermediate','Up to ₹5,000'],['05','Independent','Up to ₹10,000']];
export default function Home(){
 return <div className="container">
  <section style={{padding:'76px 0 48px',display:'grid',gridTemplateColumns:'minmax(0,1.15fr) minmax(280px,.85fr)',gap:34,alignItems:'center'}}>
   <div><div className="eyebrow">A more thoughtful way to learn markets</div><h1 style={{fontSize:'clamp(42px,6vw,72px)',lineHeight:1.02,letterSpacing:'-.055em',margin:'18px 0'}}>Your first step towards <span style={{color:'#35d39a'}}>smarter trading.</span></h1><p className="muted" style={{fontSize:18,lineHeight:1.7,maxWidth:620}}>Learn the Indian stock market step by step. Understand the market, build your skills, manage your risks and progress towards independent trading.</p><div style={{display:'flex',gap:12,marginTop:26,flexWrap:'wrap'}}><Link className="btn" href="/register">Start learning</Link><Link className="btn btn-secondary" href="/markets">Explore market</Link></div><p className="muted" style={{fontSize:12,marginTop:18}}>Education first. Risk awareness always. No guaranteed returns.</p></div>
   <div className="panel" style={{padding:24,background:'radial-gradient(circle at 80% 0%,#183b43 0,transparent 45%),linear-gradient(145deg,#11243a,#0b1727)'}}>
    <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}><b>Market connection</b><Status>Provider not configured</Status></div>
    <div style={{fontSize:12,color:'#91a2b8',marginTop:22}}>LIVE MARKET DATA</div><div style={{fontSize:32,fontWeight:850,marginTop:6}}>Feed unavailable</div><p className="muted" style={{fontSize:13,lineHeight:1.6}}>Connect a licensed market-data provider to display verified NSE, BSE, NIFTY and SENSEX information. No sample prices are shown as live data.</p><Link href="/markets" className="btn btn-secondary" style={{marginTop:12}}>Market status</Link>
   </div>
  </section>
  <Section eyebrow="The TRADESTEP method" title="Progress through knowledge, not profit targets">
   <div className="grid-cards">{levels.map(([n,name,budget])=><div className="panel" key={n} style={{padding:20}}><div className="eyebrow">LEVEL {n}</div><h3 style={{fontSize:20,margin:'12px 0 5px'}}>{name}</h3><div style={{color:'#35d39a',fontWeight:750}}>{budget}</div><p className="muted" style={{fontSize:13,lineHeight:1.6}}>Complete lessons, assessments and risk-management exercises. Capital guidance is optional, not an unlock condition.</p></div>)}</div>
  </Section>
  <Section eyebrow="Learn with structure" title="A complete market-learning academy">
   <div className="grid-cards">{[['10 structured modules','From exchange basics to building a personal strategy'],['Practice in a safe sandbox','Paper trading is clearly separated from broker trading'],['Mentors and support','Sessions, questions, tickets and learning feedback']].map(([a,b])=><div className="panel" key={a} style={{padding:22}}><h3>{a}</h3><p className="muted" style={{fontSize:14,lineHeight:1.7}}>{b}</p></div>)}</div>
  </Section>
  <Section eyebrow="Market transparency" title="Real data only, clearly labelled">
   <div className="panel" style={{padding:22,display:'flex',justifyContent:'space-between',gap:20,flexWrap:'wrap',alignItems:'center'}}><div><b>NSE · BSE · NIFTY 50 · SENSEX</b><p className="muted" style={{marginBottom:0,fontSize:13}}>The application reports provider connection state and timestamps. No disconnected-feed fallback prices.</p></div><Status>Disconnected</Status></div>
  </Section>
 </div>
}
