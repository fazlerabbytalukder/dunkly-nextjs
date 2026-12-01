import { storyStats } from '@/lib/content/our-story';
import { SectionWrap } from '@/components/shared/Section';
import { StatsGrid } from '@/components/shared/Stats';

/** section_wrap.is-cocoa > .stats_grid */
export function StoryStats() {
  return (
    <SectionWrap variant="cocoa">
      <StatsGrid items={storyStats} />
    </SectionWrap>
  );
}
