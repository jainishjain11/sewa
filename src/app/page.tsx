import Link from 'next/link';
import { ShieldCheck, Clock3, HeartHandshake, ArrowRight } from 'lucide-react';

const cats = [
  ['Babysitting', 'Patient, caring support for little ones.', '/workers?category=babysitting'],
  ['Elder Care', 'Compassionate companionship and daily care.', '/workers?category=elder-care'],
  ['Cooking', 'Fresh, homestyle meals made your way.', '/workers?category=cooking'],
  ['House Help', 'A little extra help to keep home running.', '/workers?category=house-help'],
] as const;
const reasons = [
  { Icon: ShieldCheck, text: 'Verified workers' },
  { Icon: Clock3, text: 'Flexible hourly bookings' },
  { Icon: HeartHandshake, text: 'Support when it matters' },
];

export default function Home() {
  return <main>
    <section style={{ background: 'linear-gradient(120deg,#e3f1ed,#fffaf1)', padding: '84px 0' }}><div className="container"><div style={{ maxWidth: 720 }}>
      <div style={{ color: '#ef8d45', fontWeight: 700 }}>HOME HELP YOU CAN COUNT ON</div>
      <h1 style={{ fontSize: 'clamp(42px,6vw,72px)', lineHeight: 1.05, margin: '18px 0' }}>Trusted help for your home, whenever you need it.</h1>
      <p className="muted" style={{ fontSize: 20, maxWidth: 600 }}>Find verified babysitters, caregivers, cooks and house helpers. Book trusted household assistance by the hour.</p>
      <div style={{ display: 'flex', gap: 12, marginTop: 28 }}><Link className="btn alt" href="/workers">Find a helper <ArrowRight size={18} /></Link><Link className="btn" href="/become-a-worker">Earn with SEWA</Link></div>
    </div></div></section>
    <section className="container" style={{ padding: '72px 24px' }}><h2>Care that fits your life</h2><p className="muted">Choose the support your home needs.</p><div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 18, marginTop: 24 }}>{cats.map(([name, description, href]) => <Link className="card" href={href} key={name}><div style={{ fontSize: 42 }}>✦</div><h3>{name}</h3><p className="muted">{description}</p><span style={{ color: '#0f5b5b', fontWeight: 700 }}>Explore →</span></Link>)}</div></section>
    <section style={{ background: '#0f5b5b', color: 'white', padding: '70px 0' }}><div className="container"><h2>Why families choose SEWA</h2><div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: 30, marginTop: 28 }}>{reasons.map(({ Icon, text }) => <div key={text}><Icon size={30} color="#ef8d45" /><h3>{text}</h3><p style={{ opacity: .8 }}>A transparent, thoughtful experience from discovery to doorstep.</p></div>)}</div></div></section>
  </main>;
}
