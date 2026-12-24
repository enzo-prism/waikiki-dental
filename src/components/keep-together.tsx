import { Fragment } from "react";

/** Short facts that read as one unit: phone numbers, hours, dates, the end of
 *  the address, "Dr. Narodovich" and "X-ray". */
const units =
  /(\(\d{3}\) \d{3}-\d{4}|\d{1,2}:\d{2} [AP]M - \d{1,2}:\d{2} [AP]M|(?:January|February|March|April|May|June|July|August|September|October|November|December) \d{1,2}, \d{4}|Suite #\d+|Roseville, CA(?: \d{5})?|Dr\. Narodovich(?:’s|'s)?|X-rays?)/;

/** Renders text without letting those units split across two lines, unless the
 *  line is too narrow for the whole unit (very large text). The text
 *  itself is unchanged, so copying, search and screen readers are unaffected. */
export function KeepTogether({ children }: { children: string }) {
  return children.split(units).map((part, index) =>
    index % 2 ? (
      <span key={index} className="inline-block">{part}</span>
    ) : (
      <Fragment key={index}>{part}</Fragment>
    ),
  );
}
