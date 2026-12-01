/** A run inside a legal paragraph: plain text or a `.text_link` anchor. */
export type RichRun = string | { text: string; href: string };

/** One `.legal_text` paragraph, as an ordered list of runs. */
export type RichParagraph = RichRun[];

export type LegalBlock = {
  /** optional caramel pill above the heading (changelog) */
  pill?: string;
  heading: string;
  paragraphs: RichParagraph[];
};

export type LegalContent = {
  meta: { title: string; description: string };
  pill: string;
  title: string;
  lead: string;
  blocks: LegalBlock[];
};
