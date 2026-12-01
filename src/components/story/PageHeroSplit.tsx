import { cn } from '@/lib/cn';
import { PillLabel } from '@/components/ui/PillLabel';
import { HeadingPage, PageHeroLead } from '@/components/shared/Section';
import { StoryPhoto } from '@/components/shared/StoryPhoto';

/** section.page_hero.is-{pink|caramel} — split hero: .page_hero-inner (pill, H1, lead) + .story_photo-wrap */
export function PageHeroSplit({
  variant,
  pill,
  title,
  lead,
  photo,
  sticker,
}: {
  variant: 'pink' | 'caramel';
  pill: string;
  title: string;
  lead: string;
  photo: { src: string; alt: string };
  sticker?: string;
}) {
  return (
    <section
      className={cn(
        'relative grid grid-cols-[1.1fr_.9fr] items-center gap-x-14 gap-y-12 overflow-hidden px-(--page-pad) pb-[140px] pt-40 text-cocoa max-lg:grid-cols-1 max-lg:justify-items-center max-lg:pb-[120px] max-lg:pt-[140px] max-lg:text-center max-sm:pb-[100px] max-sm:pt-[120px]',
        variant === 'pink' ? 'bg-pink' : 'bg-caramel',
      )}
    >
      <div className="flex max-w-[640px] flex-col items-start gap-y-[22px] justify-self-end max-lg:items-center max-lg:justify-self-center">
        <PillLabel variant="cream">{pill}</PillLabel>
        <HeadingPage>{title}</HeadingPage>
        <PageHeroLead>{lead}</PageHeroLead>
      </div>
      <StoryPhoto src={photo.src} alt={photo.alt} sticker={sticker} priority />
    </section>
  );
}
