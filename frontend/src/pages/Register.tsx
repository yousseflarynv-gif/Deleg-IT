import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ArrowRight } from 'lucide-react';
import AnimatedLogo from '../components/AnimatedLogo';

export default function Register() {
  const [form, setForm] = useState({ email: '', password: '', full_name: '', ine: '', promotion: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await register(form);
      navigate('/app');
    } catch (err: any) {
      setError(err.response?.data?.error || "Erreur lors de l'inscription");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left panel - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-tan text-white flex-col justify-between p-12 relative overflow-hidden">
        {/* Characters - same positioning as login page */}
        <img
          src="/characters/robot.svg"
          alt=""
          className="absolute bottom-8 right-8 w-[200px] h-auto opacity-25 invert"
        />

        {/* Handwritten labels */}
        <div className="absolute top-24 right-12 flex items-center gap-1.5">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M12 2L13.5 9.5L21 12L13.5 14.5L12 22L10.5 14.5L3 12L10.5 9.5L12 2Z" fill="white"/></svg>
          <span className="text-lg text-white/60 font-[Caveat]">Bienvenue</span>
        </div>

        <div className="relative z-10">
          <AnimatedLogo variant="light" size="md" />
        </div>

        <div className="max-w-md relative z-10">
          <h2 className="text-4xl font-semibold leading-tight tracking-tight">
            Rejoignez votre promotion
          </h2>
          <p className="mt-4 text-white/50 text-lg leading-relaxed font-[Caveat] text-xl">
            Créez votre compte pour accéder aux services de votre délégué et participer à la vie de votre promotion.
          </p>
        </div>

        <p className="text-sm text-white/30 relative z-10">
          © 2026 Deleg-IT. Tous droits réservés.
        </p>
      </div>

      {/* Right panel - Form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-plum relative overflow-hidden">
        {/* Character in the cream panel - top right */}
        <img
          src="/characters/teaming-up.svg"
          alt=""
          className="absolute top-8 -right-4 w-[220px] h-auto opacity-30"
        />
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
            <h1 className="text-2xl font-semibold text-gray-900 tracking-tight">Créer un compte</h1>
            <p className="text-gray-500 mt-2 text-sm">Remplissez vos informations pour commencer</p>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Nom complet</label>
              <input
                type="text"
                value={form.full_name}
                onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                placeholder="NOM Prénom"
                className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900/10 focus:border-gray-400 transition-all duration-200"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Email institutionnel</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="prenom.nom@etu.inpt.ac.ma"
                className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900/10 focus:border-gray-400 transition-all duration-200"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Mot de passe</label>
              <input
                type="password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="••••••••"
                className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900/10 focus:border-gray-400 transition-all duration-200"
                required
                minLength={6}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">INE</label>
                <input
                  type="text"
                  value={form.ine}
                  onChange={(e) => setForm({ ...form, ine: e.target.value })}
                  placeholder="INE001"
                  className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900/10 focus:border-gray-400 transition-all duration-200"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Promotion</label>
                <input
                  type="text"
                  value={form.promotion}
                  onChange={(e) => setForm({ ...form, promotion: e.target.value })}
                  placeholder="2024"
                  className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900/10 focus:border-gray-400 transition-all duration-200"
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 w-full py-3 bg-tan text-white text-sm font-medium rounded-lg hover:bg-tan-light transition-all duration-200 active:scale-[0.98] disabled:opacity-50"
            >
              {loading ? 'Inscription...' : "S'inscrire"}
              {!loading && <ArrowRight size={16} />}
            </button>
          </form>

          <p className="text-center text-sm text-gray-500 mt-8">
            Déjà un compte ?{' '}
            <Link to="/login" className="text-gray-900 font-medium hover:underline">Se connecter</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
