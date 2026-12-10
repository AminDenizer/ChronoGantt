import React from 'react';

const AdminControls = ({ loggedInUserRole, availableUsers, setViewingUser, viewingUser, language }) => {
    if (loggedInUserRole !== 'admin') return null;
    return (
        <div className="flex flex-col gap-2">
            <span className="text-xs text-gray-500 font-semibold">
                {language === 'fa' ? 'مشاهده تسک‌های:' : 'View tasks for:'}
            </span>
            <div className="grid grid-cols-3 gap-2">
                {availableUsers.filter(user => user.role !== 'admin').map(user => (
                    <button
                        key={user.username}
                        onClick={() => setViewingUser(user.username)}
                        className={`py-2 px-2 rounded-lg text-sm font-medium transition-all duration-200 truncate ${viewingUser === user.username ? 'bg-blue-600 text-white shadow-md' : 'bg-blue-100 text-blue-700 hover:bg-blue-200'}`}
                    >
                        {user.username}
                    </button>
                ))}
                <button
                    onClick={() => setViewingUser('admin')}
                    className={`py-2 px-2 rounded-lg text-sm font-medium transition-all duration-200 ${viewingUser === 'admin' ? 'bg-purple-600 text-white shadow-md' : 'bg-purple-100 text-purple-700 hover:bg-purple-200'}`}
                >
                    {language === 'fa' ? 'همه' : 'All'}
                </button>
            </div>
        </div>
    );
};

export default AdminControls;
