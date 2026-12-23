/**
 * ╔════════════════════════════════════════════════════════════════╗
 * ║  Portfolio - Richard NGOUBADJAMBO                              ║
 * ║  Ingénieur Fullstack & Mobile | Chef de Projet IT             ║
 * ║  M.G.N CodeWave - Solutions Digitales                          ║
 * ╚════════════════════════════════════════════════════════════════╝
 *
 * @author Richard NGOUBADJAMBO
 * @company M.G.N CodeWave
 * @license MIT
 *
 * Modules, dans l'ordre du fichier :
 *   - i18n            dictionnaires FR/EN et application au markup
 *   - Preferences      thème et langue, persistés dans localStorage
 *   - Projets          filtres de la grille et données des modales
 *   - Formulaire       composition du mailto et repli WhatsApp
 *   - Decoratif        réseau de nœuds, progression, révélations, compteurs
 *
 * Aucune dépendance, aucun appel réseau : tout est local à la page.
 */

// ===================== I18N =====================
/**
 * Système d'internationalisation (FR/EN)
 * Gère la traduction dynamique des contenus via attributs data-i18n
 * @type {Object}
 */
const i18n = {
  fr: {
    "nav.about": "À propos",
    "nav.projects": "Projets",
    "nav.services": "Services",
    "hero.title1": "Ingénieur",
    "hero.title2": "Fullstack & Mobile",
    "hero.title3": "Fondateur MGN CodeWave",
    "hero.subtitle": "Ingénieur Informatique & Réseaux, je pilote des solutions digitales de l'analyse des besoins à la mise en production — web, mobile et PWA. Un profil hybride : je code, et je conduis le projet.",
    "hero.cta2": "Voir mes projets →",
    "hero.cta3": "Demander mon CV",
    "stats.exp": "Ans dans le digital",
    "stats.projects": "Projets livrés",
    "stats.stack": "Domaines maîtrisés",
    "stats.agency": "Agence fondée",
    "about.tag": "À PROPOS",
    "about.title": "Ingénieur. Entrepreneur.\nBâtisseur digital.",
    "about.p1":
      "Diplômé Ingénieur d'État en Informatique & Réseaux de l'EMSI (Rabat), j'ai bâti ma carrière à l'intersection du code et du management de projet — un profil rare qui me permet de comprendre autant les enjeux techniques que business.",
    "about.p2":
      "De LEBONWAZ à Gabon Connect SARLU, je pilote les produits de bout en bout : cahier des charges, wireframing UX, développement, tests, déploiement et suivi de performance. C'est cette maîtrise du cycle complet qui fait ma valeur ajoutée.",
    "about.p3": "Je travaille en relation client directe — recueil du besoin, arbitrages, reporting. Comptes rendus d'avancement et rapports de test sont écrits, structurés et remis sans relance : c'est ce qui permet d'arbitrer vite quand un livrable dévie.",
    "about.p4":
      "Aujourd'hui, à travers M.G.N CodeWave, je propose des solutions digitales complètes aux entreprises et startups africaines qui veulent passer à l'ère numérique.",
    "val.speed": "Livraison rapide",
    "val.speed.desc": "Sprints agiles bihebdomadaires, MVP et itérations continues",
    "val.quality": "Qualité orientée impact",
    "val.quality.desc": "Code propre, UX testée, qualité mesurée sur l'usage",
    "val.comm": "Communication claire",
    "val.comm.desc": "Relation client directe, reporting et arbitrages tracés",
    "val.africa": "Vision Afrique",
    "val.africa.desc": "Solutions adaptées aux marchés émergents",
    "about.exp.tag": "PARCOURS",
    "about.edu.tag": "FORMATION",
    "skills.tag": "COMPÉTENCES TECHNIQUES",
    "skills.title": "Stack complet.\nDu mobile au cloud.",
    "skills.desc":
      "Un profil polyvalent qui couvre l'ensemble du cycle de développement — de la base de données à l'interface utilisateur, du web au mobile natif.",
    "sk.mobile": "Mobile Flutter",
    "sk.frontend": "Frontend Web",
    "sk.backend": "Backend & BDD",
    "sk.tools": "Outils & DevOps",
    "sk.pm": "Gestion de Projet",
    "sk.lang": "Langues & Soft Skills",
    "proj.tag": "PROJETS",
    "proj.title": "Ce que je construis.",
    "proj.desc": "Vingt-neuf projets réalisés : direction technique chez Sporting 241, missions client en production, applications mobiles Flutter, plateformes e-commerce et SaaS, sites éditoriaux et documentation technique.",
    "filter.all": "Tous",
    "filter.mobile": "Mobile",
    "filter.web": "Web & plateformes",
    "filter.client": "Mission client",
    "filter.branding": "Design & branding",
    "cat.mobile": "Application Mobile",
    "cat.web": "Plateforme Web",
    "cat.client": "Mission client · Gabon Connect",
    "cat.brand": "Studio & Branding",
    "cat.superapp": "Super-app Mobile",
    "cat.ecommerce": "E-commerce",
    "cat.saas": "Plateforme SaaS",
    "cat.ecosystem": "Écosystème digital",
    "cat.elearning": "E-learning",
    "cat.webapp": "Application Web",
    "cat.editorial": "Site éditorial",
    "cat.community": "Site communautaire",
    "cat.integration": "Intégration Web",
    "cat.doc": "Documentation technique",
    "live.btn": "Voir en ligne ↗",
    "p10.name": "Waz'UP — Super-app Flutter",
    "p10.desc": "Super-application mobile réunissant e-commerce, livraison à la demande et location de biens. Une base de code Flutter unique pour iOS et Android.",
    "p11.name": "Le Bon Waz — Plateforme e-commerce",
    "p11.desc": "Vente en ligne avec catalogue dynamique, paiement Stripe et back-office de gestion des commandes et des stocks.",
    "p12.name": "LMS Platform — Gestion des prospects",
    "p12.desc": "Leads Management System React / Firebase : pipeline commercial, scoring automatique des prospects et automatisation des campagnes.",
    "p13.name": "H2P Group — Écosystème digital",
    "p13.desc": "Trois phases pour un cabinet de coaching : identité visuelle, site vitrine, puis tunnel de prise de rendez-vous connecté au CRM.",
    "p14.name": "English Fun Club — E-learning gamifié",
    "p14.desc": "Plateforme d'apprentissage de l'anglais pour adolescents : parcours progressifs, exercices à correction immédiate, points et badges.",
    "p15.name": "Découvre qui tu es — Tests de personnalité",
    "p15.desc": "Questionnaires interactifs et algorithme de pondération des réponses, restituant un profil de personnalité sous forme de graphiques.",
    "p16.name": "Lampe À Mes Pieds — Site éditorial",
    "p16.desc": "Présentation de collections littéraires avec module de téléchargement et espace presse. Lecture confortable et conformité WCAG 2.1.",
    "p17.name": "Grâce Déployée — Site communautaire",
    "p17.desc": "Site d'église locale : agenda, bibliothèque de sermons audio et vidéo, espace bénévoles et demandes de prière.",
    "p18.name": "Booki — Réservation d'hébergements",
    "p18.desc": "Prototype d'interface de réservation touristique. Intégration pure, sans framework : sémantique HTML et maîtrise de Flexbox.",
    "p19.name": "API Airtel Money — Documentation",
    "p19.desc": "Documentation d'intégration de l'API de paiement mobile : authentification OAuth2, endpoints, webhooks et codes d'erreur.",
    "p1.name": "App Mobile Flutter — LEBONWAZ",
    "p1.desc":
      "Application multiplateforme iOS & Android développée de A à Z. Architecture Firebase Firestore, authentification, gestion d'état Provider.",
    "p2.name": "Plateforme Web Drupal — Agence Digitale",
    "p2.desc":
      "Développement et maintenance de plateformes web entreprises sous Drupal. Nouvelles fonctionnalités, optimisation SEO et relation client.",
    "p5.name": "M.G.N CodeWave — Studio digital",
    "p5.desc": "Identité de marque, design system et delivery produit pour PME et institutions. J'en ai conçu l'identité complète puis la plateforme qui porte l'offre.",
    "p7.name": "Gabonova — Plateforme immobilière",
    "p7.desc":
      "Plateforme de mise en relation immobilière. Campagnes de tests fonctionnels documentées, rapports d'anomalies itératifs, supports vidéo de présentation et d'installation, et proposition de stratégie marketing de lancement.",
    "p8.name": "AHPAM AssetView — Gestion locative bilingue",
    "p8.desc":
      "Application de gestion locative bilingue FR/EN. Rédaction du plan et des cas de test, conduite des recettes fonctionnelles et formalisation des retours client pour alimenter les itérations produit.",
    "p9.name": "Delta Manga Sécurité — Site vitrine & pilotage",
    "p9.desc":
      "Contribution au site vitrine de DMS, reporting mensuel d'avancement, analyse comparative de 5 solutions de gestion du gardiennage et rédaction du cahier des charges du projet DMS 360°.",
    "serv.tag": "SERVICES — MGN CODEWAVE",
    "serv.title": "Des solutions digitales\ncomplètes.",
    "serv.desc":
      "Via M.G.N CodeWave, j'accompagne entreprises et startups dans leur transformation numérique.",
    "s1.name": "Développement Mobile Flutter",
    "s1.desc":
      "Applications iOS & Android performantes, développées avec Flutter. De l'idée à l'App Store.",
    "s1.f1": "Architecture scalable (Provider/Clean)",
    "s1.f2": "Intégration Firebase complète",
    "s1.f3": "Optimisation des performances",
    "s1.f4": "Déploiement App Store / Play Store",
    "s2.name": "Applications Web React / Next.js",
    "s2.desc":
      "Interfaces web modernes, rapides et accessibles. Dashboards, landing pages et plateformes SaaS.",
    "s2.f1": "React.js / Next.js / Tailwind",
    "s2.f2": "Responsive mobile-first",
    "s2.f3": "Intégration API REST",
    "s2.f4": "Optimisation SEO & Core Web Vitals",
    "s3.name": "Backend & API Node.js",
    "s3.desc":
      "Architectures backend robustes, APIs RESTful documentées, bases de données SQL et NoSQL.",
    "s3.f1": "Node.js / Express.js",
    "s3.f2": "MongoDB & MySQL",
    "s3.f3": "Firebase Firestore",
    "s3.f4": "Authentification JWT / Firebase Auth",
    "s4.name": "Sites Web CMS (Drupal / WordPress)",
    "s4.desc":
      "Sites corporate, e-commerce et blogs sur mesure. Optimisés pour le SEO et la performance.",
    "s4.f1": "Drupal entreprise",
    "s4.f2": "WordPress sur mesure",
    "s4.f3": "SEO technique avancé",
    "s4.f4": "Maintenance et évolution",
    "s5.name": "Consulting & Gestion de Projet IT",
    "s5.desc":
      "Cadrage de projet, spécifications fonctionnelles, coordination d'équipes tech.",
    "s5.f1": "Cahier des charges & specs",
    "s5.f2": "Gestion Agile / Scrum",
    "s5.f3": "Coordination équipe dev",
    "s5.f4": "Reporting et relation client",
    "s6.name": "UI/UX & Branding Digital",
    "s6.desc":
      "Identité visuelle, wireframes, prototypes interactifs et design systems cohérents.",
    "s6.f1": "Wireframes & maquettes",
    "s6.f2": "Design system",
    "s6.f3": "Identité de marque",
    "s6.f4": "Optimisation UX",
    "testi.tag": "RECOMMANDATION",
    "testi.title": "Ce qu'en dit\nun client.",
    "testi.quote":
      "Rigueur du reporting, capacité à formaliser un besoin client encore flou en un cahier des charges exploitable, et esprit de proposition constant.",
    "testi.source":
      "Extrait d'une lettre de recommandation — direction, Gabon Connect SARLU",
    "method.tag": "MÉTHODE",
    "method.title": "Comment je travaille.",
    "method.desc": "Quatre temps, dans cet ordre. Chacun se termine par un livrable écrit que vous pouvez relire, contester et valider avant qu'on passe au suivant.",
    "m1.name": "Cadrage",
    "m1.desc": "On part du problème, pas de la solution. Entretiens, analyse de l'existant, arbitrage du périmètre.",
    "m1.out": "Livrable : cahier des charges et périmètre chiffré",
    "m2.name": "Design system",
    "m2.desc": "Wireframes puis composants réutilisables. L'interface est décidée avant d'être codée, ce qui évite de la refaire trois fois.",
    "m2.out": "Livrable : maquettes et bibliothèque de composants",
    "m3.name": "Delivery agile",
    "m3.desc": "Sprints de deux semaines, démo à chaque fin de sprint, suivi burn-down. Vous voyez le produit avancer, pas un pourcentage.",
    "m3.out": "Livrable : incrément testable toutes les deux semaines",
    "m4.name": "Recette & support",
    "m4.desc": "Plan de test écrit, conduite de la recette avec vous, mise en production, puis accompagnement sur les évolutions.",
    "m4.out": "Livrable : rapport de recette et documentation d'exploitation",
    "faq.tag": "QUESTIONS FRÉQUENTES",
    "faq.title": "Ce qu'on me demande\navant de signer.",
    "cont.tag": "CONTACT",
    "cont.title": "Parlons de votre\nprochain projet.",
    "cont.desc":
      "Vous avez un projet web, mobile ou une mission de chef de projet ? Je suis disponible pour des collaborations en Afrique et à l'international.",
    "cont.portfolio": "Portfolio actuel",
    "cont.loc": "Localisation",
    "cont.phone": "Téléphone",
    "form.name": "Nom complet",
    "form.email": "Email",
    "form.subject": "Sujet",
    "form.msg": "Message",
    "form.send": "Ouvrir mon client mail",
    "form.hint": "Le message est préparé dans votre logiciel de messagerie — rien n'est envoyé à votre insu.",
    "form.status": "Votre client mail devrait s'ouvrir avec le message prérempli. S'il ne s'ouvre pas, écrivez directement à mbouandagnanga18@gmail.com ou passez par WhatsApp.",
    "form.wa": "Envoyer plutôt par WhatsApp ↗",
    "form.opt1": "Projet Mobile Flutter",
    "form.opt2": "Application Web React/Next.js",
    "form.opt3": "Gestion de Projet IT",
    "form.opt4": "Backend Node.js",
    "form.opt5": "Autre demande",
    "footer.rights": "Tous droits réservés",
    "photo.tag": "QUI SUIS-JE",
    "photo.tile": "Projets livrés",
    "photo.title": "Ingénieur d'État.\nBâtisseur de produits.",
    "photo.desc":
      "Né au Gabon, formé au Maroc, je suis un ingénieur informatique passionné par la création de solutions digitales qui ont un impact réel. Mon approche combine rigueur technique, vision produit et sens du leadership.",
    "photo.cta2": "Voir mes projets →",
    "nav.agency": "Mon Agence",
    "agency.tag": "MON AGENCE",
    "agency.title": "M.G.N CodeWave.\nLe studio derrière les projets.",
    "agency.desc": "Quand un projet dépasse ce qu'une personne seule peut porter, il passe par mon studio. Même méthode, mêmes exigences, une capacité de livraison élargie.",
    "agency.pitch": "Studio digital qui conçoit et opère des écosystèmes web et mobile complets : design system, MVP sur mesure et accélération produit pour PME et institutions.",
    "agency.cta1": "Visiter le studio ↗",
    "agency.cta2": "Démarrer un projet",
    "ag1.name": "Plateformes e-commerce",
    "ag1.desc": "Catalogue, panier, paiement et back-office de gestion des commandes et des stocks.",
    "ag1.price": "à partir de 300 000 FCFA",
    "ag2.name": "Applications mobiles Flutter",
    "ag2.desc": "iOS et Android depuis une base de code unique, du cadrage au dépôt sur les stores.",
    "ag2.price": "sur devis",
    "ag3.name": "Sites vitrines, blogs et portfolios",
    "ag3.desc": "Présence en ligne soignée, optimisée pour le référencement et tenue par vos équipes.",
    "ag3.price": "à partir de 80 000 FCFA",
    "ag4.name": "Consulting et accompagnement",
    "ag4.desc": "Audit technique, choix d'architecture, plan de modernisation priorisé et chiffré.",
    "ag4.price": "sur devis",
    "wa.fab": "Discutons sur WhatsApp",
    "nav.method": "Méthode",
    "nav.faq": "FAQ",
    "a11y.skip": "Aller au contenu principal",
    "detail.btn": "Voir les détails →",
    "nav.cases": "Études de cas",
    "nav.start": "Démarrer un projet",
    "hero.label": "Directeur Technique · Sporting 241 — ouvert aux missions",
    "hero.cta1": "Démarrer un projet",
    "hero.lastmission": "Poste actuel : Directeur Technique (CTO) — Sporting 241",
    "hero.avail": "Missions freelance, CDD ou CDI · Libreville, Gabon et à distance",
    "hero.float.org": "Sporting 241",
    "hero.float.role": "Directeur Technique (CTO)",
    "promise.short": "Réponse sous 24 h ouvrées, plus rapide sur WhatsApp.",
    "promise.long": "Réponse garantie sous 24 h ouvrées.",
    "photo.cta1": "Démarrer un projet",
    "tl.badge": "En poste",
    "tl0.title": "Directeur Technique (CTO)",
    "tl0.date": "Novembre 2026 – aujourd’hui",
    "tl0.desc": "Direction technique d’une entreprise gabonaise de développement par le sport : stratégie technologique, encadrement de l’équipe technique et conception des solutions numériques. Site officiel, solution digitale événementielle et projets annoncés publiquement (boutique Baob Sport, Connect Club).",
    "tl1.title": "Chef de Projets IT & Développeur Web Fullstack",
    "tl1.date": "Mai 2026 – Août 2026 · CDD 4 mois",
    "tl1.desc": "Pilotage de bout en bout d’une PWA pour un client majeur : spécifications, architecture React + Node.js + PostgreSQL, APIs REST et GraphQL, paiements locaux, déploiement Vercel/Railway. Sprints bihebdomadaires et missions Gabonova, AHPAM AssetView et Delta Manga Sécurité.",
    "tl2.title": "Consultant Digital & Responsable de projet",
    "tl2.date": "Septembre 2025 – aujourd’hui",
    "tl2.desc": "Conception digitale complète (web, mobile, PWA) pour PME et startups gabonaises, de la formalisation des besoins au support. Offre « site web prêt en 2 semaines », audits techniques, création de contenus et gestion des réseaux sociaux.",
    "tl3.title": "Développeur Fullstack & Chef de Projet Mobile",
    "tl3.date": "Mars 2025 – Novembre 2025 · CDD 9 mois",
    "tl3.desc": "Application iOS & Android en Flutter, de zéro à production, avec backend Node.js/Express et Firestore temps réel. Rédaction du cahier des charges, pilotage des sprints et animation des réseaux sociaux de LeBonWaz.",
    "tl4.title": "Développeur web (stage)",
    "tl4.date": "Avril 2024 – Juillet 2024 · 4 mois",
    "tl4.desc": "Développement et mise en ligne de sites web en agence, rédaction de contenus web, respect des délais et des consignes clients.",
    "tl5.title": "Commercial — centre d’appel",
    "tl5.date": "Septembre 2023 – Novembre 2023 · 3 mois",
    "tl5.desc": "Relation client et vente par téléphone : écoute, communication et orientation résultats.",
    "tl6.title": "Développeur WordPress (stage)",
    "tl6.date": "Mars 2023 – Mai 2023 · 3 mois",
    "tl6.desc": "Création de sites WordPress et rédaction web ; premier cycle de formation au développement full-stack.",
    "edu1.title": "Certificat d’aptitude professionnelle — Software Developer Bootcamp",
    "edu2.title": "Développeur FullStack & Développement web (HTML5, CSS)",
    "edu3.title": "Master 2 Computer Engineering — Diplôme d’Ingénieur d’État",
    "about.cert.tag": "CERTIFICATIONS & LANGUES",
    "about.langs": "Français natif · Anglais B1 (intermédiaire)",
    "cat.cto": "Direction technique · Sporting 241",
    "cat.health": "Santé · PWA",
    "badge.new": "Nouveau",
    "badge.wip": "En cours",
    "p20.name": "Sporting 241 — Site officiel",
    "p20.desc": "Site vitrine d'une entreprise gabonaise de développement par le sport : huit pôles, clubs, événements, inscriptions WhatsApp en un geste et promesse de réponse sous 24 h.",
    "p21.name": "Sporting 241 — Solution événementielle",
    "p21.desc": "Plateforme d'inscription aux événements sportifs de Libreville : choix de l'événement, paiement Airtel Money ou Moov Money, puis billet QR présenté à l'entrée.",
    "p24.name": "DMS Project Manager Pro — Pilotage de projet",
    "p24.desc": "Tableau de bord de pilotage du projet DMS : jalons, livrables, réseaux sociaux, tickets, réunions et reporting, avec alertes sur les retards.",
    "p25.name": "Asaph Music — École de musique",
    "p25.desc": "Site d'une école de musique chrétienne à A.C Rabat : cours de piano, guitare, batterie et chant, planning et inscription en ligne. Bilingue, mode clair et sombre.",
    "p26.name": "Quiz Culture Générale — Jeu web",
    "p26.desc": "Mini-jeu de quiz en JavaScript natif : 1 000 questions par langue, huit thèmes, trois niveaux avec minuteur et mode 2 joueurs, 100 % dans le navigateur.",
    "p27.name": "GitHub Pulse — Dashboard de données GitHub",
    "p27.desc": "Tableau de bord bilingue d'un compte GitHub : dépôts, indicateurs, langages et activité sur 12 mois, via un proxy Node.js qui garde le jeton côté serveur.",
    "cat.identity": "Identité de marque",
    "p28.name": "M.G.N CodeWave — Identité visuelle",
    "p28.desc": "Planche d'identité complète de mon studio : logo et ses déclinaisons, palette, typographies, éléments graphiques, applications et sous-marque CodeWave Academy.",
    "p29.name": "Events Sporting — Identité de marque",
    "p29.desc": "Planche de marque de la plateforme d'événements sportifs de Sporting 241 : logo, palette, typographies, maquettes et déclinaisons terrain.",
    "p30.name": "Cabinet dentaire Josué — Identité de marque",
    "p30.desc": "Proposition de logo « Moderne · Humaine · Confiance » pour un cabinet dentaire : déclinaisons, icônes d'application, palette, typographies et mises en situation.",
    "p31.name": "Sporting Connect — Plateforme de gestion sportive",
    "p31.desc": "Plateforme web pour clubs, associations, ligues et fédérations : membres et équipes, finances, archivage, réseau sportif et assistance juridique.",
    "p32.name": "Sporting Connect — Identité de marque",
    "p32.desc": "Planche de marque de Sporting Connect : logo et variantes, palette, typographie, valeurs, modules clés et signature « Gérer • Connecter • Développer ».",
    "cat.dms": "Mission client · Delta Manga Sécurité",
    "cat.showcase": "Site vitrine",
    "cat.game": "Jeu web",
    "p22.name": "Cabinet dentaire — PWA de gestion",
    "p22.desc": "Progressive Web App de gestion de cabinet dentaire, conçue en équipe avec Claude Code : je pilote le projet, du cadrage aux livrables.",
    "p23.name": "Carnet de Santé — Design web",
    "p23.desc": "Application web interactive de carnet de santé pour adultes : design des parcours, interfaces et gestion de projet web.",
    "cases.tag": "ÉTUDES DE CAS",
    "cases.title": "Le problème, la méthode,\nle résultat.",
    "cases.desc": "Trois missions racontées de bout en bout. Uniquement des faits vérifiables, aucun chiffre inventé.",
    "cases.read": "Lire l’étude de cas →",
    "cases.all": "Toutes les études de cas →",
    "case1.title": "Donner une vitrine et des outils à un projet sportif naissant",
    "case1.text": "Une jeune entreprise de développement par le sport devait recruter des familles et des équipes sans outils digitaux. Site mobile-first avec inscriptions WhatsApp, puis solution événementielle pour la Weekend Cup 2026.",
    "case2.title": "Sécuriser le lancement d’une plateforme immobilière",
    "case2.text": "Avant la mise en ligne, un plan de test de plus de 60 cas (inscription, recherche, paiements Mobile Money, sécurité), des rapports itératifs et une stratégie de lancement.",
    "case3.title": "Transformer un besoin flou en cahier des charges",
    "case3.text": "Benchmark argumenté de 5 solutions de gardiennage, puis cahier des charges « DMS 360° » exploitable par l’équipe technique, et site vitrine de l’entreprise.",
    "q1.q": "Êtes-vous disponible pour un nouveau projet ?",
    "q1.a": "Oui. En parallèle de mon poste de Directeur Technique chez Sporting 241, je prends des missions ciblées en freelance et via M.G.N CodeWave : sites, PWA, applications mobiles et gestion de projet. Je travaille depuis Libreville, sur place ou à distance.",
    "q2.q": "Combien de temps prend un projet ?",
    "q2.a": "Un site vitrine peut être prêt en deux semaines. Un MVP web ou mobile se situe généralement entre six et dix semaines selon le périmètre. Je ne donne de délai ferme qu'après le cadrage : avant, ce serait un chiffre inventé.",
    "q3.q": "Quelles technologies utilisez-vous ?",
    "q3.a": "React et Next.js pour le web, Flutter pour iOS et Android, Node.js et Express côté serveur, Firebase, PostgreSQL ou MongoDB selon le besoin. Je conçois pour les connexions variables (offline-first, pages légères) et j'intègre les paiements locaux comme le Mobile Money.",
    "q4.q": "Comment suivez-vous l'avancement ?",
    "q4.a": "Sprints de deux semaines avec démo, compte rendu écrit remis sans relance et suivi burn-down. Si un livrable dérive, vous le voyez au sprint suivant, pas à la livraison finale. Un certificat de travail et une lettre de recommandation sont disponibles sur demande.",
    "q5.q": "Sous combien de temps répondez-vous ?",
    "q5.a": "Sous 24 heures ouvrées à toute demande envoyée par le formulaire ou par e-mail, et généralement plus vite sur WhatsApp. Ma première réponse vous propose un créneau d'appel pour cadrer votre besoin.",
    "form.privacy": "Vos données servent uniquement à vous répondre.",
    "form.privacy.link": "Politique de confidentialité",
    "footer.privacy": "Confidentialité",
    "footer.legal": "Mentions légales",
    "footer.cgu": "CGU",
    "footer.cookies": "Gérer les cookies",
  },
  en: {
    "nav.about": "About",
    "nav.projects": "Projects",
    "nav.services": "Services",
    "hero.title1": "Software",
    "hero.title2": "Fullstack & Mobile Engineer",
    "hero.title3": "Founder of MGN CodeWave",
    "hero.subtitle": "Computer & Networks Engineer. I steer digital solutions from requirements analysis to production — web, mobile and PWA. A hybrid profile: I write the code, and I run the project.",
    "hero.cta2": "View my projects →",
    "hero.cta3": "Request my CV",
    "stats.exp": "Years in tech",
    "stats.projects": "Projects delivered",
    "stats.stack": "Domains mastered",
    "stats.agency": "Agency founded",
    "about.tag": "ABOUT",
    "about.title": "Engineer. Entrepreneur.\nDigital Builder.",
    "about.p1":
      "A State-certified Engineer in Computer Science & Networks from EMSI (Rabat), I built my career at the intersection of code and project management — a rare profile that lets me understand both technical and business challenges.",
    "about.p2":
      "From LEBONWAZ to Gabon Connect SARLU, I manage products end to end: requirements, UX wireframing, development, testing, deployment and performance monitoring. This mastery of the full cycle is my core added value.",
    "about.p3": "I work in direct client contact — requirements gathering, trade-offs, reporting. Progress reports and test reports are written, structured and delivered without chasing: that is what makes it possible to decide quickly when a deliverable drifts.",
    "about.p4":
      "Today, through M.G.N CodeWave, I offer complete digital solutions to companies and African startups ready to enter the digital era.",
    "val.speed": "Fast delivery",
    "val.speed.desc": "Biweekly agile sprints, MVPs and continuous iterations",
    "val.quality": "Impact-driven quality",
    "val.quality.desc": "Clean code, tested UX, quality measured on real usage",
    "val.comm": "Clear communication",
    "val.comm.desc": "Direct client relationship, tracked reporting and decisions",
    "val.africa": "Africa vision",
    "val.africa.desc": "Solutions tailored to emerging markets",
    "about.exp.tag": "EXPERIENCE",
    "about.edu.tag": "EDUCATION",
    "skills.tag": "TECHNICAL SKILLS",
    "skills.title": "Full stack.\nFrom mobile to cloud.",
    "skills.desc":
      "A versatile profile covering the entire development lifecycle — from database to user interface, from web to native mobile.",
    "sk.mobile": "Flutter Mobile",
    "sk.frontend": "Frontend Web",
    "sk.backend": "Backend & DB",
    "sk.tools": "Tools & DevOps",
    "sk.pm": "Project Management",
    "sk.lang": "Languages & Soft Skills",
    "proj.tag": "PROJECTS",
    "proj.title": "What I build.",
    "proj.desc": "Twenty-nine projects: technology leadership at Sporting 241, client missions in production, Flutter mobile apps, e-commerce and SaaS platforms, editorial sites and technical documentation.",
    "filter.all": "All",
    "filter.mobile": "Mobile",
    "filter.web": "Web & platforms",
    "filter.client": "Client mission",
    "filter.branding": "Design & branding",
    "cat.mobile": "Mobile App",
    "cat.web": "Web Platform",
    "cat.client": "Client mission · Gabon Connect",
    "cat.brand": "Studio & Branding",
    "cat.superapp": "Mobile Super-app",
    "cat.ecommerce": "E-commerce",
    "cat.saas": "SaaS platform",
    "cat.ecosystem": "Digital ecosystem",
    "cat.elearning": "E-learning",
    "cat.webapp": "Web App",
    "cat.editorial": "Editorial site",
    "cat.community": "Community site",
    "cat.integration": "Web integration",
    "cat.doc": "Technical documentation",
    "live.btn": "View live ↗",
    "p10.name": "Waz'UP — Flutter Super-app",
    "p10.desc": "Mobile super-app combining e-commerce, on-demand delivery and goods rental. A single Flutter codebase for iOS and Android.",
    "p11.name": "Le Bon Waz — E-commerce platform",
    "p11.desc": "Online sales with a dynamic catalogue, Stripe payment and a back-office for orders and stock management.",
    "p12.name": "LMS Platform — Leads management",
    "p12.desc": "React / Firebase Leads Management System: sales pipeline, automatic lead scoring and campaign automation.",
    "p13.name": "H2P Group — Digital ecosystem",
    "p13.desc": "Three phases for a coaching firm: visual identity, brochure site, then a booking funnel wired into the CRM.",
    "p14.name": "English Fun Club — Gamified e-learning",
    "p14.desc": "English learning platform for teenagers: progressive tracks, immediately corrected exercises, points and badges.",
    "p15.name": "Découvre qui tu es — Personality tests",
    "p15.desc": "Interactive questionnaires and an answer-weighting algorithm, returning a personality profile as charts.",
    "p16.name": "Lampe À Mes Pieds — Editorial site",
    "p16.desc": "Literary collection showcase with a download module and press area. Comfortable reading and WCAG 2.1 compliance.",
    "p17.name": "Grâce Déployée — Community site",
    "p17.desc": "Local church site: calendar, audio and video sermon library, volunteer area and prayer requests.",
    "p18.name": "Booki — Accommodation booking",
    "p18.desc": "Prototype tourist booking interface. Pure integration, no framework: HTML semantics and Flexbox mastery.",
    "p19.name": "Airtel Money API — Documentation",
    "p19.desc": "Integration documentation for the mobile payment API: OAuth2 authentication, endpoints, webhooks and error codes.",
    "p1.name": "Flutter Mobile App — LEBONWAZ",
    "p1.desc":
      "Cross-platform iOS & Android app built end-to-end. Firebase Firestore architecture, authentication, Provider state management.",
    "p2.name": "Drupal Web Platform — Digital Agency",
    "p2.desc":
      "Development and maintenance of enterprise web platforms under Drupal. New features, SEO optimisation and client management.",
    "p5.name": "M.G.N CodeWave — Digital studio",
    "p5.desc": "Brand identity, design system and product delivery for SMEs and institutions. I designed its full identity and the platform that carries the offer.",
    "p7.name": "Gabonova — Real estate platform",
    "p7.desc":
      "Real estate matching platform. Documented functional testing campaigns, iterative issue reports, video support for demos and installation, plus a go-to-market strategy proposal.",
    "p8.name": "AHPAM AssetView — Bilingual rental management",
    "p8.desc":
      "Bilingual FR/EN rental management app. Writing the test plan and test cases, running functional acceptance reviews and formalising client feedback to feed product iterations.",
    "p9.name": "Delta Manga Sécurité — Showcase site & delivery",
    "p9.desc":
      "Contribution to DMS's showcase website, monthly progress reporting, comparative analysis of 5 guard-management solutions and writing the requirements spec for the DMS 360° project.",
    "serv.tag": "SERVICES — MGN CODEWAVE",
    "serv.title": "Complete digital\nsolutions.",
    "serv.desc":
      "Through M.G.N CodeWave, I support companies and startups in their digital transformation.",
    "s1.name": "Flutter Mobile Development",
    "s1.desc":
      "Performant iOS & Android apps built with Flutter. From idea to App Store.",
    "s1.f1": "Scalable architecture (Provider/Clean)",
    "s1.f2": "Full Firebase integration",
    "s1.f3": "Performance optimisation",
    "s1.f4": "App Store / Play Store deployment",
    "s2.name": "React / Next.js Web Apps",
    "s2.desc":
      "Modern, fast and accessible web interfaces. Dashboards, landing pages and SaaS platforms.",
    "s2.f1": "React.js / Next.js / Tailwind",
    "s2.f2": "Mobile-first responsive",
    "s2.f3": "REST API integration",
    "s2.f4": "SEO & Core Web Vitals optimisation",
    "s3.name": "Node.js Backend & API",
    "s3.desc":
      "Robust backend architectures, documented RESTful APIs, SQL and NoSQL databases.",
    "s3.f1": "Node.js / Express.js",
    "s3.f2": "MongoDB & MySQL",
    "s3.f3": "Firebase Firestore",
    "s3.f4": "JWT / Firebase Auth authentication",
    "s4.name": "CMS Websites (Drupal / WordPress)",
    "s4.desc":
      "Corporate, e-commerce and blog sites. SEO and performance optimised.",
    "s4.f1": "Enterprise Drupal",
    "s4.f2": "Custom WordPress",
    "s4.f3": "Advanced technical SEO",
    "s4.f4": "Maintenance and evolution",
    "s5.name": "IT Project Management Consulting",
    "s5.desc":
      "Project scoping, functional specs, tech team coordination and delivery tracking.",
    "s5.f1": "Requirements & specs",
    "s5.f2": "Agile / Scrum management",
    "s5.f3": "Dev team coordination",
    "s5.f4": "Reporting and client relations",
    "s6.name": "UI/UX & Digital Branding",
    "s6.desc":
      "Visual identity, wireframes, interactive prototypes and cohesive design systems.",
    "s6.f1": "Wireframes & mockups",
    "s6.f2": "Design system",
    "s6.f3": "Brand identity",
    "s6.f4": "UX optimisation",
    "testi.tag": "RECOMMENDATION",
    "testi.title": "What a client\nsays about me.",
    "testi.quote":
      "Reporting rigour, the ability to turn a still-vague client need into an actionable specification, and a constant spirit of initiative.",
    "testi.source":
      "Excerpt from a recommendation letter — management, Gabon Connect SARLU",
    "method.tag": "METHOD",
    "method.title": "How I work.",
    "method.desc": "Four stages, in this order. Each ends with a written deliverable you can read, challenge and approve before we move on.",
    "m1.name": "Framing",
    "m1.desc": "We start from the problem, not the solution. Interviews, review of what exists, scope trade-offs.",
    "m1.out": "Deliverable: specification and costed scope",
    "m2.name": "Design system",
    "m2.desc": "Wireframes, then reusable components. The interface is decided before it is coded, which avoids building it three times.",
    "m2.out": "Deliverable: mockups and component library",
    "m3.name": "Agile delivery",
    "m3.desc": "Two-week sprints, a demo at the end of each one, burn-down tracking. You watch the product move, not a percentage.",
    "m3.out": "Deliverable: a testable increment every two weeks",
    "m4.name": "Acceptance & support",
    "m4.desc": "Written test plan, acceptance run with you, production release, then support on further changes.",
    "m4.out": "Deliverable: acceptance report and operations documentation",
    "faq.tag": "FREQUENTLY ASKED",
    "faq.title": "What people ask me\nbefore signing.",
    "cont.tag": "CONTACT",
    "cont.title": "Let's talk about your\nnext project.",
    "cont.desc":
      "Have a web, mobile project or an IT project management mission? I'm available for collaborations in Africa and internationally.",
    "cont.portfolio": "Current portfolio",
    "cont.loc": "Location",
    "cont.phone": "Phone",
    "form.name": "Full name",
    "form.email": "Email",
    "form.subject": "Subject",
    "form.msg": "Message",
    "form.send": "Open my mail client",
    "form.hint": "The message is drafted in your own mail app — nothing is sent without you.",
    "form.status": "Your mail client should open with the message prefilled. If it does not, write directly to mbouandagnanga18@gmail.com or use WhatsApp.",
    "form.wa": "Send via WhatsApp instead ↗",
    "form.opt1": "Flutter Mobile Project",
    "form.opt2": "React/Next.js Web App",
    "form.opt3": "IT Project Management",
    "form.opt4": "Node.js Backend",
    "form.opt5": "Other request",
    "footer.rights": "All rights reserved",
    "photo.tag": "WHO I AM",
    "photo.tile": "Projects delivered",
    "photo.title": "State Engineer.\nProduct Builder.",
    "photo.desc":
      "Born in Gabon, trained in Morocco, I'm a software engineer passionate about creating digital solutions with real impact. My approach combines technical rigour, product vision and leadership.",
    "photo.cta2": "View my projects →",
    "nav.agency": "My Agency",
    "agency.tag": "MY AGENCY",
    "agency.title": "M.G.N CodeWave.\nThe studio behind the projects.",
    "agency.desc": "When a project outgrows what one person can carry, it goes through my studio. Same method, same standards, wider delivery capacity.",
    "agency.pitch": "A digital studio that designs and operates complete web and mobile ecosystems: design system, bespoke MVP and product acceleration for SMEs and institutions.",
    "agency.cta1": "Visit the studio ↗",
    "agency.cta2": "Start a project",
    "ag1.name": "E-commerce platforms",
    "ag1.desc": "Catalogue, cart, payment and a back-office for orders and stock management.",
    "ag1.price": "from 300,000 FCFA",
    "ag2.name": "Flutter mobile apps",
    "ag2.desc": "iOS and Android from a single codebase, from framing to store submission.",
    "ag2.price": "on quotation",
    "ag3.name": "Brochure sites, blogs and portfolios",
    "ag3.desc": "A polished online presence, search-optimised and maintainable by your own team.",
    "ag3.price": "from 80,000 FCFA",
    "ag4.name": "Consulting and support",
    "ag4.desc": "Technical audit, architecture choices, prioritised and costed modernisation plan.",
    "ag4.price": "on quotation",
    "wa.fab": "Let's talk on WhatsApp",
    "nav.method": "Method",
    "nav.faq": "FAQ",
    "a11y.skip": "Skip to main content",
    "detail.btn": "View details →",
    "nav.cases": "Case studies",
    "nav.start": "Start a project",
    "hero.label": "CTO · Sporting 241 — open to missions",
    "hero.cta1": "Start a project",
    "hero.lastmission": "Current role: Chief Technology Officer — Sporting 241",
    "hero.avail": "Freelance, fixed-term or permanent · Libreville, Gabon and remote",
    "hero.float.org": "Sporting 241",
    "hero.float.role": "Chief Technology Officer",
    "promise.short": "Reply within 24 business hours, faster on WhatsApp.",
    "promise.long": "Guaranteed reply within 24 business hours.",
    "photo.cta1": "Start a project",
    "tl.badge": "Current",
    "tl0.title": "Chief Technology Officer (CTO)",
    "tl0.date": "November 2026 – present",
    "tl0.desc": "Head of technology at a Gabonese sports-for-development company: technology strategy, technical team leadership and design of its digital products. Official website, event management solution and publicly announced projects (Baob Sport shop, Connect Club).",
    "tl1.title": "IT Project Manager & Fullstack Web Developer",
    "tl1.date": "May 2026 – August 2026 · 4-month contract",
    "tl1.desc": "End-to-end delivery of a PWA for a major client: specifications, React + Node.js + PostgreSQL architecture, REST and GraphQL APIs, local payments, Vercel/Railway deployment. Two-week sprints and client missions for Gabonova, AHPAM AssetView and Delta Manga Sécurité.",
    "tl2.title": "Digital Consultant & Project Lead",
    "tl2.date": "September 2025 – present",
    "tl2.desc": "End-to-end digital design (web, mobile, PWA) for Gabonese SMEs and startups, from requirements to support. “Website ready in 2 weeks” offer, technical audits, content creation and social media management.",
    "tl3.title": "Fullstack Developer & Mobile Project Manager",
    "tl3.date": "March 2025 – November 2025 · 9-month contract",
    "tl3.desc": "iOS & Android Flutter app from scratch to production, with a Node.js/Express backend and real-time Firestore. Wrote the specifications, ran the sprints and managed LeBonWaz’s social media.",
    "tl4.title": "Web Developer (internship)",
    "tl4.date": "April 2024 – July 2024 · 4 months",
    "tl4.desc": "Built and shipped websites in an agency setting, wrote web content, met client deadlines and briefs.",
    "tl5.title": "Sales Agent — call centre",
    "tl5.date": "September 2023 – November 2023 · 3 months",
    "tl5.desc": "Customer relations and phone sales: listening, communication and results orientation.",
    "tl6.title": "WordPress Developer (internship)",
    "tl6.date": "March 2023 – May 2023 · 3 months",
    "tl6.desc": "Built WordPress sites and wrote web content; first full-stack development training cycle.",
    "edu1.title": "Professional certificate — Software Developer Bootcamp",
    "edu2.title": "FullStack Developer & Web Development (HTML5, CSS)",
    "edu3.title": "Master’s in Computer Engineering — State Engineering Degree",
    "about.cert.tag": "CERTIFICATIONS & LANGUAGES",
    "about.langs": "French (native) · English B1 (intermediate)",
    "cat.cto": "Technology leadership · Sporting 241",
    "cat.health": "Health · PWA",
    "badge.new": "New",
    "badge.wip": "In progress",
    "p20.name": "Sporting 241 — Official website",
    "p20.desc": "Website of a Gabonese sports-for-development company: eight divisions, clubs, events, one-tap WhatsApp sign-up and a 24-hour reply promise.",
    "p21.name": "Sporting 241 — Event management solution",
    "p21.desc": "Sign-up platform for sports events in Libreville: pick an event, pay with Airtel Money or Moov Money, then show a QR ticket at the entrance.",
    "p24.name": "DMS Project Manager Pro — Project control",
    "p24.desc": "Control dashboard for the DMS project: milestones, deliverables, social media, tickets, meetings and reporting, with alerts on delays.",
    "p25.name": "Asaph Music — Music school",
    "p25.desc": "Website for a Christian music school at A.C Rabat: piano, guitar, drums and singing lessons, schedule and online sign-up. Bilingual, light and dark mode.",
    "p26.name": "General Knowledge Quiz — Web game",
    "p26.desc": "Quiz mini-game in plain JavaScript: 1,000 questions per language, eight themes, three timed levels and a 2-player mode, 100% in the browser.",
    "p27.name": "GitHub Pulse — GitHub data dashboard",
    "p27.desc": "Bilingual dashboard for a GitHub account: repositories, KPIs, languages and 12-month activity, through a Node.js proxy that keeps the token server-side.",
    "cat.identity": "Brand identity",
    "p28.name": "M.G.N CodeWave — Visual identity",
    "p28.desc": "Full identity board for my studio: logo and its variants, palette, typefaces, graphic elements, applications and the CodeWave Academy sub-brand.",
    "p29.name": "Events Sporting — Brand identity",
    "p29.desc": "Brand board for Sporting 241's sports event platform: logo, palette, typefaces, mock-ups and on-site applications.",
    "p30.name": "Josué Dental Practice — Brand identity",
    "p30.desc": "“Modern · Human · Trust” logo proposal for a dental practice: variants, app icons, palette, typefaces and real-world mock-ups.",
    "p31.name": "Sporting Connect — Sports management platform",
    "p31.desc": "Web platform for clubs, associations, leagues and federations: members and teams, finances, records, sports network and legal support.",
    "p32.name": "Sporting Connect — Brand identity",
    "p32.desc": "Sporting Connect brand board: logo and variants, palette, typeface, values, key modules and the “Gérer • Connecter • Développer” tagline.",
    "cat.dms": "Client mission · Delta Manga Sécurité",
    "cat.showcase": "Showcase site",
    "cat.game": "Web game",
    "p22.name": "Dental practice — Management PWA",
    "p22.desc": "Progressive Web App to run a dental practice, built as a team with Claude Code: I lead the project from scoping to delivery.",
    "p23.name": "Health Record — Web design",
    "p23.desc": "Interactive web health record for adults: user journeys, interface design and web project management.",
    "cases.tag": "CASE STUDIES",
    "cases.title": "The problem, the method,\nthe result.",
    "cases.desc": "Three missions told end to end. Verifiable facts only, no made-up numbers.",
    "cases.read": "Read the case study →",
    "cases.all": "All case studies →",
    "case1.title": "Giving a young sports venture a storefront and tools",
    "case1.text": "A young sports-for-development company had to recruit families and teams with no digital tools. A mobile-first site with WhatsApp sign-up, then an event solution for the Weekend Cup 2026.",
    "case2.title": "De-risking a real estate platform launch",
    "case2.text": "Before go-live: a 60+ case test plan (sign-up, search, Mobile Money payments, security), iterative reports and a launch strategy.",
    "case3.title": "Turning a vague need into a usable specification",
    "case3.text": "A reasoned benchmark of 5 security-guard solutions, then the “DMS 360°” specification the tech team could build from, plus the company website.",
    "q1.q": "Are you available for a new project?",
    "q1.a": "Yes. Alongside my CTO role at Sporting 241, I take on focused freelance missions and projects through M.G.N CodeWave: websites, PWAs, mobile apps and project management. I work from Libreville, on site or remotely.",
    "q2.q": "How long does a project take?",
    "q2.a": "A brochure site can be ready in two weeks. A web or mobile MVP usually takes six to ten weeks depending on scope. I only commit to a firm deadline after scoping: before that, it would be a made-up number.",
    "q3.q": "Which technologies do you use?",
    "q3.a": "React and Next.js on the web, Flutter for iOS and Android, Node.js and Express on the server, Firebase, PostgreSQL or MongoDB as needed. I design for patchy connections (offline-first, lightweight pages) and integrate local payments such as Mobile Money.",
    "q4.q": "How do you track progress?",
    "q4.a": "Two-week sprints with a demo, a written report delivered without chasing, and burn-down tracking. If a deliverable drifts, you see it at the next sprint, not at final delivery. A work certificate and a recommendation letter are available on request.",
    "q5.q": "How fast do you reply?",
    "q5.a": "Within 24 business hours for any request sent through the form or by email, usually faster on WhatsApp. My first reply offers you a call slot to scope your needs.",
    "form.privacy": "Your data is only used to reply to you.",
    "form.privacy.link": "Privacy policy",
    "footer.privacy": "Privacy",
    "footer.legal": "Legal notice",
    "footer.cgu": "Terms of use",
    "footer.cookies": "Manage cookies",
  },
};

