import type { ReactNode } from "react";

import { Container } from "@/components/Container";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  lead: string;
  children?: ReactNode;
};

export function PageHero({ eyebrow, title, lead, children }: PageHeroProps) {
  return (
    <Container as="section" className="pb-12 pt-16 sm:pb-16 sm:pt-24">
      <div className="max-w-4xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-clay">
          {eyebrow}
        </p>
        <h1 className="mt-5 max-w-4xl font-serif text-4xl leading-[1.05] text-ink sm:text-6xl">
          {title}
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-graphite sm:text-xl">
          {lead}
        </p>
        {children ? <div className="mt-8">{children}</div> : null}
      </div>
    </Container>
  );
}
