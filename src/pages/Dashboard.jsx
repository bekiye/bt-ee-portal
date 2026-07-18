// src/pages/Dashboard.jsx
import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { auth, db } from '../firebase/config';
import { collection, query, where, getDocs, orderBy } from 'firebase/firestore';
import { updateProfile } from 'firebase/auth';
import { mockExams } from '../data/mockQuestions';

export default function Dashboard({ onStartExam, currentTheme, onThemeChange }) {
  const { user, logout } = useAuth();
  const subjects = Object.keys(mockExams);
  const isDark = currentTheme === 'dark';

  // Navigation tab state: 'home' | 'exams' | 'analysis' | 'settings'
  const [activeTab, setActiveTab] = useState('home');

  // Firestore DB States
  const [attempts, setAttempts] = useState([]);
  const [loadingAttempts, setLoadingAttempts] = useState(false);
  const [bestScores, setBestScores] = useState({}); // { SubjectName: highestPercentage }

  // Custom Profile States
  const [customName, setCustomName] = useState(user?.displayName || "");
  const [updatingProfile, setUpdatingProfile] = useState(false);

  // Fetch attempts from Firestore
  const fetchExamAttempts = async () => {
    if (!user) return;
    setLoadingAttempts(true);
    try {
      const q = query(
        collection(db, "attempts"),
        where("userId", "==", user.uid),
        orderBy("timestamp", "desc")
      );
      const querySnapshot = await getDocs(q);
      const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setAttempts(data);

      const scoresMap = {};
      data.forEach(attempt => {
        const sub = attempt.subject;
        if (!scoresMap[sub] || attempt.percentage > scoresMap[sub]) {
          scoresMap[sub] = attempt.percentage;
        }
      });
      setBestScores(scoresMap);
    } catch (err) {
      console.error("Error fetching attempts: ", err);
    }
    setLoadingAttempts(false);
  };

  useEffect(() => {
    fetchExamAttempts();
  }, [user, activeTab]);

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setUpdatingProfile(true);
    try {
      await updateProfile(auth.currentUser, {
        displayName: customName
      });
      alert("Profile updated successfully!");
    } catch (err) {
      console.error("Error updating profile:", err);
      alert("Failed to update profile.");
    }
    setUpdatingProfile(false);
  };

  const totalExamsTaken = attempts.length;
  const averagePercentage = totalExamsTaken > 0 
    ? Math.round(attempts.reduce((sum, att) => sum + att.percentage, 0) / totalExamsTaken)
    : 0;

  // TikTok Style Navigation Config
  const navigationItems = [
    { id: 'home', label: 'Home', icon: '🏠' },
    { id: 'exams', label: 'Exams', icon: '✏️' },
    { id: 'analysis', label: 'Analysis', icon: '📊' },
    { id: 'settings', label: 'Profile', icon: '👤' }
  ];

  return (
    <div className={`min-h-screen flex flex-col md:flex-row transition-colors duration-200 ${isDark ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-800'}`}>
      
      {/* SIDEBAR NAVIGATION: TikTok Style (Desktop View) */}
      <aside className={`hidden md:flex flex-col justify-between w-64 p-6 shrink-0 border-r ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
        <div className="space-y-8">
          {/* Logo Brand Header */}
          <div className="flex items-center gap-3 px-2">
            <img 
              src="/BT logo.png" 
              alt="BT Logo" 
              className="w-9 h-9 object-contain rounded-xl shadow-sm"
              onError={(e) => { e.target.style.display = 'none'; }}
            />
            <span className={`font-black tracking-tight text-lg ${isDark ? 'text-white' : 'text-slate-900'}`}>
              BT EE Portal
            </span>
          </div>

          {/* Nav Items List */}
          <nav className="space-y-1.5">
            {navigationItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-4 px-4 py-3 rounded-2xl text-sm font-bold transition-all relative group ${isActive ? 'bg-blue-600 text-white shadow-md shadow-blue-500/10' : `hover:bg-slate-100 dark:hover:bg-slate-800/60 ${isDark ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-900'}`}`}
                >
                  <span className="text-lg">{item.icon}</span>
                  {item.label}
                  {isActive && (
                    <span className="absolute left-0 w-1.5 h-6 bg-white rounded-r-full"></span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* User Card at bottom of sidebar */}
        <div className={`p-4 rounded-2xl border flex items-center gap-3 ${isDark ? 'bg-slate-950 border-slate-800/80' : 'bg-slate-50 border-slate-200/60'}`}>
          <div className="w-10 h-10 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center text-sm shadow-inner shrink-0">
            {user?.displayName ? user.displayName[0].toUpperCase() : 'U'}
          </div>
          <div className="overflow-hidden">
            <h4 className="text-xs font-black truncate">{user?.displayName}</h4>
            <button 
              onClick={logout}
              className="text-[10px] font-bold text-red-500 hover:text-red-400 mt-0.5 block"
            >
              Sign Out
            </button>
          </div>
        </div>
      </aside>

      {/* MOBILE BOTTOM NAVIGATION: TikTok Style (Mobile View) */}
      <nav className={`md:hidden fixed bottom-0 left-0 right-0 z-50 flex justify-around items-center h-16 border-t backdrop-blur-md ${isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-white/95 border-slate-200'}`}>
        {navigationItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className="flex flex-col items-center justify-center w-full h-full py-1 relative"
            >
              <span className="text-xl">{item.icon}</span>
              <span className={`text-[10px] font-extrabold mt-0.5 ${isActive ? 'text-blue-600 dark:text-blue-400' : `${isDark ? 'text-slate-400' : 'text-slate-500'}`}`}>
                {item.label}
              </span>
              {isActive && (
                <span className="absolute bottom-1.5 w-1 h-1 bg-blue-600 dark:bg-blue-400 rounded-full"></span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Mobile Top Brand Header */}
      <header className={`md:hidden flex justify-between items-center px-6 py-4 border-b ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
        <div className="flex items-center gap-2">
          <img 
            src="/BT logo.png" 
            alt="BT Logo" 
            className="w-8 h-8 object-contain"
            onError={(e) => { e.target.style.display = 'none'; }}
          />
          <span className="font-extrabold text-sm">BT EE Portal</span>
        </div>
        <button 
          onClick={logout}
          className="text-xs font-bold text-red-500"
        >
          Sign Out
        </button>
      </header>

      {/* Main Content Pane */}
      <main className="flex-1 p-6 md:p-10 overflow-y-auto mb-16 md:mb-0">
        <div className="max-w-4xl mx-auto space-y-6">

          {/* TAB 1: HOME HUB */}
          {activeTab === 'home' && (
            <div className={`border rounded-3xl p-8 shadow-sm space-y-8 ${isDark ? 'bg-slate-900 border-slate-800/80' : 'bg-white border-slate-200/80'}`}>
              <div className="flex items-center gap-4">
                <img 
                  src="/BT logo.png" 
                  alt="BT Logo" 
                  className="w-16 h-16 object-contain rounded-2xl"
                  onError={(e) => { e.target.style.display = 'none'; }}
                />
                <div>
                  <h2 className="text-2xl font-black">BT EE Exercise Portal</h2>
                  <p className="text-xs text-slate-400 mt-0.5">Ethiopian University Entrance Examination Training System</p>
                </div>
              </div>

              <div className={`p-6 rounded-2xl leading-relaxed text-sm ${isDark ? 'bg-slate-950 text-slate-350' : 'bg-slate-50 text-slate-650'}`}>
                <p className="mb-4">
                  Welcome to the official training hub designed strictly for Ethiopian Natural Science stream students preparing for the ESSLCE national examinations.
                </p>
                <p>
                  This portal features realistic examination parameters, including dynamic subject timers (e.g., 3 hours for Mathematics, 2.5 hours for Biology/Physics), active flag tracking, and robust explanation keys on completed score sheets.
                </p>
              </div>

              {/* Summary Stats Panel */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className={`p-6 rounded-2xl border text-center ${isDark ? 'bg-slate-950 border-slate-800/60' : 'bg-slate-50 border-slate-100'}`}>
                  <span className="text-[10px] font-black uppercase text-slate-400">Total Exams Completed</span>
                  <span className="block text-4xl font-black text-blue-600 dark:text-blue-400 mt-2">{totalExamsTaken}</span>
                </div>
                <div className={`p-6 rounded-2xl border text-center ${isDark ? 'bg-slate-950 border-slate-800/60' : 'bg-slate-50 border-slate-100'}`}>
                  <span className="text-[10px] font-black uppercase text-slate-400">Average Score Mastery</span>
                  <span className="block text-4xl font-black text-green-600 dark:text-green-400 mt-2">{averagePercentage}%</span>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: EXAMS PANELS */}
          {activeTab === 'exams' && (
            <div className="space-y-6">
              <div className={`border rounded-3xl p-6 shadow-sm ${isDark ? 'bg-slate-900 border-slate-800/80' : 'bg-white border-slate-200/80'}`}>
                <h2 className="text-xl font-extrabold">Active Practice Exams</h2>
                <p className="text-sm text-slate-400 mt-0.5">Simulate actual national exam conditions and parameters.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {subjects.map((subject) => {
                  const bestScore = bestScores[subject] || 0;
                  return (
                    <div
                      key={subject}
                      className={`border rounded-3xl p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition-all ${isDark ? 'bg-slate-900 border-slate-800/80' : 'bg-white border-slate-200/80'}`}
                    >
                      <div>
                        <div className="flex justify-between items-start">
                          <h3 className="text-lg font-bold">{subject}</h3>
                          <span className={`text-[10px] font-black px-2.5 py-1 rounded-full ${isDark ? 'bg-slate-950 text-blue-400' : 'bg-blue-50 text-blue-600'}`}>
                            {mockExams[subject].length} Questions
                          </span>
                        </div>

                        {/* Subject Progress Bar */}
                        <div className="mt-6 space-y-1.5">
                          <div className="flex justify-between text-xs font-bold">
                            <span className="text-slate-400">Subject Mastery:</span>
                            <span>{bestScore}%</span>
                          </div>
                          <div className={`w-full h-2 rounded-full overflow-hidden ${isDark ? 'bg-slate-950' : 'bg-slate-100'}`}>
                            <div 
                              className="h-full bg-green-500 rounded-full transition-all duration-500"
                              style={{ width: `${bestScore}%` }}
                            ></div>
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={() => onStartExam(subject)}
                        className="mt-6 w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-sm transition-all shadow-sm active:scale-95"
                      >
                        Start Practice Exam
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 3: ANALYSIS PANEL */}
          {activeTab === 'analysis' && (
            <div className={`border rounded-3xl p-6 shadow-sm space-y-6 ${isDark ? 'bg-slate-900 border-slate-800/80' : 'bg-white border-slate-200/80'}`}>
              <div>
                <h2 className="text-xl font-extrabold">Progress Analysis</h2>
                <p className="text-sm text-slate-400 mt-0.5">Your official exam records stored securely in Firestore.</p>
              </div>

              {loadingAttempts ? (
                <p className="text-sm text-slate-400">Loading attempts from database...</p>
              ) : attempts.length === 0 ? (
                <div className={`text-center py-12 border border-dashed rounded-2xl ${isDark ? 'border-slate-800' : 'border-slate-200'}`}>
                  <p className="text-slate-400 text-sm">No exam attempts saved yet. Complete a practice exam to see your analysis!</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-450 font-bold">
                        <th className="pb-3 text-xs uppercase tracking-wider">Subject</th>
                        <th className="pb-3 text-xs uppercase tracking-wider">Score</th>
                        <th className="pb-3 text-xs uppercase tracking-wider">Percentage</th>
                        <th className="pb-3 text-xs uppercase tracking-wider">Date</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800/50">
                      {attempts.map((attempt) => (
                        <tr key={attempt.id}>
                          <td className="py-3.5 font-bold">{attempt.subject}</td>
                          <td className="py-3.5">{attempt.score} / {attempt.totalQuestions}</td>
                          <td className="py-3.5">
                            <span className={`px-2 py-0.5 rounded font-black text-xs ${attempt.percentage >= 50 ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>
                              {attempt.percentage}%
                            </span>
                          </td>
                          <td className="py-3.5 text-xs text-slate-450">
                            {attempt.timestamp ? new Date(attempt.timestamp.seconds * 1000).toLocaleDateString() : "Just Now"}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* TAB 4: PROFILE & SETTINGS PANEL */}
          {activeTab === 'settings' && (
            <div className={`border rounded-3xl p-6 shadow-sm space-y-8 ${isDark ? 'bg-slate-900 border-slate-800/80' : 'bg-white border-slate-200/80'}`}>
              
              {/* Profile Config */}
              <div className="space-y-4">
                <div>
                  <h2 className="text-xl font-extrabold">Profile Settings</h2>
                  <p className="text-sm text-slate-400 mt-0.5">Customize your displayed profile name inside the portal.</p>
                </div>
                
                <form onSubmit={handleUpdateProfile} className="space-y-4 max-w-md">
                  <div>
                    <label className="block text-[10px] font-black uppercase text-slate-400 mb-1.5">Display Name</label>
                    <input
                      type="text"
                      value={customName}
                      onChange={(e) => setCustomName(e.target.value)}
                      className={`w-full px-4 py-2.5 border rounded-xl bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all ${isDark ? 'border-slate-800 text-white' : 'border-slate-200 text-slate-800'}`}
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={updatingProfile}
                    className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-bold rounded-xl text-xs transition-all shadow-sm active:scale-95"
                  >
                    {updatingProfile ? "Updating..." : "Save Profile Details"}
                  </button>
                </form>
              </div>

              {/* Theme Settings Selector */}
              <div className={`border-t pt-6 ${isDark ? 'border-slate-800' : 'border-slate-100'}`}>
                <h3 className="font-extrabold text-base">Select Portal Theme</h3>
                <p className="text-xs text-slate-400 mt-0.5">Toggle between light and dark modes.</p>

                <div className="flex gap-4 mt-4">
                  {[
                    { id: 'light', label: '☀️ Light Mode' },
                    { id: 'dark', label: '🌙 Dark Mode' }
                  ].map((themeOpt) => {
                    const isThemeActive = currentTheme === themeOpt.id;
                    return (
                      <button
                        key={themeOpt.id}
                        onClick={() => onThemeChange(themeOpt.id)}
                        className={`px-5 py-3 rounded-xl border text-xs font-bold transition-all active:scale-95 ${isThemeActive ? 'border-blue-600 bg-blue-500/10 text-blue-600 dark:text-blue-400' : `border-slate-250 ${isDark ? 'border-slate-800 text-slate-400 hover:bg-slate-800' : 'border-slate-200 text-slate-500 hover:bg-slate-50'}`}`}
                      >
                        {themeOpt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

            </div>
          )}

        </div>
      </main>
    </div>
  );
}