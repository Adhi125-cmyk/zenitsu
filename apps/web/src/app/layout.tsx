import './globals.css';
import type { Metadata } from 'next';
import Link from 'next/link';
export const metadata: Metadata = {
  title: 'TRADESTEP — Learn. Practice. Trade. Grow.',
  description: 'Build Indian stock-market knowledge step by step with structured learning and risk-first practice.'
};
const links = [['Academy','/academy'],['Levels','/levels'],['Markets','/markets'],['Watchlist','/watchlist'],['Support','/support']];
export default function RootLayout({children}:{children:React.ReactNode}) {
 return <html lang="en"><body>
  <header style={{borderBottom:'1px solid #223247',background:'rgba(7,17,31,.92)',position:'sticky',top:0,zIndex:20,backdropFilter:'blur(16px)'}}>
   <div className="container" style={{height:72,display:'flex',alignItems:'center',justifyContent:'space-between',gap:20}}>
    <Link href="/" style={{fontWeight:950,fontSize:22,letterSpacing:'.08em'}}>TRADE<span style={{color:'#35d39a'}}>STEP</span></Link>
    <nav style={{display:'flex',gap:18,alignItems:'center',flexWrap:'wrap'}}>{links.map(([n,p])=><Link className="muted" key={p} href={p} style={{fontSize:13,fontWeight:650}}>{n}</Link>)}</nav>
    <div style={{display:'flex',gap:8}}><Link href="/login" className="btn btn-secondary">Log in</Link><Link href="/register" className="btn">Get started</Link></div>
   </div>
  </header>
  <main>{children}</main>
  <footer style={{borderTop:'1px solid #223247',marginTop:80,padding:'32px 0'}}><div className="container" style={{display:'flex',justifyContent:'space-between',gap:20,flexWrap:'wrap'}}><div><b>TRADESTEP</b><p className="muted" style={{fontSize:13}}>Learn. Practice. Trade. Grow.</p></div><div className="muted" style={{fontSize:12,maxWidth:600}}>Investments in securities market are subject to market risks. TRADESTEP is an educational platform; trading access depends on independent broker onboarding, eligibility and applicable approvals. No returns are guaranteed.</div></div></footer>
 </body></html>
}
