import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Button } from '../components/ui';
import { Download, FolderOpen, RefreshCw, Users } from 'lucide-react';
import { DossierModal, AppEntry } from '../components/admin/DossierModal';

const STATUS_COLORS: Record<string, string> = {
  'En attente de paiement': 'bg-yellow-100 text-yellow-800',
  'Payé — En cours de traitement': 'bg-blue-100 text-blue-800',
  'Soumis sur site officiel': 'bg-orange-100 text-orange-800',
  'Autorisation reçue': 'bg-green-100 text-green-800',
  'Refusé': 'bg-red-100 text-red-800',
};

const LEAD_STATUS_COLORS: Record<string, string> = {
  'Abandonné': 'bg-orange-100 text-orange-700',
  'Complété': 'bg-green-100 text-green-700',
};

interface PreLead {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  product: string;
  date: string;
  status: 'Abandonné' | 'Complété';
}

function loadFromLocalStorage(): AppEntry[] {
  try {
    return JSON.parse(localStorage.getItem('applications') || '[]');
  } catch {
    return [];
  }
}

function loadLeadsFromLocalStorage(): PreLead[] {
  try {
    return JSON.parse(localStorage.getItem('leads') || '[]');
  } catch {
    return [];
  }
}

function mergeApplications(supabaseLeads: AppEntry[], localLeads: AppEntry[]): AppEntry[] {
  const seen = new Set<string>();
  const merged: AppEntry[] = [];

  for (const l of [...supabaseLeads, ...localLeads]) {
    const key = l.dossier_number || l.id;
    if (!seen.has(key)) {
      seen.add(key);
      merged.push(l);
    }
  }

  return merged.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
}

