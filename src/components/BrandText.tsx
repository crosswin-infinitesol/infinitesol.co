import { Fragment } from 'react';

const BRAND_REGEX = /(infinite)(sol)/gi;

/**
 * Renders heading/title text only (never body paragraphs, buttons, FAQs, nav
 * links, or copyright) with the "Sol" / "SOL" portion of "InfiniteSol" colored
 * in the exact original logo cyan (`#0097d9`).
 */
export function BrandText({ text }: { text: string }) {
  if (!/infinitesol/i.test(text)) return <>{text}</>;

  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  BRAND_REGEX.lastIndex = 0;

  let match: RegExpExecArray | null;
  while ((match = BRAND_REGEX.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(
        <Fragment key={`pre-${match.index}`}>
          {text.slice(lastIndex, match.index)}
        </Fragment>
      );
    }
    parts.push(
      <Fragment key={`inf-${match.index}`}>
        {match[1]}
        <span className="text-[#0097d9]">{match[2]}</span>
      </Fragment>
    );
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    parts.push(<Fragment key="tail">{text.slice(lastIndex)}</Fragment>);
  }

  return <>{parts}</>;
}
