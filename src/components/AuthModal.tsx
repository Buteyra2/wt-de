import React, { useState } from 'react';
import { Mail, Sparkles, ArrowRight, ShieldCheck, CheckCircle2, Lock, X, RefreshCw } from 'lucide-react';
import { isSupabaseConfigured, signInWithEmailOtp, verifyEmailOtp } from '../lib/supabase';
import { useApp } from '../context/AppContext';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
  const { profile, updateProfile, showToast } = useApp();

  const [email, setEmail] = useState('');
  const [token, setToken] = useState('');
  const [step, setStep] = useState<'input' | 'verify' | 'success'>('input');
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSendLinkOrCode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      setErrorMessage('Lütfen geçerli bir e-posta adresi girin.');
      return;
    }

    setLoading(true);
    setErrorMessage(null);

    if (isSupabaseConfigured) {
      const { error } = await signInWithEmailOtp(email);
      setLoading(false);

      if (error) {
        setErrorMessage(error.message);
      } else {
        setStep('verify');
        showToast('E-postana güvenli giriş bağlantısı ve kod gönderildi 🌸');
      }
    } else {
      // Local development fallback
      setTimeout(() => {
        setLoading(false);
        updateProfile({
          email: email.trim().toLowerCase(),
        });
        setStep('success');
        showToast('Kişisel hesabın başarıyla tanımlandı 🌱');
      }, 600);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token.trim()) {
      setErrorMessage('Lütfen 6 haneli doğrulama kodunu girin.');
      return;
    }

    setLoading(true);
    setErrorMessage(null);

    const { data, error } = await verifyEmailOtp(email, token);
    setLoading(false);

    if (error) {
      setErrorMessage(error.message || 'Geçersiz veya süresi dolmuş kod.');
    } else {
      if (data?.user) {
        updateProfile({
          id: data.user.id,
          email: data.user.email,
        });
      }
      setStep('success');
      showToast('Oturum başarıyla açıldı ✨');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-ink-900/40 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />
      <div className="relative w-full max-w-md bg-cream-50 rounded-4xl p-6 sm:p-8 shadow-soft-lg border border-lavender-200 z-10 animate-in fade-in zoom-in-95">
        <div className="flex items-center justify-between pb-3 mb-4 border-b border-cream-300">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-2xl bg-lavender-200 text-lavender-900">
              <ShieldCheck className="w-5 h-5" />
            </span>
            <div>
              <h3 className="text-sm font-semibold text-ink-900">Kişisel Hesap Girişi</h3>
              <p className="text-[11px] text-ink-500">Şifresiz ve güvenli e-posta doğrulaması</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-ink-400 hover:text-ink-700 hover:bg-cream-200"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Status Indicator */}
        <div className="mb-4 p-2.5 rounded-2xl bg-white border border-cream-200 flex items-center justify-between text-[11px]">
          <span className="text-ink-600 font-medium">Bağlantı Türü:</span>
          <span
            className={`font-semibold px-2 py-0.5 rounded-full ${
              isSupabaseConfigured
                ? 'bg-sage-100 text-sage-800'
                : 'bg-lavender-100 text-lavender-800'
            }`}
          >
            {isSupabaseConfigured ? 'Supabase Auth (Aktif)' : 'Yerel Cihaz Alanı'}
          </span>
        </div>

        {step === 'input' && (
          <form onSubmit={handleSendLinkOrCode} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-ink-700 mb-1.5">
                E-posta Adresin (Uygulama Sahibi)
              </label>
              <div className="relative">
                <input
                  type="email"
                  placeholder="ornek@alanadi.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoFocus
                  required
                  className="w-full pl-9 pr-3.5 py-2.5 rounded-2xl bg-white border border-lavender-200 focus:outline-none focus:ring-2 focus:ring-lavender-400 text-xs text-ink-900 placeholder:text-ink-400"
                />
                <Mail className="w-4 h-4 text-ink-400 absolute left-3 top-3 pointer-events-none" />
              </div>
              <p className="text-[10px] text-ink-400 mt-1">
                Şifre gerekmez; e-postana tek kullanımlık güvenli bir giriş bağlantısı veya kod gönderilir.
              </p>
            </div>

            {errorMessage && (
              <div className="p-3 rounded-xl bg-pink-100 border border-pink-200 text-xs text-pink-800">
                {errorMessage}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 px-4 rounded-2xl bg-lavender-300 hover:bg-lavender-400 disabled:opacity-50 text-lavender-900 text-xs font-semibold flex items-center justify-center gap-2 shadow-soft-sm transition-all"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>Bağlantı Gönderiliyor...</span>
                </>
              ) : (
                <>
                  <span>Giriş Bağlantısı / Kod Gönder</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </form>
        )}

        {step === 'verify' && (
          <form onSubmit={handleVerifyOtp} className="space-y-4">
            <div className="p-3 rounded-2xl bg-sage-50 border border-sage-200 text-xs text-sage-900">
              <strong className="font-semibold block mb-0.5">Doğrulama Gönderildi!</strong>
              <span>
                <strong>{email}</strong> adresine bir e-posta gönderdik. E-postadaki linke tıklayabilir veya gelen 6 haneli kodu aşağıya girebilirsiniz.
              </span>
            </div>

            <div>
              <label className="block text-xs font-medium text-ink-700 mb-1.5">
                6 Haneli Doğrulama Kodu
              </label>
              <input
                type="text"
                placeholder="123456"
                value={token}
                onChange={(e) => setToken(e.target.value)}
                autoFocus
                className="w-full text-center tracking-widest font-mono text-base py-2.5 rounded-2xl bg-white border border-lavender-200 focus:outline-none focus:ring-2 focus:ring-lavender-400 text-ink-900"
              />
            </div>

            {errorMessage && (
              <div className="p-3 rounded-xl bg-pink-100 border border-pink-200 text-xs text-pink-800">
                {errorMessage}
              </div>
            )}

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setStep('input')}
                className="flex-1 py-2 rounded-2xl text-xs font-medium text-ink-600 hover:bg-cream-200"
              >
                Geri Dön
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 py-2.5 rounded-2xl bg-lavender-300 hover:bg-lavender-400 text-lavender-900 text-xs font-semibold flex items-center justify-center gap-1.5 shadow-soft-sm"
              >
                {loading ? 'Doğrulanıyor...' : 'Girişi Onayla'}
              </button>
            </div>
          </form>
        )}

        {step === 'success' && (
          <div className="text-center py-4 space-y-3">
            <div className="w-12 h-12 rounded-full bg-sage-100 text-sage-700 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h4 className="font-serif text-base font-semibold text-ink-900">Hoş Geldiniz</h4>
            <p className="text-xs text-ink-600 max-w-xs mx-auto">
              Kişisel çalışma alanınız güvende. Mindora'nın sakin ritmini keşfetmeye devam edebilirsiniz.
            </p>
            <button
              onClick={onClose}
              className="mt-3 px-6 py-2 rounded-2xl bg-lavender-300 hover:bg-lavender-400 text-lavender-900 text-xs font-semibold"
            >
              Uygulamaya Devam Et
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

