import { MDXRemote } from "next-mdx-remote/rsc";
import { MdxAnchor } from "@/components/mdx-anchor";
import type { AffiliateLink } from "@/lib/types";

export function ArticleBody({ source, affiliates }: { source: string; affiliates: readonly AffiliateLink[] }) {
  return (
    <div className="prose-article">
      <MDXRemote
        source={source}
        components={{
          a: ({ href, children }) => (
            <MdxAnchor href={typeof href === "string" ? href : undefined} affiliates={affiliates}>
              {children}
            </MdxAnchor>
          ),
          h2: (props) => <h2 {...props} />,
          p: (props) => <p {...props} />,
          ul: (props) => <ul {...props} />,
          ol: (props) => <ol {...props} />,
          li: (props) => <li {...props} />,
          strong: (props) => <strong {...props} />,
        }}
      />
    </div>
  );
}
