import { SITE } from "@/lib/site";

export default function FittingSection() {
  return (
    <section
      id="anprobe"
      className="relative overflow-hidden bg-porcelain py-40 md:py-56"
    >
      <div className="pointer-events-none absolute inset-0 opacity-90">
        <div className="absolute left-1/2 top-1/2 h-[80vmin] w-[80vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.18),transparent_60%)] blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-3xl px-6 text-center">
        <div className="mb-6 flex items-center justify-center gap-3">
          <span className="h-px w-10 bg-gold" />
          <span className="text-[10.5px] uppercase tracking-widest2 text-gold-600">
            Die Anprobe
          </span>
          <span className="h-px w-10 bg-gold" />
        </div>

        <h2 className="font-display text-[44px] leading-[1.05] tracking-tight text-noir md:text-[72px]">
          Vereinbaren Sie Ihren
          <br />
          <span className="italic text-gold-500">persönlichen</span> Termin.
        </h2>

        <p className="mx-auto mt-8 max-w-lg text-[14px] leading-[1.85] text-noir/55">
          In unserer Boutique in Hamburg-Harburg nehmen wir uns {SITE.facts.appointmentLength} Zeit für Sie. Nennen Sie uns Anlass, Größe und Budget – Ihre Vorauswahl hängt bereit.
        </p>

        <div className="mt-12 flex flex-col items-center justify-center gap-6 md:flex-row">
          <a
            href={`mailto:${SITE.email}`}
            className="group relative inline-flex items-center justify-center gap-4 overflow-hidden bg-noir px-10 py-5 text-[11px] uppercase tracking-widest2 text-porcelain transition-all"
          >
            <span className="absolute inset-0 -translate-x-full bg-gold transition-transform duration-700 group-hover:translate-x-0" />
            <span className="relative transition-colors duration-300 group-hover:text-black">Termin anfragen</span>
            <span aria-hidden className="relative h-px w-6 bg-current transition-all group-hover:w-10" />
          </a>
          <a
            href="/termin"
            className="text-[11px] uppercase tracking-widest2 text-noir/60 transition-colors hover:text-gold-600"
          >
            So läuft die Anprobe ab
          </a>
        </div>

        <div className="mt-24 grid grid-cols-1 gap-10 border-t border-line pt-12 text-left md:grid-cols-3">
          <div>
            <div className="text-[10px] uppercase tracking-widest2 text-gold-600">
              Boutique
            </div>
            <div className="mt-3 font-display text-[18px] text-noir">
              Lüneburger Straße 33
            </div>
            <div className="mt-1 text-[12px] text-noir/45">21073 Hamburg-Harburg · Anprobe mit Termin</div>
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-widest2 text-gold-600">
              Öffnungszeiten
            </div>
            <div className="mt-3 font-display text-[18px] text-noir">
              {`${SITE.hours[0].label} · ${SITE.hours[0].opens.replace(/^0/, "")} – ${SITE.hours[0].closes} Uhr`}
            </div>
            <div className="mt-1 text-[12px] text-noir/45">Private Termine auf Anfrage</div>
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-widest2 text-gold-600">
              Kontakt
            </div>
            <div className="mt-3 font-display text-[18px] text-noir">
              {SITE.email}
            </div>
            <div className="mt-1 text-[12px] text-noir/45">Diskretion versteht sich</div>
          </div>
        </div>
      </div>
    </section>
  );
}
