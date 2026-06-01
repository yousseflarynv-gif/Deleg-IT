import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api';
import { FolderUp, Plus, Download, Lock, FileCheck, Upload, ArrowLeft } from 'lucide-react';

interface Collection {
  id: string;
  title: string;
  description: string;
  status: string;
  deadline: string;
  file_count: number;
  delegate_name: string;
  created_at: string;
}

export default function Collector() {
  const { isDelegate } = useAuth();
  const [collections, setCollections] = useState<Collection[]>([]);
  const [showCreate, setShowCreate] = useState(false);
  const [selectedCollection, setSelectedCollection] = useState<any>(null);
  const [form, setForm] = useState({ title: '', description: '', deadline: '' });
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    loadCollections();
  }, []);

  const loadCollections = async () => {
    const res = await api.get('/collector');
    setCollections(res.data);
  };

  const createCollection = async (e: React.FormEvent) => {
    e.preventDefault();
    await api.post('/collector', form);
    setForm({ title: '', description: '', deadline: '' });
    setShowCreate(false);
    loadCollections();
  };

  const viewCollection = async (id: string) => {
    const res = await api.get(`/collector/${id}`);
    setSelectedCollection(res.data);
  };

  const uploadFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files?.[0] || !selectedCollection) return;
    setUploading(true);
    const formData = new FormData();
    formData.append('file', e.target.files[0]);
    try {
      await api.post(`/collector/${selectedCollection.id}/upload`, formData);
      viewCollection(selectedCollection.id);
    } catch (err: any) {
      alert(err.response?.data?.error || 'Erreur upload');
    } finally {
      setUploading(false);
    }
  };

  const closeCollection = async (id: string) => {
    await api.patch(`/collector/${id}/close`);
    loadCollections();
    if (selectedCollection?.id === id) {
      viewCollection(id);
    }
  };

  const downloadZip = (id: string) => {
    window.open(`/api/collector/${id}/download`, '_blank');
  };

  if (selectedCollection) {
    return (
      <div>
        <button onClick={() => setSelectedCollection(null)} className="inline-flex items-center gap-2 px-4 py-2 text-gray-600 text-sm font-medium rounded-lg hover:bg-gray-100 hover:text-gray-900 transition-all duration-200 mb-6 -ml-2">
          <ArrowLeft size={16} />
          Retour aux collectes
        </button>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 mb-6">
            <div>
              <h2 className="text-2xl font-semibold text-gray-900 tracking-tight">{selectedCollection.title}</h2>
              <p className="text-gray-500 text-sm mt-1">{selectedCollection.description}</p>
              <div className="mt-3">
                {selectedCollection.status === 'open' ? (
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">Ouverte</span>
                ) : (
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-red-50 text-red-700 border border-red-200">Fermée</span>
                )}
              </div>
            </div>
            {isDelegate && (
              <div className="flex gap-2">
                {selectedCollection.status === 'open' && (
                  <button onClick={() => closeCollection(selectedCollection.id)} className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-red-600 text-sm font-medium rounded-lg border border-red-200 hover:bg-red-50 transition-all duration-200">
                    <Lock size={15} /> Fermer
                  </button>
                )}
                <button onClick={() => downloadZip(selectedCollection.id)} className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-gray-900 text-sm font-medium rounded-lg border border-gray-200 hover:bg-gray-50 hover:border-gray-300 transition-all duration-200">
                  <Download size={15} /> ZIP
                </button>
              </div>
            )}
          </div>

          {selectedCollection.status === 'open' && (
            <div className="mb-6 p-6 border border-dashed border-gray-300 rounded-xl text-center bg-gray-50/50">
              <Upload className="mx-auto text-gray-400 mb-3" size={28} />
              <p className="text-sm text-gray-600 mb-1 font-medium">Déposer votre fichier</p>
              <p className="text-xs text-gray-400 mb-4">PDF, DOC, DOCX, JPG, PNG — max 10MB</p>
              <label className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-tan text-white text-sm font-medium rounded-lg hover:bg-tan-light transition-all duration-200 cursor-pointer">
                {uploading ? 'Envoi...' : 'Choisir un fichier'}
                <input type="file" className="hidden" onChange={uploadFile} disabled={uploading} accept=".pdf,.doc,.docx,.jpg,.jpeg,.png" />
              </label>
            </div>
          )}

          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-3">
              Fichiers déposés ({selectedCollection.files?.length || 0})
            </h3>
            <div className="space-y-2">
              {selectedCollection.files?.map((file: any) => (
                <div key={file.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100">
                  <div className="flex items-center gap-3">
                    <FileCheck className="text-emerald-500" size={18} />
                    <div>
                      <p className="text-sm font-medium text-gray-900">{file.renamed_file}</p>
                      <p className="text-xs text-gray-400">Original: {file.original_name} · Par: {file.uploader_name}</p>
                    </div>
                  </div>
                  <span className="text-xs text-gray-400 font-medium">{(file.file_size / 1024).toFixed(1)} KB</span>
                </div>
              ))}
              {(!selectedCollection.files || selectedCollection.files.length === 0) && (
                <p className="text-gray-400 text-sm text-center py-6">Aucun fichier déposé</p>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900 tracking-tight">Collecteur Intelligent</h1>
          <p className="text-sm text-gray-500 mt-1">Collecte et classement automatique des fichiers</p>
        </div>
        {isDelegate && (
          <button onClick={() => setShowCreate(true)} className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-tan text-white text-sm font-medium rounded-lg hover:bg-tan-light transition-all duration-200 active:scale-[0.98]">
            <Plus size={16} /> Nouvelle collecte
          </button>
        )}
      </div>

      {showCreate && (
        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
          <h3 className="text-base font-semibold text-gray-900 mb-4">Créer une collecte</h3>
          <form onSubmit={createCollection} className="space-y-4">
            <input
              type="text"
              placeholder="Titre de la collecte"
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
            <input
              type="datetime-local"
              value={form.deadline}
              onChange={(e) => setForm({ ...form, deadline: e.target.value })}
              className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900/10 focus:border-gray-400 transition-all duration-200"
            />
            <div className="flex gap-2 pt-2">
              <button type="submit" className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-tan text-white text-sm font-medium rounded-lg hover:bg-tan-light transition-all duration-200">Créer</button>
              <button type="button" onClick={() => setShowCreate(false)} className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-white text-gray-900 text-sm font-medium rounded-lg border border-gray-200 hover:bg-gray-50 transition-all duration-200">Annuler</button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {collections.map((col) => (
          <div key={col.id} onClick={() => viewCollection(col.id)} className="bg-white rounded-xl border border-gray-200 p-6 transition-all duration-200 hover:border-gray-300 hover:shadow-sm cursor-pointer">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                  <FolderUp className="text-gray-600" size={18} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-gray-900">{col.title}</h3>
                  <p className="text-xs text-gray-400">Par {col.delegate_name}</p>
                </div>
              </div>
              {col.status === 'open' ? (
                <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">Ouverte</span>
              ) : (
                <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-red-50 text-red-700 border border-red-200">Fermée</span>
              )}
            </div>
            <div className="flex items-center gap-4 text-xs text-gray-500">
              <span>{col.file_count} fichier(s)</span>
              {col.deadline && <span>Deadline: {new Date(col.deadline).toLocaleDateString('fr-FR')}</span>}
            </div>
          </div>
        ))}
        {collections.length === 0 && (
          <p className="text-gray-400 col-span-2 text-center py-12 text-sm">Aucune collecte pour le moment</p>
        )}
      </div>
    </div>
  );
}
