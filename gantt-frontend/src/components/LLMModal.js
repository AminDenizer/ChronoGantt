import React, { useEffect } from 'react';
import { parseMarkdownToHtml } from '../utils/markdownParser';

const LLMModal = ({
    showLLMModal, setShowLLMModal, selectedTaskForLLM, language,
    llmLoadingDetails, llmErrorDetails, llmDetails,
    llmLoadingBreakdown, llmErrorBreakdown, llmBreakdown,
    llmLoadingRisk, llmErrorRisk, llmRiskAssessment,
    llmLoadingResources, llmErrorResources, llmResourceSuggestions,
    activeLLMTab, setActiveLLMTab,
    generateTaskDetails, generateTaskBreakdown, generateTaskRiskAssessment, generateResourceSuggestions
}) => {
    // React Hooks should always be called unconditionally at the top level of the component.
    // The conditional logic for generating details should be inside the useEffect.
    useEffect(() => {
        // This effect ensures that when the modal opens, the details tab is active
        // and its content is generated. Other tabs are generated on click.
        if (showLLMModal && selectedTaskForLLM && activeLLMTab === 'details' && !llmDetails && !llmLoadingDetails && !llmErrorDetails) {
            generateTaskDetails(selectedTaskForLLM);
        }
    }, [showLLMModal, selectedTaskForLLM, activeLLMTab, llmDetails, llmLoadingDetails, llmErrorDetails, generateTaskDetails]);

    // Early return statement should come after all hook calls
    if (!showLLMModal || !selectedTaskForLLM) return null;

    return (
        <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center z-50 p-4" dir={language === 'fa' ? 'rtl' : 'ltr'}>
            <div className="bg-white rounded-2xl shadow-2xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto font-vazirmatn relative border border-slate-100">
                <div className="flex justify-between items-center mb-4 border-b border-slate-200 pb-3">
                    <h2 className="text-xl font-bold text-slate-800">
                        {language === 'fa' ? 'دستیار هوشمند تسک' : 'AI Task Assistant'}
                    </h2>
                    <button
                        onClick={() => setShowLLMModal(false)}
                        className="bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold py-1.5 px-3.5 rounded-lg transition-colors duration-200"
                    >
                        {language === 'fa' ? 'بستن' : 'Close'}
                    </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-5">
                    <button
                        onClick={() => setActiveLLMTab('details')}
                        className={`py-2 px-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 text-center ${activeLLMTab === 'details' ? 'bg-blue-600 text-white shadow-md' : 'bg-blue-50 text-blue-700 hover:bg-blue-100'}`}
                    >
                        {language === 'fa' ? '✨ جزئیات تسک' : '✨ Details'}
                    </button>
                    <button
                        onClick={() => {
                            setActiveLLMTab('breakdown');
                            if (!llmBreakdown && !llmLoadingBreakdown && !llmErrorBreakdown) {
                                generateTaskBreakdown(selectedTaskForLLM);
                            }
                        }}
                        className={`py-2 px-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 text-center ${activeLLMTab === 'breakdown' ? 'bg-emerald-600 text-white shadow-md' : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'}`}
                    >
                        {language === 'fa' ? '✨ تقسیم تسک' : '✨ Breakdown'}
                    </button>
                    <button
                        onClick={() => {
                            setActiveLLMTab('risk');
                            if (!llmRiskAssessment && !llmLoadingRisk && !llmErrorRisk) {
                                generateTaskRiskAssessment(selectedTaskForLLM);
                            }
                        }}
                        className={`py-2 px-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 text-center ${activeLLMTab === 'risk' ? 'bg-purple-600 text-white shadow-md' : 'bg-purple-50 text-purple-700 hover:bg-purple-100'}`}
                    >
                        {language === 'fa' ? '✨ ارزیابی ریسک' : '✨ Risks'}
                    </button>
                    <button
                        onClick={() => {
                            setActiveLLMTab('resources');
                            if (!llmResourceSuggestions && !llmLoadingResources && !llmErrorResources) {
                                generateResourceSuggestions(selectedTaskForLLM);
                            }
                        }}
                        className={`py-2 px-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 text-center ${activeLLMTab === 'resources' ? 'bg-amber-500 text-white shadow-md' : 'bg-amber-50 text-amber-700 hover:bg-amber-100'}`}
                    >
                        {language === 'fa' ? '✨ پیشنهاد منابع' : '✨ Resources'}
                    </button>
                </div>

                {activeLLMTab === 'details' && (
                    <div>
                        <h3 className="text-xl font-semibold text-gray-700 mb-2">
                            {language === 'fa' ? 'تسک اصلی:' : 'Original Task:'} {language === 'fa' ? selectedTaskForLLM.fa : selectedTaskForLLM.en}
                        </h3>
                        {llmLoadingDetails ? (
                            <div className="flex justify-center items-center h-48">
                                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
                                <p className="ml-4 text-gray-600">{language === 'fa' ? 'در حال تولید جزئیات...' : 'Generating details...'}</p>
                            </div>
                        ) : llmErrorDetails ? (
                            <div className="text-red-600 p-4 bg-red-50 rounded-md">
                                <p>{llmErrorDetails}</p>
                                <p className="mt-2">{language === 'fa' ? 'لطفاً دوباره تلاش کنید.' : 'Please try again.'}</p>
                            </div>
                        ) : (
                            <div className="prose max-w-none text-gray-700 leading-relaxed" dangerouslySetInnerHTML={{ __html: parseMarkdownToHtml(llmDetails) }}></div>
                        )}
                    </div>
                )}

                {activeLLMTab === 'breakdown' && (
                    <div>
                        <h3 className="text-xl font-semibold text-gray-700 mb-2">
                            {language === 'fa' ? 'تقسیم‌بندی تسک:' : 'Task Breakdown:'} {language === 'fa' ? selectedTaskForLLM.fa : selectedTaskForLLM.en}
                        </h3>
                        {llmLoadingBreakdown ? (
                            <div className="flex justify-center items-center h-48">
                                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500"></div>
                                <p className="ml-4 text-gray-600">{language === 'fa' ? 'در حال تولید زیرتسک‌ها...' : 'Generating sub-tasks...'}</p>
                            </div>
                        ) : llmErrorBreakdown ? (
                            <div className="text-red-600 p-4 bg-red-50 rounded-md">
                                <p>{llmErrorBreakdown}</p>
                                <p className="mt-2">{language === 'fa' ? 'لطفاً دوباره تلاش کنید.' : 'Please try again.'}</p>
                            </div>
                        ) : (
                            <div className="prose max-w-none text-gray-700 leading-relaxed" dangerouslySetInnerHTML={{ __html: parseMarkdownToHtml(llmBreakdown) }}></div>
                        )}
                    </div>
                )}

                {activeLLMTab === 'risk' && (
                    <div>
                        <h3 className="text-xl font-semibold text-gray-700 mb-2">
                            {language === 'fa' ? 'ارزیابی ریسک برای تسک:' : 'Risk Assessment for Task:'} {language === 'fa' ? selectedTaskForLLM.fa : selectedTaskForLLM.en}
                        </h3>
                        {llmLoadingRisk ? (
                            <div className="flex justify-center items-center h-48">
                                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500"></div>
                                <p className="ml-4 text-gray-600">{language === 'fa' ? 'در حال ارزیابی ریسک...' : 'Assessing risks...'}</p>
                            </div>
                        ) : llmErrorRisk ? (
                            <div className="text-red-600 p-4 bg-red-50 rounded-md">
                                <p>{llmErrorRisk}</p>
                                <p className="mt-2">{language === 'fa' ? 'لطفاً دوباره تلاش کنید.' : 'Please try again.'}</p>
                            </div>
                        ) : (
                            <div className="prose max-w-none text-gray-700 leading-relaxed" dangerouslySetInnerHTML={{ __html: parseMarkdownToHtml(llmRiskAssessment) }}></div>
                        )}
                    </div>
                )}

                {activeLLMTab === 'resources' && (
                    <div>
                        <h3 className="text-xl font-semibold text-gray-700 mb-2">
                            {language === 'fa' ? 'پیشنهاد منابع برای تسک:' : 'Resource Suggestions for Task:'} {language === 'fa' ? selectedTaskForLLM.fa : selectedTaskForLLM.en}
                        </h3>
                        {llmLoadingResources ? (
                            <div className="flex justify-center items-center h-48">
                                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-500"></div>
                                <p className="ml-4 text-gray-600">{language === 'fa' ? 'در حال تولید پیشنهاد منابع...' : 'Generating resource suggestions...'}</p>
                            </div>
                        ) : llmErrorResources ? (
                            <div className="text-red-600 p-4 bg-red-50 rounded-md">
                                <p>{llmErrorResources}</p>
                                <p className="mt-2">{language === 'fa' ? 'لطفاً دوباره تلاش کنید.' : 'Please try again.'}</p>
                            </div>
                        ) : (
                            <div className="prose max-w-none text-gray-700 leading-relaxed" dangerouslySetInnerHTML={{ __html: parseMarkdownToHtml(llmResourceSuggestions) }}></div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default LLMModal;
