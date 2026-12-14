import type { MDXComponents } from "mdx/types";
import Link from "next/link";

/** Estilos de los artículos escritos en MDX (src/content/recursos). */
const components: MDXComponents = {
  h2: ({ children }) => (
    <h2 className="mt-12 text-balance font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="mt-8 font-display text-xl font-semibold text-foreground">{children}</h3>
  ),
  p: ({ children }) => (
    <p className="mt-4 text-pretty leading-relaxed text-muted">{children}</p>
  ),
  ul: ({ children }) => (
    <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-muted marker:text-brand">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="mt-4 list-decimal space-y-2 pl-5 leading-relaxed text-muted marker:font-semibold marker:text-brand">
      {children}
    </ol>
  ),
  strong: ({ children }) => (
    <strong className="font-semibold text-foreground">{children}</strong>
  ),
  blockquote: ({ children }) => (
    <blockquote className="mt-10 rounded-2xl bg-card-soft px-6 pb-5 pt-1 text-sm">
      {children}
    </blockquote>
  ),
  a: ({ href = "", children }) => {
    const cls = "text-brand underline underline-offset-4";
    return href.startsWith("/") ? (
      <Link href={href} className={cls}>{children}</Link>
    ) : (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer">{children}</a>
    );
  },
};

export function useMDXComponents(): MDXComponents {
  return components;
}