// Coordonnees utilisees par le formulaire et les CTA. Centralisees ici pour
// qu'un changement de numero ne se fasse pas a six endroits differents.
const CONTACT_EMAIL = "mbouandagnanga18@gmail.com";
const CONTACT_WHATSAPP = "24174676741";

const PREFS_KEY = "portfolio-richard:prefs";

/**
 * Lit les preferences persistees. localStorage leve en navigation privee ou
 * quand les donnees de site sont bloquees : on retombe alors silencieusement
 * sur les valeurs par defaut plutot que de casser tout le script.
 */
function readPrefs() {
  try {
    return JSON.parse(localStorage.getItem(PREFS_KEY) || "{}");
  } catch {
    return {};
  }
}

function writePrefs(patch) {
  try {
    localStorage.setItem(
      PREFS_KEY,
      JSON.stringify({ ...readPrefs(), ...patch }),
    );
  } catch {
    // Stockage indisponible : la preference vaut pour la session, sans plus.
  }
}

const savedPrefs = readPrefs();

// Ordre de priorite : choix explicite deja fait > preference systeme > defaut.
let currentLang =
  savedPrefs.lang === "en" || savedPrefs.lang === "fr"
    ? savedPrefs.lang
    : (navigator.language || "fr").toLowerCase().startsWith("en")
      ? "en"
      : "fr";

