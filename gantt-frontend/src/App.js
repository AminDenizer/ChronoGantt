import React, { useState, useEffect, useRef, useCallback } from 'react';

// Import components
import AuthScreen from './components/AuthScreen';
import DashboardHeader from './components/DashboardHeader';
import AdminControls from './components/AdminControls';
import ViewModeSelector from './components/ViewModeSelector';
import DayColorLegend from './components/DayColorLegend';
import GanttChart from './components/GanttChart';
import TaskTooltip from './components/TaskTooltip';
import LLMModal from './components/LLMModal';

// Import utilities and constants
import { gregorian_to_jalaali, convertToPersianDigits, formatJalaliDate, formatGregorianDate, formatJalaliHeaderDate, formatGregorianHeaderDate, getStartOfWeek, getStartOfMonth } from './utils/dateUtils';
import { parseMarkdownToHtml } from './utils/markdownParser';
import { CHABOKAN_API_KEY, CHABOKAN_API_URL, CHABOKAN_MODEL, backendBaseUrl, currentAppId, dayColors, dayNamesFa, dayNamesEn, reportCategories } from './constants/appConstants';

// Inject the font CSS once when the app loads
import './styles/vazirFont'; // This file will contain the font injection logic

function App() {
    const [language, setLanguage] = useState('fa');
    const [loggedInUserRole, setLoggedInUserRole] = useState(null);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [loginError, setLoginError] = useState('');

    const [availableUsers, setAvailableUsers] = useState([]);
    const [allTasks, setAllTasks] = useState([]);
    const [filteredTasks, setFilteredTasks] = useState([]);

    const [viewingUser, setViewingUser] = useState(null);

    const [showTooltip, setShowTooltip] = useState(false);
    const [tooltipContent, setTooltipContent] = useState({});
    const [tooltipPosition, setTooltipPosition] = useState({ x: 0, y: 0 });

    const [show30HourReportDropdown, setShow30HourReportDropdown] = useState(false);
    const [showTwoWeekReportDropdown, setShowTwoWeekReportDropdown] = useState(false);

    const [viewMode, setViewMode] = useState('daily');

    const [showLLMModal, setShowLLMModal] = useState(false);
    const [selectedTaskForLLM, setSelectedTaskForLLM] = useState(null);
    const [llmDetails, setLlmDetails] = useState('');
    const [llmBreakdown, setLlmBreakdown] = useState('');
    const [llmRiskAssessment, setLlmRiskAssessment] = useState('');
    const [llmResourceSuggestions, setLlmResourceSuggestions] = useState('');
    const [llmLoadingDetails, setLlmLoadingDetails] = useState(false);
    const [llmErrorDetails, setLlmErrorDetails] = useState('');
    const [llmLoadingBreakdown, setLlmLoadingBreakdown] = useState(false);
    const [llmErrorBreakdown, setLlmErrorBreakdown] = useState('');
    const [llmLoadingRisk, setLlmLoadingRisk] = useState(false);
    const [llmErrorRisk, setLlmErrorRisk] = useState('');
    const [llmLoadingResources, setLlmLoadingResources] = useState(false);
    const [llmErrorResources, setLlmErrorResources] = useState('');
    const [activeLLMTab, setActiveLLMTab] = useState('details');

    const [dataLoading, setDataLoading] = useState(true);
    const [dataError, setDataError] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');

    const [reportLinks, setReportLinks] = useState([]);
    const [userTimeTableUrl, setUserTimeTableUrl] = useState(null);
    const [dynamicReportSubCategories, setDynamicReportSubCategories] = useState([]);

    const ganttChartRef = useRef(null);
    const [ganttChartWidth, setGanttChartWidth] = useState(0);

    // Effect for updating gantt chart width on mount and resize
    useEffect(() => {
        const updateDimensions = () => {
            if (ganttChartRef.current) {
                setGanttChartWidth(ganttChartRef.current.offsetWidth);
            }
        };

        updateDimensions();
        window.addEventListener('resize', updateDimensions);
        return () => window.removeEventListener('resize', updateDimensions);
    }, []);

    // --- Data Fetching Functions ---
    // Removed 'language' from dependencies as data fetching itself is not language dependent
    const fetchUsers = useCallback(async () => {
        setDataError('');
        try {
            const response = await fetch(`${backendBaseUrl}/users/${currentAppId}`);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            setAvailableUsers(data);
        } catch (e) {
            setDataError(language === 'fa' ? `خطا در دریافت کاربران: ${e.message}` : `Failed to fetch users: ${e.message}`);
            console.error("Error fetching users:", e);
        }
    }, [currentAppId, backendBaseUrl]); // Dependencies are now stable

    const fetchTasks = useCallback(async () => {
        setDataError('');
        try {
            const response = await fetch(`${backendBaseUrl}/tasks/${currentAppId}`);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            const fetchedTasks = data.map(task => ({
                ...task,
                startDate: task.startDate ? new Date(task.startDate) : null,
                endDate: task.endDate ? new Date(task.endDate) : null,
            }));
            fetchedTasks.sort((a, b) => (a.startDate?.getTime() || 0) - (b.startDate?.getTime() || 0));
            setAllTasks(fetchedTasks);
        } catch (e) {
            setDataError(language === 'fa' ? `خطا در دریافت تسک‌ها: ${e.message}` : `Failed to fetch tasks: ${e.message}`);
            console.error("Error fetching tasks:", e);
        }
    }, [currentAppId, backendBaseUrl]); // Dependencies are now stable

    const fetchReportLinks = useCallback(async () => {
        setDataError('');
        try {
            const response = await fetch(`${backendBaseUrl}/reportLinks/${currentAppId}`);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            const filteredLinks = data.filter(link => link.url);
            setReportLinks(filteredLinks);
        } catch (e) {
            setDataError(language === 'fa' ? `خطا در دریافت لینک‌های گزارش: ${e.message}` : `Failed to fetch report links: ${e.message}`);
            console.error("Error fetching report links:", e);
        }
    }, [currentAppId, backendBaseUrl]); // Dependencies are now stable

    const fetchSubCategories = useCallback(async () => {
        setDataError('');
        try {
            const response = await fetch(`${backendBaseUrl}/reportSubCategories/${currentAppId}`);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            setDynamicReportSubCategories(data);
        } catch (e) {
            setDataError(language === 'fa' ? `خطا در دریافت زیردسته‌های گزارش: ${e.message}` : `Failed to fetch report sub-categories: ${e.message}`);
            console.error("Error fetching report sub-categories:", e);
        }
    }, [currentAppId, backendBaseUrl]); // Dependencies are now stable


    // Initial data fetch on component mount or login status change
    useEffect(() => {
        const storedRole = localStorage.getItem('userRole');
        const storedUsername = localStorage.getItem('username');
        if (storedRole && storedUsername) {
            setLoggedInUserRole(storedRole);
            setUsername(storedUsername);
            setViewingUser(storedRole === 'admin' ? 'admin' : storedUsername);
            setDataLoading(true);
            Promise.all([fetchUsers(), fetchTasks(), fetchReportLinks(), fetchSubCategories()])
                .finally(() => setDataLoading(false));
        } else {
            setDataLoading(false);
        }
    }, [fetchUsers, fetchTasks, fetchReportLinks, fetchSubCategories]);


    // Filtering tasks based on logged-in user role and viewing user
    useEffect(() => {
        if (loggedInUserRole === 'admin') {
            if (viewingUser && viewingUser !== 'admin') {
                setFilteredTasks(allTasks.filter(task => task.ownerId === viewingUser));
                const selectedUser = availableUsers.find(u => u.username === viewingUser);
                setUserTimeTableUrl(selectedUser ? selectedUser.timeTableUrl : null);
            } else {
                setFilteredTasks(allTasks);
                setUserTimeTableUrl(null);
            }
        } else if (loggedInUserRole && username) {
            setFilteredTasks(allTasks.filter(task => task.ownerId === username));
            const currentUser = availableUsers.find(u => u.username === username);
            setUserTimeTableUrl(currentUser ? currentUser.timeTableUrl : null);
        } else {
            setFilteredTasks([]);
            setUserTimeTableUrl(null);
        }
    }, [loggedInUserRole, allTasks, viewingUser, username, availableUsers]);

    // Login function
    const handleLoginAttempt = useCallback(async () => {
        setLoginError('');
        setDataLoading(true);
        try {
            const response = await fetch(`${backendBaseUrl}/users/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ username, password, appId: currentAppId }),
            });

            const data = await response.json();

            if (response.ok && data.success) {
                setLoggedInUserRole(data.role);
                setUsername(data.username);
                setViewingUser(data.role === 'admin' ? 'admin' : data.username);
                setLoginError('');
                localStorage.setItem('userRole', data.role);
                localStorage.setItem('username', data.username);
                await Promise.all([fetchUsers(), fetchTasks(), fetchReportLinks(), fetchSubCategories()]);
            } else {
                setLoginError(data.message || (language === 'fa' ? 'نام کاربری یا رمز عبور اشتباه است.' : 'Invalid username or password.'));
            }
        } catch (e) {
            setLoginError(language === 'fa' ? `خطا در ارتباط با سرور: ${e.message}` : `Error communicating with server: ${e.message}`);
            console.error("Login backend call failed:", e);
        } finally {
            setDataLoading(false);
        }
    }, [username, password, language, fetchUsers, fetchTasks, fetchReportLinks, fetchSubCategories, currentAppId, backendBaseUrl]);

    const handleLogout = useCallback(() => {
        setLoggedInUserRole(null);
        setUsername('');
        setViewingUser(null);
        setFilteredTasks([]);
        setPassword('');
        setLoginError('');
        setUserTimeTableUrl(null);
        localStorage.removeItem('userRole');
        localStorage.removeItem('username');
    }, []);

    // Reverted useCallback for toggleLanguage. The setDataLoading(false) is removed as it's not needed here.
    const toggleLanguage = useCallback(() => {
        setLanguage(prevLang => (prevLang === 'fa' ? 'en' : 'fa'));
        // No setDataLoading(false) needed here, as language toggle doesn't initiate data loading.
    }, []); 

    const downloadFile = useCallback((url, fileName) => {
        const link = document.createElement('a');
        link.href = url;
        link.download = fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }, []);

    const getReportLinksForUserAndCategory = useCallback((user, category) => {
        if (!reportLinks || reportLinks.length === 0) return [];
        return reportLinks.filter(link =>
            (link.ownerId === user || link.ownerId === 'All') && link.reportCategory === category
        ).sort((a, b) => {
            if (a.reportSubCategory === 'Overall') return -1;
            if (b.reportSubCategory === 'Overall') return 1;
            const numA = parseInt(a.reportSubCategory.replace('Report ', ''), 10);
            const numB = parseInt(b.reportSubCategory.replace('Report ', ''), 10);
            if (!isNaN(numA) && !isNaN(numB)) {
                return numA - numB;
            }
            return a.reportSubCategory.localeCompare(b.reportSubCategory);
        });
    }, [reportLinks]);

    // Shared helper to call Chabokan AI (OpenAI-compatible endpoint)
    const callChabokanAI = async (prompt, lang) => {
        const systemMsg = lang === 'fa'
            ? 'شما دستیار مدیریت پروژه هستید. فقط به زبان فارسی، بسیار کوتاه، خلاصه و در قالب ۳ تا ۴ بولت‌پوینت کاربردی پاسخ دهید.'
            : 'You are a project management assistant. Respond ONLY in English, very briefly and concisely in 3 to 4 practical bullet points.';
        const response = await fetch(CHABOKAN_API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${CHABOKAN_API_KEY}`
            },
            body: JSON.stringify({
                model: CHABOKAN_MODEL,
                max_tokens: 350,
                temperature: 0.5,
                messages: [
                    { role: 'system', content: systemMsg },
                    { role: 'user', content: prompt }
                ]
            })
        });
        const result = await response.json();
        return result?.choices?.[0]?.message?.content || null;
    };

    // LLM API calls wrapped in useCallback
    const generateTaskDetails = useCallback(async (task) => {
        setLlmLoadingDetails(true);
        setLlmErrorDetails('');
        setLlmDetails('');

        const prompt = language === 'fa'
            ? `خلاصه اجرایی، هدف و خروجی مورد انتظار تسک «${task.fa}» را خیلی کوتاه بنویس.`
            : `Briefly state the executive summary, goal, and expected deliverable for task "${task.en}".`;

        try {
            const text = await callChabokanAI(prompt, language);
            if (text) {
                setLlmDetails(text);
            } else {
                setLlmErrorDetails(language === 'fa' ? 'خطا در دریافت جزئیات تسک از هوش مصنوعی.' : 'Error getting task details from AI.');
            }
        } catch (error) {
            setLlmErrorDetails(language === 'fa' ? `خطا در ارتباط با هوش مصنوعی: ${error.message}` : `Error communicating with AI: ${error.message}`);
            console.error("فراخوانی API LLM برای جزئیات با شکست مواجه شد:", error);
        } finally {
            setLlmLoadingDetails(false);
        }
    }, [language]);

    const generateTaskBreakdown = useCallback(async (task) => {
        setLlmLoadingBreakdown(true);
        setLlmErrorBreakdown('');
        setLlmBreakdown('');

        const prompt = language === 'fa'
            ? `تسک «${task.fa}» را به ۳ تا ۴ زیرتسک کوتاه و اجرایی تقسیم کن.`
            : `Break down task "${task.en}" into 3 to 4 short, actionable sub-tasks.`;

        try {
            const text = await callChabokanAI(prompt, language);
            if (text) {
                setLlmBreakdown(text);
            } else {
                setLlmErrorBreakdown(language === 'fa' ? 'خطا در دریافت تقسیم‌بندی تسک از هوش مصنوعی.' : 'Error getting task breakdown from AI.');
            }
        } catch (error) {
            setLlmErrorBreakdown(language === 'fa' ? `خطا در ارتباط با هوش مصنوعی: ${error.message}` : `Error communicating with AI: ${error.message}`);
            console.error("فراخوانی API LLM برای تفکیک با شکست مواجه شد:", error);
        } finally {
            setLlmLoadingBreakdown(false);
        }
    }, [language]);

    const generateTaskRiskAssessment = useCallback(async (task) => {
        setLlmLoadingRisk(true);
        setLlmErrorRisk('');
        setLlmRiskAssessment('');

        const prompt = language === 'fa'
            ? `۳ ریسک اصلی تسک «${task.fa}» و راهکار کوتاه هرکدام را بنویس.`
            : `List 3 key risks for task "${task.en}" with a brief mitigation for each.`;

        try {
            const text = await callChabokanAI(prompt, language);
            if (text) {
                setLlmRiskAssessment(text);
            } else {
                setLlmErrorRisk(language === 'fa' ? 'خطا در دریافت ارزیابی ریسک از هوش مصنوعی.' : 'Error getting risk assessment from AI.');
            }
        } catch (error) {
            setLlmErrorRisk(language === 'fa' ? `خطا در ارتباط با هوش مصنوعی: ${error.message}` : `Error communicating with AI: ${error.message}`);
            console.error("فراخوانی API LLM برای ارزیابی ریسک با شکست مواجه شد:", error);
        } finally {
            setLlmLoadingRisk(false);
        }
    }, [language]);

    const generateResourceSuggestions = useCallback(async (task) => {
        setLlmLoadingResources(true);
        setLlmErrorResources('');
        setLlmResourceSuggestions('');

        const prompt = language === 'fa'
            ? `ابزارها، مهارت‌ها و منابع ضروری برای تسک «${task.fa}» را خیلی خلاصه لیست کن.`
            : `Briefly list the essential tools, skills, and resources needed for task "${task.en}".`;

        try {
            const text = await callChabokanAI(prompt, language);
            if (text) {
                setLlmResourceSuggestions(text);
            } else {
                setLlmErrorResources(language === 'fa' ? 'خطا در دریافت پیشنهاد منابع از هوش مصنوعی.' : 'Error getting resource suggestions from AI.');
            }
        } catch (error) {
            setLlmErrorResources(language === 'fa' ? `خطا در ارتباط با هوش مصنوعی: ${error.message}` : `Error communicating with AI: ${error.message}`);
            console.error("فراخوانی API LLM برای منابع با شکست مواجه شد:", error);
        } finally {
            setLlmLoadingResources(false);
        }
    }, [language]);


    const handleTaskClickForLLM = useCallback((task) => {
        setSelectedTaskForLLM(task);
        setLlmDetails('');
        setLlmErrorDetails('');
        setLlmBreakdown('');
        setLlmErrorBreakdown('');
        setLlmRiskAssessment('');
        setLlmErrorRisk('');
        setLlmResourceSuggestions('');
        setLlmErrorResources('');
        setShowLLMModal(true);
        setActiveLLMTab('details');
    }, []);

    const handleMouseEnterTask = useCallback((e, task) => {
        setShowTooltip(true);
        setTooltipContent(task);
        setTooltipPosition({ x: e.clientX + 10, y: e.clientY + 10 });
    }, []);

    const handleMouseLeaveTask = useCallback(() => {
        setShowTooltip(false);
    }, []);

    const allDates = filteredTasks.flatMap(task => [task.startDate, task.endDate]).filter(Boolean);
    const minDate = allDates.length > 0 ? new Date(Math.min(...allDates.map(d => d.getTime()))) : new Date();
    const maxDate = allDates.length > 0 ? new Date(Math.max(...allDates.map(d => d.getTime()))) : new Date();


    if (!loggedInUserRole) {
        return (
            <AuthScreen
                username={username}
                setUsername={setUsername}
                password={password}
                setPassword={setPassword}
                handleLoginAttempt={handleLoginAttempt}
                loginError={loginError}
                language={language}
                setLanguage={setLanguage}
            />
        );
    }

    if (dataLoading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 font-vazirmatn">
                <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-blue-500 border-solid"></div>
                <p className="mt-4 text-gray-700">{language === 'fa' ? 'در حال بارگذاری اطلاعات پروژه...' : 'Loading project data...'}</p>
            </div>
        );
    }

    if (dataError) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen bg-red-50 p-4 font-vazirmatn text-red-700">
                <h2 className="text-xl font-bold mb-4">{language === 'fa' ? 'خطا در بارگذاری پروژه!' : 'Error Loading Project!'}</h2>
                <p>{dataError}</p>
                <p className="mt-4">{language === 'fa' ? 'لطفاً صفحه را رفرش کنید یا با پشتیبانی تماس بگیرید.' : 'Please refresh the page or contact support.'}</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-cyan-900 p-4 md:p-6 font-vazirmatn flex flex-col items-center justify-center" dir={language === 'fa' ? 'rtl' : 'ltr'}>
            <div className="w-full max-w-[1440px] flex flex-col lg:flex-row gap-5 items-stretch">
                {/* Sidebar */}
                <aside className="w-full lg:w-80 flex-shrink-0 bg-white/95 backdrop-blur-md rounded-2xl shadow-xl p-5 border border-white/20 flex flex-col gap-4">
                    <div className="flex items-center justify-between border-b border-gray-200 pb-3">
                        <h1 className="text-lg font-bold text-slate-800">
                            {language === 'fa' ? 'گانت چارت' : 'Gantt Chart'}
                        </h1>
                        <button
                            onClick={toggleLanguage}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-700 border border-slate-300 hover:border-blue-300 text-sm font-semibold leading-none shadow-sm transition-all duration-200 cursor-pointer"
                        >
                            <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                            </svg>
                            <span>{language === 'fa' ? 'English' : 'فارسی'}</span>
                        </button>
                    </div>

                    <div className="text-sm text-gray-600 bg-slate-50 rounded-xl px-3 py-2 border border-slate-200">
                        {language === 'fa' ? 'کاربر وارد شده:' : 'Logged in as:'}{' '}
                        <span className="font-bold text-blue-600">{username || loggedInUserRole}</span>
                    </div>

                    <AdminControls
                        loggedInUserRole={loggedInUserRole}
                        availableUsers={availableUsers}
                        setViewingUser={setViewingUser}
                        viewingUser={viewingUser}
                        language={language}
                        setLanguage={setLanguage}
                    />

                    <ViewModeSelector
                        viewMode={viewMode}
                        setViewMode={setViewMode}
                        language={language}
                        setLanguage={setLanguage}
                    />

                    <div className="my-auto flex flex-col gap-3">
                        <div className="flex flex-col gap-1.5">
                            <span className="text-xs text-gray-500 font-semibold">
                                {language === 'fa' ? 'فیلتر وضعیت:' : 'Status Filter:'}
                            </span>
                            <div className="grid grid-cols-3 gap-1.5">
                                <button
                                    onClick={() => setStatusFilter('all')}
                                    className={`py-1.5 px-2 rounded-lg text-xs font-medium transition-all ${statusFilter === 'all' ? 'bg-slate-800 text-white shadow-sm' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
                                >
                                    {language === 'fa' ? 'همه' : 'All'}
                                </button>
                                <button
                                    onClick={() => setStatusFilter('done')}
                                    className={`py-1.5 px-2 rounded-lg text-xs font-medium transition-all ${statusFilter === 'done' ? 'bg-emerald-600 text-white shadow-sm' : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'}`}
                                >
                                    {language === 'fa' ? 'تکمیل' : 'Done'}
                                </button>
                                <button
                                    onClick={() => setStatusFilter('pending')}
                                    className={`py-1.5 px-2 rounded-lg text-xs font-medium transition-all ${statusFilter === 'pending' ? 'bg-amber-500 text-white shadow-sm' : 'bg-amber-50 text-amber-700 hover:bg-amber-100'}`}
                                >
                                    {language === 'fa' ? 'جاری' : 'Active'}
                                </button>
                            </div>
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <span className="text-xs text-gray-500 font-semibold">
                                {language === 'fa' ? 'جستجوی تسک:' : 'Search Task:'}
                            </span>
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder={language === 'fa' ? 'نام تسک...' : 'Task name...'}
                                className="w-full px-3 py-2 text-xs bg-blue-50/70 border-2 border-blue-300 rounded-lg focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none text-slate-800 placeholder-slate-400 transition-all"
                            />
                        </div>
                    </div>

                    <div className="mt-auto border-t border-gray-200 pt-4 flex flex-col gap-2">
                        <DashboardHeader
                            language={language}
                            setLanguage={setLanguage}
                            toggleLanguage={toggleLanguage}
                            loggedInUserRole={loggedInUserRole}
                            username={username}
                            handleLogout={handleLogout}
                            show30HourReportDropdown={show30HourReportDropdown}
                            setShow30HourReportDropdown={setShow30HourReportDropdown}
                            showTwoWeekReportDropdown={showTwoWeekReportDropdown}
                            setShowTwoWeekReportDropdown={setShowTwoWeekReportDropdown}
                            getReportLinksForUserAndCategory={getReportLinksForUserAndCategory}
                            downloadFile={downloadFile}
                            userTimeTableUrl={userTimeTableUrl}
                            viewingUser={viewingUser}
                            dynamicReportSubCategories={dynamicReportSubCategories}
                        />
                    </div>
                </aside>

                {/* Main Gantt Area */}
                <main className="flex-grow min-w-0 w-full bg-white rounded-2xl shadow-xl p-5 border border-gray-200 flex flex-col">
                    <DayColorLegend language={language} />

                    {filteredTasks.length === 0 && (
                        <div className="text-center text-gray-500 py-10">
                            {language === 'fa' ? 'وظیفه ای برای نمایش وجود ندارد.' : 'No tasks to display.'}
                        </div>
                    )}

                    {filteredTasks.length > 0 && (
                        <>
                            <GanttChart
                                filteredTasks={filteredTasks.filter(t => {
                                    if (statusFilter === 'done' && !t.isComplete) return false;
                                    if (statusFilter === 'pending' && t.isComplete) return false;
                                    if (searchQuery.trim()) {
                                        const q = searchQuery.trim().toLowerCase();
                                        return (t.fa && t.fa.toLowerCase().includes(q)) || (t.en && t.en.toLowerCase().includes(q));
                                    }
                                    return true;
                                })}
                                ganttChartRef={ganttChartRef}
                                ganttChartWidth={ganttChartWidth}
                                viewMode={viewMode}
                                language={language}
                                setLanguage={setLanguage}
                                minDate={minDate}
                                maxDate={maxDate}
                                handleMouseEnterTask={handleMouseEnterTask}
                                handleMouseLeaveTask={handleMouseLeaveTask}
                                handleTaskClickForLLM={handleTaskClickForLLM}
                            />

                            {/* Project Summary KPI Bar */}
                            {(() => {
                                const total = filteredTasks.length;
                                const completed = filteredTasks.filter(t => t.isComplete).length;
                                const inProgress = total - completed;
                                const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
                                return (
                                    <div className="mt-5 pt-4 border-t border-gray-200 grid grid-cols-2 sm:grid-cols-4 gap-3">
                                        <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-center">
                                            <div className="text-xs text-slate-500">{language === 'fa' ? 'کل تسک‌ها' : 'Total Tasks'}</div>
                                            <div className="text-xl font-bold text-slate-800 mt-0.5">{total}</div>
                                        </div>
                                        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 text-center">
                                            <div className="text-xs text-emerald-700">{language === 'fa' ? 'تکمیل‌شده' : 'Completed'}</div>
                                            <div className="text-xl font-bold text-emerald-700 mt-0.5">{completed}</div>
                                        </div>
                                        <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-center">
                                            <div className="text-xs text-amber-700">{language === 'fa' ? 'در حال انجام' : 'In Progress'}</div>
                                            <div className="text-xl font-bold text-amber-700 mt-0.5">{inProgress}</div>
                                        </div>
                                        <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 flex flex-col justify-center">
                                            <div className="flex justify-between text-xs text-blue-700 font-semibold mb-1.5">
                                                <span>{language === 'fa' ? 'پیشرفت' : 'Progress'}</span>
                                                <span>{pct}%</span>
                                            </div>
                                            <div className="w-full h-2 bg-blue-200 rounded-full overflow-hidden">
                                                <div className="h-full bg-blue-600 rounded-full transition-all duration-500" style={{ width: `${pct}%` }} />
                                            </div>
                                        </div>
                                    </div>
                                );
                            })()}

                            {/* Dynamic Analytics Row: Donut Chart + Workload Bar Chart */}
                            {(() => {
                                const total = filteredTasks.length;
                                const completed = filteredTasks.filter(t => t.isComplete).length;
                                const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
                                const radius = 36;
                                const circumference = 2 * Math.PI * radius;
                                const dashOffset = circumference - (pct / 100) * circumference;

                                const owners = Array.from(new Set(filteredTasks.map(t => t.ownerId).filter(Boolean)));
                                const maxOwnerTasks = Math.max(1, ...owners.map(o => filteredTasks.filter(t => t.ownerId === o).length));

                                return (
                                    <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {/* Donut Chart */}
                                        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex items-center justify-between gap-4">
                                            <div>
                                                <h3 className="text-sm font-bold text-slate-700 mb-2">
                                                    {language === 'fa' ? 'نسبت تکمیل تسک‌ها' : 'Task Completion Ratio'}
                                                </h3>
                                                <div className="space-y-1.5 text-xs">
                                                    <div className="flex items-center gap-2 text-emerald-700">
                                                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                                                        <span>{language === 'fa' ? `تکمیل‌شده: ${completed}` : `Completed: ${completed}`}</span>
                                                    </div>
                                                    <div className="flex items-center gap-2 text-amber-700">
                                                        <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
                                                        <span>{language === 'fa' ? `در حال انجام: ${total - completed}` : `In Progress: ${total - completed}`}</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="relative w-24 h-24 flex-shrink-0">
                                                <svg className="w-24 h-24 -rotate-90" viewBox="0 0 90 90">
                                                    <circle cx="45" cy="45" r={radius} fill="none" stroke="#fde68a" strokeWidth="10" />
                                                    <circle
                                                        cx="45" cy="45" r={radius} fill="none" stroke="#10b981" strokeWidth="10"
                                                        strokeDasharray={circumference}
                                                        strokeDashoffset={dashOffset}
                                                        strokeLinecap="round"
                                                        className="transition-all duration-500"
                                                    />
                                                </svg>
                                                <div className="absolute inset-0 flex items-center justify-center text-sm font-bold text-slate-800">
                                                    {pct}%
                                                </div>
                                            </div>
                                        </div>

                                        {/* Workload Bar Chart */}
                                        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col justify-center">
                                            <h3 className="text-sm font-bold text-slate-700 mb-3">
                                                {language === 'fa' ? 'حجم کار کارشناسان' : 'Workload per Member'}
                                            </h3>
                                            <div className="space-y-2.5">
                                                {owners.map(owner => {
                                                    const ownerTasks = filteredTasks.filter(t => t.ownerId === owner);
                                                    const ownerDone = ownerTasks.filter(t => t.isComplete).length;
                                                    const totalW = Math.round((ownerTasks.length / maxOwnerTasks) * 100);
                                                    const doneW = ownerTasks.length > 0 ? Math.round((ownerDone / ownerTasks.length) * 100) : 0;
                                                    return (
                                                        <div key={owner} className="text-xs">
                                                            <div className="flex justify-between text-slate-600 font-medium mb-1">
                                                                <span>{owner}</span>
                                                                <span>{ownerDone}/{ownerTasks.length}</span>
                                                            </div>
                                                            <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
                                                                <div className="h-full bg-amber-300 rounded-full overflow-hidden" style={{ width: `${totalW}%` }}>
                                                                    <div className="h-full bg-emerald-500 rounded-full transition-all duration-500" style={{ width: `${doneW}%` }} />
                                                                </div>
                                                            </div>
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })()}
                        </>
                    )}
                </main>
            </div>

            <TaskTooltip
                showTooltip={showTooltip}
                tooltipPosition={tooltipPosition}
                tooltipContent={tooltipContent}
                language={language}
                setLanguage={setLanguage}
            />

            <LLMModal
                showLLMModal={showLLMModal}
                setShowLLMModal={setShowLLMModal}
                selectedTaskForLLM={selectedTaskForLLM}
                language={language}
                setLanguage={setLanguage}
                llmLoadingDetails={llmLoadingDetails}
                llmErrorDetails={llmErrorDetails}
                llmDetails={llmDetails}
                llmLoadingBreakdown={llmLoadingBreakdown}
                llmErrorBreakdown={llmErrorBreakdown}
                llmBreakdown={llmBreakdown}
                llmLoadingRisk={llmLoadingRisk}
                llmErrorRisk={llmErrorRisk}
                llmRiskAssessment={llmRiskAssessment}
                llmLoadingResources={llmLoadingResources}
                llmErrorResources={llmErrorResources}
                llmResourceSuggestions={llmResourceSuggestions}
                activeLLMTab={activeLLMTab}
                setActiveLLMTab={setActiveLLMTab}
                generateTaskDetails={generateTaskDetails}
                generateTaskBreakdown={generateTaskBreakdown}
                generateTaskRiskAssessment={generateTaskRiskAssessment}
                generateResourceSuggestions={generateResourceSuggestions}
            />
        </div>
    );
}

export default App;