function mergePreLeads(supabaseLeads: PreLead[], localLeads: PreLead[]): PreLead[] {
  const seen = new Set<string>();
  const merged: PreLead[] = [];

  for (const l of [...supabaseLeads, ...localLeads]) {
    if (!seen.has(l.id)) {
      seen.add(l.id);
      merged.push(l);
    }
  }

  return merged.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function AdminDashboard() {
  const [applications, setApplications] = useState<AppEntry[]>([]);
  const [preLeads, setPreLeads] = useState<PreLead[]>([]);
  const [loading, setLoading] = useState(true);
  const [password, setPassword] = useState('');
  const [authenticated, setAuthenticated] = useState(false);
  const [selectedLead, setSelectedLead] = useState<AppEntry | null>(null);
  const [filterStatus, setFilterStatus] = useState('');
  const [filterProduct, setFilterProduct] = useState('');
  const [activeTab, setActiveTab] = useState<'dossiers' | 'leads'>('dossiers');
  const [leadFilterStatus, setLeadFilterStatus] = useState('');

  useEffect(() => {
    if (authenticated) fetchAll();
  }, [authenticated]);

  const fetchAll = async () => {
    setLoading(true);

    const localApps = loadFromLocalStorage();
    const localLeads = loadLeadsFromLocalStorage();

    const [appsResult, preLeadsResult] = await Promise.all([
      supabase.from('leads').select('*').order('created_at', { ascending: false }),
      supabase.from('pre_leads').select('*').order('created_at', { ascending: false }),
    ]);

    const supabaseApps: AppEntry[] = (appsResult.data || []).map((row: any) => ({
      id: row.id,
      dossier_number: row.dossier_number,
      first_name: row.first_name,
      last_name: row.last_name,
      email: row.email,
      phone: row.phone,
      product_code: row.product_code,
      status: row.status,
      passport_photo_url: row.passport_photo_url,
      selfie_photo_url: row.selfie_photo_url,
      form_data: row.form_data,
      created_at: row.created_at,
    }));

    const supabasePreLeads: PreLead[] = (preLeadsResult.data || []).map((row: any) => ({
      id: row.lead_id || row.id,
      firstName: row.first_name,
      lastName: row.last_name,
      email: row.email,
      phone: row.phone,
      product: row.product,
      date: row.created_at,
      status: row.status,
    }));

    setApplications(mergeApplications(supabaseApps, localApps));
    setPreLeads(mergePreLeads(supabasePreLeads, localLeads));
    setLoading(false);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'admin123') {
      setAuthenticated(true);
    } else {
      alert('Mot de passe invalide');
    }
  };

  const updateStatus = (id: string, newStatus: string) => {
    setApplications(prev => prev.map(l => (l.id === id || l.dossier_number === id) ? { ...l, status: newStatus } : l));

    if (selectedLead && (selectedLead.id === id || selectedLead.dossier_number === id)) {
      setSelectedLead(prev => prev ? { ...prev, status: newStatus } : null);
    }

    const local = loadFromLocalStorage();
    const updated = local.map((l: AppEntry) => (l.id === id || l.dossier_number === id) ? { ...l, status: newStatus } : l);
    localStorage.setItem('applications', JSON.stringify(updated));

    supabase.from('leads').update({ status: newStatus }).eq('id', id).then(() => {});
  };

  const exportApplicationsCSV = () => {
    const headers = ['N° Dossier', 'Prénom', 'Nom', 'Email', 'Téléphone', 'Produit', 'Statut', 'Date'];
    const rows = visibleApplications.map(l => [
      l.dossier_number || l.id,
      l.first_name, l.last_name, l.email, l.phone,
      l.product_code, l.status,
      new Date(l.created_at).toLocaleString('fr-FR'),
    ]);
    downloadCSV(headers, rows, `dossiers-${new Date().toISOString().split('T')[0]}.csv`);
  };

  const exportLeadsCSV = () => {
    const headers = ['N° Lead', 'Prénom', 'Nom', 'Email', 'Téléphone', 'Produit', 'Statut', 'Date'];
    const rows = visibleLeads.map(l => [
      l.id, l.firstName, l.lastName, l.email, l.phone,
      l.product, l.status,
      new Date(l.date).toLocaleString('fr-FR'),
    ]);
    downloadCSV(headers, rows, `leads-${new Date().toISOString().split('T')[0]}.csv`);
  };

  const downloadCSV = (headers: string[], rows: any[][], filename: string) => {
    const csv = [headers, ...rows].map(row => row.map(v => `"${String(v || '').replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    a.click();
  };

  const allProducts = Array.from(new Set(applications.map(l => l.product_code))).sort();
  const allStatuses = Array.from(new Set(applications.map(l => l.status))).sort();

  const visibleApplications = applications.filter(l => {
    if (filterStatus && l.status !== filterStatus) return false;
    if (filterProduct && l.product_code !== filterProduct) return false;
    return true;
  });

  const visibleLeads = preLeads.filter(l => {
    if (leadFilterStatus && l.status !== leadFilterStatus) return false;
    return true;
  });

  const appStats = {
    total: applications.length,
    pending: applications.filter(l => l.status === 'En attente de paiement').length,
    processing: applications.filter(l => ['Payé — En cours de traitement', 'Soumis sur site officiel'].includes(l.status)).length,
    approved: applications.filter(l => l.status === 'Autorisation reçue').length,
  };

  const totalLeads = preLeads.length;
  const abandonnedLeads = preLeads.filter(l => l.status === 'Abandonné').length;
  const completedLeads = preLeads.filter(l => l.status === 'Complété').length;
  const conversionRate = totalLeads > 0 ? Math.round((completedLeads / totalLeads) * 100) : 0;

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white p-8 rounded-2xl shadow-xl max-w-sm w-full">
          <div className="text-center mb-6">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-3">
              <FolderOpen className="w-6 h-6 text-primary" />
            </div>
            <h1 className="text-xl font-heading font-bold">Administration</h1>
            <p className="text-sm text-gray-500 mt-1">Accès réservé aux agents MyPassNow</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-3">
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Mot de passe"
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
            />
            <Button type="submit" variant="cta" fullWidth>
              Connexion
            </Button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-100 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-heading font-bold text-gray-900">Tableau de bord</h1>
            <p className="text-sm text-gray-500">MyPassNow — Gestion des dossiers</p>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={fetchAll} className="p-2 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors" title="Actualiser">
              <RefreshCw className="w-4 h-4" />
            </button>
            <Button variant="primary" onClick={activeTab === 'dossiers' ? exportApplicationsCSV : exportLeadsCSV}>
              <Download className="w-4 h-4 mr-2" />
              Exporter CSV
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Tabs */}
        <div className="flex gap-1 mb-6 bg-gray-100 p-1 rounded-xl w-fit">
          <button
            onClick={() => setActiveTab('dossiers')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all ${
              activeTab === 'dossiers'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <FolderOpen className="w-4 h-4" />
            Dossiers
            <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${activeTab === 'dossiers' ? 'bg-primary/10 text-primary' : 'bg-gray-200 text-gray-500'}`}>
              {applications.length}
            </span>
          </button>
          <button
            onClick={() => setActiveTab('leads')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all ${
              activeTab === 'leads'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <Users className="w-4 h-4" />
            Leads
            <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${activeTab === 'leads' ? 'bg-primary/10 text-primary' : 'bg-gray-200 text-gray-500'}`}>
              {preLeads.length}
            </span>
          </button>
        </div>

        {/* DOSSIERS TAB */}
        {activeTab === 'dossiers' && (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
              {[
                { label: 'Total dossiers', value: appStats.total, color: 'text-gray-900', bg: 'bg-white' },
                { label: 'En attente', value: appStats.pending, color: 'text-yellow-700', bg: 'bg-yellow-50' },
                { label: 'En traitement', value: appStats.processing, color: 'text-blue-700', bg: 'bg-blue-50' },
                { label: 'Autorisés', value: appStats.approved, color: 'text-green-700', bg: 'bg-green-50' },
              ].map(s => (
                <div key={s.label} className={`${s.bg} rounded-xl border border-gray-100 px-5 py-4`}>
                  <p className="text-xs font-medium text-gray-400 uppercase tracking-wide mb-1">{s.label}</p>
                  <p className={`text-3xl font-bold ${s.color}`}>{s.value}</p>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="px-5 py-3.5 border-b border-gray-100 flex flex-wrap gap-2 items-center justify-between">
                <div className="flex gap-2 flex-wrap">
                  <select
                    value={filterProduct}
                    onChange={e => setFilterProduct(e.target.value)}
                    className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 bg-white focus:outline-none focus:ring-2 focus:ring-primary/30"
                  >
                    <option value="">Tous les produits</option>
                    {allProducts.map(p => <option key={p} value={p}>{p}</option>)}
                  </select>
                  <select
                    value={filterStatus}
                    onChange={e => setFilterStatus(e.target.value)}
                    className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 bg-white focus:outline-none focus:ring-2 focus:ring-primary/30"
                  >
                    <option value="">Tous les statuts</option>
                    {allStatuses.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <span className="text-xs text-gray-400">{visibleApplications.length} dossier{visibleApplications.length !== 1 ? 's' : ''}</span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-100">
                      <th className="px-5 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wide">N° Dossier</th>
                      <th className="px-5 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wide">Demandeur</th>
                      <th className="px-5 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wide hidden md:table-cell">Email</th>
                      <th className="px-5 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wide hidden sm:table-cell">Produit</th>
                      <th className="px-5 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wide">Statut</th>
                      <th className="px-5 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wide hidden lg:table-cell">Date</th>
                      <th className="px-5 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wide">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {loading ? (
                      <tr>
                        <td colSpan={7} className="px-5 py-16 text-center text-gray-400 text-sm">Chargement...</td>
                      </tr>
                    ) : visibleApplications.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="px-5 py-16 text-center">
                          <p className="text-gray-400 text-sm">Aucun dossier trouvé</p>
                          <p className="text-gray-300 text-xs mt-1">Les soumissions apparaîtront ici immédiatement</p>
                        </td>
                      </tr>
                    ) : visibleApplications.map(lead => (
                      <tr key={lead.id + (lead.dossier_number || '')} className="hover:bg-gray-50/60 transition-colors">
                        <td className="px-5 py-3.5 whitespace-nowrap">
                          <span className="text-xs font-mono font-semibold text-gray-500">
                            {lead.dossier_number || lead.id.substring(0, 12)}
                          </span>
                        </td>
                        <td className="px-5 py-3.5">
                          <p className="text-sm font-semibold text-gray-900">{lead.first_name} {lead.last_name}</p>
                          <p className="text-xs text-gray-400">{lead.phone}</p>
                        </td>
                        <td className="px-5 py-3.5 whitespace-nowrap text-sm text-gray-600 hidden md:table-cell">{lead.email}</td>
                        <td className="px-5 py-3.5 whitespace-nowrap hidden sm:table-cell">
                          <span className="text-xs font-semibold px-2 py-1 rounded-full bg-primary/10 text-primary">
                            {lead.product_code}
                          </span>
                        </td>
                        <td className="px-5 py-3.5 whitespace-nowrap">
                          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${STATUS_COLORS[lead.status] || 'bg-gray-100 text-gray-600'}`}>
                            {lead.status}
                          </span>
                        </td>
                        <td className="px-5 py-3.5 whitespace-nowrap text-xs text-gray-400 hidden lg:table-cell">
                          {new Date(lead.created_at).toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                        </td>
                        <td className="px-5 py-3.5 whitespace-nowrap">
                          <button
                            onClick={() => setSelectedLead(lead)}
                            className="flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary-dark bg-primary/5 hover:bg-primary/10 px-3 py-1.5 rounded-lg transition-colors"
                          >
                            <FolderOpen className="w-4 h-4" />
                            <span className="hidden sm:inline">Voir le dossier</span>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {/* LEADS TAB */}
        {activeTab === 'leads' && (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
              {[
                { label: 'Total leads', value: totalLeads, color: 'text-gray-900', bg: 'bg-white' },
                { label: 'Abandonnés', value: abandonnedLeads, color: 'text-orange-700', bg: 'bg-orange-50' },
                { label: 'Convertis', value: completedLeads, color: 'text-green-700', bg: 'bg-green-50' },
                { label: 'Taux de conversion', value: `${conversionRate}%`, color: 'text-blue-700', bg: 'bg-blue-50' },
              ].map(s => (
                <div key={s.label} className={`${s.bg} rounded-xl border border-gray-100 px-5 py-4`}>
                  <p className="text-xs font-medium text-gray-400 uppercase tracking-wide mb-1">{s.label}</p>
                  <p className={`text-3xl font-bold ${s.color}`}>{s.value}</p>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="px-5 py-3.5 border-b border-gray-100 flex flex-wrap gap-2 items-center justify-between">
                <div className="flex gap-2 flex-wrap">
                  {(['', 'Tous', 'Abandonné', 'Complété'] as const).map((s, i) => {
                    const label = i === 0 ? 'Tous' : s;
                    const value = i === 0 ? '' : s;
                    if (i === 1) return null;
                    return (
                      <button
                        key={label}
                        onClick={() => setLeadFilterStatus(value)}
                        className={`text-sm px-4 py-1.5 rounded-full font-medium transition-colors ${
                          leadFilterStatus === value
                            ? 'bg-primary text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
                <span className="text-xs text-gray-400">{visibleLeads.length} lead{visibleLeads.length !== 1 ? 's' : ''}</span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-100">
                      <th className="px-5 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wide">N° Lead</th>
                      <th className="px-5 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wide">Prénom Nom</th>
                      <th className="px-5 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wide hidden md:table-cell">Email</th>
                      <th className="px-5 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wide hidden sm:table-cell">Téléphone</th>
                      <th className="px-5 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wide hidden sm:table-cell">Produit</th>
                      <th className="px-5 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wide">Statut</th>
                      <th className="px-5 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wide hidden lg:table-cell">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {loading ? (
                      <tr>
                        <td colSpan={7} className="px-5 py-16 text-center text-gray-400 text-sm">Chargement...</td>
                      </tr>
                    ) : visibleLeads.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="px-5 py-16 text-center">
                          <p className="text-gray-400 text-sm">Aucun lead pour l'instant</p>
                          <p className="text-gray-300 text-xs mt-1">Les leads apparaîtront dès qu'un visiteur commence une demande</p>
                        </td>
                      </tr>
                    ) : visibleLeads.map(lead => (
                      <tr key={lead.id} className="hover:bg-gray-50/60 transition-colors">
                        <td className="px-5 py-3.5 whitespace-nowrap">
                          <span className="text-xs font-mono font-semibold text-gray-500">{lead.id}</span>
                        </td>
                        <td className="px-5 py-3.5">
                          <p className="text-sm font-semibold text-gray-900">{lead.firstName} {lead.lastName}</p>
                        </td>
                        <td className="px-5 py-3.5 whitespace-nowrap text-sm text-gray-600 hidden md:table-cell">{lead.email}</td>
                        <td className="px-5 py-3.5 whitespace-nowrap text-sm text-gray-600 hidden sm:table-cell">{lead.phone}</td>
                        <td className="px-5 py-3.5 whitespace-nowrap hidden sm:table-cell">
                          <span className="text-xs font-semibold px-2 py-1 rounded-full bg-primary/10 text-primary">
                            {lead.product}
                          </span>
                        </td>
                        <td className="px-5 py-3.5 whitespace-nowrap">
                          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${LEAD_STATUS_COLORS[lead.status] || 'bg-gray-100 text-gray-600'}`}>
                            {lead.status}
                          </span>
                        </td>
                        <td className="px-5 py-3.5 whitespace-nowrap text-xs text-gray-400 hidden lg:table-cell">
                          {new Date(lead.date).toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </div>

      {selectedLead && (
        <DossierModal
          app={selectedLead}
          onClose={() => setSelectedLead(null)}
          onStatusChange={updateStatus}
        />
      )}
    </div>
  );
}