let currentTheme =
  savedPrefs.theme === "light" || savedPrefs.theme === "dark"
    ? savedPrefs.theme
    : window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";

/** Resout une cle de traduction dans la langue courante. */
function t(key) {
  return i18n[currentLang][key] || key;
}

/**
 * Ecrit une traduction dans un element en restituant les sauts de ligne ("\n")
 * sous forme de <br>, sans passer par innerHTML.
 * @param {Element} el
 * @param {string} value
 */
function setLocalizedText(el, value) {
  if (!value.includes("\n")) {
    el.textContent = value;
    return;
  }
  el.textContent = "";
  value.split("\n").forEach((line, index) => {
    if (index > 0) el.appendChild(document.createElement("br"));
    el.appendChild(document.createTextNode(line));
  });
}

function applyLang(lang) {
  currentLang = lang;
  document.documentElement.setAttribute("data-lang", lang);
  // lang= pilote la synthese vocale, la cesure et la langue annoncee aux
  // lecteurs d'ecran : il doit suivre le contenu reellement affiche.
  document.documentElement.setAttribute("lang", lang);
  writePrefs({ lang });
  document.getElementById("langToggle").textContent =
    lang === "fr" ? "EN" : "FR";
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const value = i18n[lang][key];
    if (value === undefined) return;
    setLocalizedText(el, value);
  });
  // Certains libelles ne sont pas du texte visible mais un nom accessible :
  // ils doivent suivre la langue eux aussi.
  document.querySelectorAll("[data-i18n-label]").forEach((el) => {
    const value = i18n[lang][el.getAttribute("data-i18n-label")];
    if (value !== undefined) el.setAttribute("aria-label", value);
  });
}

