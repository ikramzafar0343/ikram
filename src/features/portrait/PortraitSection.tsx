import { PortraitCards } from './PortraitCards'

/** Home page: the portrait composition on its own, centred, between Experience and Contact. */
export function PortraitSection() {
  return (
    <section aria-labelledby="portrait-title" className="overflow-hidden py-20 sm:py-28">
      <h2 id="portrait-title" className="sr-only">
        Working with Ikram Zafar
      </h2>
      <div className="shell flex justify-center">
        <PortraitCards className="lg:max-w-[40rem]" request={{ title: 'Your next project', meta: 'Remote · Worldwide' }} next={{ name: 'All services', href: '/services/', label: 'Explore' }} />
      </div>
    </section>
  )
}
