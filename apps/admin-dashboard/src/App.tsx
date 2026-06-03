import { Activity, Bell, Bike, CreditCard, Headphones, ShieldCheck, Users } from 'lucide-react';
const modules = [
  { name: 'User Management', icon: Users, metric: 'Customers, support contacts, saved addresses' },
  { name: 'Rider Management', icon: Bike, metric: 'KYC, vehicles, documents, availability' },
  { name: 'Trip Monitoring', icon: Activity, metric: 'Live trips, ETAs, exceptions, heatmaps' },
  { name: 'Wallet Management', icon: CreditCard, metric: 'Balances, ledgers, withdrawals, disputes' },
  { name: 'Analytics Dashboard', icon: ShieldCheck, metric: 'Demand, supply, SLA, revenue, fraud signals' },
  { name: 'Notification Center', icon: Bell, metric: 'Campaigns, transactional alerts, delivery analytics' },
  { name: 'Support System', icon: Headphones, metric: 'Customer and rider tickets with escalation queues' }
];
export function App() {
  return <main className="shell"><section className="hero"><p className="eyebrow">Roundz Operations Command Center</p><h1>Enterprise admin dashboard microfrontend shell</h1><p>Built for live trip monitoring, KYC decisions, wallet operations, support and analytics across Mumbai and Singapore regions.</p></section><section className="grid">{modules.map((module) => { const Icon = module.icon; return <article className="card" key={module.name}><Icon aria-hidden="true" /><h2>{module.name}</h2><p>{module.metric}</p></article>; })}</section></main>;
}