function applyTheme(theme) {
  currentTheme = theme;
  const root = document.documentElement;
  // Coupe les transitions pendant le basculement puis les rétablit à la frame
  // suivante : le thème change d'un coup au lieu de fondre pendant 300 ms.
  root.classList.add("theme-switching");
  root.setAttribute("data-theme", theme);
  writePrefs({ theme });
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute("content", theme === "dark" ? "#101114" : "#fcfcfa");
  }
  requestAnimationFrame(() => {
    requestAnimationFrame(() => root.classList.remove("theme-switching"));
  });
  // Les icones soleil/lune sont dans le sprite : le CSS affiche la bonne
  // selon data-theme. Ecrire ici en textContent les effacerait.
  const toggle = document.getElementById("themeToggle");
  toggle.setAttribute(
    "aria-label",
    theme === "dark" ? "Activer le thème clair" : "Activer le thème sombre",
  );
}

document.getElementById("langToggle").addEventListener("click", () => {
  applyLang(currentLang === "fr" ? "en" : "fr");
});
document.getElementById("themeToggle").addEventListener("click", () => {
  applyTheme(currentTheme === "dark" ? "light" : "dark");
});

// PROJECT FILTERS
// Compteurs derives des cartes : ils restent justes a chaque ajout de projet.
(function updateProjectCounts() {
  const cards = [...document.querySelectorAll(".project-card")];
  document.querySelectorAll("[data-project-count]").forEach((el) => {
    el.textContent = String(cards.length);
  });
  document.querySelectorAll(".filter-tab").forEach((tab) => {
    const f = tab.getAttribute("data-filter");
    const n = f === "all" ? cards.length : cards.filter((c) => c.getAttribute("data-cat") === f).length;
    const out = tab.querySelector(".filter-count");
    if (out) out.textContent = String(n);
  });
})();

document.getElementById("filterTabs").addEventListener("click", (e) => {
  const tab = e.target.closest(".filter-tab");
  if (!tab) return;
  document
    .querySelectorAll(".filter-tab")
    .forEach((t) => t.classList.remove("active"));
  tab.classList.add("active");
  const filter = tab.getAttribute("data-filter");
  document.querySelectorAll(".project-card").forEach((card) => {
    if (filter === "all" || card.getAttribute("data-cat") === filter) {
      card.classList.remove("hidden");
    } else {
      card.classList.add("hidden");
    }
  });
});

// SCROLL REVEAL
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.1 },
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

/**
 * Filet de securite des revelations.
 *
 * Une animation decorative ne doit jamais pouvoir masquer du contenu de
 * facon definitive. Ce cas s'est produit : un clip-path pose sur un element
 * observe le reduisait a une aire nulle, IntersectionObserver rapportait
 * intersectionRatio 0 en plein ecran, .visible n'arrivait jamais et le clip
 * n'etait jamais leve. Le portrait de la galerie est reste invisible.
 *
 * La cause est corrigee (le balayage porte sur l'image, pas sur le cadre),
 * mais le controle reste : il s'appuie sur la geometrie, que ni un clip ni
 * une opacite n'influencent.
 */
function filetDeSecuriteRevelations() {
  const revele = () => {
    document.querySelectorAll(".reveal:not(.visible)").forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.width > 0 && r.top < window.innerHeight && r.bottom > 0) {
        el.classList.add("visible");
      }
    });
  };
  let attente = 0;
  const differe = () => {
    clearTimeout(attente);
    attente = setTimeout(revele, 200);
  };
  window.addEventListener("load", differe, { once: true });
  window.addEventListener("scroll", differe, { passive: true });
}
filetDeSecuriteRevelations();

// SCROLL TO TOP
window.addEventListener("scroll", () => {
  const btn = document.getElementById("scrollTop");
  btn.classList.toggle("visible", window.scrollY > 500);
});

// MOBILE MENU
function toggleMenu() {
  const open = document.getElementById("mobileMenu").classList.toggle("open");
  const burger = document.getElementById("hamburger");
  if (burger) burger.setAttribute("aria-expanded", String(open));
}

// FORM
/**
 * Soumission du formulaire de contact.
 *
 * Il n'y a pas de backend d'envoi : la version precedente affichait
 * "Message envoye" sans rien envoyer, ce qui faisait perdre le message et
 * laissait croire au visiteur qu'il avait ete recu. On compose donc un
 * mailto pre-rempli et on ouvre le client mail de l'utilisateur, puis on
 * affiche un repli explicite (email direct + WhatsApp) car certains
 * navigateurs bloquent silencieusement l'ouverture d'un mailto.
 */
// Anti-spam du formulaire (cote navigateur : le formulaire ouvre la
// messagerie du visiteur, aucun serveur ne recoit la requete).
const FORM_OPENED_AT = Date.now();
const FORM_MIN_MS = 3000;
const FORM_MAX_PER_HOUR = 3;
const FORM_LOG_KEY = "portfolio-richard:form-sends";

function recentSends() {
  try {
    const log = JSON.parse(localStorage.getItem(FORM_LOG_KEY) || "[]");
    const dayAgo = Date.now() - 24 * 3600e3;
    return Array.isArray(log) ? log.filter((t) => typeof t === "number" && t > dayAgo) : [];
  } catch {
    return [];
  }
}

function formSpamReason(data) {
  if (String(data.get("website") || "") !== "") return "bot";
  if (Date.now() - FORM_OPENED_AT < FORM_MIN_MS) return "fast";
  const hourAgo = Date.now() - 3600e3;
  if (recentSends().filter((t) => t > hourAgo).length >= FORM_MAX_PER_HOUR) return "limit";
  return null;
}

function handleForm(e) {
  e.preventDefault();
  const form = e.target;
  const data = new FormData(form);
  const reason = formSpamReason(data);
  const err = document.getElementById("formError");
  if (reason) {
    // Un robot qui remplit le champ piege ne recoit aucun indice.
    if (reason !== "bot" && err) {
      err.textContent =
        reason === "fast"
          ? currentLang === "fr"
            ? "Merci de prendre quelques secondes pour relire votre message, puis renvoyez-le."
            : "Please take a few seconds to review your message, then send it again."
          : currentLang === "fr"
            ? "Vous avez déjà envoyé plusieurs messages cette heure-ci. Écrivez-moi plutôt sur WhatsApp."
            : "You have already sent several messages this hour. Please reach me on WhatsApp instead.";
      err.hidden = false;
    }
    return;
  }
  if (err) err.hidden = true;
  try {
    localStorage.setItem(FORM_LOG_KEY, JSON.stringify([...recentSends(), Date.now()]));
  } catch {
    /* stockage indisponible : la limite ne s'applique pas, le piege et le delai restent */
  }
  const name = String(data.get("name") || "").trim();
  const email = String(data.get("email") || "").trim();
  const subject = String(data.get("subject") || "").trim();
  const message = String(data.get("message") || "").trim();

  const mailSubject =
    currentLang === "fr"
      ? `Demande projet — ${subject}`
      : `Project enquiry — ${subject}`;
  const mailBody =
    currentLang === "fr"
      ? `Nom : ${name}\nEmail : ${email}\nSujet : ${subject}\n\n${message}`
      : `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`;

  window.location.href =
    `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(mailSubject)}` +
    `&body=${encodeURIComponent(mailBody)}`;

  // Page de remerciement : on y bascule juste apres l'ouverture du client
  // mail, pour confirmer la demande et rappeler le delai de reponse.
  setTimeout(() => {
    window.location.href = "merci";
  }, 900);

  const status = document.getElementById("formStatus");
  if (status) {
    setLocalizedText(status, t("form.status"));
    status.hidden = false;
  }

  const wa = document.getElementById("formWhatsapp");
  if (wa) {
    const waText =
      currentLang === "fr"
        ? `Bonjour Richard, je suis ${name}. Sujet : ${subject}.\n\n${message}`
        : `Hello Richard, I am ${name}. Subject: ${subject}.\n\n${message}`;
    wa.href = `https://wa.me/${CONTACT_WHATSAPP}?text=${encodeURIComponent(waText)}`;
  }
}

// SMOOTH NAV CLOSE ON LINK
document.querySelectorAll(".nav-links a").forEach((a) => {
  a.addEventListener("click", () =>
    document.getElementById("mobileMenu").classList.remove("open"),
  );
});

