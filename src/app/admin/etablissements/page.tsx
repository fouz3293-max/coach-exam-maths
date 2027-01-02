'use client';

import React, { useEffect, useState } from 'react';
import { Building2, CheckCircle2, Plus, XCircle } from 'lucide-react';
import type { School, SchoolQuoteRequest } from '@/domain/types';

export default function AdminSchoolsPage() {
  const [schools, setSchools] = useState<School[]>([]);
  const [quotes, setQuotes] = useState<SchoolQuoteRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [rne, setRne] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [inviteCode, setInviteCode] = useState('');
  const [maxStudents, setMaxStudents] = useState(250);
  const [maxTeachers, setMaxTeachers] = useState(20);
  const [creating, setCreating] = useState(false);

  const loadData = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/schools');
      if (!res.ok) throw new Error('Accès admin requis');
      const data = await res.json();
      setSchools(data.schools ?? []);
      setQuotes(data.quotes ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur de chargement');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadData();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreating(true);
    setError(null);
    try {
      const res = await fetch('/api/admin/schools', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          city,
          rne: rne.trim() || undefined,
          contactEmail,
          inviteCode: inviteCode.trim() || undefined,
          maxStudents: Number(maxStudents) || 250,
          maxTeachers: Number(maxTeachers) || 20,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || 'Erreur création');
      setName('');
      setCity('');
      setRne('');
      setContactEmail('');
      setInviteCode('');
      await loadData();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur création');
    } finally {
      setCreating(false);
    }
  };

  const toggleStatus = async (school: School) => {
    const nextStatus = school.licenseStatus === 'active' ? 'canceled' : 'active';
    await fetch('/api/admin/schools', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: school.id, licenseStatus: nextStatus }),
    });
    await loadData();
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-editorial text-2xl font-bold text-slate-900">
          Établissements & Licences
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Créez un établissement pour générer son code d’invitation professeur : tous ses enseignants et leurs élèves obtiennent automatiquement l’accès complet.
        </p>
      </div>

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
          {error}
        </div>
      )}

      <form
        onSubmit={handleCreate}
        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
      >
        <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
          <Plus className="h-4 w-4 text-blue-600" />
          Activer un nouvel établissement
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nom (ex. Lycée Voltaire)"
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Ville (ex. Doha / Paris)"
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
          <input
            type="text"
            value={rne}
            onChange={(e) => setRne(e.target.value.toUpperCase())}
            placeholder="Code RNE (opt., ex. 0750654A)"
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm uppercase"
          />
          <input
            type="email"
            required
            value={contactEmail}
            onChange={(e) => setContactEmail(e.target.value)}
            placeholder="Email contact"
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
          <input
            type="text"
            value={inviteCode}
            onChange={(e) => setInviteCode(e.target.value.toUpperCase())}
            placeholder="Code prof (opt., ex. VOLTAIRE-26)"
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm uppercase"
          />
          <input
            type="number"
            min={5}
            value={maxStudents}
            onChange={(e) => setMaxStudents(Number(e.target.value))}
            placeholder="Quota élèves"
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
          <button
            type="submit"
            disabled={creating}
            className="rounded-xl bg-[#0b132b] px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-50"
          >
            {creating ? 'Création...' : 'Créer & activer la licence'}
          </button>
        </div>
      </form>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex items-center gap-2 text-base font-bold text-slate-900">
          <Building2 className="h-4 w-4 text-slate-700" />
          Établissements enregistrés ({schools.length})
        </div>

        {loading ? (
          <p className="mt-4 text-sm text-slate-500">Chargement...</p>
        ) : schools.length === 0 ? (
          <p className="mt-4 text-sm text-slate-500">Aucun établissement créé.</p>
        ) : (
          <div className="mt-4 divide-y divide-slate-100">
            {schools.map((s) => (
              <div
                key={s.id}
                className="flex flex-col justify-between gap-3 py-3 sm:flex-row sm:items-center"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-slate-900">{s.name}</span>
                    {s.city && (
                      <span className="text-xs text-slate-500">({s.city})</span>
                    )}
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                        s.licenseStatus === 'active'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-rose-100 text-rose-800'
                      }`}
                    >
                      {s.licenseStatus === 'active' ? (
                        <CheckCircle2 className="h-3 w-3" />
                      ) : (
                        <XCircle className="h-3 w-3" />
                      )}
                      {s.licenseStatus === 'active' ? 'Licence active' : 'Suspendue'}
                    </span>
                  </div>
                  <div className="mt-1 font-mono text-xs text-slate-600">
                    Code prof : <strong>{s.inviteCode}</strong> · {s.maxStudents} élèves max · {s.contactEmail}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => void toggleStatus(s)}
                  className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  {s.licenseStatus === 'active' ? 'Suspendre' : 'Réactiver'}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {quotes.length > 0 && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <h2 className="text-base font-bold text-slate-900">
            Demandes de devis reçues ({quotes.length})
          </h2>
          <div className="mt-4 divide-y divide-slate-100 text-sm">
            {quotes.map((q) => (
              <div key={q.id} className="py-3">
                <div className="font-semibold text-slate-900">
                  {q.schoolName} · {q.studentCount} élèves
                </div>
                <div className="text-xs text-slate-600">
                  {q.contactName} ({q.contactEmail}
                  {q.phone ? ` · ${q.phone}` : ''})
                </div>
                {q.notes && (
                  <p className="mt-1 text-xs text-slate-500">{q.notes}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
