const LIEN_QUESTIONNAIRE =
  "https://docs.google.com/forms/d/e/1FAIpQLSdh6gH6z86_HuO0HCalzDsVL4IWrdZU2YYKKzxUCkrspcmOrQ/viewform";

export default function Avis() {
  return (
    <section
      id="avis"
      aria-labelledby="avis-title"
      className="px-4 py-20 sm:px-6 sm:py-28"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-10 rounded-3xl bg-white px-6 py-12 shadow-sm ring-1 ring-mint sm:px-12 sm:py-16 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-dark">
            Donnez votre avis
          </p>
          <h2
            id="avis-title"
            className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl"
          >
            Aidez-nous à construire vos formations de demain.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-ink-soft">
            Quels thèmes vous manquent ? Quel format vous convient le mieux ?
            Vos réponses nous guident pour choisir les prochaines formations.
            Le questionnaire ne prend que quelques minutes.
          </p>
          <p className="mt-6 flex items-center gap-4 rounded-2xl bg-mint px-5 py-4 text-base leading-relaxed text-ink">
            <span aria-hidden="true" className="flex size-16 shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-emerald-dark font-display text-lg font-bold text-white shadow-sm">
              −10 %
            </span>
            <span>
              Pour vous remercier de votre temps et de votre aide, vous
              bénéficiez de <strong>10 % de réduction</strong> sur votre
              prochaine formation en répondant au questionnaire.
            </span>
          </p>
        </div>

        <div className="flex flex-col items-start gap-4 lg:items-center">
          <a
            href={LIEN_QUESTIONNAIRE}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-navy px-7 py-4 font-display text-lg font-semibold text-white shadow-md transition-colors hover:bg-deep"
          >
            Répondre au questionnaire
            <span aria-hidden="true">→</span>
            <span className="sr-only">(s&apos;ouvre dans un nouvel onglet)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