// PROJECT DETAIL MODAL DATA
const projectData = {
  p20: {
    icon: "globe",
    cat: {
      fr: "Direction technique · Sporting 241",
      en: "Technology leadership · Sporting 241"
    },
    title: {
      fr: "Sporting 241 — Site officiel",
      en: "Sporting 241 — Official website"
    },
    desc: {
      fr: "Sporting 241 est une entreprise gabonaise de développement par le sport : clubs (Big Man TKD), événements (Weekend Cup 2026), boutique en ligne Baob Sport et d'autres pôles en préparation. En tant que Directeur Technique, j'ai conçu et livré le site officiel : un parcours mobile-first qui transforme la visite en inscription ou en prise de contact.",
      en: "Sporting 241 is a Gabonese sports-for-development company: clubs (Big Man TKD), events (Weekend Cup 2026), the Baob Sport online shop and more divisions on the way. As CTO, I designed and shipped the official website: a mobile-first journey that turns a visit into a sign-up or a contact."
    },
    tags: [
      "Next.js",
      "React",
      "Mobile-first",
      "SEO",
      "Open Graph",
      "WhatsApp"
    ],
    highlights: {
      fr: [
        "Présentation des huit pôles, des clubs et des événements",
        "Inscriptions et contact en un geste via WhatsApp",
        "Promesse de réponse sous 24 h ouvrées affichée dès le hero",
        "Pages dédiées : pôles, clubs, événements, équipe, réalisations",
        "Mentions légales et politique de confidentialité"
      ],
      en: [
        "Presents the eight divisions, clubs and events",
        "One-tap sign-up and contact through WhatsApp",
        "24-hour reply promise shown right in the hero",
        "Dedicated pages: divisions, clubs, events, team, achievements",
        "Legal notice and privacy policy"
      ]
    },
    image: "assets/images/projects/sporting241.webp",
    imageAlt: "Le site Sporting 241 sur ordinateur et sur mobile",
    link: "https://sporting241.vercel.app/"
  },
  p21: {
    icon: "chart",
    cat: {
      fr: "Direction technique · Sporting 241",
      en: "Technology leadership · Sporting 241"
    },
    title: {
      fr: "Sporting 241 — Solution événementielle",
      en: "Sporting 241 — Event management solution"
    },
    desc: {
      fr: "Events Sporting, la plateforme des événements sportifs de Sporting 241 à Libreville. Le participant choisit son événement et sa catégorie, paie depuis son téléphone en Airtel Money ou Moov Money et reçoit un billet QR à présenter à l'entrée. Elle a d'abord servi à la Weekend Cup 2026, un tournoi de football amateur sur trois week-ends avec 30 équipes en deux catégories (U7 à U15 et U16 à U23).",
      en: "Events Sporting, Sporting 241's sports events platform in Libreville. Participants pick an event and a category, pay from their phone with Airtel Money or Moov Money and receive a QR ticket to show at the entrance. It was first used for the Weekend Cup 2026, an amateur football tournament over three weekends with 30 teams in two age groups (U7–U15 and U16–U23)."
    },
    tags: [
      "Application web",
      "Mobile Money",
      "Billet QR",
      "Inscriptions"
    ],
    highlights: {
      fr: [
        "Inscription en trois étapes depuis le téléphone",
        "Paiement Mobile Money : Airtel Money et Moov Money",
        "Billet QR validé à l'entrée, accueil même sans réseau",
        "Événements à l'affiche avec catégories et places restantes",
        "Études de cas des événements organisés, dont la Weekend Cup 2026"
      ],
      en: [
        "Three-step sign-up from the phone",
        "Mobile Money payment: Airtel Money and Moov Money",
        "QR ticket checked at the entrance, even without network",
        "Upcoming events with categories and remaining spots",
        "Case studies of the events run, including the Weekend Cup 2026"
      ]
    },
    image: "assets/images/projects/events-sporting.webp",
    imageAlt: "Page d'accueil d'Events Sporting, avec un billet QR validé sur mobile",
    link: "https://events-sporting.vercel.app/"
  },
  p24: {
    icon: "chart",
    cat: { fr: "Mission client · Delta Manga Sécurité", en: "Client mission · Delta Manga Sécurité" },
    title: { fr: "DMS Project Manager Pro — Pilotage de projet", en: "DMS Project Manager Pro — Project control" },
    desc: {
      fr: "Outil de pilotage du projet Delta Manga Sécurité : tableau de bord d'avancement, jalons et livrables, suivi des réseaux sociaux, tickets, réunions et reporting hebdomadaire et mensuel. Les données restent dans le navigateur et s'exportent ou s'importent en un clic.",
      en: "Control tool for the Delta Manga Sécurité project: progress dashboard, milestones and deliverables, social media tracking, tickets, meetings and weekly and monthly reporting. Data stays in the browser and can be exported or imported in one click.",
    },
    tags: ["Dashboard", "Gestion de projet", "Reporting", "HTML / CSS / JS"],
    highlights: {
      fr: [
        "Tableau de bord : avancement global, score de santé, jalons et jours restants",
        "Indicateurs de santé par axe : marketing, site web, informatique, reporting",
        "Alertes sur les jalons en retard et les tickets prioritaires",
        "Suivi des réseaux sociaux, des réunions et des documents",
        "Sauvegarde locale avec export et import des données",
      ],
      en: [
        "Dashboard: overall progress, health score, milestones and days remaining",
        "Health indicators per area: marketing, website, IT, reporting",
        "Alerts on late milestones and priority tickets",
        "Tracking of social media, meetings and documents",
        "Local saving with data export and import",
      ],
    },
    image: "assets/images/projects/crm-gestion-pro.webp",
    imageAlt: "Tableau de bord de DMS Project Manager Pro : avancement, jalons, alertes et graphiques",
    link: "https://crm-gestion-pro.vercel.app/",
    repo: "https://github.com/NGOUBADJAMBO-Richard/CRM-Gestion-Pro",
  },
  p25: {
    icon: "sparkle",
    cat: { fr: "Site vitrine", en: "Showcase site" },
    title: { fr: "Asaph Music — École de musique", en: "Asaph Music — Music school" },
    desc: {
      fr: "Site d'Asaph Music, école de musique chrétienne à A.C Rabat : cours en présentiel de piano, guitare, batterie et chant chaque dimanche. Le site présente les formations, le planning et l'évaluation, et renvoie vers l'inscription en ligne. Site statique et léger, bilingue FR/EN, avec mode clair et sombre.",
      en: "Website for Asaph Music, a Christian music school at A.C Rabat: in-person piano, guitar, drums and singing lessons every Sunday. It presents the courses, schedule and assessment, and links to online sign-up. A light static site, bilingual FR/EN, with light and dark mode.",
    },
    tags: ["HTML / CSS / JS", "Bilingue FR/EN", "Responsive", "Google Forms"],
    highlights: {
      fr: [
        "Design responsive, du mobile au grand écran",
        "Version bilingue français / anglais",
        "Mode clair et sombre au choix du visiteur",
        "Sections formations, planning, évaluation, inscription et contact",
        "Inscriptions via Google Forms, sans serveur à maintenir",
      ],
      en: [
        "Responsive design, from mobile to large screens",
        "Bilingual French / English version",
        "Light and dark mode chosen by the visitor",
        "Courses, schedule, assessment, sign-up and contact sections",
        "Sign-up through Google Forms, no server to maintain",
      ],
    },
    image: "assets/images/projects/asaph-music.webp",
    imageAlt: "Page d'accueil d'Asaph Music : cours d'instruments en présentiel",
    link: "https://asaph-music.vercel.app/",
    repo: "https://github.com/NGOUBADJAMBO-Richard/Asaph-Music",
  },
  p26: {
    icon: "sparkle",
    cat: { fr: "Jeu web", en: "Web game" },
    title: { fr: "Quiz Culture Générale — Jeu web", en: "General Knowledge Quiz — Web game" },
    desc: {
      fr: "Mini-jeu de quiz de culture générale en HTML, CSS et JavaScript natif, sans framework. Il embarque 1 000 questions par langue, mélangées à chaque partie, et fonctionne entièrement dans le navigateur, sans API distante.",
      en: "General knowledge quiz mini-game in plain HTML, CSS and JavaScript, with no framework. It ships 1,000 questions per language, shuffled every game, and runs entirely in the browser with no remote API.",
    },
    tags: ["JavaScript", "ES Modules", "Bilingue FR/EN", "Sans serveur"],
    highlights: {
      fr: [
        "Quiz bilingue français / anglais, thème clair ou sombre mémorisé",
        "Mode 1 joueur et mode 2 joueurs en local, tour par tour",
        "Trois niveaux de difficulté avec minuteur adapté",
        "Huit thèmes : géographie, histoire, sciences, arts, sports, Bible, technologie, citoyenneté",
        "Tests de fumée en Node.js",
      ],
      en: [
        "Bilingual French / English quiz, light or dark theme remembered",
        "Single-player and local 2-player mode, turn by turn",
        "Three difficulty levels with a matching timer",
        "Eight themes: geography, history, science, arts, sports, Bible, technology, citizenship",
        "Smoke tests with Node.js",
      ],
    },
    image: "assets/images/projects/jeu-ludique.webp",
    imageAlt: "Écran de configuration du Quiz Culture Générale : langue, thème, joueurs et difficulté",
    link: "https://jeu-ludique-s7h8.vercel.app/",
    repo: "https://github.com/NGOUBADJAMBO-Richard/Jeu-Ludique",
  },
  p27: {
    icon: "chart",
    cat: { fr: "Application Web", en: "Web App" },
    title: { fr: "GitHub Pulse — Dashboard de données GitHub", en: "GitHub Pulse — GitHub data dashboard" },
    desc: {
      fr: "Tableau de bord bilingue des données d'un compte GitHub : profil, dépôts, indicateurs clés, langages dominants, topics et activité sur 12 mois. Un proxy Node.js récupère les données côté serveur pour que le jeton GitHub ne soit jamais exposé au navigateur.",
      en: "Bilingual dashboard of a GitHub account's data: profile, repositories, key indicators, main languages, topics and 12-month activity. A Node.js proxy fetches the data server-side so the GitHub token is never exposed to the browser.",
    },
    tags: ["Node.js", "API GitHub", "SCSS", "Dashboard"],
    highlights: {
      fr: [
        "Profil GitHub avec avatar, nom et lien direct",
        "Indicateurs : dépôts, langages, étoiles, activité récente",
        "Répartition des langages et tendance d'activité sur 12 mois",
        "Proxy Node.js : le jeton GitHub reste côté serveur",
        "Solutions de repli si une partie de l'API GitHub est indisponible",
      ],
      en: [
        "GitHub profile with avatar, name and direct link",
        "Indicators: repositories, languages, stars, recent activity",
        "Language breakdown and 12-month activity trend",
        "Node.js proxy: the GitHub token stays server-side",
        "Fallbacks when part of the GitHub API is unavailable",
      ],
    },
    repo: "https://github.com/NGOUBADJAMBO-Richard/Dashboard-de-donnees-GitHub",
  },
  p22: {
    icon: "shield",
    cat: {
      fr: "Santé · PWA",
      en: "Health · PWA"
    },
    title: {
      fr: "Cabinet dentaire — PWA de gestion",
      en: "Dental practice — Management PWA"
    },
    desc: {
      fr: "Progressive Web App de gestion de cabinet dentaire, en cours de réalisation depuis septembre 2026. Je pilote le projet et conçois la solution en équipe avec Claude Code.",
      en: "Progressive Web App to run a dental practice, in progress since September 2026. I lead the project and build the solution as a team with Claude Code."
    },
    tags: [
      "PWA",
      "React",
      "Gestion de projet",
      "Claude Code"
    ],
    highlights: {
      fr: [
        "Gestion de projet de bout en bout",
        "Application installable, pensée pour un usage quotidien au cabinet",
        "Développement assisté par IA avec Claude Code"
      ],
      en: [
        "End-to-end project management",
        "Installable app designed for daily use at the practice",
        "AI-assisted development with Claude Code"
      ]
    }
  },
  p23: {
    icon: "book",
    cat: {
      fr: "Santé · PWA",
      en: "Health · PWA"
    },
    title: {
      fr: "Carnet de Santé — Design web",
      en: "Health Record — Web design"
    },
    desc: {
      fr: "Application web interactive de carnet de santé pour adultes (décembre 2025 – février 2026) : design web des parcours et des interfaces, et gestion de projet web.",
      en: "Interactive web health record for adults (December 2025 – February 2026): web design of journeys and interfaces, and web project management."
    },
    tags: [
      "Design web",
      "UX",
      "Figma",
      "Gestion de projet"
    ],
    highlights: {
      fr: [
        "Conception des parcours utilisateur",
        "Design des interfaces",
        "Gestion de projet web"
      ],
      en: [
        "User journey design",
        "Interface design",
        "Web project management"
      ]
    }
  },
  p1: {
    icon: "smartphone",
    cat: { fr: "Application Mobile", en: "Mobile App" },
    title: {
      fr: "App Mobile Flutter — LEBONWAZ",
      en: "Flutter Mobile App — LEBONWAZ",
    },
    desc: {
      fr: "Projet phare de 10 mois chez LEBONWAZ (Libreville, Gabon). Chef de Projet IT et Développeur principal, j'ai conçu et livré une application mobile multiplateforme iOS & Android avec Flutter, de l'analyse des besoins jusqu'à la mise en production.",
      en: "10-month flagship project at LEBONWAZ (Libreville, Gabon). As IT Project Manager and Lead Developer, I designed and delivered a cross-platform iOS & Android mobile app with Flutter, from requirements analysis through to production deployment.",
    },
    tags: [
      "Flutter",
      "Dart",
      "Firebase Firestore",
      "Firebase Auth",
      "Provider",
      "MVC",
      "iOS",
      "Android",
    ],
    highlights: {
      fr: [
        "Analyse des besoins et rédaction des spécifications fonctionnelles & techniques",
        "Conception des wireframes et maquettes UX pour valider les flux utilisateurs",
        "Implémentation Firebase Firestore (données temps réel) et Firebase Auth",
        "Architecture MVC / Provider pour une base de code maintenable et scalable",
        "Optimisation des performances : animations fluides, gestion mémoire, temps de démarrage",
        "Coordination des tests utilisateurs et iterations selon les feedbacks",
      ],
      en: [
        "Requirements analysis and writing functional & technical specifications",
        "UX wireframes and mockups to validate user flows before development",
        "Firebase Firestore (real-time data) and Firebase Auth implementation",
        "MVC / Provider architecture for a maintainable and scalable codebase",
        "Performance optimisation: smooth animations, memory management, startup time",
        "User testing coordination and feature iterations based on feedback",
      ],
    },
  },
  p2: {
    icon: "globe",
    cat: { fr: "Plateforme Web", en: "Web Platform" },
    title: {
      fr: "Plateforme Web Drupal — Agence Digitale",
      en: "Drupal Web Platform — Digital Agency",
    },
    desc: {
      fr: "Mission de 3 mois dans une agence digitale à Rabat (Maroc). Développement et maintenance de plateformes web enterprise sous Drupal pour plusieurs clients. Gestion de la relation client et coordination des livraisons.",
      en: "3-month mission at a digital agency in Rabat (Morocco). Development and maintenance of enterprise web platforms under Drupal for multiple clients. Client relationship management and delivery coordination.",
    },
    tags: ["Drupal", "HTML5", "CSS3", "JavaScript", "SEO", "PHP"],
    highlights: {
      fr: [
        "Développement de nouvelles fonctionnalités sur des plateformes Drupal multi-clients",
        "Intégration de maquettes responsive en HTML5/CSS3 avec structure sémantique",
        "Optimisation SEO technique des sites existants",
        "Gestion de la relation client, recueil des besoins et suivi des livraisons",
        "Coordination des plannings de maintenance et d'évolution",
      ],
      en: [
        "Development of new features on multi-client Drupal platforms",
        "Responsive mockup integration in HTML5/CSS3 with semantic structure",
        "Technical SEO optimisation of existing sites",
        "Client relationship management, requirements gathering and delivery tracking",
        "Maintenance and evolution schedule coordination",
      ],
    },
  },
  p5: {
    icon: "sparkle",
    cat: { fr: "Branding", en: "Branding" },
    title: {
      fr: "M.G.N CodeWave — Studio digital",
      en: "M.G.N CodeWave — Digital studio",
    },
    desc: {
      fr: "Mon studio digital : identité de marque, design system et delivery produit pour PME et institutions. J'en ai conçu l'identité complète puis la plateforme qui porte l'offre, du naming à la mise en ligne.",
      en: "My digital studio: brand identity, design system and product delivery for SMEs and institutions. I designed its full identity and then the platform that carries the offer, from naming to launch.",
    },
    tags: [
      "Branding",
      "Design System",
      "Figma",
      "Product Ops",
      "React",
      "Flutter",
      "Node.js",
      "Firebase",
    ],
    highlights: {
      fr: [
        "Conception du logo NR avec identité bicolore (graphite & bleu)",
        "Charte graphique et design system appliqués au web, au mobile et au print",
        "Méthode en quatre temps : discovery, design system, delivery agile, support",
        "Offre structurée : plateformes e-commerce, sites vitrines, apps Flutter, consulting",
        'Positionnement assumé : "Qualité ingénieur, rapidité startup"',
      ],
      en: [
        "NR logo design with two-tone identity (graphite & blue)",
        "Graphic guidelines and design system applied to web, mobile and print",
        "Four-step method: discovery, design system, agile delivery, support",
        "Structured offer: e-commerce platforms, brochure sites, Flutter apps, consulting",
        'Deliberate positioning: "Engineer quality, startup speed"',
      ],
    },
    image: "assets/images/projects/codewave.webp",
    imageAlt: "Page d'accueil du site M.G.N CodeWave : « Votre présence digitale, redéfinie. »",
    link: "https://ngoubadjambo-richard.github.io/CodeWave/",
  },
  p7: {
    icon: "building",
    cat: { fr: "Mission client · Gabon Connect", en: "Client mission · Gabon Connect" },
    title: {
      fr: "Gabonova — Plateforme immobilière",
      en: "Gabonova — Real estate platform",
    },
    desc: {
      fr: "Mission menée chez Gabon Connect SARLU pour Gabonova, plateforme de mise en relation immobilière. Orchestration de campagnes de tests fonctionnels documentées, production de rapports d'anomalies itératifs, réalisation de supports vidéo de présentation et d'installation, et proposition d'une stratégie marketing de lancement.",
      en: "Mission carried out at Gabon Connect SARLU for Gabonova, a real estate matching platform. Orchestration of documented functional testing campaigns, delivery of iterative issue reports, production of video support for demo and installation, and proposal of a go-to-market strategy.",
    },
    tags: ["React", "Node.js", "PostgreSQL", "Tests fonctionnels", "Go-to-market"],
    highlights: {
      fr: [
        "Campagnes de tests fonctionnels documentées sur l'ensemble du parcours utilisateur",
        "Rapports d'anomalies itératifs transmis à l'équipe de développement",
        "Supports vidéo de présentation produit et d'installation",
        "Proposition de stratégie marketing de lancement",
        "Suivi des corrections et validation des itérations",
      ],
      en: [
        "Documented functional testing campaigns across the whole user journey",
        "Iterative issue reports delivered to the development team",
        "Video support for product demo and installation",
        "Go-to-market strategy proposal",
        "Fix tracking and validation of iterations",
      ],
    },
  },
  p8: {
    icon: "key",
    cat: { fr: "Mission client · Gabon Connect", en: "Client mission · Gabon Connect" },
    title: {
      fr: "AHPAM AssetView — Gestion locative bilingue",
      en: "AHPAM AssetView — Bilingual rental management",
    },
    desc: {
      fr: "Intervention chez Gabon Connect SARLU sur AHPAM AssetView, application de gestion locative bilingue FR/EN. Rédaction du plan et des cas de test, conduite des recettes fonctionnelles et formalisation des retours client pour alimenter les itérations produit.",
      en: "Assignment at Gabon Connect SARLU on AHPAM AssetView, a bilingual FR/EN rental management app. Writing the test plan and test cases, running functional acceptance reviews and formalising client feedback to feed product iterations.",
    },
    tags: ["PWA", "i18n FR/EN", "Plan de test", "Recette", "Firestore"],
    highlights: {
      fr: [
        "Rédaction d'un plan de test structuré (périmètre, critères, cas nominaux et limites)",
        "Conduite des recettes fonctionnelles avec le client",
        "Formalisation des retours client en backlog produit",
        "Suivi des corrections et re-test avant livraison",
        "Interface bilingue FR/EN validée sur les deux langues",
      ],
      en: [
        "Structured test plan (scope, criteria, nominal and edge cases)",
        "Functional acceptance reviews run with the client",
        "Client feedback formalised into a product backlog",
        "Fix tracking and re-testing before delivery",
        "Bilingual FR/EN interface validated in both languages",
      ],
    },
  },
  p9: {
    icon: "shield",
    cat: { fr: "Mission client · Gabon Connect", en: "Client mission · Gabon Connect" },
    title: {
      fr: "Delta Manga Sécurité — Site vitrine & pilotage",
      en: "Delta Manga Sécurité — Showcase site & delivery",
    },
    desc: {
      fr: "Accompagnement de Delta Manga Sécurité (DMS) via Gabon Connect SARLU : contribution au site vitrine, reporting mensuel d'avancement, analyse comparative de 5 solutions de gestion du gardiennage et rédaction du cahier des charges du projet DMS 360°.",
      en: "Support for Delta Manga Sécurité (DMS) through Gabon Connect SARLU: contribution to the showcase website, monthly progress reporting, comparative analysis of 5 guard-management solutions and writing the requirements spec for the DMS 360° project.",
    },
    tags: ["Site vitrine", "Benchmark", "Cahier des charges", "Reporting"],
    highlights: {
      fr: [
        "Contribution au site vitrine de DMS",
        "Reporting mensuel d'avancement auprès de la direction",
        "Analyse comparative de 5 solutions de gestion du gardiennage",
        "Rédaction du cahier des charges du projet DMS 360°",
        "Cadrage des besoins et recommandations de déploiement",
      ],
      en: [
        "Contribution to DMS's showcase website",
        "Monthly progress reporting to management",
        "Comparative analysis of 5 guard-management solutions",
        "Requirements spec for the DMS 360° project",
        "Need-framing and deployment recommendations",
      ],
    },
    image: "assets/images/projects/dms-gabon.webp",
    imageAlt: "Page d'accueil du site Delta Manga Sécurité : sécurité et gardiennage à Libreville",
    link: "https://www.dms-gabon.com/",
  },
  p10: {
    icon: "flutter",
    cat: { fr: "Super-app Mobile", en: "Mobile Super-app" },
    title: {
      fr: "Waz'UP — Super-app Flutter",
      en: "Waz'UP — Flutter Super-app",
    },
    desc: {
      fr: "Super-application mobile Flutter réunissant trois services en une seule plateforme : e-commerce, livraison à la demande et location de biens et services. Une base de code unique pour iOS et Android.",
      en: "Flutter mobile super-app combining three services in a single platform: e-commerce, on-demand delivery and rental of goods and services. One codebase for both iOS and Android.",
    },
    tags: [
      "Flutter 3.x",
      "Dart",
      "Riverpod",
      "GoRouter",
      "Firebase",
      "Node.js",
      "PostgreSQL",
      "Google Maps API",
      "Stripe",
      "Material Design 3",
    ],
    highlights: {
      fr: [
        "Module e-commerce : catalogue, panier, paiement multi-méthodes (Mobile Money et cartes)",
        "Module livraison : géolocalisation GPS, suivi du livreur sur carte et chat temps réel",
        "Module location : réservation de biens et de services avec calendrier de disponibilité",
        "Notifications push FCM et suivi de commande en temps réel",
        "100 % de code partagé entre iOS et Android",
      ],
      en: [
        "E-commerce module: catalogue, cart, multi-method payment (Mobile Money and cards)",
        "Delivery module: GPS geolocation, live courier tracking on a map and real-time chat",
        "Rental module: booking of goods and services with an availability calendar",
        "FCM push notifications and real-time order tracking",
        "100% shared code between iOS and Android",
      ],
    },
  },
  p11: {
    icon: "cart",
    cat: { fr: "E-commerce", en: "E-commerce" },
    title: {
      fr: "Le Bon Waz — Plateforme e-commerce",
      en: "Le Bon Waz — E-commerce platform",
    },
    desc: {
      fr: "Plateforme de vente en ligne avec catalogue dynamique et back-office de gestion des commandes, pensée pour que des commerçants puissent tenir leur boutique sans compétence technique.",
      en: "Online sales platform with a dynamic catalogue and an order-management back-office, designed so that merchants can run their shop without technical skills.",
    },
    tags: ["HTML5", "CSS3", "Bootstrap", "PHP", "MySQL", "Stripe"],
    highlights: {
      fr: [
        "Catalogue produits avec recherche et filtres avancés",
        "Panier d'achat et gestion des quantités",
        "Paiement sécurisé via la passerelle Stripe",
        "Back-office de gestion des commandes et des stocks en temps réel",
        "UI kit maison pour un design cohérent sur tout le parcours",
      ],
      en: [
        "Product catalogue with search and advanced filters",
        "Shopping cart with quantity management",
        "Secure payment through the Stripe gateway",
        "Back-office for orders and real-time stock management",
        "In-house UI kit for a consistent design across the whole journey",
      ],
    },
  },
  p12: {
    icon: "chart",
    cat: { fr: "Plateforme SaaS", en: "SaaS platform" },
    title: {
      fr: "LMS Platform — Gestion des prospects",
      en: "LMS Platform — Leads management",
    },
    desc: {
      fr: "Leads Management System complet : tableau de bord analytique, suivi du pipeline commercial et automatisation des campagnes marketing, construit en React et Firebase.",
      en: "Complete Leads Management System: analytics dashboard, sales pipeline tracking and marketing campaign automation, built with React and Firebase.",
    },
    tags: ["React.js", "Firebase", "Analytics", "CRM", "Webhooks"],
    highlights: {
      fr: [
        "Gestion complète du pipeline commercial par étape",
        "Scoring automatique des prospects selon leur activité",
        "Historique des interactions et notifications temps réel",
        "Automatisation des campagnes email",
        "Rapports analytiques et intégration de formulaires via webhooks",
      ],
      en: [
        "Full sales pipeline management, stage by stage",
        "Automatic lead scoring based on activity",
        "Interaction history and real-time notifications",
        "Email campaign automation",
        "Analytics reports and form integration through webhooks",
      ],
    },
    image: "assets/images/projects/gestion-des-prospects.webp",
    imageAlt: "Écran de connexion de la plateforme LMS de gestion des prospects",
    link: "https://gestion-des-prospects.vercel.app/",
  },
  p13: {
    icon: "target",
    cat: { fr: "Écosystème digital", en: "Digital ecosystem" },
    title: {
      fr: "H2P Group — Écosystème digital complet",
      en: "H2P Group — Complete digital ecosystem",
    },
    desc: {
      fr: "Projet en trois phases pour un cabinet de coaching : création de l'identité visuelle, développement du site vitrine, puis mise en place d'un tunnel de prise de rendez-vous connecté au CRM.",
      en: "Three-phase project for a coaching firm: visual identity creation, brochure site development, then an appointment-booking funnel connected to the CRM.",
    },
    tags: [
      "Brand Design",
      "Figma",
      "HTML5",
      "CSS3",
      "JavaScript",
      "GSAP",
      "Node.js",
      "MongoDB",
      "HubSpot CRM",
    ],
    highlights: {
      fr: [
        "Phase 1 — Identité : logo et déclinaisons, charte graphique et brand book",
        "Phase 2 — Site vitrine 6 pages, responsive, optimisé SEO et accessible WCAG 2.1 AA",
        "Phase 3 — Tunnel de réservation en 5 étapes avec calendrier de disponibilités",
        "Synchronisation automatique des rendez-vous vers le CRM et emails de confirmation",
        "Prévention des doubles réservations et intégration Google Calendar des coachs",
      ],
      en: [
        "Phase 1 — Identity: logo and variants, graphic guidelines and brand book",
        "Phase 2 — Six-page responsive brochure site, SEO-optimised and WCAG 2.1 AA accessible",
        "Phase 3 — Five-step booking funnel with an availability calendar",
        "Automatic appointment sync to the CRM and confirmation emails",
        "Double-booking prevention and Google Calendar integration for coaches",
      ],
    },
  },
  p14: {
    icon: "book",
    cat: { fr: "E-learning", en: "E-learning" },
    title: {
      fr: "English Fun Club — Plateforme gamifiée",
      en: "English Fun Club — Gamified platform",
    },
    desc: {
      fr: "Plateforme e-learning destinée aux adolescents pour apprendre l'anglais. Le parti pris : maintenir l'engagement par le jeu plutôt que par la contrainte, avec des parcours progressifs et un feedback immédiat.",
      en: "E-learning platform for teenagers learning English. The bet: sustain engagement through play rather than constraint, with progressive tracks and immediate feedback.",
    },
    tags: ["HTML5", "CSS3", "JavaScript", "E-Learning", "Gamification"],
    highlights: {
      fr: [
        "Parcours d'apprentissage progressif découpé par niveau",
        "Exercices interactifs avec correction immédiate",
        "Système de points et de badges pour entretenir la motivation",
        "Quiz et jeux éducatifs variés",
        "Suivi de progression personnalisé par apprenant",
      ],
      en: [
        "Progressive learning path broken down by level",
        "Interactive exercises with immediate correction",
        "Points and badges system to sustain motivation",
        "Varied quizzes and educational games",
        "Personalised progress tracking for each learner",
      ],
    },
    link: "https://justin-patoki-site.vercel.app/",
    repo: "https://github.com/NGOUBADJAMBO-Richard/englishfunclub.club",
  },
  p15: {
    icon: "user",
    cat: { fr: "Application Web", en: "Web App" },
    title: {
      fr: "Découvre qui tu es — Tests de personnalité",
      en: "Découvre qui tu es — Personality tests",
    },
    desc: {
      fr: "Application de questionnaires interactifs qui restitue un profil de personnalité détaillé. Tout l'enjeu était l'algorithme de pondération des réponses et la lisibilité du résultat.",
      en: "Interactive questionnaire app that returns a detailed personality profile. The whole challenge lay in the answer-weighting algorithm and in making the result readable.",
    },
    tags: ["HTML5", "CSS3", "JavaScript", "Data viz"],
    highlights: {
      fr: [
        "Questionnaires personnalisés à choix multiples",
        "Algorithme d'analyse et de pondération des réponses",
        "Résultats détaillés restitués sous forme de graphiques",
        "Partage des résultats sur les réseaux sociaux",
        "Base de profils psychologiques exploitée par le moteur d'analyse",
      ],
      en: [
        "Personalised multiple-choice questionnaires",
        "Answer analysis and weighting algorithm",
        "Detailed results rendered as charts",
        "Result sharing on social networks",
        "Psychological profile database powering the analysis engine",
      ],
    },
    link: "https://decouvre-qui-tu-es.vercel.app/",
    repo: "https://github.com/NGOUBADJAMBO-Richard/Decouvre-qui-tu-es",
  },
  p16: {
    icon: "layers",
    cat: { fr: "Site éditorial", en: "Editorial site" },
    title: {
      fr: "Lampe À Mes Pieds — Site éditorial",
      en: "Lampe À Mes Pieds — Editorial site",
    },
    desc: {
      fr: "Site de présentation de collections littéraires avec modules de téléchargement et espace presse. Priorité donnée au confort de lecture et à l'accessibilité.",
      en: "Site presenting literary collections with download modules and a press area. Priority given to reading comfort and accessibility.",
    },
    tags: ["HTML5", "CSS3", "JavaScript", "Accessibilité", "WCAG 2.1"],
    highlights: {
      fr: [
        "Module de téléchargement de contenus numériques",
        "Espace presse avec kit média téléchargeable",
        "Mise en page responsive pensée pour la lecture longue",
        "Conformité accessibilité WCAG 2.1",
        "Système de newsletter intégré",
      ],
      en: [
        "Digital content download module",
        "Press area with a downloadable media kit",
        "Responsive layout designed for long-form reading",
        "WCAG 2.1 accessibility compliance",
        "Built-in newsletter system",
      ],
    },
    link: "https://edition-lampe-a-mes-pieds.vercel.app/",
  },
  p17: {
    icon: "users",
    cat: { fr: "Site communautaire", en: "Community site" },
    title: {
      fr: "Grâce Déployée — Site communautaire",
      en: "Grâce Déployée — Community site",
    },
    desc: {
      fr: "Site d'une église locale : agenda des événements, bibliothèque de sermons en ligne et espace bénévoles. L'objectif était de donner à une communauté non technique un outil qu'elle puisse tenir seule.",
      en: "Local church site: event calendar, online sermon library and volunteer area. The goal was to give a non-technical community a tool they could run on their own.",
    },
    tags: ["HTML5", "CSS3", "CMS", "Community"],
    highlights: {
      fr: [
        "Bibliothèque de sermons audio et vidéo",
        "Espace bénévoles avec inscription en ligne",
        "Agenda des événements et galerie photo des éditions passées",
        "Formulaire de contact et de demandes de prière",
        "Newsletter et notifications des activités",
      ],
      en: [
        "Audio and video sermon library",
        "Volunteer area with online registration",
        "Event calendar and photo gallery of past editions",
        "Contact and prayer-request form",
        "Newsletter and activity notifications",
      ],
    },
    link: "https://grace-deployee.vercel.app/",
  },
  p18: {
    icon: "home",
    cat: { fr: "Intégration Web", en: "Web integration" },
    title: {
      fr: "Booki — Réservation d'hébergements",
      en: "Booki — Accommodation booking",
    },
    desc: {
      fr: "Prototype d'interface de réservation d'hébergements touristiques. Exercice d'intégration pure : aucun framework, tout repose sur la sémantique HTML et la maîtrise de Flexbox.",
      en: "Prototype booking interface for tourist accommodation. A pure integration exercise: no framework, everything rests on HTML semantics and Flexbox mastery.",
    },
    tags: ["HTML5", "CSS3", "Flexbox", "Responsive"],
    highlights: {
      fr: [
        "Interface de recherche d'hébergements avec filtres",
        "Affichage des hébergements populaires et des activités",
        "Responsive complet — mobile, tablette et desktop",
        "Usage avancé de Flexbox pour les mises en page",
        "Code sémantique et accessible, sans dépendance externe",
      ],
      en: [
        "Accommodation search interface with filters",
        "Display of popular accommodation and activities",
        "Fully responsive — mobile, tablet and desktop",
        "Advanced Flexbox usage for layouts",
        "Semantic, accessible code with no external dependency",
      ],
    },
    link: "https://booki-projet.vercel.app/",
  },
  p19: {
    icon: "doc",
    cat: { fr: "Documentation technique", en: "Technical documentation" },
    title: {
      fr: "API Airtel Money — Documentation d'intégration",
      en: "Airtel Money API — Integration documentation",
    },
    desc: {
      fr: "Documentation technique complète pour intégrer l'API de paiement mobile Airtel Money : authentification, endpoints, webhooks et cas d'erreur, avec exemples de requêtes exécutables.",
      en: "Complete technical documentation for integrating the Airtel Money mobile payment API: authentication, endpoints, webhooks and error cases, with runnable request examples.",
    },
    tags: ["API REST", "OAuth2", "Markdown", "Webhooks", "Mobile Money"],
    highlights: {
      fr: [
        "Guide d'authentification OAuth2 pas à pas",
        "Documentation exhaustive des endpoints avec exemples requête/réponse",
        "Gestion des webhooks et des callbacks de transaction",
        "Table des codes d'erreur et guide de dépannage",
        "Bonnes pratiques de sécurité et séparation test / production",
      ],
      en: [
        "Step-by-step OAuth2 authentication guide",
        "Exhaustive endpoint documentation with request/response examples",
        "Webhook and transaction callback handling",
        "Error code table and troubleshooting guide",
        "Security best practices and test/production separation",
      ],
    },
  },
  p28: {
    icon: "sparkle",
    cat: { fr: "Identité de marque", en: "Brand identity" },
    title: { fr: "M.G.N CodeWave — Identité visuelle", en: "M.G.N CodeWave — Visual identity" },
    desc: {
      fr: "Identité visuelle de M.G.N CodeWave, conçue de bout en bout : un ruban en forme de M qui porte la vague et le code. La planche réunit trois propositions de logo, les déclinaisons pour fond clair et sombre, la construction du logo, la palette, les typographies, les éléments graphiques, les applications sur supports et la sous-marque CodeWave Academy.",
      en: "Visual identity for M.G.N CodeWave, designed end to end: an M-shaped ribbon that carries both the wave and the code. The board gathers three logo proposals, light and dark variants, the logo construction, palette, typefaces, graphic elements, applications on media and the CodeWave Academy sub-brand.",
    },
    tags: ["Branding", "Logo", "Charte graphique", "Figma"],
    highlights: {
      fr: [
        "Logo principal, variante horizontale et version épurée",
        "Déclinaisons couleur, blanche et monochrome, sur fond clair et sombre",
        "Palette : bleu #0B5FFF, cyan #00D1FF, vert #00C896, bleu nuit #0A1F44, gris clair #F4F7FB",
        "Typographies Montserrat (titres) et Poppins (textes courants)",
        "Applications : cartes, textile, badge, signalétique, mobile, et sous-marque CodeWave Academy",
      ],
      en: [
        "Main logo, horizontal variant and simplified version",
        "Colour, white and monochrome variants, on light and dark backgrounds",
        "Palette: blue #0B5FFF, cyan #00D1FF, green #00C896, navy #0A1F44, light grey #F4F7FB",
        "Typefaces Montserrat (headings) and Poppins (body text)",
        "Applications: cards, apparel, badge, signage, mobile, and the CodeWave Academy sub-brand",
      ],
    },
    image: "assets/images/projects/codewave-identite.webp",
    imageFull: "assets/images/projects/codewave-identite-full.webp",
    imageAlt: "Planche d'identité visuelle de M.G.N CodeWave : logo, déclinaisons, palette, typographies et applications",
  },
  p29: {
    icon: "sparkle",
    cat: { fr: "Direction technique · Sporting 241", en: "Technology leadership · Sporting 241" },
    title: { fr: "Events Sporting — Identité de marque", en: "Events Sporting — Brand identity" },
    desc: {
      fr: "Identité de marque d'Events Sporting, la plateforme de gestion d'événements sportifs de Sporting 241 : « Anticiper. Organiser. Réussir. » La planche définit le logo, l'icône seule et la version sombre, la palette, les typographies, les motifs, puis les maquettes du tableau de bord et du billet mobile, et les déclinaisons pour le jour de l'événement.",
      en: "Brand identity for Events Sporting, Sporting 241's sports event management platform: “Anticipate. Organise. Succeed.” The board defines the logo, standalone icon and dark version, palette, typefaces and patterns, then the dashboard and mobile ticket mock-ups and the event-day applications.",
    },
    tags: ["Branding", "Logo", "UI design", "Événementiel"],
    highlights: {
      fr: [
        "Logo principal, icône seule et version sombre",
        "Palette : vert nuit #0B1714, vert lime #B8F23B, corail #FF704D",
        "Typographies Sora (titres) et Inter (textes)",
        "Maquettes du tableau de bord organisateur et du billet mobile à QR code",
        "Déclinaisons : polo, badge staff, bracelet et visuel promotionnel",
      ],
      en: [
        "Main logo, standalone icon and dark version",
        "Palette: night green #0B1714, lime green #B8F23B, coral #FF704D",
        "Typefaces Sora (headings) and Inter (body)",
        "Mock-ups of the organiser dashboard and the QR-code mobile ticket",
        "Applications: polo shirt, staff badge, wristband and promotional visual",
      ],
    },
    image: "assets/images/projects/events-sporting-marque.webp",
    imageFull: "assets/images/projects/events-sporting-marque-full.webp",
    imageAlt: "Planche de marque Events Sporting : logo, palette, typographies, tableau de bord, billet mobile et déclinaisons",
    link: "https://events-sporting.vercel.app/",
  },
  p30: {
    icon: "sparkle",
    cat: { fr: "Identité de marque", en: "Brand identity" },
    title: { fr: "Cabinet dentaire Josué — Identité de marque", en: "Josué Dental Practice — Brand identity" },
    desc: {
      fr: "Proposition d'identité pour le Cabinet dentaire Josué, sur trois valeurs : moderne, humaine, confiance. Le logo dessine une dent en bleu pétrole et vert d'eau, avec un sourire corail et une petite étoile, accompagnée de la signature « Votre sourire, notre engagement. ». La planche présente les déclinaisons, les icônes d'application, la palette, les typographies et des mises en situation au cabinet.",
      en: "Identity proposal for the Josué Dental Practice, built on three values: modern, human, trust. The logo draws a tooth in petrol blue and sea green, with a coral smile and a small star, paired with the tagline “Votre sourire, notre engagement.” (Your smile, our commitment). The board shows the variants, app icons, palette, typefaces and on-site mock-ups.",
    },
    tags: ["Branding", "Logo", "Charte graphique", "Santé"],
    highlights: {
      fr: [
        "Versions couleur, monochrome sombre et blanche sur fond foncé",
        "Icônes d'application et icône seule pour réseaux sociaux et tampon",
        "Palette : bleu pétrole #17324D, vert d'eau #2F8F83, blanc cassé #F7F8F6, corail doux #D9574F, gris chaud #68737A",
        "Typographies Montserrat SemiBold (titres, enseigne) et Source Sans 3 (texte courant)",
        "Mises en situation : enseigne, accueil du cabinet et tenue du personnel",
      ],
      en: [
        "Colour, dark monochrome and white-on-dark versions",
        "App icons and a standalone icon for social media and stamps",
        "Palette: petrol blue #17324D, sea green #2F8F83, off-white #F7F8F6, soft coral #D9574F, warm grey #68737A",
        "Typefaces Montserrat SemiBold (headings, signage) and Source Sans 3 (body text)",
        "Mock-ups: wall sign, reception area and staff uniform",
      ],
    },
    image: "assets/images/projects/cabinet-josue-marque.webp",
    imageFull: "assets/images/projects/cabinet-josue-marque-full.webp",
    imageAlt: "Planche de logo du Cabinet dentaire Josué : logo, déclinaisons, icônes, palette, typographies et mises en situation",
  },
  p31: {
    icon: "sparkle",
    cat: { fr: "Direction technique · Sporting 241", en: "Technology leadership · Sporting 241" },
    title: { fr: "Sporting Connect — Plateforme de gestion sportive", en: "Sporting Connect — Sports management platform" },
    desc: {
      fr: "Sporting Connect aide les clubs, associations, ligues et fédérations sportives à gérer leur organisation au quotidien. Le site présente les modules, les formules et un annuaire, et ouvre l'inscription : en trois étapes, une organisation crée son compte, se paramètre avec un assistant et invite ses dirigeants avec un rôle adapté. La plateforme est pensée pour rester rapide même avec une connexion faible.",
      en: "Sporting Connect helps sports clubs, associations, leagues and federations run their organisation day to day. The site presents the modules, plans and a directory, and opens sign-up: in three steps, an organisation creates its account, sets itself up with a wizard and invites its officials with a suitable role. The platform is built to stay fast even on a weak connection.",
    },
    tags: ["Plateforme web", "SaaS", "Cloudflare Workers", "Sport"],
    highlights: {
      fr: [
        "Membres et équipes : fiches, import depuis un tableur, équipes par saison et calendrier partagé",
        "Finances : cotisations, reçus en PDF, budget de saison et rapport annuel",
        "Archivage : statuts, PV et assurances versionnés, rappels avant expiration",
        "Réseau sportif (annuaire, mise en relation, annonces) et assistance juridique",
        "Sécurité : accès par rôle, double authentification et consentements enregistrés ; module Compétitions annoncé",
      ],
      en: [
        "Members and teams: profiles, spreadsheet import, teams per season and a shared calendar",
        "Finances: membership fees, PDF receipts, season budget and annual report",
        "Records: versioned statutes, minutes and insurance, reminders before expiry",
        "Sports network (directory, introductions, listings) and legal support",
        "Security: role-based access, two-factor authentication and recorded consent; Competitions module announced",
      ],
    },
    image: "assets/images/projects/sporting-connect.webp",

    imageAlt: "Page d'accueil de Sporting Connect : « Gérez, organisez et développez votre organisation sportive »",
    link: "https://sporting-connect-web.mgncodewave18.workers.dev/",
  },
  p32: {
    icon: "sparkle",
    cat: { fr: "Direction technique · Sporting 241", en: "Technology leadership · Sporting 241" },
    title: { fr: "Sporting Connect — Identité de marque", en: "Sporting Connect — Brand identity" },
    desc: {
      fr: "Identité de marque de Sporting Connect, la plateforme de gestion des organisations sportives. La planche réunit le logo, un athlète en mouvement en bleu marine et orange, ses variantes, la palette, la typographie, les valeurs et les modules clés, ainsi que les maquettes du site sur ordinateur et mobile. Signature : « Gérer • Connecter • Développer ».",
      en: "Brand identity for Sporting Connect, the platform for running sports organisations. The board gathers the logo, an athlete in motion in navy and orange, its variants, the palette, typeface, values and key modules, plus the website mock-ups on desktop and mobile. Tagline: “Gérer • Connecter • Développer” (Manage • Connect • Grow).",
    },
    tags: ["Branding", "Logo", "Charte graphique", "Sport"],
    highlights: {
      fr: [
        "Logo en version couleur, version blanche et icône de profil",
        "Palette : bleu marine #0B2D6B, orange #FF7A00, bleu sport #0096FF, vert succès #2BA745",
        "Typographie Montserrat",
        "Valeurs : collaboration, fiabilité, performance, innovation",
        "Modules clés illustrés et maquettes du site sur ordinateur et mobile",
      ],
      en: [
        "Logo in colour, white and profile-icon versions",
        "Palette: navy #0B2D6B, orange #FF7A00, sport blue #0096FF, success green #2BA745",
        "Montserrat typeface",
        "Values: collaboration, reliability, performance, innovation",
        "Illustrated key modules and website mock-ups on desktop and mobile",
      ],
    },
    image: "assets/images/projects/sporting-connect-marque.webp",
    imageFull: "assets/images/projects/sporting-connect-marque-full.webp",
    imageAlt: "Planche de marque Sporting Connect : logo, variantes, palette, typographie, valeurs et modules",
    link: "https://sporting-connect-web.mgncodewave18.workers.dev/",
  },
};

