import ThemeToggle from "@/components/theme-toggle";

interface ProductRow {
  name: string;
  description: string;
  status: string;
  href?: string;
}

const products: ProductRow[] = [
  {
    name: "NLP",
    description:
      "Schema-driven Amharic text processing in Rust, WebAssembly, TypeScript, and Python.",
    status: "Live",
    href: "https://fidel-tools.vercel.app",
  },
  {
    name: "Bemereja",
    description: "Curated Ethiopian datasets, corpora, and structured open data.",
    status: "Live",
    href: "https://bemereja.vercel.app",
  },
  {
    name: "Models",
    description: "Native tokenizers, embeddings, and language models built on local data.",
    status: "Research",
  },
];

function ArrowUpRight() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
    >
      <path d="M4.5 11.5 11.5 4.5" />
      <path d="M5.5 4.5h6v6" />
    </svg>
  );
}

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col max-w-[760px] mx-auto px-6 sm:px-10">
      {/* Header */}
      <header className="py-10 flex items-center justify-between">
        <a href="#" className="inline-flex items-baseline gap-2.5 group">
          <span className="font-loga text-[26px] font-light leading-none tracking-tight text-[var(--fg)]">
            ፊደል
          </span>
          <span className="text-[13px] tracking-[-0.01em] text-[var(--fg-secondary)] group-hover:text-[var(--fg)] transition-colors duration-200">
            fidel tools
          </span>
        </a>

        <nav className="flex items-center gap-6 text-[13px] text-[var(--fg-secondary)]">
          <a
            href="#products"
            className="hover:text-[var(--fg)] transition-colors duration-200"
          >
            Products
          </a>
          <a
            href="https://github.com/Yehonatal/fidel-tools"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--fg)] transition-colors duration-200"
          >
            GitHub
          </a>
          <ThemeToggle />
        </nav>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="pt-20 pb-24 sm:pt-28 sm:pb-32">
          <h1 className="text-[36px] sm:text-[50px] font-medium tracking-[-0.038em] leading-[1.08] text-[var(--fg)]">
            Software for Ethiopic language, data, and AI.
          </h1>
          <p className="mt-7 max-w-[520px] text-[16px] sm:text-[17px] leading-[1.65] text-[var(--fg-secondary)]">
            Fidel Tools builds open-source libraries, structured datasets, and future models for
            Amharic and Ethiopic scripts.
          </p>
        </section>

        {/* Products */}
        <section id="products" className="pb-24 sm:pb-32">
          <h2 className="text-[11px] font-mono uppercase tracking-[0.08em] text-[var(--fg-tertiary)] mb-6">
            Products
          </h2>

          <div className="border-y border-[var(--hairline)] divide-y divide-[var(--hairline)]">
            {products.map((product) => {
              const inner = (
                <div className="py-6 sm:py-7 flex flex-col sm:flex-row sm:items-baseline justify-between gap-3 sm:gap-8">
                  <div className="space-y-1.5 max-w-[500px]">
                    <div className="text-[15px] tracking-[-0.01em] flex items-baseline gap-1.5">
                      <span className="text-[var(--fg-secondary)]">Fidel Tools</span>
                      <span className="text-[var(--fg-tertiary)]">+</span>
                      <span className="font-medium text-[var(--fg)]">{product.name}</span>
                    </div>
                    <p className="text-[14px] leading-[1.6] text-[var(--fg-secondary)]">
                      {product.description}
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-1.5 text-[12px] font-mono text-[var(--fg-tertiary)] shrink-0">
                    <span
                      className={
                        product.href
                          ? "text-[var(--fg-secondary)] group-hover:text-[var(--fg)] transition-colors duration-200"
                          : ""
                      }
                    >
                      {product.status}
                    </span>
                    {product.href && (
                      <span className="text-[var(--fg-secondary)] group-hover:text-[var(--fg)] transition-colors duration-200">
                        <ArrowUpRight />
                      </span>
                    )}
                  </div>
                </div>
              );

              if (product.href) {
                return (
                  <a
                    key={product.name}
                    href={product.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block group"
                  >
                    {inner}
                  </a>
                );
              }

              return <div key={product.name}>{inner}</div>;
            })}
          </div>
        </section>

        {/* Principle */}
        <section className="pb-24 sm:pb-32">
          <div className="grid grid-cols-1 sm:grid-cols-[120px_1fr] gap-4 sm:gap-10">
            <h2 className="text-[11px] font-mono uppercase tracking-[0.08em] text-[var(--fg-tertiary)] pt-1">
              Principle
            </h2>
            <p className="text-[15px] leading-[1.75] text-[var(--fg-secondary)] max-w-[520px]">
              Most software treats Ethiopic scripts as an afterthought. We build from the script
              up—starting with deterministic language tooling, pairing it with clean local data, and
              working toward native AI systems.
            </p>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[var(--hairline)] py-10 flex items-center justify-between text-[13px] text-[var(--fg-tertiary)]">
        <span>&copy; 2026 Fidel Tools</span>
        <div className="flex items-center gap-5">
          <a
            href="https://github.com/Yehonatal/fidel-tools"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--fg)] transition-colors duration-200"
          >
            GitHub
          </a>
          <a
            href="mailto:support@fidel.tools"
            className="hover:text-[var(--fg)] transition-colors duration-200"
          >
            Contact
          </a>
        </div>
      </footer>
    </div>
  );
}
