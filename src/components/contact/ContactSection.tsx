import { contactInfo, contactMethods } from '@/lib/content/contact';
import { HeadingPage, PageHeroLead } from '@/components/shared/Section';
import { PillLabel } from '@/components/ui/PillLabel';
import { ContactCard } from './ContactCard';

const methodCls =
  'flex flex-col gap-y-1 rounded-small border-2 border-cocoa bg-cream px-[22px] py-[18px] text-cocoa no-underline';

function MethodInner({ label, value }: { label: string; value: string }) {
  return (
    <>
      <div className="text-[13px] font-bold uppercase tracking-[.14em]">{label}</div>
      <div className="font-display text-[24px] leading-[1.1] max-sm:text-[20px]">{value}</div>
    </>
  );
}

/** section.contact_section > .contact_grid (.contact_info + .contact_card) */
export function ContactSection() {
  return (
    <section className="relative bg-pink px-(--page-pad) pb-[150px] pt-40 text-cocoa max-lg:pt-[140px] max-sm:pb-[110px] max-sm:pt-[120px]">
      <div className="mx-auto w-full max-w-main">
        <div data-ix="contact_grid" className="grid grid-cols-2 items-start gap-x-16 gap-y-12 max-lg:grid-cols-1">
          <div className="flex flex-col items-start gap-y-[22px]">
            <PillLabel variant="cream">{contactInfo.pill}</PillLabel>
            <HeadingPage>{contactInfo.title}</HeadingPage>
            <PageHeroLead>{contactInfo.lead}</PageHeroLead>
            <div className="mt-3 flex w-full flex-col gap-y-3">
              {contactMethods.map((m) =>
                m.href ? (
                  <a key={m.label} href={m.href} data-ix="contact_method" data-hover="lift" className={methodCls}>
                    <MethodInner label={m.label} value={m.value} />
                  </a>
                ) : (
                  <div key={m.label} data-ix="contact_method" data-hover="lift" className={methodCls}>
                    <MethodInner label={m.label} value={m.value} />
                  </div>
                ),
              )}
            </div>
          </div>
          <ContactCard />
        </div>
      </div>
    </section>
  );
}
