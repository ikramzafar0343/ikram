import type { Faq } from '@/content/services/types'
import { Plus } from '@/shared/ui/icons'
import { JsonLd } from './JsonLd'

/** Question-and-answer list (native details/summary) with FAQPage structured data. */
export function FaqList({ faqs, id }: { faqs: readonly Faq[]; id: string }) {
  return (
    <>
      <div className="border-t border-line">
        {faqs.map((f, i) => (
          <details key={f.q} className="group border-b border-line" open={i === 0} data-reveal>
            <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden">
              <h3 className="text-xl leading-snug tracking-[-0.02em] sm:text-2xl">{f.q}</h3>
              <span className="mt-1 grid size-10 shrink-0 place-items-center rounded-full border border-line transition-[transform,background-color,color] duration-500 group-open:rotate-45 group-open:bg-ink group-open:text-paper" aria-hidden>
                <Plus size={16} />
              </span>
            </summary>
            <p className="max-w-3xl pb-7 pr-14 text-lg leading-relaxed text-ink-2">{f.a}</p>
          </details>
        ))}
      </div>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          '@id': id,
          mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
        }}
      />
    </>
  )
}
