import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api';
import { Plus, Download, Trash2, FileText, Code, GraduationCap, Lightbulb, Search } from 'lucide-react';

interface Resource {
  id: string;
  title: string;
  description: string;
  category: string;
  module_name: string;
  promotion: string;
  file_name: string;
  uploaded_by_name: string;
  created_at: string;
}

export default function Library() {
  const { isDelegate } = useAuth();
  const [resources, setResources] = useState<Resource[]>([]);
  const [showUpload, setShowUpload] = useState(false);
  const [filter, setFilter] = useState('');
  const [search, setSearch] = useState('');
  const [form, setForm] = useState({ title: '', description: '', category: 'exam', module_name: '', promotion: '' });
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    loadResources();
  }, [filter, search]);

  const loadResources = async () => {
    const params = new URLSearchParams();
    if (filter) params.set('category', filter);
    if (search) params.set('search', search);
    const res = await api.get(`/library?${params.toString()}`);
    setResources(res.data);
  };

  const uploadResource = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return alert('Fichier requis');
    setUploading(true);
    const formData = new FormData();
    formData.append('file', file);
    Object.entries(form).forEach(([key, val]) => {
      if (val) formData.append(key, val);
    });
    try {
      await api.post('/library', formData);
      setForm({ title: '', description: '', category: 'exam', module_name: '', promotion: '' });
      setFile(null);
      setShowUpload(false);
      loadResources();
    } catch (err: any) {
      alert(err.response?.data?.error || 'Erreur');
    } finally {
      setUploading(false);
    }
  };

  const downloadResource = (id: string) => {
    window.open(`/api/library/${id}/download`, '_blank');
  };

  const deleteResource = async (id: string) => {
    if (!confirm('Supprimer cette ressource ?')) return;
    await api.delete(`/library/${id}`);
    loadResources();
  };

  const categoryConfig: Record<string, { icon: any; label: string }> = {
    exam: { icon: FileText, label: 'Examens' },
    script: { icon: Code, label: 'Scripts' },
    summary: { icon: GraduationCap, label: 'Résumés' },
    guide: { icon: Lightbulb, label: 'Guides' },
  };

  const filters = [
    { key: '', label: 'Toutes' },
    { key: 'exam', label: 'Examens' },
    { key: 'script', label: 'Scripts' },
    { key: 'summary', label: 'Résumés' },
    { key: 'guide', label: 'Guides' },
  ];

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900 tracking-tight">Bibliothèque des Promotions</h1>
          <p className="text-sm text-gray-500 mt-1">Ressources centralisées et organisées</p>
        </div>
        <button onClick={() => setShowUpload(true)} className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-tan text-white text-sm font-medium rounded-lg hover:bg-tan-light transition-all duration-200 active:scale-[0.98]">
          <Plus size={16} /> Ajouter une ressource
        </button>
      </div>

      {/* Search and filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
          <input
            type="text"
            placeholder="Rechercher une ressource..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900/10 focus:border-gray-400 transition-all duration-200"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {filters.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setFilter(key)}
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-150 ${
                filter === key
                  ? 'bg-tan text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {showUpload && (
        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
          <h3 className="text-base font-semibold text-gray-900 mb-4">Ajouter une ressource</h3>
          <form onSubmit={uploadResource} className="space-y-4">
            <input
              type="text"
              placeholder="Titre"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900/10 focus:border-gray-400 transition-all duration-200"
              required
            />
            <textarea
              placeholder="Description (optionnel)"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900/10 focus:border-gray-400 transition-all duration-200"
              rows={2}
            />
            <div className="grid grid-cols-3 gap-4">
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-900/10 focus:border-gray-400 transition-all duration-200"
                required
              >
                <option value="exam">📄 Examen</option>
                <option value="script">💻 Script</option>
                <option value="summary">📝 Résumé</option>
                <option value="guide">💡 Guide</option>
              </select>
              <input
                type="text"
                placeholder="Module (ex: Algo)"
                value={form.module_name}
                onChange={(e) => setForm({ ...form, module_name: e.target.value })}
                className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900/10 focus:border-gray-400 transition-all duration-200"
              />
              <input
                type="text"
                placeholder="Promotion (ex: 2024)"
                value={form.promotion}
                onChange={(e) => setForm({ ...form, promotion: e.target.value })}
                className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900/10 focus:border-gray-400 transition-all duration-200"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Fichier (max 50MB)</label>
              <input
                type="file"
                onChange={(e) => setFile(e.target.files?.[0] || null)}
                className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-900/10 focus:border-gray-400 transition-all duration-200"
                required
              />
            </div>
            <div className="flex gap-2 pt-2">
              <button type="submit" disabled={uploading} className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-tan text-white text-sm font-medium rounded-lg hover:bg-tan-light transition-all duration-200 disabled:opacity-50">
                {uploading ? 'Envoi...' : 'Ajouter'}
              </button>
              <button type="button" onClick={() => setShowUpload(false)} className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-white text-gray-900 text-sm font-medium rounded-lg border border-gray-200 hover:bg-gray-50 transition-all duration-200">Annuler</button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {resources.map((resource) => {
          const config = categoryConfig[resource.category] || categoryConfig.exam;
          const Icon = config.icon;
          return (
            <div key={resource.id} className="bg-white rounded-xl border border-gray-200 p-6 transition-all duration-200 group">
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                  <Icon className="text-gray-600" size={18} />
                </div>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => downloadResource(resource.id)} className="p-1.5 text-gray-400 hover:text-gray-900 rounded-lg hover:bg-gray-100">
                    <Download size={15} />
                  </button>
                  {isDelegate && (
                    <button onClick={() => deleteResource(resource.id)} className="p-1.5 text-gray-400 hover:text-red-500 rounded-lg hover:bg-gray-100">
                      <Trash2 size={15} />
                    </button>
                  )}
                </div>
              </div>
              <h3 className="text-sm font-semibold text-gray-900 mb-1">{resource.title}</h3>
              {resource.description && <p className="text-xs text-gray-500 mb-3 leading-relaxed">{resource.description}</p>}
              <div className="flex flex-wrap gap-1.5 mb-3">
                {resource.module_name && <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-gray-100 text-gray-600 border border-gray-200">{resource.module_name}</span>}
                {resource.promotion && <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-gray-100 text-gray-600 border border-gray-200">{resource.promotion}</span>}
              </div>
              <p className="text-xs text-gray-400">Par {resource.uploaded_by_name}</p>
            </div>
          );
        })}
        {resources.length === 0 && (
          <p className="text-gray-400 col-span-3 text-center py-12 text-sm">Aucune ressource pour le moment</p>
        )}
      </div>
    </div>
  );
}
