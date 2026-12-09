// components/LoginPage.js
import React, { useState } from 'react';
import { loginUser } from '../api';

const LoginPage = ({ setLoggedIn, language, setLanguage, setError: setAppError }) => {
    const [usernameInput, setUsernameInput] = useState('');
    const [passwordInput, setPasswordInput] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [isLoggingIn, setIsLoggingIn] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();
        setIsLoggingIn(true);
        setError('');
        setAppError('');

        try {
            const data = await loginUser(usernameInput, passwordInput);
            if (data.success) {
                setLoggedIn(data.role, data.username, data.timeTableUrl);
            } else {
                setError(data.message || (language === 'fa' ? 'ورود ناموفق بود.' : 'Login failed.'));
                setIsLoggingIn(false);
            }
        } catch (err) {
            console.error('Login error:', err);
            setError(err.response?.data?.message || (language === 'fa' ? 'خطا در ارتباط با سرور. لطفاً دوباره تلاش کنید.' : 'An error occurred during login. Please try again.'));
            setIsLoggingIn(false);
        }
    };

    return (
        <div className="relative w-full max-w-5xl mx-auto min-h-[calc(100vh-48px)] flex items-center justify-center px-4 font-vazirmatn" dir={language === 'fa' ? 'rtl' : 'ltr'}>
            {/* Animated glowing orbs + fiber-optic SVG lines */}
            <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
                <div className="absolute -top-24 -left-24 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse" />
                <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-indigo-500/25 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }} />
                <svg className="absolute inset-0 w-full h-full opacity-25" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <linearGradient id="fiberGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#38bdf8" />
                            <stop offset="50%" stopColor="#818cf8" />
                            <stop offset="100%" stopColor="#22d3ee" />
                        </linearGradient>
                    </defs>
                    <path d="M-100,180 Q300,40 700,240 T1500,160" fill="none" stroke="url(#fiberGrad)" strokeWidth="1.5" strokeDasharray="8 6">
                        <animate attributeName="stroke-dashoffset" from="0" to="140" dur="12s" repeatCount="indefinite" />
                    </path>
                    <path d="M-50,500 Q400,340 850,520 T1600,420" fill="none" stroke="url(#fiberGrad)" strokeWidth="1.2" strokeDasharray="6 8">
                        <animate attributeName="stroke-dashoffset" from="140" to="0" dur="15s" repeatCount="indefinite" />
                    </path>
                </svg>
            </div>

            {/* Split-screen Glassmorphism Card */}
            <div className="relative z-10 w-full grid grid-cols-1 md:grid-cols-2 rounded-3xl overflow-hidden shadow-2xl border border-white/15 bg-white/10 backdrop-blur-xl">
                {/* Form Side */}
                <div className="bg-white/95 p-8 md:p-10 flex flex-col justify-center">
                    <div className="flex items-center justify-between mb-6">
                        <a
                            href="https://github.com/AminDenizer/ChronoGantt"
                            target="_blank"
                            rel="noopener noreferrer"
                            title="GitHub"
                            className="p-2 rounded-full bg-slate-100 hover:bg-slate-900 text-slate-700 hover:text-white transition-all duration-300"
                        >
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                            </svg>
                        </a>
                        {setLanguage && (
                            <button
                                type="button"
                                onClick={() => setLanguage(language === 'fa' ? 'en' : 'fa')}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-700 border border-slate-300 hover:border-blue-300 text-xs font-semibold shadow-sm transition-all duration-200 cursor-pointer"
                            >
                                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                                </svg>
                                <span>{language === 'fa' ? 'English' : 'فارسی'}</span>
                            </button>
                        )}
                    </div>

                    <h1 className="text-2xl font-bold text-slate-800 text-center mb-1">
                        {language === 'fa' ? 'ورود به داشبورد پروژه' : 'Project Dashboard Login'}
                    </h1>
                    <p className="text-sm text-slate-500 text-center mb-6">
                        {language === 'fa' ? 'نام کاربری و رمز عبور خود را وارد کنید' : 'Enter your credentials to continue'}
                    </p>

                    <form onSubmit={handleLogin} className="space-y-4">
                        <input
                            type="text"
                            placeholder={language === 'fa' ? 'نام کاربری' : 'Username'}
                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none text-slate-800 transition-all duration-200"
                            value={usernameInput}
                            onChange={(e) => setUsernameInput(e.target.value)}
                            required
                            disabled={isLoggingIn}
                        />
                        <div className="relative">
                            <input
                                type={showPassword ? 'text' : 'password'}
                                placeholder={language === 'fa' ? 'رمز عبور' : 'Password'}
                                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none text-slate-800 transition-all duration-200"
                                value={passwordInput}
                                onChange={(e) => setPasswordInput(e.target.value)}
                                required
                                disabled={isLoggingIn}
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className={`absolute top-1/2 -translate-y-1/2 ${language === 'fa' ? 'left-3' : 'right-3'} text-slate-400 hover:text-cyan-600 transition-colors`}
                                aria-label="Toggle password visibility"
                            >
                                {showPassword ? (
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                                    </svg>
                                ) : (
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                    </svg>
                                )}
                            </button>
                        </div>

                        {error && <p className="text-red-500 text-sm text-center">{error}</p>}

                        <button
                            type="submit"
                            className="w-full bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-bold py-3 px-6 rounded-xl transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg hover:shadow-cyan-500/25 flex items-center justify-center"
                            disabled={isLoggingIn}
                        >
                            {isLoggingIn ? (
                                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                            ) : (
                                language === 'fa' ? 'ورود به سیستم' : 'Sign In'
                            )}
                        </button>
                    </form>
                </div>

                {/* Visual Animated Dashboard Side */}
                <div className="hidden md:flex flex-col justify-between p-10 bg-gradient-to-br from-slate-900/95 via-blue-950/95 to-cyan-900/95 text-white">
                    <div>
                        <span className="inline-block px-3 py-1 text-xs font-semibold rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-400/30 mb-4">
                            {language === 'fa' ? 'داشبورد' : 'Dashboard'}
                        </span>
                        <h2 className="text-2xl font-bold leading-snug mb-2">
                            {language === 'fa' ? 'مدیریت هوشمند زمان‌بندی پروژه' : 'Smart Project Timeline'}
                        </h2>
                        <p className="text-sm text-slate-300">
                            {language === 'fa'
                                ? 'پایش لحظه‌ای تسک‌ها، نمودار گانت تعاملی و گزارش‌های یکپارچه.'
                                : 'Real-time task tracking, interactive Gantt chart, and unified reports.'}
                        </p>
                    </div>

                    {/* Animated Gantt Chart Bars Preview */}
                    <div className="my-8 space-y-3 bg-white/5 border border-white/10 rounded-2xl p-5">
                        <div className="flex items-center justify-between text-[11px] text-slate-400 mb-2">
                            <span>{language === 'fa' ? 'هفته ۱' : 'Week 1'}</span>
                            <span>{language === 'fa' ? 'هفته ۲' : 'Week 2'}</span>
                            <span>{language === 'fa' ? 'هفته ۳' : 'Week 3'}</span>
                            <span>{language === 'fa' ? 'هفته ۴' : 'Week 4'}</span>
                        </div>
                        <div className="h-3.5 w-3/4 rounded-full bg-gradient-to-r from-emerald-400 to-teal-500 animate-pulse" />
                        <div className="h-3.5 w-2/3 mr-8 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 animate-pulse" style={{ animationDelay: '0.4s' }} />
                        <div className="h-3.5 w-1/2 mr-16 rounded-full bg-gradient-to-r from-indigo-400 to-purple-500 animate-pulse" style={{ animationDelay: '0.8s' }} />
                        <div className="h-3.5 w-3/5 mr-6 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 animate-pulse" style={{ animationDelay: '1.2s' }} />
                    </div>

                    <div className="flex items-center justify-between text-xs text-emerald-300 pt-4 border-t border-white/10">
                        <div className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                            <span>{language === 'fa' ? 'سیستم آنلاین' : 'System Online'}</span>
                        </div>
                        <span className="text-slate-400">{language === 'fa' ? 'نسخه ۱.۰' : 'v1.0'}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
