import { createFileRoute, Link } from '@tanstack/react-router';
import { useState, type ReactNode } from 'react';
import { ArrowUpRight, ArrowDownLeft, TrendingUp, Sparkles, ArrowLeftRight, ChartNoAxesCombined, HandCoins } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
export const Route = createFileRoute('/')({
  validateSearch: (s: Record<string, unknown>): { filter?: string } => typeof s['filter'] === 'string' ? { filter: s['filter'] } : {},
  head: () => ({ meta: [{ title: 'fintrix — Your money, a little clearer' }, { name: 'description', content: 'Your personal finance overview. Understand spending, track lending, and explore smarter saving.' }, { property: 'og:title', content: 'fintrix — Personal Finance Intelligence' }, { property: 'og:description', content: 'A clearer picture of your money, all in one place.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }),
  component: Dashboard,
});
function RoundButton({ label, onClick, children }: { label: string; onClick: () => void; children?: ReactNode }) { return <button className="round-button" aria-label={label} onClick={onClick}>{children ?? <ArrowUpRight size={17} />}</button>; }
function CardHeader({ title, onClick, label }: { title: string; onClick: () => void; label?: string }) { return <div className="card-heading"><h2>{title}</h2><RoundButton label={label ?? `View ${title.toLowerCase()}`} onClick={onClick} /></div>; }
function Dashboard() {
 const [panel,setPanel]=useState<string|null>(null);
 const open=(name:string)=>()=>setPanel(name);
 return <><section className="welcome"><div><div className="eyebrow">YOUR PERSONAL FINANCE INTELLIGENCE</div><h1>A little clarity. A lot of possibility<span>.</span></h1><p>Welcome back, Santhosh. Here’s your December 2026 summary.</p></div></section>
 <div className="overview-summary">        <section className="card metric-card"><div className="metric-label"><h2>Income</h2><span className="change"><TrendingUp size={11}/>10%</span></div><div className="metric-amount">₹2,436<span>.00</span></div><p>vs. ₹2,214 last month</p></section>
        <section className="card metric-card"><div className="metric-label"><h2>Expenses</h2><span className="change"><ArrowDownLeft size={11}/>2%</span></div><div className="metric-amount">₹1,359<span>.00</span></div><p>Looking good this month</p></section>
        <section className="balance-card"><CardHeader title="Total balance" onClick={open('Balance details')}/><div className="balance-amount">₹25,230<span>.00</span></div><div className="balance-bottom"><div><span className="balance-pill"><TrendingUp size={11}/>10%</span><span className="balance-pill">+ ₹2,780.00</span><p>A brighter financial future starts here.</p></div><div className="spark-bars" aria-hidden="true">{[5,9,7,17,12,26,31,23,18,24,30,38,33,40,34,42,45,41,47,49,53,58,55,63].map((h,i)=><i key={i} style={{ height: `${h}px` }}/>)}</div></div></section>
        <section className="card goal-card"><CardHeader title="My goal" onClick={open('Savings goal')}/><p className="small-muted">Summer in Japan</p><div className="goal-amount">₹1,700<span> / ₹3,400</span></div><div className="progress-track"><i/></div><span className="goal-note">Halfway to your next adventure</span></section><section className="card savings-card"><CardHeader title="Savings" onClick={open('Savings details')}/><p className="small-muted">A little more, every month</p><div className="goal-amount">₹1,364<span>.00</span></div><div className="saving-note"><TrendingUp size={13}/> +8.2% this month</div></section></div>
 <section className="tool-section"><h2>Where would you like to go?</h2><div className="tool-links">
 <Link to="/transactions" className="insight-card"><ArrowLeftRight/><div><span>Transactions</span><p>Browse your income and spending.</p></div><ArrowUpRight size={18}/></Link>
 <Link to="/simulator" className="insight-card"><Sparkles/><div><span>Simulator</span><p>Explore how small changes could grow your savings.</p></div><ArrowUpRight size={18}/></Link>
 <Link to="/analytics" className="insight-card"><ChartNoAxesCombined/><div><span>Analytics</span><p>See your spending breakdown and budget.</p></div><ArrowUpRight size={18}/></Link>
 <Link to="/lending" className="insight-card"><HandCoins/><div><span>Lending</span><p>Review ₹850.00 outstanding across your people.</p></div><ArrowUpRight size={18}/></Link></div></section>
 <Dialog open={panel!==null} onOpenChange={value=>{if(!value)setPanel(null);}}><DialogContent className="finance-dialog"><DialogTitle>{panel}</DialogTitle><DialogDescription>Illustrative sample figures · No live bank connection</DialogDescription>
 <div className="simulation-result"><span>{panel==='Savings goal'?'Summer in Japan':panel==='Savings details'?'Your savings this month':'Total available balance'}</span><strong>₹{panel==='Savings goal'?'1,700':panel==='Savings details'?'1,364.00':'25,230.00'}</strong><p>{panel==='Savings goal'?'50% saved · ₹1,700 to go':'December 2026 · Sample data'}</p></div></DialogContent></Dialog></>;
}
