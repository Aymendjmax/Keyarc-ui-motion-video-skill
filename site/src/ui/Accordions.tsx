import { GlassAccordion, GlassAccordionClose, GlassAccordionContent, GlassAccordionItem, GlassAccordionList, GlassAccordionNext, GlassAccordionPrevious, GlassAccordionTrigger } from '../components/liquid-glass/glass-accordion'
import type { Content } from '../content'

/** Three pills that grow into cards, with arrows to step through them. */
export function Steps({ s }: { s: Content }) {
  return (
    <GlassAccordion className="steps" dir="ltr" defaultValue={[s.steps[0][0]]}>
      <div className="arrows"><GlassAccordionPrevious aria-label={s.prev} /><GlassAccordionNext aria-label={s.next} /></div>
      <GlassAccordionList aria-label={s.stepsHead}>
        {s.steps.map(([title, text], i) => (
          <GlassAccordionItem key={title} value={title}>
            <GlassAccordionTrigger>{`${i + 1}. ${title}`}</GlassAccordionTrigger>
            <GlassAccordionContent><p dir={s.dir}><b>{title}</b><br />{text}</p></GlassAccordionContent>
          </GlassAccordionItem>
        ))}
      </GlassAccordionList>
      <GlassAccordionClose aria-label={s.close} className="absolute end-0 top-0" />
    </GlassAccordion>
  )
}

export function Faq({ s }: { s: Content }) {
  return (
    <GlassAccordion variant="tiles" className="faq">
      {s.faqs.map(([q, a]) => (
        <GlassAccordionItem key={q} value={q}><GlassAccordionTrigger>{q}</GlassAccordionTrigger><GlassAccordionContent>{a}</GlassAccordionContent></GlassAccordionItem>
      ))}
    </GlassAccordion>
  )
}
