import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'

export function FAQ({ items }: { items: { question: string; answer: string }[] }) {
  const [active, setActive] = useState<number | null>(0)
  return (
    <div className="faq-list">
      {items.map((item, index) => {
        const open = active === index
        return (
          <div className={`faq-item ${open ? 'is-open' : ''}`} key={item.question}>
            <button onClick={() => setActive(open ? null : index)} aria-expanded={open}>
              <span className="faq-item__q">Q.</span><strong>{item.question}</strong><i aria-hidden="true" />
            </button>
            <AnimatePresence initial={false}>
              {open && <motion.div className="faq-item__answer" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: .25 }}><p><span>A.</span>{item.answer}</p></motion.div>}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}
