import { ButtonLink } from './Button';

/** .help_band — cocoa band with title, sub-line and a secondary button */
export function HelpBand({ title, sub, cta }: { title: string; sub: string; cta: { label: string; href: string } }) {
  return (
    <div
      data-ix="help_band"
      className="mt-10 flex items-center justify-between gap-x-8 gap-y-5 rounded-card border-2 border-cocoa bg-cocoa py-7 pl-9 pr-7 text-cream max-md:flex-col max-md:items-start max-md:pl-7"
    >
      <div className="flex flex-col gap-y-1">
        <div className="font-display text-[34px] leading-none max-sm:text-[28px]">{title}</div>
        {/* original quirk: .help_sub inherits the p colour (cocoa) on the cocoa band, so it's invisible */}
        <p className="text-[18px] font-medium">{sub}</p>
      </div>
      <ButtonLink href={cta.href} variant="secondary">
        {cta.label}
      </ButtonLink>
    </div>
  );
}
