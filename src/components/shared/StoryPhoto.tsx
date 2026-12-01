import Image from 'next/image';

/** .story_photo-wrap — tilted photo card (rotate 3deg) with a caramel sticker */
export function StoryPhoto({
  src,
  alt,
  sticker,
  priority,
}: {
  src: string;
  alt: string;
  sticker?: string;
  priority?: boolean;
}) {
  return (
    <div data-ix="story_photo-wrap" className="relative w-full max-w-[440px]">
      <Image
        src={src}
        alt={alt}
        width={860}
        height={1068}
        priority={priority}
        sizes="(max-width: 479px) 100vw, 440px"
        className="block h-auto w-full rounded-card border-[2.5px] border-cocoa shadow-cocoa-8 [transform:rotate(3deg)]"
      />
      {sticker && (
        <div className="absolute -left-6 bottom-8 rounded-full border-2 border-cocoa bg-caramel px-5 py-3 font-display text-[24px] leading-none [transform:rotate(-8deg)] max-sm:left-0 max-sm:text-[20px]">
          {sticker}
        </div>
      )}
    </div>
  );
}
