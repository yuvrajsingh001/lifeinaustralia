import type { ReactNode } from "react";
import { MDXRemote } from "next-mdx-remote/rsc";
import { FinanceWarning } from "@/components/finance-warning";
import { MdxAnchor } from "@/components/mdx-anchor";
import { isOpenBankAccountHeading } from "@/lib/bank-account-heading";
import type { AffiliateLink } from "@/lib/types";

function plainText(node: ReactNode): string {
  if (node == null || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(plainText).join("");
  if (typeof node === "object" && "props" in node) {
    return plainText((node as { props?: { children?: ReactNode } }).props?.children);
  }
  return "";
}

export function ArticleHeading({
  children,
  bankingWarning = false,
  ...props
}: {
  children?: ReactNode;
  bankingWarning?: boolean;
} & Record<string, unknown>) {
  return (
    <>
      <h2 {...props}>{children}</h2>
      {bankingWarning && isOpenBankAccountHeading(plainText(children)) ? (
        <div className="my-4">
          <FinanceWarning />
        </div>
      ) : null}
    </>
  );
}

export function ArticleBody({
  source,
  affiliates,
  bankingWarning = false,
}: {
  source: string;
  affiliates: readonly AffiliateLink[];
  /** Show the existing general advice warning inside the bank-account section. */
  bankingWarning?: boolean;
}) {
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
          h2: ({ children, ...props }: { children?: ReactNode }) => (
            <ArticleHeading {...props} bankingWarning={bankingWarning}>
              {children}
            </ArticleHeading>
          ),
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
