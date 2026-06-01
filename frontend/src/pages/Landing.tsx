import { Link } from 'react-router-dom';
import { FolderUp, Wallet, Vote, Megaphone, BookOpen, ArrowRight, Shield } from 'lucide-react';
import AnimatedLogo from '../components/AnimatedLogo';
import ScrollReveal from '../components/ScrollReveal';

export default function Landing() {
  const features = [
    {
      icon: FolderUp,
      title: 'Collecteur Intelligent',
      description: 'Collectez et classez automatiquement les fichiers de votre promotion. Fini le chaos des groupes WhatsApp.',
    },
    {
      icon: Wallet,
      title: 'Trésorerie Transparente',
      description: 'Suivez chaque cotisation en temps réel. Chaque étudiant voit son statut, chaque MAD est tracé.',
    },
    {
      icon: Vote,
      title: 'Votes Certifiés',
      description: 'Des votes sécurisés avec authentification institutionnelle. Un étudiant, une voix, zéro triche.',
    },
    {
      icon: Megaphone,
      title: 'Annonces Zéro Bruit',
      description: 'Diffusez par priorité. Les étudiants voient ce qui compte, quand ça compte.',
    },
    {
      icon: BookOpen,
      title: 'Bibliothèque Partagée',
      description: 'Examens, résumés, scripts — tout centralisé et organisé par module et promotion.',
    },
    {
      icon: Shield,
      title: 'Sécurisé par Design',
      description: 'Authentification institutionnelle, données chiffrées, accès par rôle. Votre promotion est protégée.',
    },
  ];

  return (
    <div className="min-h-screen bg-plum">
      {/* Navigation */}
      <nav className="max-w-7xl mx-auto px-4 py-6 flex items-center justify-between">
        <AnimatedLogo variant="dark" size="sm" />
        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">Fonctionnalités</a>
          <a href="#how" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">Comment ça marche</a>
          <a href="#cta" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">Contact</a>
        </div>
        <div className="flex items-center gap-2 md:gap-3">
          <Link to="/login" className="text-xs md:text-sm text-gray-600 hover:text-gray-900 transition-colors px-2 md:px-3 py-2">
            Connexion
          </Link>
          <Link to="/register" className="text-xs md:text-sm bg-tan text-white font-medium px-3 md:px-4 py-2 rounded-full hover:bg-tan-light transition-colors">
            S'inscrire
          </Link>
        </div>
      </nav>

      {/* Colored line separator */}
      <div className="max-w-7xl mx-auto px-4">
        <div className="h-[2px] bg-gradient-to-r from-tan via-cream to-tan-light rounded-full" />
      </div>

      {/* Hero Section */}
      <section className="w-full px-4 md:px-8 lg:px-16 pt-10 md:pt-16 pb-16 md:pb-24 relative overflow-hidden">
        {/* Decorative shapes */}

        {/* Sparkle stars - above the heading */}
        <div className="absolute top-14 left-[22%] hidden md:block">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M12 2L14 10L22 12L14 14L12 22L10 14L2 12L10 10L12 2Z" fill="#f5d060"/>
          </svg>
        </div>
        <div className="absolute top-10 left-[26%] hidden md:block">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <path d="M12 2L14 10L22 12L14 14L12 22L10 14L2 12L10 10L12 2Z" fill="#b8d4b8"/>
          </svg>
        </div>

        {/* Diamond shape - left of heading */}
        <div className="absolute top-28 left-[10%] hidden md:block">
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
            <rect x="5" y="0" width="6" height="6" transform="rotate(45 5 0)" fill="#1a1a1a"/>
          </svg>
        </div>

        {/* Peach/salmon organic blob - right side */}
        <div className="absolute top-20 right-4 w-36 h-44 hidden lg:block">
          <svg viewBox="0 0 160 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M80 15C115 15 140 45 145 80C150 115 130 155 95 170C60 185 25 160 15 125C5 90 45 15 80 15Z" fill="#f8dcc8"/>
            <circle cx="55" cy="70" r="2.5" fill="#1a1a1a"/>
            <circle cx="75" cy="60" r="2.5" fill="#1a1a1a"/>
            <circle cx="95" cy="75" r="2.5" fill="#1a1a1a"/>
            <circle cx="65" cy="95" r="2.5" fill="#1a1a1a"/>
            <circle cx="85" cy="90" r="2.5" fill="#1a1a1a"/>
            <circle cx="105" cy="95" r="2.5" fill="#1a1a1a"/>
            <circle cx="50" cy="115" r="2.5" fill="#1a1a1a"/>
            <circle cx="75" cy="115" r="2.5" fill="#1a1a1a"/>
            <circle cx="95" cy="125" r="2.5" fill="#1a1a1a"/>
            <circle cx="60" cy="135" r="2.5" fill="#1a1a1a"/>
            <circle cx="85" cy="140" r="2.5" fill="#1a1a1a"/>
            <circle cx="110" cy="115" r="2.5" fill="#1a1a1a"/>
            <path d="M82 15C82 8 87 4 92 7C97 10 94 16 90 15C86 14 88 9 92 10" stroke="#1a1a1a" strokeWidth="2" strokeLinecap="round" fill="none"/>
          </svg>
        </div>

        {/* "Efficace" label with star - above character */}
        <div className="absolute top-12 right-[35%] hidden lg:flex items-center gap-2">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M12 2L14 10L22 12L14 14L12 22L10 14L2 12L10 10L12 2Z" fill="#1a1a1a"/>
          </svg>
          <span className="text-xl text-gray-700 font-[Caveat]">Efficace</span>
        </div>

        {/* Small cross/plus signs scattered */}
        <div className="absolute bottom-20 left-[40%] text-gray-300 text-xs hidden md:block">+</div>
        <div className="absolute bottom-32 left-[35%] text-gray-300 text-xs hidden md:block">+</div>
        <div className="absolute bottom-10 left-1/2 text-gray-900 text-xs hidden md:block">+</div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center relative z-10">
          {/* Left - Text */}
          <ScrollReveal direction="up">
          <div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-gray-900 leading-[1.1] tracking-tight">
              Simplifiez la gestion de votre promotion
            </h1>
            <p className="mt-4 md:mt-6 text-gray-500 text-lg leading-relaxed max-w-md font-[Caveat] text-xl">
              Deleg-IT centralise la collecte de fichiers, la trésorerie, les votes et les annonces. Une plateforme pensée pour les délégués étudiants.
            </p>
            <div className="mt-8">
              <Link
                to="/register"
                className="inline-flex items-center gap-2 px-6 py-3 border-2 border-gray-900 text-gray-900 font-medium rounded-full hover:bg-tan hover:text-white transition-all duration-200 text-sm"
              >
                Commencer gratuitement
              </Link>
            </div>
          </div>
          </ScrollReveal>

          {/* Right - Illustration area */}
          <ScrollReveal direction="right" delay={200}>
          <div className="relative flex items-center justify-center">
              {/* "Confiance" label near the orange planet */}
              <div className="absolute bottom-[30%] left-[10%] hidden lg:flex items-center gap-1.5 z-10">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M12 2L13.5 9.5L21 12L13.5 14.5L12 22L10.5 14.5L3 12L10.5 9.5L12 2Z" fill="#f97316"/></svg>
                <span className="text-lg text-gray-700 font-[Caveat]">Confiance</span>
              </div>
              <img
                src="/characters/astronaut-flag.svg"
                alt="Astronaut planting a flag"
                className="w-[260px] md:w-[380px] h-auto"
              />
          </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Trusted by bar */}
      <section className="border-y border-gray-200 bg-white relative">
        <div className="max-w-6xl mx-auto px-6 py-8">
          <div className="flex flex-wrap items-center justify-center gap-10 opacity-50">
            {['INPT', 'ENSIAS', 'EMI', 'EHTP', 'ENSA'].map((name) => (
              <span key={name} className="text-lg font-semibold text-gray-900 tracking-wide">{name}</span>
            ))}
          </div>
        </div>
      </section>

      {/* About / Value prop */}
      <section className="max-w-6xl mx-auto px-6 py-24 relative">
        {/* Organic shape - left bottom, no overlap with content */}
        <div className="absolute bottom-8 left-4 w-20 h-28 hidden lg:block">
          <svg viewBox="0 0 140 180" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M70 10C105 10 125 40 128 70C131 100 115 140 85 155C55 170 20 145 12 110C4 75 35 10 70 10Z" fill="#f8dcc8"/>
            <circle cx="50" cy="60" r="2" fill="#1a1a1a"/>
            <circle cx="70" cy="50" r="2" fill="#1a1a1a"/>
            <circle cx="90" cy="65" r="2" fill="#1a1a1a"/>
            <circle cx="55" cy="85" r="2" fill="#1a1a1a"/>
            <circle cx="75" cy="80" r="2" fill="#1a1a1a"/>
            <circle cx="95" cy="85" r="2" fill="#1a1a1a"/>
            <circle cx="45" cy="105" r="2" fill="#1a1a1a"/>
            <circle cx="70" cy="105" r="2" fill="#1a1a1a"/>
            <circle cx="85" cy="115" r="2" fill="#1a1a1a"/>
            <circle cx="60" cy="125" r="2" fill="#1a1a1a"/>
            <circle cx="80" cy="130" r="2" fill="#1a1a1a"/>
            <path d="M72 10C72 4 76 1 80 3C84 6 82 11 79 10C76 9 77 5 80 6" stroke="#1a1a1a" strokeWidth="1.8" strokeLinecap="round" fill="none"/>
          </svg>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="inline-block px-3 py-1 bg-cream-light/30 text-tan text-xs font-semibold rounded-full uppercase tracking-wide">
              À propos
            </span>
            <img
              src="/characters/astronaut-floating.svg"
              alt="Astronaut floating in space"
              className="w-[260px] md:w-[360px] h-auto mt-6"
            />
          </div>
          <div>
            <ScrollReveal direction="up">
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 tracking-tight leading-tight">
              Une passion pour l'efficacité étudiante & la simplicité
            </h2>
            <p className="mt-6 text-gray-500 leading-relaxed font-[Caveat] text-xl">
              Nous croyons que gérer une promotion ne devrait pas être un casse-tête. Deleg-IT est né de la frustration des délégués face aux outils dispersés — WhatsApp, Excel, emails perdus. Notre mission : un seul outil, zéro friction.
            </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="bg-white py-24 relative">
        {/* Decorative label */}
        <div className="absolute top-16 right-12 hidden md:flex items-center gap-1.5">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M12 2L13.5 9.5L21 12L13.5 14.5L12 22L10.5 14.5L3 12L10.5 9.5L12 2Z" fill="#1a1a1a"/></svg>
          <span className="text-lg text-gray-700 font-[Caveat]">Puissant</span>
        </div>
        {/* Decorative label - bottom left */}
        <div className="absolute bottom-20 left-8 hidden md:flex items-center gap-1.5">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M12 2L13.5 9.5L21 12L13.5 14.5L12 22L10.5 14.5L3 12L10.5 9.5L12 2Z" fill="#1a1a1a"/></svg>
          <span className="text-lg text-gray-700 font-[Caveat]">Simple</span>
        </div>
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="inline-block px-3 py-1 bg-cream-light/30 text-tan text-xs font-semibold rounded-full uppercase tracking-wide mb-4">
              Fonctionnalités
            </span>
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 tracking-tight">
              Tout ce dont un délégué a besoin
            </h2>
            <p className="mt-4 text-gray-500 text-lg font-[Caveat] text-xl">
              Une suite complète d'outils pensés pour simplifier la gestion au quotidien.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map(({ icon: Icon, title, description }, index) => (
              <ScrollReveal key={title} delay={index * 100} direction="up">
              <div
                className="group p-6 rounded-2xl border border-gray-100 hover:border-cream hover:shadow-md transition-all duration-300 bg-plum h-full"
              >
                <div className="w-11 h-11 bg-cream-light/20 border border-cream-light rounded-xl flex items-center justify-center mb-5 group-hover:bg-cream-light/30 transition-colors">
                  <Icon className="text-tan" size={20} />
                </div>
                <h3 className="text-base font-semibold text-gray-900 mb-2">{title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed font-[Caveat] text-base">{description}</p>
              </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="py-24 bg-plum relative">
        {/* Decorative label */}
        <div className="absolute top-12 right-16 hidden md:flex items-center gap-1.5">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M12 2L13.5 9.5L21 12L13.5 14.5L12 22L10.5 14.5L3 12L10.5 9.5L12 2Z" fill="#1a1a1a"/></svg>
          <span className="text-lg text-gray-700 font-[Caveat]">Rapide</span>
        </div>
        {/* Decorative label - bottom */}
        <div className="absolute bottom-16 left-12 hidden md:flex items-center gap-1.5">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M12 2L13.5 9.5L21 12L13.5 14.5L12 22L10.5 14.5L3 12L10.5 9.5L12 2Z" fill="#1a1a1a"/></svg>
          <span className="text-lg text-gray-700 font-[Caveat]">Intuitif</span>
        </div>
        <div className="max-w-5xl mx-auto px-6">
          <div className="mb-16">
            <span className="inline-block px-3 py-1 bg-cream-light/30 text-tan text-xs font-semibold rounded-full uppercase tracking-wide mb-4">
              Comment ça marche
            </span>
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 tracking-tight">
              Simple comme 1, 2, 3
            </h2>
          </div>

          <div className="relative">
            {/* Connecting line */}
            <div className="hidden md:block absolute top-10 left-[15%] right-[15%] h-[1px] border-t-2 border-dashed border-cream" />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
              {[
                { step: '01', title: 'Créez votre compte', desc: 'Inscrivez-vous avec votre email institutionnel. Votre rôle est automatiquement détecté.' },
                { step: '02', title: 'Configurez votre promo', desc: 'Invitez vos étudiants, créez vos premières collectes et campagnes.' },
                { step: '03', title: 'Gérez sans stress', desc: 'Fichiers, paiements, votes, annonces — tout centralisé en un seul endroit.' },
              ].map(({ step, title, desc }) => (
                <div key={step} className="relative">
                  <div className="w-20 h-20 rounded-full bg-white border-2 border-cream flex items-center justify-center mb-6 shadow-sm">
                    <span className="text-tan font-bold text-lg">{step}</span>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{title}</h3>
                  <p className="text-gray-500 leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="cta" className="py-24 bg-plum relative overflow-hidden">
        {/* Decorative labels */}
        <div className="absolute top-16 left-12 hidden md:flex items-center gap-1.5">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M12 2L13.5 9.5L21 12L13.5 14.5L12 22L10.5 14.5L3 12L10.5 9.5L12 2Z" fill="#1a1a1a"/></svg>
          <span className="text-lg text-gray-700 font-[Caveat]">Gratuit</span>
        </div>
        <div className="absolute bottom-8 right-12 hidden md:flex items-center gap-1.5">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none"><path d="M12 2L13.5 9.5L21 12L13.5 14.5L12 22L10.5 14.5L3 12L10.5 9.5L12 2Z" fill="#1a1a1a"/></svg>
          <span className="text-base text-gray-600 font-[Caveat]">Sécurisé</span>
        </div>
        {/* Robot character - right */}
        <img
          src="/characters/robot.svg"
          alt=""
          className="absolute right-12 top-1/2 -translate-y-1/2 w-[280px] h-auto hidden lg:block"
        />
        {/* Teaming up character - left */}
        <img
          src="/characters/teaming-up.svg"
          alt=""
          className="absolute left-12 top-1/2 -translate-y-1/2 w-[280px] h-auto hidden lg:block"
        />
        <div className="max-w-3xl mx-auto px-6 text-center relative z-10">
          <ScrollReveal direction="up">
          <div className="flex justify-center mb-8">
            <AnimatedLogo variant="dark" size="lg" />
          </div>
          <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 tracking-tight">
            Prêt à professionnaliser votre délégation ?
          </h2>
          <p className="mt-4 text-gray-500 text-lg font-[Caveat] text-xl">
            Rejoignez les délégués qui ont choisi l'efficacité.
          </p>
          <div className="mt-10">
            <Link
              to="/register"
              className="inline-flex items-center gap-2 px-8 py-4 bg-tan text-white font-semibold rounded-full hover:bg-tan-light transition-all duration-200 active:scale-[0.98]"
            >
              Créer mon compte
              <ArrowRight size={18} />
            </Link>
          </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-plum border-t border-gray-200 py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <AnimatedLogo variant="dark" size="sm" />
          <p className="text-sm text-gray-500">© 2026 Deleg-IT. Tous droits réservés.</p>
        </div>
      </footer>
    </div>
  );
}