function openModal(id) {
  const d = projectData[id];
  const lang = currentLang;
  const thumb = document.getElementById("modalThumb");
  if (d.image) {
    thumb.classList.add("modal-thumb--img");
    thumb.innerHTML = "";
    const img = document.createElement("img");
    img.src = d.image;
    img.alt = d.imageAlt || "";
    img.width = 1200;
    img.height = 750;
    img.decoding = "async";
    if (d.imageFull) {
      const a = document.createElement("a");
      a.href = d.imageFull;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.className = "modal-thumb-zoom";
      a.title = lang === "fr" ? "Voir la planche en grand" : "View the full board";
      a.appendChild(img);
      thumb.appendChild(a);
    } else thumb.appendChild(img);
  } else {
    thumb.classList.remove("modal-thumb--img");
    thumb.innerHTML =
      '<svg class="icon-lg" aria-hidden="true"><use href="#i' + "-" + d.icon + '"/></svg>';
  }
  document.getElementById("modalCat").textContent = d.cat[lang];
  document.getElementById("modalTitle").textContent = d.title[lang];
  document.getElementById("modalDesc").textContent = d.desc[lang];
  document.getElementById("modalTags").innerHTML = d.tags
    .map((t) => `<span class="modal-tag">${t}</span>`)
    .join("");
  document.getElementById("modalHighlights").innerHTML = d.highlights[lang]
    .map((h) => `<li>${h}</li>`)
    .join("");
  document.getElementById("lblDesc").textContent = "Description";
  document.getElementById("lblStack").textContent =
    lang === "fr" ? "Stack technique" : "Tech stack";
  document.getElementById("lblHighlights").textContent =
    lang === "fr" ? "Points clés" : "Key highlights";
  document.getElementById("modalCta").textContent =
    lang === "fr" ? "Discuter de ce projet" : "Discuss this project";

  // Les liens externes sont propres a chaque projet : on masque ceux qui
  // n'existent pas plutot que de renvoyer vers une page generique.
  const live = document.getElementById("modalLink");
  if (d.link) {
    live.href = d.link;
    live.textContent =
      lang === "fr" ? "Voir le projet en ligne →" : "View live project →";
    live.hidden = false;
  } else {
    live.hidden = true;
  }

  const repo = document.getElementById("modalRepo");
  if (d.repo) {
    repo.href = d.repo;
    repo.textContent = lang === "fr" ? "Code source GitHub" : "GitHub source";
    repo.hidden = false;
  } else {
    repo.hidden = true;
  }

  document.getElementById("modalOverlay").classList.add("open");
  document.body.style.overflow = "hidden";
  // ux.js agrandit la fenetre depuis la carte cliquee (continuite visuelle).
  if (window.uxOpenModal) window.uxOpenModal(id);
  document.querySelector("#modalBox .modal-close")?.focus({ preventScroll: true });
}
function closeModal() {
  const overlay = document.getElementById("modalOverlay");
  if (!overlay.classList.contains("open")) return;
  const done = () => {
    overlay.classList.remove("open", "closing");
    document.body.style.overflow = "";
    if (window.__lastModalTrigger) window.__lastModalTrigger.focus?.();
  };
  // ux.js anime la fermeture (retour vers la carte) si disponible.
  if (window.uxCloseModal) window.uxCloseModal(done);
  else done();
}
function closeModalOnOverlay(e) {
  if (e.target === document.getElementById("modalOverlay")) closeModal();
}
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

