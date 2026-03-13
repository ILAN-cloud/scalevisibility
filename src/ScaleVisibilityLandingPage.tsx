export default function ScaleVisibilityLandingPage() {
    const stripeLinks = {
        audit: "https://buy.stripe.com/aFa8wP8LugK14q58vT6Na04",
        auditPlus: "https://buy.stripe.com/bJe3cvd1K65nbSxfYl6Na05"
    };

    const contactLink = "mailto:contact@scalevisibility.fr";

    const auditAxes = [
        {
            title: "Visibilité locale",
            points: [
                "Google Business Profile",
                "Services et cohérence des informations",
                "Analyse concurrentielle locale",
                "Opportunités SEO"
            ],
            objective: "Identifier le positionnement réel de l'entreprise sur sa zone géographique."
        },
        {
            title: "Crédibilité & réputation",
            points: [
                "Volume et qualité des avis",
                "Stratégie de réponse",
                "Impact psychologique des notes",
                "Opportunités d'amélioration"
            ],
            objective: "Transformer la réputation digitale en levier de confiance et de conversion."
        },
        {
            title: "Présence & image digitale",
            points: [
                "Cohérence visuelle",
                "Activité sociale",
                "Clarté de l'offre",
                "Alignement des supports"
            ],
            objective: "Renforcer le professionnalisme perçu et la lisibilité de l'entreprise."
        },
        {
            title: "Organisation & efficacité",
            points: [
                "Gestion du temps digital",
                "Tâches chronophages",
                "Points de friction",
                "Optimisations possibles"
            ],
            objective: "Faire de la visibilité un système maîtrisé, pas une contrainte quotidienne."
        }
    ];

    const offers = [
        {
            name: "Audit & Optimisation stratégique",
            price: "279 €",
            stripe: stripeLinks.audit,
            highlight: "Pour clarifier rapidement les points critiques.",
            features: [
                "Audit complet des 4 axes",
                "Analyse concurrentielle locale",
                "Scoring détaillé",
                "Réunion stratégique en visio",
                "Rapport PDF transmis après la réunion",
                "Recommandations prioritaires"
            ]
        },
        {
            name: "Audit + Plan d'action structuré sur 30 jours",
            price: "449 €",
            stripe: stripeLinks.auditPlus,
            highlight: "Pour transformer la visibilité en système structuré et autonome.",
            features: [
                "Audit complet",
                "Analyse concurrentielle approfondie",
                "Réunion stratégique détaillée",
                "Rapport PDF complet",
                "Plan d'action semaine par semaine",
                "Organisation concrète du temps de communication",
                "Méthode de gestion des avis",
                "Optimisation stratégique de la fiche Google",
                "Structuration de la communication mensuelle"
            ]
        }
    ];

    const pillars = [
        "Analyse rigoureuse",
        "Transmission de méthode",
        "Autonomie durable"
    ];

    const process = [
        {
            step: "01",
            title: "Début de semaine",
            text: "Analyse approfondie du positionnement digital, de la concurrence locale et des points de friction invisibles."
        },
        {
            step: "02",
            title: "Fin de semaine",
            text: "Restitution stratégique en visioconférence de 45 à 60 minutes, avec explication claire des priorités."
        },
        {
            step: "03",
            title: "Après la réunion",
            text: "Rapport PDF détaillé, scoring stratégique, recommandations structurées et plan d'action selon l'offre choisie."
        }
    ];

    return (
        <div className="min-h-screen bg-slate-950 text-slate-100">
            <section className="relative overflow-hidden border-b border-white/10">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(14,165,233,0.18),transparent_35%),radial-gradient(circle_at_left,rgba(168,85,247,0.14),transparent_30%)]" />
                <div className="relative mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
                    <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
                        <div>
                            <div className="mb-6 inline-flex items-center rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1.5 text-sm text-cyan-200">
                                Structuration stratégique de votre visibilité digitale
                            </div>

                            <h1 className="max-w-4xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                                La visibilité digitale ne doit pas être subie. <span className="text-cyan-300">Elle doit être pilotée.</span>
                            </h1>

                            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
                                ScaleVisibility accompagne les dirigeants d'entreprises locales qui veulent une présence en ligne claire, crédible et organisée, sans y sacrifier leur temps.
                            </p>

                            <div className="mt-8 flex flex-wrap gap-4">
                                <a
                                    href="#offres"
                                    className="rounded-2xl bg-cyan-400 px-6 py-3 text-sm font-medium text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:-translate-y-0.5"
                                >
                                    Voir les offres
                                </a>

                                <div className="rounded-2xl border border-white/20 px-6 py-3 text-sm">
                                    Nous contacter au 0651863887 (réponse dans la journée)
                                </div>
                            </div>

                            <div className="mt-10 grid gap-4 sm:grid-cols-3">
                                {pillars.map((pillar) => (
                                    <div key={pillar} className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
                                        <p className="text-sm font-medium text-slate-100">{pillar}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl shadow-black/30 backdrop-blur">
                            <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-6">
                                <p className="text-sm uppercase tracking-[0.2em] text-cyan-300">En une semaine</p>

                                <div className="mt-5 space-y-4">
                                    {[
                                        "Analyse approfondie du positionnement réel",
                                        "Compréhension claire des leviers prioritaires",
                                        "Recommandations structurées",
                                        "Méthode applicable immédiatement"
                                    ].map((item) => (
                                        <div key={item} className="flex gap-3">
                                            <div className="mt-1 h-2.5 w-2.5 rounded-full bg-cyan-300" />
                                            <p className="text-sm leading-6 text-slate-300">{item}</p>
                                        </div>
                                    ))}
                                </div>

                                <div className="mt-6 rounded-2xl bg-cyan-400/10 p-4 text-sm leading-6 text-cyan-100">
                                    Vous restez décisionnaire. Vous gagnez en clarté. Vous optimisez votre temps.
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
                <div className="grid gap-10 lg:grid-cols-2">
                    <div>
                        <p className="text-sm font-medium uppercase tracking-[0.25em] text-cyan-300">Le constat</p>
                        <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                            La première interaction avec vos clients se fait déjà en ligne.
                        </h2>
                    </div>

                    <div className="space-y-5 text-base leading-8 text-slate-300">
                        <p>
                            Avant de vous appeler ou de pousser votre porte, vos clients lisent vos avis, observent votre activité, comparent vos concurrents et se forgent une impression en quelques secondes.
                        </p>

                        <p>
                            Beaucoup d'entreprises locales sont présentes en ligne, mais peu sont réellement structurées. Sans méthode, la communication devient irrégulière, la gestion des avis réactive et la messagerie chronophage.
                        </p>

                        <p className="rounded-2xl border border-cyan-400/20 bg-cyan-400/5 p-5 text-slate-100">
                            La vraie question n'est plus : <span className="text-cyan-300">"Suis-je présent en ligne ?"</span> mais : <span className="text-cyan-300">"Ma visibilité soutient-elle ma croissance sans consommer mon temps ?"</span>
                        </p>
                    </div>
                </div>
            </section>

            <section className="border-y border-white/10 bg-white/[0.03]">
                <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
                    <div className="max-w-3xl">
                        <p className="text-sm font-medium uppercase tracking-[0.25em] text-cyan-300">Méthode d'audit</p>

                        <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                            Une lecture complète de votre visibilité à travers 4 axes stratégiques.
                        </h2>
                    </div>

                    <div className="mt-12 grid gap-6 lg:grid-cols-2">
                        {auditAxes.map((axis) => (
                            <div key={axis.title} className="rounded-3xl border border-white/10 bg-slate-900/70 p-6 shadow-xl shadow-black/20">
                                <h3 className="text-xl font-semibold text-slate-50">{axis.title}</h3>

                                <div className="mt-5 flex flex-wrap gap-2">
                                    {axis.points.map((point) => (
                                        <span key={point} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
                                            {point}
                                        </span>
                                    ))}
                                </div>

                                <p className="mt-6 text-sm leading-7 text-slate-300">{axis.objective}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                    <div>
                        <p className="text-sm font-medium uppercase tracking-[0.25em] text-cyan-300">Déroulement</p>

                        <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                            Une intervention courte, structurée et intensive.
                        </h2>
                    </div>

                    <p className="max-w-2xl text-base leading-8 text-slate-300">
                        L'objectif n'est pas d'ajouter des tâches, mais d'organiser votre visibilité pour qu'elle demande moins de temps et produise davantage de résultats.
                    </p>
                </div>

                <div className="mt-12 grid gap-6 lg:grid-cols-3">
                    {process.map((item) => (
                        <div key={item.step} className="rounded-3xl border border-white/10 bg-white/5 p-6">
                            <div className="text-sm font-medium text-cyan-300">Étape {item.step}</div>
                            <h3 className="mt-3 text-xl font-semibold">{item.title}</h3>
                            <p className="mt-4 text-sm leading-7 text-slate-300">{item.text}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section id="offres" className="border-y border-white/10 bg-gradient-to-b from-white/[0.03] to-transparent">
                <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
                    <div className="max-w-3xl">
                        <p className="text-sm font-medium uppercase tracking-[0.25em] text-cyan-300">Offres</p>

                        <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                            Choisissez votre audit et payez directement en ligne.
                        </h2>
                    </div>

                    <div className="mt-12 grid gap-6 xl:grid-cols-2">
                        {offers.map((offer, index) => (
                            <div
                                key={offer.name}
                                className={`rounded-3xl border p-8 shadow-2xl ${index === 1
                                    ? "border-cyan-400/40 bg-cyan-400/10"
                                    : "border-white/10 bg-slate-900/70"
                                    }`}
                            >
                                <div className="flex items-start justify-between gap-4">
                                    <div>
                                        <h3 className="max-w-md text-2xl font-semibold text-slate-50">{offer.name}</h3>
                                        <p className="mt-3 text-sm leading-7 text-slate-300">{offer.highlight}</p>
                                    </div>

                                    {index === 1 && (
                                        <span className="rounded-full bg-cyan-300 px-3 py-1 text-xs font-semibold text-slate-950">
                                            Recommandée
                                        </span>
                                    )}
                                </div>

                                <div className="mt-8 text-4xl font-semibold tracking-tight text-cyan-300">{offer.price}</div>

                                <div className="mt-8 space-y-3">
                                    {offer.features.map((feature) => (
                                        <div key={feature} className="flex gap-3">
                                            <div className="mt-1 h-2.5 w-2.5 rounded-full bg-cyan-300" />
                                            <p className="text-sm leading-7 text-slate-200">{feature}</p>
                                        </div>
                                    ))}
                                </div>

                                <div className="mt-10 flex gap-4">
                                    <a
                                        href={offer.stripe}
                                        className="rounded-2xl bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950"
                                    >
                                        Payer maintenant
                                    </a>

                                    <div className="rounded-2xl border border-white/20 px-6 py-3 text-sm">
                                        Nous contacter au 0651863887 (réponse dans la journée)
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="pb-20">
                <div className="mx-auto max-w-5xl px-6 lg:px-8">
                    <div className="rounded-[2rem] border border-white/10 bg-slate-900 px-8 py-12 text-center shadow-2xl shadow-black/30">
                        <p className="text-sm font-medium uppercase tracking-[0.25em] text-cyan-300">Passez d'une présence subie à une visibilité pilotée</p>

                        <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl">
                            Obtenez une lecture claire de votre positionnement digital et des actions à fort impact.
                        </h2>

                        <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-300">
                            Idéal pour les entreprises locales qui veulent gagner en crédibilité, mieux organiser leur communication et reprendre le contrôle sans alourdir leur quotidien.
                        </p>

                        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                            <div className="rounded-2xl border border-white/20 px-6 py-3 text-sm">
                                Nous contacter au 0651863887 (réponse dans la journée)
                            </div>

                            <a
                                href="#offres"
                                className="rounded-2xl border border-white/15 px-6 py-3 text-sm font-medium text-slate-100"
                            >
                                Voir les audits
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}