type PortraitPlaceholderProps = {
  locale: "de" | "en";
};

export function PortraitPlaceholder({ locale }: PortraitPlaceholderProps) {
  return (
    <figure className="overflow-hidden rounded-sm border border-line bg-forest shadow-soft">
      <div
        role="img"
        aria-label="Portrait von Konstantin Vornwald"
        className="portrait-placeholder aspect-[4/5] w-full"
      />
      <figcaption className="border-t border-bone/20 bg-dusk px-4 py-3 text-sm text-bone/82">
        {locale === "de"
          ? "Portrait von Konstantin Vornwald"
          : "Portrait of Konstantin Vornwald"}
      </figcaption>
    </figure>
  );
}
