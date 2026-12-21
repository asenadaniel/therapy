import { PortableText } from "@portabletext/react";

// Turns the editor's rich text into HTML; styling comes from .article-body in globals.css.
const components = {
  marks: {
    link: ({ value, children }) => {
      const href = value?.href || "#";
      const external = /^https?:\/\//.test(href);
      return <a href={href} className="article-link" {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{children}</a>;
    },
  },
  types: {
    image: ({ value }) =>
      value?.url ? (
        <figure className="article-figure">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${value.url}?w=1200&fit=max&auto=format`} alt={value.alt || ""} loading="lazy" />
          {value.caption && <figcaption>{value.caption}</figcaption>}
        </figure>
      ) : null,
  },
};

export default function PortableTextBody({ value }) {
  return <PortableText value={value} components={components} />;
}
