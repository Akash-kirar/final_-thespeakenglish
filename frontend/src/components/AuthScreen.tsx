import React, { useState } from 'react';
import { 
  ChevronLeft, 
  Mail, 
  Lock, 
  User, 
  Eye, 
  EyeOff, 
  CheckCircle2, 
  Sparkles
} from 'lucide-react';
import { conversationPhoto } from '../assets/people';
import { SpeaklyLogo } from './SpeaklyLogo';
import './PracticeViews.css';

interface AuthScreenProps {
  initialMode?: 'signin' | 'signup';
  onBack: () => void;
  onSuccess: (userData: { name: string; email: string; isNewUser: boolean }) => void;
}

export const AuthScreen: React.FC<AuthScreenProps> = ({
  initialMode = 'signup',
  onBack,
  onSuccess
}) => {
  const [mode, setMode] = useState<'signin' | 'signup'>(initialMode);
  const [name, setName] = useState('Akash Kirar');
  const [email, setEmail] = useState('akashkirar541@gmail.com');
  const [password, setPassword] = useState('••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [agreeTerms, setAgreeTerms] = useState(true);
  const [forgotSent, setForgotSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      onSuccess({
        name: mode === 'signup' ? (name || 'Akash Kirar') : (name || 'Akash Kirar'),
        email: email || 'akashkirar541@gmail.com',
        isNewUser: mode === 'signup'
      });
    }, 450);
  };

  const handleQuickDemo = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onSuccess({
        name: 'Akash Kirar',
        email: 'akashkirar541@gmail.com',
        isNewUser: mode === 'signup'
      });
    }, 300);
  };

  return (
    <div id="auth-screen-container" className="practice-surface auth-screen">
      <div className="practice-width">
        <header className="practice-topbar auth-topbar">
          <button id="auth-back-btn" onClick={onBack} className="practice-icon-button" aria-label="Back">
            <ChevronLeft size={21} />
          </button>
          <SpeaklyLogo size="md" />
        </header>
        <div className="auth-layout">
          <div className="auth-photo"><img src={conversationPhoto} alt="" /></div>
          <div className="auth-panel">
        {/* Mode Toggle Switch: Sign up vs Sign In */}
        <div className="bg-slate-100/90 p-1 rounded-2xl flex items-center mb-5 border border-slate-200/70">
          <button
            id="auth-mode-signup-btn"
            type="button"
            onClick={() => setMode('signup')}
            className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 ${
              mode === 'signup'
                ? 'bg-white text-blue-600 shadow-sm'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Get Started (Sign Up)
          </button>
          <button
            id="auth-mode-signin-btn"
            type="button"
            onClick={() => setMode('signin')}
            className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 ${
              mode === 'signin'
                ? 'bg-white text-blue-600 shadow-sm'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Sign In
          </button>
        </div>

        {/* Heading & Subtitle */}
        <div className="mb-5">
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-tight">
            {mode === 'signup' ? (
              <>
                Create your <span className="text-blue-600">account</span>
              </>
            ) : (
              <>
                Welcome <span className="text-blue-600">back</span>
              </>
            )}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 font-medium mt-1 leading-relaxed">
            {mode === 'signup'
              ? 'Create a profile to track your English practice.'
              : 'Log in to continue your daily speaking practice and conversations.'}
          </p>
        </div>

        {/* Social Authentication Buttons */}
        <div className="space-y-2.5 mb-4">
          {/* Google Continue */}
          <button
            id="social-google-btn"
            type="button"
            onClick={handleQuickDemo}
            className="w-full flex items-center justify-center gap-3 bg-white hover:bg-slate-50 border border-slate-200 py-3 rounded-2xl text-xs font-bold text-slate-700 shadow-2xs active:scale-98 transition"
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
            </svg>
            <span>Continue with Google</span>
          </button>

          {/* Apple Continue */}
          <button
            id="social-apple-btn"
            type="button"
            onClick={handleQuickDemo}
            className="w-full flex items-center justify-center gap-3 bg-slate-900 hover:bg-black text-white py-3 rounded-2xl text-xs font-bold active:scale-98 transition shadow-xs"
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.87c.66-.82 1.11-1.96.99-3.1-.96.04-2.11.64-2.79 1.45-.6.69-1.12 1.83-.98 2.95 1.07.08 2.16-.54 2.78-1.3" />
            </svg>
            <span>Continue with Apple</span>
          </button>
        </div>

        {/* Divider with Text */}
        <div className="relative flex items-center justify-center my-3">
          <div className="w-full border-t border-slate-200" />
          <span className="absolute bg-white px-3 text-[11px] font-semibold text-slate-400">
            or with email
          </span>
        </div>

        {/* Form Inputs */}
        <form onSubmit={handleSubmit} className="space-y-3 mt-1">
          {/* Full Name (Sign Up only) */}
          {mode === 'signup' && (
            <div>
              <label htmlFor="auth-name-input" className="block text-xs font-bold text-slate-700 mb-1">
                Full Name
              </label>
              <div className="relative flex items-center">
                <div className="absolute left-3.5 text-slate-400">
                  <User className="w-4 h-4" />
                </div>
                <input
                  id="auth-name-input"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-10 pr-4 text-xs font-semibold text-slate-800 placeholder:text-slate-400 focus:outline-hidden focus:border-blue-500 focus:bg-white transition"
                />
              </div>
            </div>
          )}

          {/* Email Address */}
          <div>
            <label htmlFor="auth-email-input" className="block text-xs font-bold text-slate-700 mb-1">
              Email Address
            </label>
            <div className="relative flex items-center">
              <div className="absolute left-3.5 text-slate-400">
                <Mail className="w-4 h-4" />
              </div>
              <input
                id="auth-email-input"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-10 pr-4 text-xs font-semibold text-slate-800 placeholder:text-slate-400 focus:outline-hidden focus:border-blue-500 focus:bg-white transition"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label htmlFor="auth-password-input" className="text-xs font-bold text-slate-700">
                Password
              </label>
              {mode === 'signin' && (
                <button
                  type="button"
                  onClick={() => setForgotSent(true)}
                  className="text-[11px] font-bold text-blue-600 hover:text-blue-700"
                >
                  Forgot Password?
                </button>
              )}
            </div>
            <div className="relative flex items-center">
              <div className="absolute left-3.5 text-slate-400">
                <Lock className="w-4 h-4" />
              </div>
              <input
                id="auth-password-input"
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 8 characters"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-10 pr-10 text-xs font-semibold text-slate-800 placeholder:text-slate-400 focus:outline-hidden focus:border-blue-500 focus:bg-white transition"
              />
              <button
                type="button"
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 text-slate-400 hover:text-slate-600"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Forgot Password Confirmation Banner */}
          {forgotSent && (
            <div className="p-2.5 rounded-xl bg-blue-50 border border-blue-200 flex items-center gap-2 text-blue-700 text-xs font-medium animate-fadeIn">
              <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
              <span>Password reset link sent to {email}</span>
            </div>
          )}

          {/* Remember me & Terms */}
          {mode === 'signin' ? (
            <div className="flex items-center justify-between pt-1">
              <label className="flex items-center gap-2 cursor-pointer text-xs font-medium text-slate-600">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                />
                <span>Remember me on this device</span>
              </label>
            </div>
          ) : (
            <label className="flex items-start gap-2 pt-1 text-xs text-slate-600">
              <input
                type="checkbox"
                required
                checked={agreeTerms}
                onChange={(e) => setAgreeTerms(e.target.checked)}
                className="mt-0.5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
              />
              <span>
                I agree to the <span className="text-blue-600 font-semibold underline">Terms of Service</span> and <span className="text-blue-600 font-semibold underline">Privacy Policy</span>.
              </span>
            </label>
          )}

          {/* Primary Submit Button */}
          <div className="pt-2">
            <button
              id="auth-submit-btn"
              type="submit"
              disabled={isLoading}
              className="w-full rounded-xl bg-blue-600 py-3.5 text-white font-bold hover:bg-blue-700 flex items-center justify-center gap-2 transition"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <span>{mode === 'signup' ? 'Get Started →' : 'Sign In →'}</span>
                </>
              )}
            </button>
          </div>
        </form>

        {/* 1-Click Fast Demo Fill */}
        <div className="mt-4 p-3 rounded-2xl bg-blue-50/70 border border-blue-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-blue-600 flex-shrink-0" />
            <div className="flex flex-col">
              <span className="text-[11px] font-bold text-slate-800">
                Demo account
              </span>
              <span className="text-[10px] text-slate-500">
                Continue as Akash Kirar
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={handleQuickDemo}
            className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white text-[11px] font-bold rounded-xl active:scale-95 transition"
          >
            Continue
          </button>
        </div>


      {/* Footer Mode Switcher Note */}
      <div className="mt-5 text-center text-sm text-slate-600">
        {mode === 'signup' ? (
          <p>
            Already have an account?{' '}
            <button
              id="auth-switch-to-signin"
              onClick={() => setMode('signin')}
              className="text-blue-600 hover:text-blue-700 font-bold underline ml-1"
            >
              Sign In
            </button>
          </p>
        ) : (
          <p>
            Don't have an account?{' '}
            <button
              id="auth-switch-to-signup"
              onClick={() => setMode('signup')}
              className="text-blue-600 hover:text-blue-700 font-bold underline ml-1"
            >
              Get Started
            </button>
          </p>
        )}
      </div>

          </div>
        </div>
      </div>
    </div>
  );
};
