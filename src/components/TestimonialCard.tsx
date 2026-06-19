export function TestimonialCard({ testimonial, index }: { testimonial: { quote: string; name: string; treatment: string }; index: number }) {
  return (
    <article className="testimonial-card">
      <span className="testimonial-card__number">患者さまの声 / 0{index + 1}</span>
      <div className="testimonial-card__stars" aria-label="5段階中5の評価">★★★★★</div>
      <blockquote>{testimonial.quote}</blockquote>
      <div><strong>{testimonial.name}</strong><span>{testimonial.treatment}</span></div>
    </article>
  )
}
