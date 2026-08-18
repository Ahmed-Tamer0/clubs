import React, { useState } from 'react';
import { Trophy, Mail, Lock, ArrowRight, CheckCircle, AlertCircle } from 'lucide-react';
import { useTranslation } from '../i18n';
import { useAuth } from '../context/AuthContext';

export const AuthModal: React.FC = () => {
  const { t } = useTranslation();
  const { login, signup, resetPassword } = useAuth();
  const [mode, setMode] = useState<'login' | 'signup' | 'forgot'>('login');
  const [email, setEmail] = useState('designer@matchflow.sa');
  const [password, setPassword] = useState('password123');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setLoading(true);

    try {
      if (mode === 'login') {
        await login(email, password);
      } else if (mode === 'signup') {
        await signup(email, password);
        setSuccess('Account created successfully! Redirecting...');
      } else if (mode === 'forgot') {
        await resetPassword(email);
        setSuccess('Password reset link sent to your email!');
      }
    } catch (err: any) {
      setError(err.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
      <div className="w-full max-w-md overflow-hidden rounded-2xl border border-gray-200 dark:border-dark-border bg-white dark:bg-dark-card shadow-2xl transition-all">
        {/* Header Branding */}
        <div className="bg-gradient-to-r from-gray-900 via-dark-card to-gray-900 p-6 text-center text-white relative">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-red text-white shadow-xl shadow-brand-red/30 mb-3">
            <Trophy className="h-7 w-7 stroke-[2.5]" />
          </div>
          <h2 className="text-2xl font-extrabold tracking-tight">
            Match<span className="text-brand-red">Flow</span>
          </h2>
          <p className="text-xs text-gray-400 mt-1">{t('auth.loginSubtitle')}</p>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="flex items-center gap-2 rounded-xl bg-red-500/10 border border-red-500/20 p-3 text-xs text-red-500">
              <AlertCircle className="h-4 w-4 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {success && (
            <div className="flex items-center gap-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 p-3 text-xs text-emerald-500">
              <CheckCircle className="h-4 w-4 flex-shrink-0" />
              <span>{success}</span>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1.5">
              {t('auth.emailLabel')}
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-2.5 h-4 w-4 text-gray-400 rtl:left-auto rtl:right-3" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-gray-200 dark:border-dark-border bg-gray-50 dark:bg-dark-bg pl-9 pr-4 py-2 text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:border-brand-red focus:outline-none focus:ring-1 focus:ring-brand-red rtl:pl-4 rtl:pr-9"
              />
            </div>
          </div>

          {mode !== 'forgot' && (
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                  {t('auth.passwordLabel')}
                </label>
                {mode === 'login' && (
                  <button
                    type="button"
                    onClick={() => setMode('forgot')}
                    className="text-xs font-medium text-brand-red hover:underline"
                  >
                    {t('auth.forgotPassword')}
                  </button>
                )}
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-2.5 h-4 w-4 text-gray-400 rtl:left-auto rtl:right-3" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 dark:border-dark-border bg-gray-50 dark:bg-dark-bg pl-9 pr-4 py-2 text-sm text-gray-900 dark:text-white focus:border-brand-red focus:outline-none focus:ring-1 focus:ring-brand-red rtl:pl-4 rtl:pr-9"
                />
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 rounded-xl bg-brand-red py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-red/20 hover:bg-brand-darkRed active:scale-95 disabled:opacity-50 transition-all mt-2"
          >
            <span>
              {mode === 'login'
                ? t('auth.loginBtn')
                : mode === 'signup'
                ? t('auth.signupBtn')
                : 'Send Reset Link'}
            </span>
            <ArrowRight className="h-4 w-4 rtl:rotate-180" />
          </button>

          <div className="text-center pt-2 text-xs text-gray-500 dark:text-dark-muted">
            {mode === 'login' ? (
              <p>
                {t('auth.dontHaveAccount')}{' '}
                <button
                  type="button"
                  onClick={() => setMode('signup')}
                  className="font-bold text-brand-red hover:underline"
                >
                  {t('auth.signupBtn')}
                </button>
              </p>
            ) : (
              <p>
                {t('auth.alreadyHaveAccount')}{' '}
                <button
                  type="button"
                  onClick={() => setMode('login')}
                  className="font-bold text-brand-red hover:underline"
                >
                  {t('auth.loginBtn')}
                </button>
              </p>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};
