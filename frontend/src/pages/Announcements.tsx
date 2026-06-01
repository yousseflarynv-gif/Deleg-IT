import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api';
import { Plus, Trash2, AlertTriangle, ArrowUp, Minus, ArrowDown } from 'lucide-react';

interface Announcement {
  id: string;
  title: string;
  content: string;
  priority: string;
  category: string;
  delegate_name: string;
  created_at: string;
}

export default function Announcements() {
  const { isDelegate } = useAuth();
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [showCreate, setShowCreate] = useState(false);
  const [filter, setFilter] = useState('');
  const [form, setForm] = useState({ title: '', content: '', priority: 'normal', category: '' });

  useEffect(() => {
    loadAnnouncements();
  }, [filter]);

  const loadAnnouncements = async () => {
    const params = filter ? `?priority=${filter}` : '';
    const res = await api.get(`/announcements${params}`);
    setAnnouncements(res.data);
  };

  const createAnnouncement = async (e: React.FormEvent) => {
    e.preventDefault();
    await api.post('/announcements', form);
    setForm({ title: '', content: '', priority: 'normal', category: '' });
    setShowCreate(false);
    loadAnnouncements();
  };

  const deleteAnnouncement = async (id: string) => {
    if (!confirm('Supprimer cette annonce ?')) return;
    await api.delete(`/announcements/${id}`);
    loadAnnouncements();
  };

  const priorityConfig: Record<string, { icon: any; color: string; border: string; label: string }> = {
    urgent: { icon: AlertTriangle, color: 'text-red-600', border: 'border-red-200 bg-red-50/50', label: 'Urgent' },
    high: { icon: ArrowUp, color: 'text-amber-600', border: 'border-amber-200 bg-amber-50/50', label: 'Important' },
    normal: { icon: Minus, color: 'text-gray-600', border: 'border-gray-200 bg-white', label: 'Normal' },
    low: { icon: ArrowDown, color: 'text-gray-400', border: 'border-gray-100 bg-gray-50/50', label: 'Faible' },
  };

  const filters = [
    { key: '', label: 'Toutes' },
    { key: 'urgent', label: 'Urgent' },
    { key: 'high', label: 'Important' },
    { key: 'normal', label: 'Normal' },
    { key: 'low', label: 'Faible' },
  ];

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900 tracking-tight">Hub de Diffusion</h1>
          <p className="text-sm text-gray-500 mt-1">Notifications intelligentes « Zéro Bruit »</p>
        </div>
        {isDelegate && (
          <button onClick={() => setShowCreate(true)} className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-tan text-white text-sm font-medium rounded-lg hover:bg-tan-light transition-all duration-200 active:scale-[0.98]">
            <Plus size={16} /> Nouvelle annonce
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {filters.map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setFilter(key)}
            className={`px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all duration-150 ${
              filter === key
                ? 'bg-tan text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {showCreate && (
        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
          <h3 className="text-base font-semibold text-gray-900 mb-4">Publier une annonce</h3>
          <form onSubmit={createAnnouncement} className="space-y-4">
            <input
              type="text"
              placeholder="Titre de l'annonce"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900/10 focus:border-gray-400 transition-all duration-200"
              required
            />
            <textarea
              placeholder="Contenu de l'annonce"
              value={form.content}
              onChange={(e) => setForm({ ...form, content: e.target.value })}
              className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900/10 focus:border-gray-400 transition-all duration-200"
              rows={4}
              required
            />
            <div className="grid grid-cols-2 gap-4">
              <select
                value={form.priority}
                onChange={(e) => setForm({ ...form, priority: e.target.value })}
                className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-900/10 focus:border-gray-400 transition-all duration-200"
              >
                <option value="urgent">🔴 Urgent</option>
                <option value="high">🟠 Important</option>
                <option value="normal">🔵 Normal</option>
                <option value="low">⚪ Faible</option>
              </select>
              <input
                type="text"
                placeholder="Catégorie (ex: Cours, Stage)"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900/10 focus:border-gray-400 transition-all duration-200"
              />
            </div>
            <div className="flex gap-2 pt-2">
              <button type="submit" className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-tan text-white text-sm font-medium rounded-lg hover:bg-tan-light transition-all duration-200">Publier</button>
              <button type="button" onClick={() => setShowCreate(false)} className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-white text-gray-900 text-sm font-medium rounded-lg border border-gray-200 hover:bg-gray-50 transition-all duration-200">Annuler</button>
            </div>
          </form>
        </div>
      )}

      <div className="space-y-3">
        {announcements.map((ann) => {
          const config = priorityConfig[ann.priority] || priorityConfig.normal;
          const Icon = config.icon;
          return (
            <div key={ann.id} className={`rounded-xl border p-5 ${config.border} transition-all duration-150`}>
              <div className="flex justify-between items-start gap-4">
                <div className="flex items-start gap-3 flex-1">
                  <div className="mt-0.5">
                    <Icon className={config.color} size={18} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-semibold text-gray-900">{ann.title}</h3>
                    <p className="text-sm text-gray-600 mt-1.5 whitespace-pre-wrap leading-relaxed">{ann.content}</p>
                    <div className="flex items-center gap-3 mt-3 text-xs text-gray-400">
                      <span className="font-medium">{ann.delegate_name}</span>
                      <span>{new Date(ann.created_at).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</span>
                      {ann.category && <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-gray-100 text-gray-600 border border-gray-200">{ann.category}</span>}
                    </div>
                  </div>
                </div>
                {isDelegate && (
                  <button onClick={() => deleteAnnouncement(ann.id)} className="text-gray-300 hover:text-red-500 transition-colors p-1">
                    <Trash2 size={15} />
                  </button>
                )}
              </div>
            </div>
          );
        })}
        {announcements.length === 0 && (
          <p className="text-gray-400 text-center py-12 text-sm">Aucune annonce pour le moment</p>
        )}
      </div>
    </div>
  );
}
