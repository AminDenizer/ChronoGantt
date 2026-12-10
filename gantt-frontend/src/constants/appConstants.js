export const GEMINI_API_KEY = "";
export const CHABOKAN_API_KEY = process.env.REACT_APP_CHABOKAN_API_KEY || "";
export const CHABOKAN_API_URL = "https://ai.chabokan.net/v1/chat/completions";
export const CHABOKAN_MODEL = "openai/gpt-4o-mini";
export const backendBaseUrl = '/api'; // Replace with your backend URL
export const currentAppId = "myganttproject-471e7"; // Replace with your App ID if needed

export const dayColors = {
    0: 'bg-blue-500', // Sunday (یکشنبه)
    1: 'bg-green-500', // Monday (دوشنبه)
    2: 'bg-yellow-500', // Tuesday (سه‌شنبه)
    3: 'bg-purple-500', // Wednesday (چهارشنبه)
    4: 'bg-pink-500', // Thursday (پنج‌شنبه)
    5: 'bg-red-500', // Friday (جمعه)
    6: 'bg-indigo-500', // Saturday (شنبه)
};

export const dayNamesFa = ['یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنج‌شنبه', 'جمعه', 'شنبه'];
export const dayNamesEn = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export const reportCategories = [
    { fa: 'گزارش ماهانه', en: '30 Hours' },
    { fa: 'گزارشات کاری', en: 'Twice a week' }
];
