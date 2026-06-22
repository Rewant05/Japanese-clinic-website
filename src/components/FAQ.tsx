import { useState } from 'react'

export function FAQ({ items }: { items: { question: string; answer: string }[] }) {
  const [active, setActive] = useState<number | null>(0)
  return (
    <div className="faq-list">
      {items.map((item, index) => {
        const open = active === index
        return (
          <div className={`faq-item ${open ? 'is-open' : ''}`} key={item.question}>
            <button onClick={() => setActive(open ? null : index)} aria-expanded={open} aria-controls={`faq-answer-${index}`}>
              <span className="faq-item__q">Q.</span><strong>{item.question}</strong><i aria-hidden="true" />
            </button>
            <div id={`faq-answer-${index}`} className="faq-item__answer" aria-hidden={!open}><div><p><span>A.</span>{item.answer}</p></div></div>
          </div>
        )
      })}
    </div>
  )
}
