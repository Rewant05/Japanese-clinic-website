import { Link } from 'react-router-dom'
import { siteConfig } from '../config/siteConfig'

export function Logo({ inverse = false }: { inverse?: boolean }) {
  return (
    <Link className={`logo ${inverse ? 'logo--inverse' : ''}`} to="/" aria-label={`${siteConfig.name} ホーム`}>
      <span className="logo__mark" aria-hidden="true"><i /><i /></span>
      <span className="logo__type"><strong>{siteConfig.shortName}</strong><small>精密歯科・予防歯科</small></span>
    </Link>
  )
}