applyLang(currentLang);
applyTheme(currentTheme);

// ===================== FOND ANIME & MICRO-INTERACTIONS =====================
// Un seul module pour tout ce qui est decoratif : reseau de noeuds en canvas,
// barre de progression, nav condensee, reveal en cascade, compteurs animes.
// Tout est inhibe si l'utilisateur a demande prefers-reduced-motion.

const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
);


/** Barre de progression de lecture + nav condensee, sur une seule boucle rAF. */
function initScrollChrome() {
  const bar = document.querySelector(".scroll-progress");
  const nav = document.querySelector("nav");
  let ticking = false;

  function update() {
    const scrollable =
      document.documentElement.scrollHeight - window.innerHeight;
    const ratio = scrollable > 0 ? window.scrollY / scrollable : 0;
    if (bar) bar.style.setProperty("--progress", Math.min(ratio, 1).toFixed(4));
    if (nav) nav.classList.toggle("scrolled", window.scrollY > 40);
    ticking = false;
  }

  window.addEventListener(
    "scroll",
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    },
    { passive: true },
  );
  update();
}

/**
 * Decale l'apparition des elements .reveal qui partagent le meme parent.
 * Le delai est porte par --d, lu par la transition CSS.
 */
function initStaggeredReveal() {
  if (prefersReducedMotion.matches) return;
  const groups = new Map();
  document.querySelectorAll(".reveal").forEach((el) => {
    const parent = el.parentElement;
    if (!parent) return;
    const index = groups.get(parent) ?? 0;
    groups.set(parent, index + 1);
    // Plafond a 240 ms : au-dela l'utilisateur attend au lieu d'etre guide.
    el.style.setProperty("--d", `${Math.min(index * 60, 240)}ms`);
  });
}

