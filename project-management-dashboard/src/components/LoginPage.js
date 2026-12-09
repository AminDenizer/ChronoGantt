// components/LoginPage.js
import React, { useState } from 'react';
import { loginUser } from '../api';

const LoginPage = ({ setLoggedIn, language, setError: setAppError }) => {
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
        <div className="relative w-full max-w-5xl mx-auto py-6 px-4 font-vazirmatn" dir={language === 'fa' ? 'rtl' : 'ltr'}>
            {/* Subtle animated fiber-optic SVG background */}
            <svg className="pointer-events-none fixed inset-0 w-full h-full opacity-20 z-0" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <linearGradient id="fiberGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#38bdf8" />
                        <stop offset="50%" stopColor="#818cf8" />
                        <stop offset="100%" stopColor="#22d3ee" />
                    </linearGradient>
                </defs>
                <path d="M-100,200 Q300,50 700,260 T1500,180" fill="none" stroke="url(#fiberGrad)" strokeWidth="1.5" strokeDasharray="8 6">
                    <animate attributeName="stroke-dashoffset" from="0" to="140" dur="12s" repeatCount="indefinite" />
                </path>
                <path d="M-50,480 Q400,320 850,500 T1600,400" fill="none" stroke="url(#fiberGrad)" strokeWidth="1.2" strokeDasharray="6 8">
                    <animate attributeName="stroke-dashoffset" from="140" to="0" dur="15s" repeatCount="indefinite" />
                </path>
                <circle cx="22%" cy="28%" r="3" fill="#38bdf8">
                    <animate attributeName="opacity" values="0.3;1;0.3" dur="3s" repeatCount="indefinite" />
                </circle>
                <circle cx="78%" cy="68%" r="3" fill="#22d3ee">
                    <animate attributeName="opacity" values="0.3;1;0.3" dur="4s" repeatCount="indefinite" />
                </circle>
            </svg>

            {/* Split-screen Glassmorphism Card */}
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 rounded-2xl overflow-hidden shadow-2xl border border-white/15 bg-white/10 backdrop-blur-xl">
                {/* Form Side */}
                <div className="bg-white/95 p-8 md:p-10 flex flex-col justify-center">
                    <div className="w-11 h-11 mb-4 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center shadow-md">
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                    </div>
                    <h1 className="text-2xl font-bold text-slate-800 mb-1">
                        {language === 'fa' ? 'ورود به داشبورد مدیریتی' : 'Management Dashboard Login'}
                    </h1>
                    <p className="text-sm text-slate-500 mb-6">
                        {language === 'fa' ? 'لطفاً نام کاربری و رمز عبور خود را وارد کنید' : 'Please enter your username and password'}
                    </p>

                    <form onSubmit={handleLogin} className="space-y-4">
                        <input
                            type="text"
                            placeholder={language === 'fa' ? 'نام کاربری' : 'Username'}
                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-slate-800 transition"
                            value={usernameInput}
                            onChange={(e) => setUsernameInput(e.target.value)}
                            required
                            disabled={isLoggingIn}
                        />
                        <div className="relative">
                            <input
                                type={showPassword ? 'text' : 'password'}
                                placeholder={language === 'fa' ? 'رمز عبور' : 'Password'}
                                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-slate-800 transition"
                                value={passwordInput}
                                onChange={(e) => setPasswordInput(e.target.value)}
                                required
                                disabled={isLoggingIn}
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className={`absolute top-1/2 -translate-y-1/2 ${language === 'fa' ? 'left-3' : 'right-3'} text-xs text-slate-400 hover:text-slate-600`}
                            >
                                {showPassword ? (language === 'fa' ? 'مخفی' : 'Hide') : (language === 'fa' ? 'نمایش' : 'Show')}
                            </button>
                        </div>

                        {error && <p className="text-red-500 text-sm">{error}</p>}

                        <button
                            type="submit"
                            className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-bold py-3 px-6 rounded-xl transition-all duration-200 shadow-md hover:shadow-lg flex items-center justify-center"
                            disabled={isLoggingIn}
                        >
                            {isLoggingIn ? (
                                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                            ) : (
                                language === 'fa' ? 'ورود' : 'Login'
                            )}
                        </button>
                    </form>
                </div>

                {/* Visual Info Side */}
                <div className="hidden md:flex flex-col justify-between p-10 bg-gradient-to-br from-slate-900/90 via-blue-950/90 to-cyan-900/90 text-white">
                    <div>
                        <span className="inline-block px-3 py-1 text-xs font-semibold rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-400/30 mb-4">
                            FTTH / GPON Network
                        </span>
                        <h2 className="text-2xl font-bold leading-snug mb-3">
                            {language === 'fa' ? 'سامانه مدیریت و پایش زیرساخت فیبر نوری' : 'Fiber Optic Infrastructure Management'}
                        </h2>
                        <p className="text-sm text-slate-300 leading-relaxed">
                            {language === 'fa'
                                ? 'برنامه‌ریزی زمان‌بندی، پیگیری تسک‌های اجرایی پسیو و اکتیو، و دسترسی سریع به گزارش‌های فنی و گانت چارت.'
                                : 'Schedule tracking, passive & active task management, technical PDF reports, and real-time Gantt visualization.'}
                        </p>
                    </div>

                    <div className="space-y-3 mt-8">
                        <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm">
                            <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
                            <span>{language === 'fa' ? 'گانت چارت پویا و تقویم جلالی' : 'Dynamic Gantt Chart & Jalali Calendar'}</span>
                        </div>
                        <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm">
                            <span className="w-2 h-2 rounded-full bg-blue-400"></span>
                            <span>{language === 'fa' ? 'گزارش‌های فنی OTDR و GPON' : 'OTDR & GPON Technical Reports'}</span>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-emerald-300 pt-6 border-t border-white/10">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                        <span>System Online • FTTH / GPON</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
