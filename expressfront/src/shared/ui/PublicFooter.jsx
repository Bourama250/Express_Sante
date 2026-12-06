export default function Footers() {
  return (
    <footer className="relative overflow-hidden bg-slate-950 text-slate-200">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(14,165,233,0.16),_transparent_24%),radial-gradient(circle_at_bottom_right,_rgba(34,197,94,0.10),_transparent_28%)]" />

      <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.8fr_1fr_1.1fr]">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-sky-400/15 text-2xl">
                🏥
              </span>
              <span className="text-xl font-bold text-white">
                Express Santé
              </span>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
            <h4 className="mb-4 text-sm font-bold uppercase tracking-[0.24em] text-sky-300">
              RÉSEAUX SOCIAUX
            </h4>
            <div className="flex gap-3">
              <button
                type="button"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-lg transition hover:bg-sky-400 hover:text-slate-950"
              >
                📷
              </button>
              <button
                type="button"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-lg transition hover:bg-sky-400 hover:text-slate-950"
              >
                f
              </button>
              <button
                type="button"
                aria-label="YouTube"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-lg transition hover:bg-sky-400 hover:text-slate-950"
              >
                ▶
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
            <h4 className="mb-4 text-sm font-bold uppercase tracking-[0.24em] text-sky-300">
              MENU
            </h4>
            <ul className="grid gap-2 text-sm text-slate-200">
              <li>Accueil</li>
              <li>Qui sommes-nous ?</li>
              <li>Services</li>
              <li>Fonctionnement</li>
              <li>Agences</li>
              <li>Franchisé</li>
              <li>Recrutement</li>
              <li>Blog</li>
              <li>Réserver en ligne</li>
              <li>Contact</li>
            </ul>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
            <h4 className="mb-4 text-sm font-bold uppercase tracking-[0.24em] text-sky-300">
              INFOS
            </h4>
            <p className="mb-3 text-base font-semibold text-white">
              +223 70 78 20 78
            </p>
            <p className="mb-3 text-sm leading-6 text-slate-300">
              Appelez-nous maintenant si vous avez besoin d'une urgence
              médicale, nous vous répondrons rapidement et vous fournirons une
              aide médicale.
            </p>
            <p className="text-sm font-medium text-sky-300">
              contact@expresssante.com
            </p>
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm sm:p-5">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <label className="text-sm font-semibold text-slate-100">
              Abonnez-vous à la newsletter ! *
            </label>
            <div className="flex flex-col gap-2 sm:flex-row">
              <input
                type="email"
                placeholder="Votre adresse mail *"
                className="min-w-[240px] rounded-full border border-white/10 bg-slate-900 px-4 py-2 text-sm text-white outline-none placeholder:text-slate-400 focus:border-sky-400"
              />
              <button className="rounded-full bg-sky-400 px-4 py-2 text-sm font-bold text-slate-950 transition hover:bg-sky-300">
                S'abonner
              </button>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-4 text-center text-sm text-slate-400 sm:flex-row">
          <p>Copyright by Express Santé © 2026. All rights reserved.</p>
          <button className="flex h-12 w-12 items-center justify-center rounded-full bg-sky-400 text-xl text-slate-950 shadow-lg shadow-sky-900/30 transition hover:scale-105">
            💬
          </button>
        </div>
      </div>
    </footer>
  );
}
