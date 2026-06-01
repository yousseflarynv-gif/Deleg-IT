import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api';
import { Vote, Plus, Lock, CheckCircle, ArrowLeft } from 'lucide-react';

interface Poll {
  id: string;
  title: string;
  description: string;
  status: string;
  total_votes: number;
  delegate_name: string;
  ends_at: string;
  created_at: string;
}

export default function Votes() {
  const { isDelegate } = useAuth();
  const [polls, setPolls] = useState<Poll[]>([]);
  const [showCreate, setShowCreate] = useState(false);
  const [selectedPoll, setSelectedPoll] = useState<any>(null);
  const [form, setForm] = useState({ title: '', description: '', options: ['', ''], ends_at: '' });

  useEffect(() => {
    loadPolls();
  }, []);

  const loadPolls = async () => {
    const res = await api.get('/votes');
    setPolls(res.data);
  };

  const createPoll = async (e: React.FormEvent) => {
    e.preventDefault();
    const options = form.options.filter((o) => o.trim());
    if (options.length < 2) return alert('Au moins 2 options requises');
    await api.post('/votes', { ...form, options });
    setForm({ title: '', description: '', options: ['', ''], ends_at: '' });
    setShowCreate(false);
    loadPolls();
  };

  const viewPoll = async (id: string) => {
    const res = await api.get(`/votes/${id}`);
    setSelectedPoll(res.data);
  };

  const castVote = async (optionId: string) => {
    try {
      await api.post(`/votes/${selectedPoll.id}/vote`, { option_id: optionId });
      viewPoll(selectedPoll.id);
    } catch (err: any) {
      alert(err.response?.data?.error || 'Erreur');
    }
  };

  const closePoll = async (id: string) => {
    await api.patch(`/votes/${id}/close`);
    loadPolls();
    viewPoll(id);
  };

  const addOption = () => setForm({ ...form, options: [...form.options, ''] });
  const updateOption = (index: number, value: string) => {
    const options = [...form.options];
    options[index] = value;
    setForm({ ...form, options });
  };

  if (selectedPoll) {
    const totalVotes = selectedPoll.total_votes || 0;

    return (
      <div>
        <button onClick={() => setSelectedPoll(null)} className="inline-flex items-center gap-2 px-4 py-2 text-gray-600 text-sm font-medium rounded-lg hover:bg-gray-100 hover:text-gray-900 transition-all duration-200 mb-6 -ml-2">
          <ArrowLeft size={16} />
          Retour aux votes
        </button>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 mb-6">
            <div>
              <h2 className="text-2xl font-semibold text-gray-900 tracking-tight">{selectedPoll.title}</h2>
              <p className="text-sm text-gray-500 mt-1">{selectedPoll.description}</p>
              <div className="flex items-center gap-3 mt-3">
                {selectedPoll.status === 'active' ? (
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">En cours</span>
                ) : (
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-red-50 text-red-700 border border-red-200">Fermé</span>
                )}
                <span className="text-xs text-gray-400">{totalVotes} vote(s)</span>
              </div>
            </div>
            {isDelegate && selectedPoll.status === 'active' && (
              <button onClick={() => closePoll(selectedPoll.id)} className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-red-600 text-sm font-medium rounded-lg border border-red-200 hover:bg-red-50 transition-all duration-200">
                <Lock size={15} /> Fermer le vote
              </button>
            )}
          </div>

          <div className="space-y-3">
            {selectedPoll.options?.map((option: any) => {
              const percentage = totalVotes > 0 ? Math.round((option.vote_count / totalVotes) * 100) : 0;
              const isUserVote = selectedPoll.user_vote_option === option.id;

              return (
                <div key={option.id}>
                  <div
                    className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                      isUserVote ? 'border-gray-900 bg-gray-50' :
                      selectedPoll.user_voted || selectedPoll.status === 'closed' ? 'border-gray-100 bg-gray-50/50' :
                      'border-gray-200 hover:border-gray-400 cursor-pointer'
                    }`}
                    onClick={() => {
                      if (!selectedPoll.user_voted && selectedPoll.status === 'active') {
                        castVote(option.id);
                      }
                    }}
                  >
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2.5">
                        {isUserVote && <CheckCircle className="text-gray-900" size={16} />}
                        <span className="text-sm font-medium text-gray-900">{option.label}</span>
                      </div>
                      <span className="text-sm text-gray-500 font-medium">{option.vote_count} ({percentage}%)</span>
                    </div>
                    {(selectedPoll.user_voted || selectedPoll.status === 'closed') && (
                      <div className="mt-3 bg-gray-200 rounded-full h-1.5 overflow-hidden">
                        <div
                          className="h-full bg-tan rounded-full transition-all duration-500"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {!selectedPoll.user_voted && selectedPoll.status === 'active' && (
            <p className="text-xs text-gray-400 mt-4 text-center">Cliquez sur une option pour voter</p>
          )}
          {selectedPoll.user_voted && (
            <p className="text-xs text-gray-900 font-medium mt-4 text-center">✓ Vous avez voté</p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900 tracking-tight">Système de Vote Sécurisé</h1>
          <p className="text-sm text-gray-500 mt-1">Votes certifiés avec authentification institutionnelle</p>
        </div>
        {isDelegate && (
          <button onClick={() => setShowCreate(true)} className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-tan text-white text-sm font-medium rounded-lg hover:bg-tan-light transition-all duration-200 active:scale-[0.98]">
            <Plus size={16} /> Nouveau vote
          </button>
        )}
      </div>

      {showCreate && (
        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
          <h3 className="text-base font-semibold text-gray-900 mb-4">Créer un vote</h3>
          <form onSubmit={createPoll} className="space-y-4">
            <input
              type="text"
              placeholder="Question / Titre du vote"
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
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Options</label>
              {form.options.map((opt, i) => (
                <input
                  key={i}
                  type="text"
                  placeholder={`Option ${i + 1}`}
                  value={opt}
                  onChange={(e) => updateOption(i, e.target.value)}
                  className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900/10 focus:border-gray-400 transition-all duration-200 mb-2"
                  required
                />
              ))}
              <button type="button" onClick={addOption} className="text-sm text-gray-600 hover:text-gray-900 font-medium">
                + Ajouter une option
              </button>
            </div>
            <input
              type="datetime-local"
              value={form.ends_at}
              onChange={(e) => setForm({ ...form, ends_at: e.target.value })}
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
        {polls.map((poll) => (
          <div key={poll.id} onClick={() => viewPoll(poll.id)} className="bg-white rounded-xl border border-gray-200 p-6 transition-all duration-200 hover:border-gray-300 hover:shadow-sm cursor-pointer">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                <Vote className="text-gray-600" size={18} />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-gray-900">{poll.title}</h3>
                <p className="text-xs text-gray-400">Par {poll.delegate_name}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-xs">
              {poll.status === 'active' ? (
                <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">En cours</span>
              ) : (
                <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-red-50 text-red-700 border border-red-200">Fermé</span>
              )}
              <span className="text-gray-400 font-medium">{poll.total_votes} vote(s)</span>
            </div>
          </div>
        ))}
        {polls.length === 0 && (
          <p className="text-gray-400 col-span-2 text-center py-12 text-sm">Aucun vote pour le moment</p>
        )}
      </div>
    </div>
  );
}
