import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ArrowRight } from 'lucide-react';
import AnimatedLogo from '../components/AnimatedLogo';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate('/app');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Erreur de connexion');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-plum">
      {/* Left panel - Branding with characters */}
      <div className="hidden lg:flex lg:w-1/2 bg-tan text-white flex-col justify-between p-12 relative overflow-hidden">
        {/* Character in the burgundy panel */}
        <img
          src="/characters/teaming-up.svg"
          alt=""
          className="absolute bottom-8 right-8 w-[200px] h-auto opacity-25 invert"
        />

        {/* Decorative handwritten labels */}
        <div className="absolute top-24 right-12 flex items-center gap-1.5">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M12 2L13.5 9.5L21 12L13.5 14.5L12 22L10.5 14.5L3 12L10.5 9.5L12 2Z" fill="white"/></svg>
          <span className="text-lg text-white/60 font-[Caveat]">Sécurisé</span>
        </div>
        <div className="absolute bottom-32 left-12 flex items-center gap-1.5">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M12 2L13.5 9.5L21 12L13.5 14.5L12 22L10.5 14.5L3 12L10.5 9.5L12 2Z" fill="white"/></svg>
          <span className="text-lg text-white/60 font-[Caveat]">Efficace</span>
        </div>

        <div className="relative z-10">
          <AnimatedLogo variant="light" size="md" />
        </div>

        <div className="max-w-md relative z-10">
          <h2 className="text-4xl font-semibold leading-tight tracking-tight">
            Professionnaliser l'administration étudiante
          </h2>
          <p className="mt-4 text-white/50 text-lg leading-relaxed font-[Caveat] text-xl">
            Une plateforme complète pour gérer votre promotion : collectes, trésorerie, votes et annonces en un seul endroit.
          </p>
        </div>

        <p className="text-sm text-white/30 relative z-10">
          © 2026 Deleg-IT. Tous droits réservés.
        </p>
      </div>

      {/* Right panel - Form */}
      <div className="flex-1 flex items-center justify-center p-8 relative overflow-hidden">
        {/* Character in the cream panel - top right */}
        <img
          src="/characters/astronaut-floating.svg"
          alt=""
          className="absolute top-20 -right-4 w-[220px] h-auto opacity-30"
        />
        {/* Subtle decorative elements */}
        <div className="absolute top-8 right-8 hidden md:flex items-center gap-1.5">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M12 2L13.5 9.5L21 12L13.5 14.5L12 22L10.5 14.5L3 12L10.5 9.5L12 2Z" fill="#1a1a1a"/></svg>
          <span className="text-base text-gray-500 font-[Caveat]">Confiance</span>
        </div>
        <div className="absolute bottom-12 left-12 hidden md:flex items-center gap-1.5">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none"><path d="M12 2L13.5 9.5L21 12L13.5 14.5L12 22L10.5 14.5L3 12L10.5 9.5L12 2Z" fill="#1a1a1a"/></svg>
          <span className="text-base text-gray-400 font-[Caveat]">Simple</span>
        </div>

        <div className="w-full max-w-[400px]">
          {/* Back to landing */}
          <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-900 mb-6 transition-colors">
            <ArrowRight size={14} className="rotate-180" />
            <span>Retour à l'accueil</span>
          </Link>

          {/* Mobile logo */}
          <div className="lg:hidden mb-10">
            <AnimatedLogo size="md" variant="dark" />
          </div>

          <div className="mb-8">
            <h1 className="text-2xl font-semibold text-gray-900 tracking-tight">Connexion</h1>
            <p className="text-gray-500 mt-2 text-sm">Entrez vos identifiants pour accéder à votre espace</p>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Email institutionnel</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="prenom.nom@inpt.ac.ma"
                className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900/10 focus:border-gray-400 transition-all duration-200"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Mot de passe</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900/10 focus:border-gray-400 transition-all duration-200"
                required
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 w-full py-3 bg-tan text-white text-sm font-medium rounded-lg hover:bg-tan-light transition-all duration-200 active:scale-[0.98] disabled:opacity-50"
            >
              {loading ? 'Connexion...' : 'Se connecter'}
              {!loading && <ArrowRight size={16} />}
            </button>
          </form>

          <p className="text-center text-sm text-gray-500 mt-8">
            Pas encore de compte ?{' '}
            <Link to="/register" className="text-gray-900 font-medium hover:underline">S'inscrire</Link>
          </p>

          <div className="mt-10 p-4 bg-white rounded-xl border border-gray-100">
            <p className="text-xs font-medium text-gray-700 mb-1 font-[Caveat] text-sm">Compte démo délégué</p>
            <p className="text-xs text-gray-500">Email: delegate@inpt.ac.ma</p>
            <p className="text-xs text-gray-500">Mot de passe: delegate123</p>
          </div>
        </div>
      </div>
    </div>
  );
}
