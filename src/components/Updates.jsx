import { motion } from "framer-motion";
import { getApps, formatDate } from "../data/catalog.js";
import { t, LANG, href } from "../i18n/index.js";
import { Icons } from "./icons.jsx";
import { AppIcon } from "./AppsSection.jsx";
import SectionHeading from "./SectionHeading.jsx";

// NOVEDADES (28-11-2026, petición de Juan: «que se vea y se sienta actual»):
// la última versión de cada app, con su fecha y lo que trae, de la más
// reciente a la más antigua. El historial completo vive en la página de cada
// app (#versiones) y en /novedades/ (lo genera scripts/postbuild-seo.mjs).

/// Las notas de la App Store en una línea corta: sin viñetas ni saltos.
function excerpt(notes, max = 230) {
  const flat = String(notes || "")
    .split("\n")
    .map((l) => l.replace(/^[•·\-–*]\s*/, "").trim())
    .filter(Boolean)
    .join(" · ");
  return flat.length > max ? `${flat.slice(0, max).replace(/\s+\S*$/, "")}…` : flat;
}

export default function Updates() {
  const latest = getApps(LANG)
    .filter((a) => a.versions.length && a.versions[0].date)
    .map((a) => ({ app: a, ...a.versions[0] }))
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
  if (!latest.length) return null;

  return (
    <section id="novedades" className="section-shell relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={t.updates.kicker} title={t.updates.title}>
          {t.updates.text}
        </SectionHeading>

        <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {latest.map((u, index) => (
            <motion.article
              key={u.app.slug}
              className="glass-panel flex flex-col p-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: Math.min(index * 0.05, 0.25) }}
            >
              <div className="flex items-center gap-4">
                <AppIcon app={u.app} className="h-12 w-12" />
                <div className="min-w-0">
                  <h3 className="truncate font-display text-lg font-bold text-white">{u.app.name}</h3>
                  <p className="font-orbitron text-[11px] uppercase tracking-[0.2em] text-neon-cyan">
                    {t.updates.version(u.version)} · <span className="text-slate-400">{formatDate(u.date, LANG)}</span>
                  </p>
                </div>
              </div>
              <p className="mt-4 flex-1 text-sm leading-7 text-slate-300">
                {u.notes ? excerpt(u.notes) : t.updates.first}
              </p>
              <a
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-neon-cyan transition hover:text-white"
                href={`${u.app.pagePath}#versiones`}
              >
                {t.updates.history}
                <Icons.ArrowRight className="h-4 w-4" />
              </a>
            </motion.article>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <a className="ghost-button" href={href(t.pages.whatsNewSlug)}>
            <Icons.Sparkles className="h-4 w-4" />
            {t.updates.all}
          </a>
        </div>
      </div>
    </section>
  );
}
