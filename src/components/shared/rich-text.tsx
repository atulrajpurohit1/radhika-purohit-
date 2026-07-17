import { Fragment } from "react";
import { cn } from "@/lib/utils";

type RichTextProps = {
  text: string;
  emphasisClassName?: string;
};

/**
 * Renders `text`, wrapping any `*segment*` markers in an italic <em>.
 * Lets CMS-sourced copy (e.g. a WordPress field) carry its own emphasis
 * without the component hardcoding which words are styled.
 */
export function RichText({ text, emphasisClassName }: RichTextProps) {
  const segments = text.split(/\*(.+?)\*/g);

  return (
    <>
      {segments.map((segment, index) =>
        index % 2 === 1 ? (
          <em key={index} className={cn("italic", emphasisClassName)}>
            {segment}
          </em>
        ) : (
          <Fragment key={index}>{segment}</Fragment>
        ),
      )}
    </>
  );
}
