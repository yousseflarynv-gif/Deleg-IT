import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api';
import { Wallet, Plus, CheckCircle, Clock, AlertCircle, ArrowLeft } from 'lucide-react';

interface Campaign {
  id: string;
  title: string;
  description: string;
  amount: number;
  paid_count: number;
  pending_count: number;
  late_count: number;
  total_count: number;
  collected_amount: number;
  created_at: string;
}

export default function Treasury() {
  const { isDelegate } = useAuth();
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [showCreate, setShowCreate] = useState(false);
  const [selectedCampaign, setSelectedCampaign] = useState<any>(null);
  const [form, setForm] = useState({ title: '', description: '', amount: '' });
  const [students, setStudents] = useState<any[]>([]);

  useEffect(() => {
    loadCampaigns();
    if (isDelegate) loadStudents();
  }, []);

  const loadCampaigns = async () => {
    const res = await api.get('/treasury/campaigns');
    setCampaigns(res.data);
  };

  const loadStudents = async () => {
    try {
      const res = await api.get('/treasury/students');
      setStudents(res.data);
    } catch {}
  };

  const createCampaign = async (e: React.FormEvent) => {
    e.preventDefault();
    const studentIds = students.map((s) => s.id);
    await api.post('/treasury/campaigns', {
      ...form,
      amount: parseFloat(form.amount),
      student_ids: studentIds,
    });
    setForm({ title: '', description: '', amount: '' });
    setShowCreate(false);
    loadCampaigns();
  };

  const viewCampaign = async (id: string) => {
    const res = await api.get(`/treasury/campaigns/${id}`);
    setSelectedCampaign(res.data);
  };

  const updatePaymentStatus = async (paymentId: string, status: string) => {
    await api.patch(`/treasury/payments/${paymentId}`, { status });
    viewCampaign(selectedCampaign.id);
  };

  const statusIcon = (status: string) => {
    switch (status) {
      case 'paid': return <CheckCircle className="text-emerald-500" size={16} />;
      case 'pending': return <Clock className="text-amber-500" size={16} />;
      case 'late': return <AlertCircle className="text-red-500" size={16} />;
      default: return null;
    }
  };

  if (selectedCampaign) {
    return (
      <div>
        <button onClick={() => setSelectedCampaign(null)} className="inline-flex items-center gap-2 px-4 py-2 text-gray-600 text-sm font-medium rounded-lg hover:bg-gray-100 hover:text-gray-900 transition-all duration-200 mb-6 -ml-2">
          <ArrowLeft size={16} />
          Retour aux campagnes
        </button>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-2xl font-semibold text-gray-900 tracking-tight mb-1">{selectedCampaign.title}</h2>
          <p className="text-sm text-gray-500 mb-6">{selectedCampaign.description}</p>

          <div className="grid grid-cols-3 gap-3 mb-8">
            <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-xl text-center">
              <p className="text-2xl font-semibold text-emerald-700">
                {selectedCampaign.payments?.filter((p: any) => p.status === 'paid').length || 0}
              </p>
              <p className="text-xs text-emerald-600 mt-1 font-medium">Payé</p>
            </div>
            <div className="p-4 bg-amber-50 border border-amber-100 rounded-xl text-center">
              <p className="text-2xl font-semibold text-amber-700">
                {selectedCampaign.payments?.filter((p: any) => p.status === 'pending').length || 0}
              </p>
              <p className="text-xs text-amber-600 mt-1 font-medium">En attente</p>
            </div>
            <div className="p-4 bg-red-50 border border-red-100 rounded-xl text-center">
              <p className="text-2xl font-semibold text-red-700">
                {selectedCampaign.payments?.filter((p: any) => p.status === 'late').length || 0}
              </p>
              <p className="text-xs text-red-600 mt-1 font-medium">En retard</p>
            </div>
          </div>

          <h3 className="text-sm font-semibold text-gray-900 mb-3">Liste des paiements</h3>
          <div className="space-y-2">
            {selectedCampaign.payments?.map((payment: any) => (
              <div key={payment.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100">
                <div className="flex items-center gap-3">
                  {statusIcon(payment.status)}
                  <div>
                    <p className="text-sm font-medium text-gray-900">{payment.full_name}</p>
                    <p className="text-xs text-gray-400">{payment.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium text-gray-700">{selectedCampaign.amount} MAD</span>
                  {isDelegate && (
                    <select
                      value={payment.status}
                      onChange={(e) => updatePaymentStatus(payment.id, e.target.value)}
                      className="text-xs border border-gray-200 rounded-lg px-2 py-1.5 bg-white focus:outline-none focus:ring-2 focus:ring-gray-900/10"
                    >
                      <option value="pending">En attente</option>
                      <option value="paid">Payé</option>
                      <option value="late">En retard</option>
                    </select>
                  )}
                  {payment.receipt_number && (
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">Reçu: {payment.receipt_number}</span>
                  )}
                </div>
              </div>
            ))}
            {(!selectedCampaign.payments || selectedCampaign.payments.length === 0) && (
              <p className="text-gray-400 text-sm text-center py-6">Aucun paiement enregistré</p>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900 tracking-tight">Gestionnaire de Trésorerie</h1>
          <p className="text-sm text-gray-500 mt-1">Suivi des cotisations et gestion financière</p>
        </div>
        {isDelegate && (
          <button onClick={() => setShowCreate(true)} className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-tan text-white text-sm font-medium rounded-lg hover:bg-tan-light transition-all duration-200 active:scale-[0.98]">
            <Plus size={16} /> Nouvelle campagne
          </button>
        )}
      </div>

      {showCreate && (
        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
          <h3 className="text-base font-semibold text-gray-900 mb-4">Créer une campagne de cotisation</h3>
          <form onSubmit={createCampaign} className="space-y-4">
            <input
              type="text"
              placeholder="Titre (ex: Cotisation sortie de promo)"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900/10 focus:border-gray-400 transition-all duration-200"
              required
            />
            <textarea
              placeholder="Description"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900/10 focus:border-gray-400 transition-all duration-200"
              rows={2}
            />
            <input
              type="number"
              placeholder="Montant (MAD)"
              value={form.amount}
              onChange={(e) => setForm({ ...form, amount: e.target.value })}
              className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900/10 focus:border-gray-400 transition-all duration-200"
              required
              min="0"
              step="0.01"
            />
            <p className="text-xs text-gray-500">{students.length} étudiant(s) seront ajoutés à cette campagne</p>
            <div className="flex gap-2 pt-2">
              <button type="submit" className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-tan text-white text-sm font-medium rounded-lg hover:bg-tan-light transition-all duration-200">Créer</button>
              <button type="button" onClick={() => setShowCreate(false)} className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-white text-gray-900 text-sm font-medium rounded-lg border border-gray-200 hover:bg-gray-50 transition-all duration-200">Annuler</button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {campaigns.map((campaign) => (
          <div key={campaign.id} onClick={() => viewCampaign(campaign.id)} className="bg-white rounded-xl border border-gray-200 p-6 transition-all duration-200 hover:border-gray-300 hover:shadow-sm cursor-pointer">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                <Wallet className="text-gray-600" size={18} />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-gray-900">{campaign.title}</h3>
                <p className="text-xs text-gray-400">{campaign.amount} MAD par étudiant</p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-xs font-medium">
              <span className="text-emerald-600">✓ {campaign.paid_count}</span>
              <span className="text-amber-600">⏳ {campaign.pending_count}</span>
              <span className="text-red-600">✗ {campaign.late_count}</span>
              <span className="text-gray-400 ml-auto">{campaign.collected_amount || 0} MAD</span>
            </div>
          </div>
        ))}
        {campaigns.length === 0 && (
          <p className="text-gray-400 col-span-2 text-center py-12 text-sm">Aucune campagne pour le moment</p>
        )}
      </div>
    </div>
  );
}
