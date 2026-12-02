/**
 * In-page navigation as a real anchor (spec item 16): crawlers follow it, it
 * works without JavaScript, middle-click and "open in new tab" behave, and the
 * smooth scroll plus header offset come from CSS (`scroll-behavior` and
 * `scroll-margin-top`) rather than a click handler.
 */
export default function SectionLink({
  targetId,
  onClick,
  className = "",
  children,
  ...props
}) {
  return (
    <a
      {...props}
      href={`#${targetId}`}
      className={`section-link ${className}`.trim()}
      onClick={onClick}
    >
      {children}
    </a>
  );
}
