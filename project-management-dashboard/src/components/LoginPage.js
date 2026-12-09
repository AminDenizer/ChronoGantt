// components/LoginPage.js
import React, { useState } from 'react';
// Removed useNavigate as navigation will be handled by App.js after data loads
import { loginUser } from '../api'; // Import API function

// Receive setError and setLoading as props from App.js
const LoginPage = ({ setLoggedIn, language, setError: setAppError, setLoading }) => { // Renamed setError prop to setAppError
    const [usernameInput, setUsernameInput] = useState('');
    const [passwordInput, setPasswordInput] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState(''); // Local error state for login form
    const [isLoggingIn, setIsLoggingIn] = useState(false); // Local loading state for the button

    const handleLogin = async (e) => {
        e.preventDefault();
        setIsLoggingIn(true); // Activate local button loading spinner
        setError(''); // Clear local error for login form
        setAppError(''); // Clear global error from App.js (for any previous app-wide errors)

        try {
            const data = await loginUser(usernameInput, passwordInput);
            if (data.success) {
                // Call setLoggedIn (which is handleLoginSuccess in App.js)
                // App.js's handleLoginSuccess will then call loadInitialData() and navigate.
                // The global loading spinner will be activated by App.js before loadInitialData.
                setLoggedIn(data.role, data.username, data.timeTableUrl);
                // No setIsLoggingIn(false) here, as the component will unmount/re-render
                // and App.js's global loading will take over.
            } else {
                setError(data.message || (language === 'fa' ? 'ورود ناموفق بود.' : 'Login failed.'));
                setIsLoggingIn(false); // If login fails, turn off button loading
            }
        } catch (err) {
            console.error('Login error:', err);
            setError(err.response?.data?.message || (language === 'fa' ? 'خطا در ارتباط با سرور. لطفاً دوباره تلاش کنید.' : 'An error occurred during login. Please try again.'));
            setIsLoggingIn(false); // If an error occurs, turn off button loading
        } finally {
            // No global setLoading(false) here. App.js's loadInitialData handles that.
        }
    };

    return (
        <div className="flex flex-col items-center justify-center py-12 px-4 font-vazirmatn" dir={language === 'fa' ? 'rtl' : 'ltr'}>
            <div className="bg-white/95 backdrop-blur-md p-8 rounded-2xl shadow-2xl max-w-md w-full text-center border border-white/20">
                <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center shadow-md">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                </div>
                <h1 className="text-2xl font-bold text-slate-800 mb-2">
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
                    {error && (
                        <p className="text-red-500 text-sm mt-2">{error}</p>
                    )}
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
        </div>
    );
};

export default LoginPage;
