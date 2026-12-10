import React from 'react';

const ViewModeSelector = ({ viewMode, setViewMode, language }) => (
    <div className="flex flex-col gap-2">
        <span className="text-xs text-gray-500 font-semibold">
            {language === 'fa' ? 'حالت نمایش:' : 'View Mode:'}
        </span>
        <div className="grid grid-cols-3 gap-2">
            <button
                onClick={() => setViewMode('daily')}
                className={`py-2 px-2 rounded-lg text-sm font-medium transition-all duration-200 ${viewMode === 'daily' ? 'bg-indigo-600 text-white shadow-md' : 'bg-indigo-100 text-indigo-700 hover:bg-indigo-200'}`}
            >
                {language === 'fa' ? 'روزانه' : 'Daily'}
            </button>
            <button
                onClick={() => setViewMode('weekly')}
                className={`py-2 px-2 rounded-lg text-sm font-medium transition-all duration-200 ${viewMode === 'weekly' ? 'bg-indigo-600 text-white shadow-md' : 'bg-indigo-100 text-indigo-700 hover:bg-indigo-200'}`}
            >
                {language === 'fa' ? 'هفتگی' : 'Weekly'}
            </button>
            <button
                onClick={() => setViewMode('monthly')}
                className={`py-2 px-2 rounded-lg text-sm font-medium transition-all duration-200 ${viewMode === 'monthly' ? 'bg-indigo-600 text-white shadow-md' : 'bg-indigo-100 text-indigo-700 hover:bg-indigo-200'}`}
            >
                {language === 'fa' ? 'ماهانه' : 'Monthly'}
            </button>
        </div>
    </div>
);

export default ViewModeSelector;
