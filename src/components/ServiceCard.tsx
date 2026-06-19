import { Link } from 'react-router-dom'

type Service = { number: string; title: string; subtitle: string; description: string; icon: string }

function ServiceIcon({ type }: { type: string }) {
  if (type === 'shield') return <svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 4 40 10v12c0 10-6.7 18.1-16 22-9.3-3.9-16-12-16-22V10l16-6Z"/><path d="m16 24 5 5 11-12"/></svg>
  if (type === 'pulse') return <svg viewBox="0 0 48 48" aria-hidden="true"><path d="M3 25h10l4-11 7 23 6-18 4 6h11"/></svg>
  if (type === 'spark') return <svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 3c1.7 11.2 8.8 18.3 20 20-11.2 1.7-18.3 8.8-20 20-1.7-11.2-8.8-18.3-20-20C15.2 21.3 22.3 14.2 24 3Z"/></svg>
  return <svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="17"/><circle cx="24" cy="24" r="7"/><path d="M24 1v10M24 37v10M1 24h10M37 24h10"/></svg>
}

export function ServiceCard({ service }: { service: Service }) {
  return (
    <article className="service-card">
      <div className="service-card__top"><span>{service.number}</span><ServiceIcon type={service.icon} /></div>
      <small>{service.subtitle}</small>
      <h3>{service.title}</h3>
      <p>{service.description}</p>
      <Link to="/contact" aria-label={`${service.title}について相談する`}>相談する <span>→</span></Link>
    </article>
  )
}
