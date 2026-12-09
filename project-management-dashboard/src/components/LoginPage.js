// components/LoginPage.js
import React, { useState } from 'react';
import { loginUser } from '../api';

const LoginPage = ({ setLoggedIn, language, setError: setAppError }) => {
    const [usernameInput, setUsernameInput] = useState('');
    const [passwordInput, setPasswordInput] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showForgotInfo, setShowForgotInfo] = useState(false);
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
        <div className="relative w-full max-w-5xl mx-auto min-h-[calc(100vh-140px)] flex items-center justify-center px-4 font-vazirmatn" dir={language === 'fa' ? 'rtl' : 'ltr'}>
            {/* Animated background glowing orbs + subtle waves */}
            <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
                <div className="absolute -top-24 -left-24 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse" />
                <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-indigo-500/25 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }} />
            </div>

            {/* Split-screen Glassmorphism Card */}
            <div className="relative z-10 w-full grid grid-cols-1 md:grid-cols-2 rounded-3xl overflow-hidden shadow-2xl border border-white/15 bg-white/10 backdrop-blur-xl transition-all duration-500">
                {/* Form Side */}
                <div className="bg-white/95 p-8 md:p-10 flex flex-col justify-center">
                    {/* Top centered GitHub link */}
                    <div className="flex justify-center mb-5">
                        <a
                            href="https://github.com/AminDenizer/Project-041"
                            target="_blank"
                            rel="noopener noreferrer"
                            title="Project-041 on GitHub"
                            className="group inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 hover:bg-slate-900 text-slate-700 hover:text-white text-xs font-medium transition-all duration-300 shadow-sm"
                        >
                            <svg className="w-4 h-4 transition-transform duration-300 group-hover:scale-110" fill="currentColor" viewBox="0 0 24 24">
                                <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                            </svg>
                            <span>AminDenizer / Project-041</span>
                        </a>
                    </div>

                    <h1 className="text-2xl font-bold text-slate-800 text-center mb-1">
                        {language === 'fa' ? 'ورود به داشبورد پروژه' : 'Project Dashboard Login'}
                    </h1>
                    <p className="text-sm text-slate-500 text-center mb-6">
                        {language === 'fa' ? 'نام کاربری و رمز عبور خود را وارد کنید' : 'Enter your credentials to continue'}
                    </p>

                    <form onSubmit={handleLogin} className="space-y-4">
                        <div className="group">
                            <input
                                type="text"
                                placeholder={language === 'fa' ? 'نام کاربری' : 'Username'}
                                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none text-slate-800 transition-all duration-200"
                                value={usernameInput}
                                onChange={(e) => setUsernameInput(e.target.value)}
                                required
                                disabled={isLoggingIn}
                            />
                        </div>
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
                                className={`absolute top-1/2 -translate-y-1/2 ${language === 'fa' ? 'left-3' : 'right-3'} text-xs text-slate-400 hover:text-cyan-600 transition-colors`}
                            >
                                {showPassword ? (language === 'fa' ? 'مخفی' : 'Hide') : (language === 'fa' ? 'نمایش' : 'Show')}
                            </button>
                        </div>

                        <div className="flex justify-end">
                            <button
                                type="button"
                                onClick={() => setShowForgotInfo(!showForgotInfo)}
                                className="text-xs text-slate-400 hover:text-cyan-600 transition-colors"
                            >
                                {language === 'fa' ? 'فراموشی رمز عبور؟' : 'Forgot password?'}
                            </button>
                        </div>

                        {showForgotInfo && (
                            <div className="text-xs bg-cyan-50 text-cyan-800 border border-cyan-200 rounded-xl p-3 text-center">
                                {language === 'fa'
                                    ? 'برای بازیابی یا تغییر رمز عبور با مدیر سیستم (amin) هماهنگ کنید.'
                                    : 'Please contact the system administrator (amin) to reset your password.'}
                            </div>
                        )}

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

                {/* Visual Animated Gantt Side */}
                <div className="hidden md:flex flex-col justify-between p-10 bg-gradient-to-br from-slate-900/95 via-blue-950/95 to-cyan-900/95 text-white">
                    <div>
                        <span className="inline-block px-3 py-1 text-xs font-semibold rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-400/30 mb-4">
                            Gantt Dashboard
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
                            <span>Week 1</span><span>Week 2</span><span>Week 3</span><span>Week 4</span>
                        </div>
                        <div className="h-3.5 w-3/4 rounded-full bg-gradient-to-r from-emerald-400 to-teal-500 animate-pulse" />
                        <div className="h-3.5 w-2/3 mr-8 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 animate-pulse" style={{ animationDelay: '0.4s' }} />
                        <div className="h-3.5 w-1/2 mr-16 rounded-full bg-gradient-to-r from-indigo-400 to-purple-500 animate-pulse" style={{ animationDelay: '0.8s' }} />
                        <div className="h-3.5 w-3/5 mr-6 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 animate-pulse" style={{ animationDelay: '1.2s' }} />
                    </div>

                    <div className="flex items-center justify-between text-xs text-emerald-300 pt-4 border-t border-white/10">
                        <div className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                            <span>System Online</span>
                        </div>
                        <span className="text-slate-400">v1.0 • Dockerized</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
