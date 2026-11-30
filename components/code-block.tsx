import type { CodeBlock as CodeBlockType } from "@/lib/projects";

const CodeBlock = ({ title, language, code, note }: CodeBlockType) => (
  <figure className="min-w-0">
    <figcaption className="mb-2 text-sm font-semibold">{title}</figcaption>
    <div className="relative">
      <span className="pointer-events-none absolute top-3 right-4 select-none text-xs uppercase tracking-wider text-muted-foreground">
        {language}
      </span>
      <pre
        tabIndex={0}
        className="overflow-x-auto rounded-2xl bg-card p-5 pt-9 font-mono text-[13px] leading-relaxed ring-1 ring-border focus-visible:ring-2 focus-visible:ring-ring">
        <code>{code}</code>
      </pre>
    </div>
    {note ? (
      <p className="mt-2 text-sm text-muted-foreground">{note}</p>
    ) : null}
  </figure>
);

export default CodeBlock;
