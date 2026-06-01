import { useAuth } from '../context/AuthContext';
import { FolderUp, Wallet, Vote, Megaphone, BookOpen, ArrowRight, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const { user, isDelegate } = useAuth();

  const modules = [
    {
      to: '/app/collector',
      icon: FolderUp,
      title: 'Collecteur Intelligent',
      description: 'Collecte et classement automatique des fichiers étudiants',
      tag: 'Fichiers',
    },
    {
      to: '/app/treasury',
      icon: Wallet,
      title: 'Trésorerie',
      description: 'Suivi des cotisations et gestion financière',
      tag: 'Finance',
    },
    {
      to: '/app/votes',
      icon: Vote,
      title: 'Vote Sécurisé',
      description: 'Votes certifiés avec authentification institutionnelle',
      tag: 'Décisions',
    },
    {
      to: '/app/announcements',
      icon: Megaphone,
      title: 'Hub de Diffusion',
      description: 'Notifications prioritaires sans bruit',
      tag: 'Communication',
    },
    {
      to: '/app/library',
      icon: BookOpen,
      title: 'Bibliothèque',
      description: 'Ressources centralisées et organisées par promotion',
      tag: 'Ressources',
    },
  ];

  return (
    <div>
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-3xl font-semibold text-gray-900 tracking-tight">
          Bienvenue, {user?.full_name}
        </h1>
        <p className="text-gray-500 mt-2">
          {isDelegate
            ? 'Gérez votre promotion efficacement avec Deleg-IT'
            : 'Accédez aux services de votre délégué'}
        </p>
      </div>

      {/* Delegate badge */}
      {isDelegate && (
        <div className="mb-8 flex items-center gap-3 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl">
          <div className="w-9 h-9 bg-tan rounded-lg flex items-center justify-center">
            <Shield className="text-white" size={18} />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900">Mode Délégué actif</p>
            <p className="text-xs text-gray-500">
              Vous avez accès aux fonctionnalités de gestion avancées
            </p>
          </div>
        </div>
      )}

      {/* Module grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {modules.map(({ to, icon: Icon, title, description, tag }) => (
          <Link
            key={to}
            to={to}
            className="bg-white rounded-xl border border-gray-200 p-6 transition-all duration-200 hover:border-gray-300 hover:shadow-sm cursor-pointer group"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center group-hover:bg-tan transition-colors duration-200">
                <Icon className="text-gray-600 group-hover:text-white transition-colors duration-200" size={20} />
              </div>
              <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-medium bg-gray-100 text-gray-600 border border-gray-200">{tag}</span>
            </div>
            <h3 className="text-base font-semibold text-gray-900 mb-1">{title}</h3>
            <p className="text-sm text-gray-500 leading-relaxed">{description}</p>
            <div className="mt-4 flex items-center gap-1 text-sm font-medium text-gray-400 group-hover:text-gray-900 transition-colors">
              <span>Ouvrir</span>
              <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
