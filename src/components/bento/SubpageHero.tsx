import { Link } from 'react-router-dom'

type SubpageHeroProps = {
  eyebrow: string
  title: string
  description: string
  bgImage: string
  stats?: Array<{ value: string | number; label: string }>
  action?: { label: string; to: string }
}

export function SubpageHero({
  eyebrow,
  title,
  description,
  bgImage,
  stats,
  action,
}: SubpageHeroProps) {
  return (
    <section className="sub-bento-hero">
      <img src={bgImage} alt="" aria-hidden="true" className="sub-bento-hero-bg" />
      <div className="sub-bento-hero-scrim" aria-hidden="true" />
      <div className="sub-bento-hero-inner">
        <div className="sub-bento-hero-copy">
          <span className="sub-bento-eyebrow">{eyebrow}</span>
          <h1>{title}</h1>
          <p>{description}</p>
          {action && (
            <div className="sub-bento-hero-action">
              <Link className="bento-btn-gold" to={action.to}>
                {action.label}
              </Link>
            </div>
          )}
        </div>

        {stats && stats.length > 0 && (
          <div className="sub-bento-hero-stats">
            {stats.map((item) => (
              <div key={item.label} className="sub-stat-pill">
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
