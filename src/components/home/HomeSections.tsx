import Image from 'next/image';
import { boxes } from '@/lib/data';
import { dunklyWay, homeBoxes, homeFaq, reviews, type AvatarColor } from '@/lib/content/home';
import { SectionHead, SectionWrap, HeadingSection } from '@/components/shared/Section';
import { HelpBand } from '@/components/shared/HelpBand';
import { PillLabel } from '@/components/ui/PillLabel';
import { BoxCard } from '@/components/build-a-box/BoxCard';
import { cn } from '@/lib/cn';

/** "build your box" — same box grid as /build-a-box, the six is pink and the CTA reads "add box" */
export function HomeBoxes() {
  return (
    <SectionWrap variant="cream">
      <SectionHead pill={homeBoxes.pill} pillVariant="pink" title={homeBoxes.title} lead={homeBoxes.lead} />
      <div data-anim="box-grid" className="grid grid-cols-3 gap-6 max-lg:grid-cols-2 max-md:grid-cols-1 max-md:gap-y-8">
        {boxes.map((b) => (
          <BoxCard key={b.slug} box={b} variant={b.slug === 'the-six' ? 'pink' : undefined} ctaLabel={homeBoxes.cta} />
        ))}
      </div>
    </SectionWrap>
  );
}

/** "the dunkly way" — .way_grid with the spinning seal + 4 rules */
export function DunklyWay() {
  const w = dunklyWay;
  return (
    <SectionWrap variant="pink">
      <SectionHead pill={w.pill} pillVariant="cream" title={w.title} lead={w.lead} />
      <div
        data-ix="way_grid"
        className="grid grid-cols-[.9fr_1.1fr] items-start gap-x-16 max-lg:grid-cols-1 max-lg:gap-y-12"
      >
        <div className="sticky top-[120px] flex items-center justify-center max-lg:relative max-lg:top-0">
          <div
            data-ix="way_seal"
            className="relative flex aspect-square w-full max-w-[440px] items-center justify-center rounded-full border-[2.5px] border-cocoa bg-cream shadow-cocoa-8 max-lg:max-w-[380px]"
          >
            <div data-ix="way_seal-ring" className="absolute inset-4 rounded-full border-2 border-dashed border-cocoa" />
            <Image
              data-ix="way_donut"
              src={w.donut.src}
              alt={w.donut.alt}
              width={800}
              height={800}
              sizes="(max-width: 991px) 312px, 360px"
              className="relative z-[1] h-auto w-[82%]"
            />
          </div>
          <div
            data-ix="way_badge"
            data-hover="grow"
            className="absolute bottom-[6%] right-[2%] z-[2] rounded-full border-2 border-cocoa bg-caramel px-5 py-3 font-display text-[22px] leading-none [transform:rotate(-8deg)] max-lg:right-[14%] max-sm:right-[4%] max-sm:text-[18px]"
          >
            {w.badge}
          </div>
        </div>

        <div className="flex flex-col">
          {w.rows.map((r, i) => (
            <div
              key={r.title}
              data-ix="way_row"
              className={cn(
                'flex items-center gap-x-6 border-cocoa py-7 max-sm:items-start max-sm:gap-x-4 max-sm:py-[22px]',
                i < w.rows.length - 1 && 'border-b-2',
              )}
            >
              <div className="flex size-16 shrink-0 items-center justify-center rounded-full border-2 border-cocoa bg-cocoa font-display text-[30px] leading-none text-pink max-sm:size-12 max-sm:text-[22px]">
                {i + 1}
              </div>
              <div className="flex grow flex-col gap-y-2">
                <h3 className="font-display text-card font-normal leading-none">{r.title}</h3>
                <p className="max-w-[420px] text-[18px] font-medium leading-[1.45] max-sm:text-[16px]">{r.text}</p>
              </div>
              <div data-ix="way_thumb" className="shrink-0 text-[34px] leading-none text-cocoa max-sm:hidden">
                ✦
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrap>
  );
}

const avatarBg: Record<AvatarColor, string> = {
  pink: 'bg-pink text-cocoa uppercase text-[20px] max-sm:text-[18px]',
  cream: 'bg-cream text-cocoa uppercase text-[20px] max-sm:text-[18px]',
  caramel: 'bg-caramel text-cocoa uppercase text-[20px] max-sm:text-[18px]',
  cocoa: 'bg-cocoa text-pink uppercase text-[20px] max-sm:text-[18px]',
  sprinkle: 'bg-sprinkle text-cocoa text-[15px]',
};

function Avatar({ label, color }: { label: string; color: AvatarColor }) {
  return (
    <div
      className={cn(
        'flex size-[52px] shrink-0 items-center justify-center rounded-full border-2 border-cocoa font-display leading-none max-sm:size-[46px]',
        avatarBg[color],
      )}
    >
      {label}
    </div>
  );
}

const reviewCard = {
  cream: 'bg-cream text-cocoa [transform:rotate(-2deg)]',
  pink: 'bg-pink text-cocoa [transform:rotate(1.5deg)]',
  cocoa: 'bg-cocoa text-cream [transform:rotate(-1deg)]',
  white: 'bg-white text-cocoa [transform:rotate(2deg)]',
} as const;

/** "dunkers say" — sticky intro + stacking sticky review cards */
export function Reviews() {
  const r = reviews;
  return (
    <SectionWrap variant="caramel">
      <div className="grid grid-cols-2 items-start gap-x-[72px] max-lg:grid-cols-1 max-lg:gap-y-14">
        <div className="sticky top-[130px] flex flex-col items-start gap-y-[22px] max-lg:relative max-lg:top-0">
          <PillLabel variant="cream">{r.pill}</PillLabel>
          <HeadingSection className="text-left">{r.title}</HeadingSection>
          <p data-anim="lead" className="max-w-[420px] text-lead font-medium leading-[1.45]">
            {r.lead}
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-4">
            <div className="flex pl-3">
              {r.avatars.map((a) => (
                <div key={a.label} className="-ml-3">
                  <Avatar {...a} />
                </div>
              ))}
            </div>
            <div className="flex flex-col gap-y-0.5">
              <div className="font-display text-[40px] leading-none">{r.score}</div>
              <div className="text-[15px] font-bold">{r.stars}</div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-y-7">
          {r.cards.map((c) => (
            <div
              key={c.name}
              className={cn(
                'sticky top-[130px] flex min-h-[340px] flex-col justify-between gap-y-7 rounded-card border-[2.5px] border-cocoa px-9 pb-8 pt-9 shadow-cocoa-8 max-lg:relative max-lg:top-0 max-lg:min-h-auto max-sm:px-6 max-sm:pb-[26px] max-sm:pt-7',
                reviewCard[c.variant],
              )}
            >
              <div className="text-[20px] tracking-[.1em]">★★★★★</div>
              <p className="font-display text-[clamp(26px,2.6vw,34px)] leading-[1.12]">{c.quote}</p>
              <div className="flex items-center gap-x-3.5">
                <Avatar {...c.avatar} />
                <div>
                  <div className="text-[17px] font-bold">{c.name}</div>
                  <div className="text-[15px] font-medium">{c.item}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrap>
  );
}

const faqBadge = { cream: 'bg-cream', pink: 'bg-pink', caramel: 'bg-caramel' } as const;

/** "got questions?" — .faq_grid + .help_band */
export function HomeFaq() {
  const f = homeFaq;
  return (
    <SectionWrap variant="cream">
      <SectionHead pill={f.pill} pillVariant="caramel" title={f.title} lead={f.lead} />
      <div data-ix="faq_grid" className="grid grid-cols-3 gap-5 max-lg:grid-cols-2 max-md:grid-cols-1">
        {f.items.map((q) => (
          <div
            key={q.q}
            data-ix="faq_card"
            data-hover="lift"
            className="flex flex-col gap-y-3.5 rounded-small border-2 border-cocoa bg-white px-7 pb-[30px] pt-7 shadow-cocoa-5 transition-shadow duration-350 ease-bounce hover:shadow-[0_12px_0_0_#3b1e12] max-sm:px-[22px]"
          >
            <div
              className={cn(
                'mb-1.5 flex size-11 items-center justify-center rounded-full border-2 border-cocoa font-display text-[22px] leading-none',
                faqBadge[q.badge],
              )}
            >
              ?
            </div>
            <h3 className="font-display text-item font-normal leading-[1.05]">{q.q}</h3>
            <p className="text-[17px] font-medium leading-[1.5]">{q.a}</p>
          </div>
        ))}
      </div>
      <HelpBand title={f.help.title} sub={f.help.sub} cta={f.help.cta} />
    </SectionWrap>
  );
}
