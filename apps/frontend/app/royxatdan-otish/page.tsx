'use client';
import { useState } from 'react';
import Link from 'next/link';

export default function RoyxatdanOtishPage() {
  const [form, setForm] = useState({ fullName: '', username: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true); setError('');
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        setError(json.message || 'Xatolik yuz berdi');
        setLoading(false);
        return;
      }
      window.location.href = '/profil';
    } catch {
      setError('Tarmoq xatoligi. Internet aloqangizni tekshiring.');
      setLoading(false);
    }
  }

  return (
    <div style={{ minHeight: '85vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem 1rem' }}>
      <div style={{ width: '100%', maxWidth: 420 }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{ width: 56, height: 56, borderRadius: 18, background: 'linear-gradient(135deg,#34D399,#60A5FA)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.6rem', margin: '0 auto 1rem', boxShadow: '0 0 30px rgba(52,211,153,0.3)' }}>🧠</div>
          <h1 className="heading-serif" style={{ fontSize: '1.75rem', marginBottom: 6 }}>Hisob yarating</h1>
          <p style={{ color: 'var(--c-muted)', fontSize: '0.875rem' }}>Bepul ro'yxatdan o'ting</p>
        </div>

        <div className="card">
          {error && (
            <div style={{ marginBottom: '1rem', padding: '0.75rem 1rem', background: 'rgba(248,113,113,0.1)', border: '1px solid rgba(248,113,113,0.2)', borderRadius: '10px', color: '#F87171', fontSize: '0.875rem' }}>
              ⚠️ {error}
            </div>
          )}
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <label className="label">To'liq ism</label>
              <input className="input" type="text" placeholder="Ism Familiya" required
                value={form.fullName} onChange={e => setForm(p => ({ ...p, fullName: e.target.value }))} />
            </div>
            <div>
              <label className="label">Foydalanuvchi nomi</label>
              <input className="input" type="text" placeholder="username123" required
                value={form.username} onChange={e => setForm(p => ({ ...p, username: e.target.value }))} />
            </div>
            <div>
              <label className="label">Email</label>
              <input className="input" type="email" placeholder="siz@email.com" required
                value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} />
            </div>
            <div>
              <label className="label">Parol</label>
              <input className="input" type="password" placeholder="••••••••" required minLength={6}
                value={form.password} onChange={e => setForm(p => ({ ...p, password: e.target.value }))} />
            </div>
            <button className="btn" type="submit" disabled={loading} style={{ marginTop: 4, padding: '0.8rem' }}>
              {loading ? (
                <span style={{ display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'center' }}>
                  <span className="spinner" style={{ width: 16, height: 16 }} /> Ro'yxatdan o'tilmoqda...
                </span>
              ) : "Ro'yxatdan o'tish →"}
            </button>
          </form>
          <div style={{ borderTop: '1px solid var(--c-border)', margin: '1.25rem 0' }} />
          <p style={{ textAlign: 'center', fontSize: '0.875rem', color: 'var(--c-muted)' }}>
            Hisob bormi?{' '}
            <Link href="/kirish" style={{ color: 'var(--c-primary)', fontWeight: 500 }}>Kirish</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