/**
 * Anime les chiffres de la barre de stats au premier passage a l'ecran.
 * Le suffixe ("+", "%") est preserve tel quel.
 */
function initCounters() {
  const items = document.querySelectorAll(".stat-num");
  if (!items.length) return;

  if (prefersReducedMotion.matches) return;

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        counterObserver.unobserve(el);

        const raw = el.textContent.trim();
        const match = raw.match(/^(\d+)(.*)$/);
        if (!match) return;
        const target = Number(match[1]);
        const suffix = match[2];
        const duration = 1100;
        const startedAt = performance.now();

        function tick(now) {
          const p = Math.min((now - startedAt) / duration, 1);
          // easeOutCubic : demarre vite, se pose en douceur sur la valeur.
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(target * eased) + suffix;
          if (p < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      });
    },
    { threshold: 0.5 },
  );

  items.forEach((el) => counterObserver.observe(el));
}

initScrollChrome();
initStaggeredReveal();
initCounters();

/**
 * Scroll-spy : marque dans la nav la section en cours de lecture.
 *
 * rootMargin ramene la zone de detection a une bande fine au milieu de
 * l'ecran. Sans ca, deux sections sont visibles en meme temps la plupart du
 * temps et le lien actif clignote entre les deux pendant le defilement.
 */
function initScrollSpy() {
  const links = [...document.querySelectorAll('nav a[href^="#"]')].filter(
    (a) => a.getAttribute("href").length > 1,
  );
  if (!links.length) return;

  // Une section peut etre visee par plusieurs liens (nav + menu mobile).
  const byId = new Map();
  for (const a of links) {
    const id = a.getAttribute("href").slice(1);
    if (!document.getElementById(id)) continue;
    if (!byId.has(id)) byId.set(id, []);
    byId.get(id).push(a);
  }
  if (!byId.size) return;

  let active = null;
  function setActive(id) {
    if (id === active) return;
    active = id;
    for (const [sectionId, anchors] of byId) {
      for (const a of anchors) {
        if (sectionId === id) a.setAttribute("aria-current", "true");
        else a.removeAttribute("aria-current");
      }
    }
  }

  const spy = new IntersectionObserver(
    (entries) => {
      const hit = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
      if (hit) setActive(hit.target.id);
    },
    { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
  );

  for (const id of byId.keys()) spy.observe(document.getElementById(id));
}

initScrollSpy();
/**
 * Mouvements pilotes par le defilement, tous regroupes dans une seule
 * boucle rAF : la parallaxe du portrait et le
 * remplissage du filet de parcours.
 */
function initScrollMotion() {
  if (prefersReducedMotion.matches) return;

  const photo = document.querySelector(".photo-frame");
  const lines = [...document.querySelectorAll(".about-timeline .tl-line")];
  const hero = document.getElementById("hero");
  let ticking = false;

  // Positions absolues des filets, mesurees une fois puis au
  // redimensionnement seulement. Les relire a chaque image forcait une
  // synchronisation de mise en page par image de defilement.
  let lineBoxes = [];
  function mesurerFilets() {
    const y = window.scrollY;
    lineBoxes = lines.map((line) => {
      const r = line.getBoundingClientRect();
      return { line, top: r.top + y, height: r.height };
    });
  }

  function update() {
    const y = window.scrollY;



    // Le portrait ne bouge que tant que le hero est a l'ecran.
    if (photo && hero) {
      const h = hero.offsetHeight;
      const p = Math.min(Math.max(y / h, 0), 1);
      photo.style.setProperty("--par", `${(p * 46).toFixed(1)}px`);
    }

    // Chaque segment de filet se remplit quand son entree traverse le
    // milieu de l'ecran. Le calcul part des positions mises en cache.
    const repere = y + window.innerHeight * 0.55;
    for (const box of lineBoxes) {
      if (box.height === 0) continue;
      const fill = Math.min(Math.max((repere - box.top) / box.height, 0), 1);
      box.line.style.setProperty("--fill", fill.toFixed(3));
    }

    ticking = false;
  }

  window.addEventListener(
    "scroll",
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    },
    { passive: true },
  );
  window.addEventListener(
    "resize",
    () => {
      mesurerFilets();
      update();
    },
    { passive: true },
  );

  // La mise en page bouge encore quand les polices arrivent : on remesure
  // une fois qu'elles sont posees, sinon les filets se remplissent de
  // travers sur le premier defilement.
  mesurerFilets();
  update();
  if (document.fonts?.ready) {
    document.fonts.ready.then(() => {
      mesurerFilets();
      update();
    });
  }
}

/**
 * Inclinaison des cartes projet selon la position du curseur.
 * Amplitude volontairement faible (4 degres) : au-dela, le texte devient
 * penible a lire et l'effet tourne au gadget.
 */
function initCardTilt() {
  if (prefersReducedMotion.matches) return;
  if (!window.matchMedia("(hover: hover)").matches) return;

  const MAX = 4;
  let pending = false;
  let last = null;

  document.addEventListener(
    "pointermove",
    (e) => {
      last = e;
      if (pending) return;
      pending = true;
      requestAnimationFrame(() => {
        pending = false;
        const card = last.target.closest?.(".project-card");
        if (!card) return;
        const r = card.getBoundingClientRect();
        const cx = (last.clientX - r.left) / r.width - 0.5;
        const cy = (last.clientY - r.top) / r.height - 0.5;
        card.style.setProperty("--ry", `${(cx * MAX * 2).toFixed(2)}deg`);
        card.style.setProperty("--rx", `${(-cy * MAX * 2).toFixed(2)}deg`);
      });
    },
    { passive: true },
  );

  document.addEventListener(
    "pointerout",
    (e) => {
      const card = e.target.closest?.(".project-card");
      if (!card || card.contains(e.relatedTarget)) return;
      card.style.setProperty("--rx", "0deg");
      card.style.setProperty("--ry", "0deg");
    },
    { passive: true },
  );
}

/**
 * Anime le changement de filtre plutot que de basculer display:none.
 * Les cartes sortantes s'effacent, puis les entrantes remontent en
 * cascade. La classe .hidden reste la source de verite de l'affichage.
 */
function initFilterMotion() {
  const grid = document.getElementById("projectsGrid");
  const tabs = document.getElementById("filterTabs");
  if (!grid || !tabs) return;

  tabs.addEventListener("click", (e) => {
    if (!e.target.closest(".filter-tab")) return;
    if (prefersReducedMotion.matches) return;

    // Le gestionnaire d'origine a deja pose .hidden au moment ou celui-ci
    // s'execute : on anime donc l'etat final, pas l'etat precedent.
    let index = 0;
    for (const card of grid.querySelectorAll(".project-card")) {
      card.classList.remove("filtering-in");
      if (card.classList.contains("hidden")) continue;
      card.style.setProperty("--fi", String(index++));
      // Forcer un reflow pour que l'animation reparte depuis le debut.
      void card.offsetWidth;
      card.classList.add("filtering-in");
    }
  });
}

/**
 * Revelations directionnelles : le texte arrive de la gauche, les images
 * se devoilent par balayage, le reste monte. La direction est deduite du
 * type d'element, sans classe a poser dans le markup.
 */
function initRevealDirections() {
  if (prefersReducedMotion.matches) return;
  document.querySelectorAll(".about-text .section-header").forEach((el) => {
    el.classList.add("from-left");
  });
  // Ces elements recoivent .reveal apres la creation de l'observateur : il
  // faut les lui donner explicitement, sinon ils restent masques a jamais.
  //
  // .wipe-host et non .wipe : le balayage doit porter sur l'image, pas sur
  // le cadre observe. Un clip-path sur l'element observe le reduit a une
  // aire nulle, IntersectionObserver rapporte alors intersectionRatio 0 et
  // n'ajoute jamais .visible, donc le clip n'est jamais leve. Impasse
  // circulaire mesuree : le portrait restait invisible en permanence.
  document.querySelectorAll(".photo-main").forEach((el) => {
    el.classList.add("reveal", "wipe-host");
    observer.observe(el);
  });
}

/** Fait apparaitre la pilule WhatsApp, puis la replie sur son icone. */
function initWhatsappFab() {
  const fab = document.querySelector(".wa-fab");
  if (!fab) return;

  // Affichage differe : la pilule ne doit pas concurrencer le hero a
  // l'arrivee sur la page.
  setTimeout(() => fab.classList.add("visible"), 1400);
  setTimeout(() => fab.classList.add("collapsed"), 5200);
}

initScrollMotion();
initCardTilt();
initFilterMotion();
initRevealDirections();
initWhatsappFab();
