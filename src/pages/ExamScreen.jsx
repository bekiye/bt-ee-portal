// src/pages/ExamScreen.jsx
import { useState, useEffect } from 'react';
import { mockExams } from '../data/mockQuestions';
import { useAuth } from '../context/AuthContext';
import { db } from '../firebase/config';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import katex from 'katex';
import 'katex/dist/katex.min.css';

// Dynamic timer helper based on subject
const getInitialTime = (sub) => {
  if (sub === 'Mathematics') return 180 * 60; // 3 Hours (180 mins)
  if (sub === 'Biology' || sub === 'Physics') return 150 * 60; // 2.5 Hours (150 mins)
  return 120 * 60;                             // 2 Hours Default (120 mins)
};

export default function ExamScreen({ subject, onBackToDashboard }) {
  const { user } = useAuth();
  const questions = mockExams[subject] || [];

  // State Management
  const [hasStarted, setHasStarted] = useState(false);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState({}); // { questionIndex: optionText }
  const [flagged, setFlagged] = useState({}); // { questionIndex: true/false }
  const [timeLeft, setTimeLeft] = useState(() => getInitialTime(subject)); 
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [savingAttempt, setSavingAttempt] = useState(false);
  
  // Custom Preferences
  const [showTimer, setShowTimer] = useState(true);
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  // Countdown Timer Hook
  useEffect(() => {
    if (!hasStarted || isSubmitted) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          autoSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [hasStarted, isSubmitted]);

  // KaTeX Mathematical Formula Parser & Renderer
  const renderMath = (text) => {
    if (!text) return '';
    
    // Split by $$ (block math equations)
    const parts = text.split(/(\$\$.*?\$\$)/g);
    
    return parts.map((part, index) => {
      if (part.startsWith('$$') && part.endsWith('$$')) {
        const formula = part.slice(2, -2);
        try {
          const html = katex.renderToString(formula, { displayMode: true, throwOnError: false });
          return <div key={index} dangerouslySetInnerHTML={{ __html: html }} className="my-4 overflow-x-auto py-1" />;
        } catch (err) {
          return <span key={index} className="text-red-500 font-mono text-xs">{part}</span>;
        }
      }
      
      // Split by $ (inline math formulas)
      const inlineParts = part.split(/(\$.*?\$)/g);
      return (
        <span key={index}>
          {inlineParts.map((subPart, subIndex) => {
            if (subPart.startsWith('$') && subPart.endsWith('$')) {
              const formula = subPart.slice(1, -1);
              try {
                const html = katex.renderToString(formula, { displayMode: false, throwOnError: false });
                return <span key={subIndex} dangerouslySetInnerHTML={{ __html: html }} />;
              } catch (err) {
                return <span key={subIndex} className="text-red-500 font-mono text-xs">{subPart}</span>;
              }
            }
            return subPart;
          })}
        </span>
      );
    });
  };

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    const displayMins = mins.toString().padStart(2, '0');
    const displaySecs = secs.toString().padStart(2, '0');
    
    if (hours > 0) {
      return `${hours}:${displayMins}:${displaySecs}`;
    }
    return `${displayMins}:${displaySecs}`;
  };

  const handleSelectOption = (option) => {
    setAnswers((prev) => ({ ...prev, [currentIdx]: option }));
  };

  const handleToggleFlag = () => {
    setFlagged((prev) => ({ ...prev, [currentIdx]: !prev[currentIdx] }));
  };

  const autoSubmit = async () => {
    setShowConfirmModal(false);
    await saveAttemptToFirestore();
    setIsSubmitted(true);
  };

  const confirmFinish = async () => {
    setShowConfirmModal(false);
    await saveAttemptToFirestore();
    setIsSubmitted(true);
  };

  // Writes the results to Firestore database
  const saveAttemptToFirestore = async () => {
    setSavingAttempt(true);
    const finalScore = calculateScore();
    const finalPercentage = Math.round((finalScore / questions.length) * 100);

    try {
      await addDoc(collection(db, "attempts"), {
        userId: user.uid,
        userName: user.displayName || "Anonymous Student",
        userEmail: user.email,
        subject: subject,
        score: finalScore,
        totalQuestions: questions.length,
        percentage: finalPercentage,
        timestamp: serverTimestamp()
      });
    } catch (err) {
      console.error("Error saving attempt to Firestore: ", err);
    }
    setSavingAttempt(false);
  };

  // Calculate live stats
  const totalQuestions = questions.length;
  const answeredCount = Object.keys(answers).length;
  const flaggedCount = Object.values(flagged).filter(Boolean).length;
  const unansweredCount = totalQuestions - answeredCount;

  const calculateScore = () => {
    let score = 0;
    questions.forEach((q, index) => {
      if (answers[index] === q.correctAnswer) {
        score += 1;
      }
    });
    return score;
  };

  const choiceLabels = ['A', 'B', 'C', 'D'];

  // 1. Cover Page Layout
  if (!hasStarted) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center p-4">
        <div className="max-w-2xl w-full bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm p-8">
          <div className="border-b border-slate-100 dark:border-slate-700 pb-6 mb-6">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
              Entrance Exam Protocol
            </span>
            <h1 className="text-3xl font-extrabold text-slate-800 dark:text-white mt-3">{subject} Practice Exam</h1>
            <p className="text-slate-500 text-sm mt-1">BT EE Exercise Portal Simulation</p>
          </div>

          <div className="space-y-4 text-slate-600 dark:text-slate-350 text-sm leading-relaxed mb-8">
            <h2 className="font-bold text-slate-800 dark:text-white text-base">Cover Page & System Instructions:</h2>
            <ul className="list-disc list-inside space-y-2">
              <li>This examination contains <span className="font-semibold text-slate-800 dark:text-white">{questions.length} multiple-choice items</span>.</li>
              <li>You will have <span className="font-semibold text-slate-800 dark:text-white">{getInitialTime(subject) / 60} minutes</span> to complete the exam.</li>
              <li>There is no penalty for guessing; please attempt to answer every single item.</li>
              <li>Use the flag button next to a question if you want to save it and come back to it later.</li>
              <li>Once you submit, your score, correct answers, and comprehensive explanations will be displayed and saved.</li>
            </ul>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => setHasStarted(true)}
              className="flex-1 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-colors shadow-sm"
            >
              Start Exam Now
            </button>
            <button
              onClick={onBackToDashboard}
              className="px-6 py-3 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-600 dark:text-slate-300 font-semibold hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 2. Score Sheet Summary & Feedback View
  if (isSubmitted) {
    const score = calculateScore();
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center p-4">
        <div className="max-w-3xl w-full bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm p-8 text-center max-h-[90vh] flex flex-col">
          <div className="overflow-y-auto pr-2">
            <div className="w-16 h-16 bg-green-50 text-green-600 rounded-full flex items-center justify-center text-3xl font-extrabold mx-auto mb-4">
              ✓
            </div>
            <h1 className="text-2xl font-bold text-slate-800 dark:text-white">Exam Completed!</h1>
            <p className="text-slate-500 dark:text-slate-400 mt-1">Here is your performance summary for {subject}.</p>

            <div className="my-6 p-6 bg-slate-50 dark:bg-slate-700/50 rounded-xl inline-block border border-slate-100 dark:border-slate-700">
              <p className="text-sm text-slate-400 dark:text-slate-400 font-medium uppercase tracking-wider">Your Score</p>
              <p className="text-4xl font-black text-slate-800 dark:text-white mt-1">
                {score} <span className="text-xl text-slate-400">/ {questions.length}</span>
              </p>
              <p className="text-xs text-blue-600 mt-2 font-semibold">
                Percentage: {Math.round((score / questions.length) * 100)}%
              </p>
            </div>

            <div className="space-y-6 mb-8 text-left">
              <h3 className="font-bold text-slate-800 dark:text-white border-b border-slate-100 dark:border-slate-700 pb-2">Question Details & Comprehensive Explanations:</h3>
              {questions.map((q, index) => (
                <div key={q.id} className="p-5 border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50/50 dark:bg-slate-850/50">
                  <p className="text-sm font-bold text-slate-800 dark:text-white">Q{index + 1}: {renderMath(q.question)}</p>
                  <div className="flex gap-4 mt-2 text-xs">
                    <span className="text-slate-500">Your Answer: <strong className={answers[index] === q.correctAnswer ? "text-green-600" : "text-red-600"}>{answers[index] || "Skipped"}</strong></span>
                    <span className="text-slate-500">Correct Answer: <strong className="text-green-600">{q.correctAnswer}</strong></span>
                  </div>
                  {q.explanation && (
                    <div className="mt-3 p-4 bg-blue-50/40 text-xs text-slate-600 dark:text-slate-300 rounded-lg border border-blue-100 dark:border-slate-700 leading-relaxed">
                      <strong className="text-blue-700 dark:text-blue-400 block mb-1">Detailed Explanation:</strong> 
                      {renderMath(q.explanation)}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={onBackToDashboard}
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-colors shadow-sm shrink-0 mt-4"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  // 3. Live Active Exam Engine View
  const currentQ = questions[currentIdx];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex flex-col text-slate-800 dark:text-slate-100">
      {/* Exam Panel Header */}
      <header className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 py-4 px-6 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="font-bold text-slate-800 dark:text-white text-lg leading-tight">{subject} Entrance Exam</h1>
            <p className="text-xs text-slate-400">Practice Portal Mode</p>
          </div>

          {/* Timer and Preference Controls */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowTimer(!showTimer)}
              className="p-2 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 rounded-lg text-xs font-semibold text-slate-500 dark:text-slate-400 transition-colors"
            >
              {showTimer ? "Hide Timer" : "Show Timer"}
            </button>

            <div className={`px-4 py-2 rounded-lg font-mono font-bold text-lg border transition-all ${timeLeft < 300 ? 'bg-red-50 text-red-600 border-red-100 animate-pulse' : 'bg-slate-50 dark:bg-slate-700 text-slate-700 dark:text-slate-200 border-slate-100 dark:border-slate-600'}`}>
              {showTimer ? `⏱ ${formatTime(timeLeft)}` : "⏱ Timer Hidden"}
            </div>
            
            <button
              onClick={() => setShowConfirmModal(true)}
              className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-lg shadow-sm"
            >
              Finish Exam
            </button>
          </div>
        </div>
      </header>

      {/* Main Exam Panel Layout */}
      <main className="flex-1 max-w-6xl w-full mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Side: Question and Options Panel */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-6 shadow-sm flex flex-col justify-between min-h-[500px] h-fit">
          <div>
            {currentQ?.sectionTitle && (
              <div className="mb-4 border-b border-slate-100 dark:border-slate-700 pb-3">
                <h3 className="text-sm font-extrabold text-blue-600 dark:text-blue-400 tracking-wide uppercase">{currentQ.sectionTitle}</h3>
                {currentQ.sectionInstruction && (
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 italic font-medium">{currentQ.sectionInstruction}</p>
                )}
              </div>
            )}

            {/* Reading Passage Area */}
            {currentQ?.passageText && (
              <div className="mb-8 pb-6 border-b border-slate-200 dark:border-slate-700">
                <h4 className="font-extrabold text-slate-900 dark:text-white text-base mb-4 uppercase tracking-wider">
                  {currentQ.passageTitle || "Reading Passage"}
                </h4>
                <div className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed space-y-4 whitespace-pre-wrap animate-none">
                  {currentQ.passageText}
                </div>
              </div>
            )}

            <div className="flex justify-between items-center mb-6">
              <div>
                <span className="text-xs font-bold text-slate-400 dark:text-slate-450 uppercase tracking-wide">
                  Question {currentIdx + 1} of {questions.length}
                </span>
              </div>
              <button
                onClick={handleToggleFlag}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors border ${flagged[currentIdx] ? 'bg-red-50 border-red-100 text-red-600' : 'bg-slate-50 dark:bg-slate-700 border-slate-100 dark:border-slate-600 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-650'}`}
              >
                🚩 {flagged[currentIdx] ? 'Flagged' : 'Flag for Review'}
              </button>
            </div>

            <div className="text-sm md:text-base font-bold text-slate-800 dark:text-white mb-6 leading-relaxed">
              {renderMath(currentQ?.question)}
            </div>

            <div className="space-y-3">
              {currentQ?.options.map((option, idx) => (
                <button
                  key={option}
                  onClick={() => handleSelectOption(option)}
                  className={`w-full p-4 text-left border rounded-xl flex items-center transition-all ${answers[currentIdx] === option ? 'border-green-600 bg-green-50/20 text-slate-800 dark:text-white font-semibold shadow-sm' : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50/50 dark:hover:bg-slate-700/50 text-slate-600 dark:text-slate-300'}`}
                >
                  <span className={`w-6 h-6 shrink-0 rounded-full border flex items-center justify-center text-xs mr-3 font-bold ${answers[currentIdx] === option ? 'border-green-600 bg-green-600 text-white' : 'border-slate-300 dark:border-slate-600 text-slate-400'}`}>
                    {choiceLabels[idx]}
                  </span>
                  <div className="text-sm">{renderMath(option)}</div>
                </button>
              ))}
            </div>
          </div>

          <div className="flex justify-between border-t border-slate-100 dark:border-slate-700 pt-6 mt-10">
            <button
              onClick={() => setCurrentIdx((prev) => Math.max(0, prev - 1))}
              disabled={currentIdx === 0}
              className="px-5 py-2.5 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-50 transition-colors"
            >
              ← Previous Item
            </button>
            <button
              onClick={() => setCurrentIdx((prev) => Math.min(questions.length - 1, prev + 1))}
              disabled={currentIdx === questions.length - 1}
              className="px-5 py-2.5 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 rounded-lg text-sm font-semibold text-slate-700 dark:text-slate-200 disabled:opacity-50 transition-colors"
            >
              Next Item →
            </button>
          </div>
        </div>

        {/* Right Side: Map Navigation Sidebar */}
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-6 shadow-sm flex flex-col justify-between h-fit">
          <div className="flex-1 flex flex-col">
            <h3 className="font-bold text-slate-800 dark:text-white text-sm uppercase tracking-wider mb-4 border-b border-slate-100 dark:border-slate-700 pb-2">
              Question Map Indicator
            </h3>

            {/* Dynamic Statistics Block */}
            <div className="mb-4 p-3 bg-slate-50 dark:bg-slate-700/50 rounded-xl grid grid-cols-3 gap-2 text-center text-xs font-semibold border border-slate-100 dark:border-slate-700">
              <div className="p-2 bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-slate-200/50 dark:border-slate-700/50">
                <span className="block text-green-600 dark:text-green-400 text-sm font-bold">{answeredCount}</span>
                <span className="text-[10px] text-slate-400 dark:text-slate-400">Answered</span>
              </div>
              <div className="p-2 bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-slate-200/50 dark:border-slate-700/50">
                <span className="block text-slate-700 dark:text-slate-200 text-sm font-bold">{unansweredCount}</span>
                <span className="text-[10px] text-slate-400 dark:text-slate-400">Left</span>
              </div>
              <div className="p-2 bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-slate-200/50 dark:border-slate-700/50">
                <span className="block text-red-600 dark:text-red-400 text-sm font-bold">{flaggedCount}</span>
                <span className="text-[10px] text-slate-400 dark:text-slate-400">Flagged</span>
              </div>
            </div>
            
            <div className="grid grid-cols-5 gap-2">
              {questions.map((_, index) => {
                const isSelected = currentIdx === index;
                const isAnswered = answers[index] !== undefined;
                const isFlagged = flagged[index] === true;

                let btnStyle = "bg-white text-slate-700 hover:bg-slate-50 border-slate-200 dark:border-slate-700 dark:bg-transparent dark:text-slate-300"; 
                if (isAnswered) btnStyle = "bg-green-600 border-green-600 text-white font-semibold"; 
                if (isFlagged) btnStyle = "bg-red-600 border-red-600 text-white font-semibold"; 
                if (isSelected) btnStyle += " ring-2 ring-blue-600 scale-105 shadow-sm";

                return (
                  <button
                    key={index}
                    onClick={() => setCurrentIdx(index)}
                    className={`h-10 rounded-lg text-xs flex items-center justify-center border transition-all ${btnStyle}`}
                  >
                    {index + 1}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 border-t border-slate-100 dark:border-slate-700 pt-4 text-xs space-y-1.5 shrink-0">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 bg-white dark:bg-transparent border border-slate-200 dark:border-slate-700 rounded"></span>
              <span className="text-slate-500">Unanswered</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 bg-green-600 rounded"></span>
              <span className="text-slate-500">Answered</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 bg-red-600 rounded"></span>
              <span className="text-slate-500">Flagged For Review</span>
            </div>
          </div>
        </div>

      </main>

      {/* 4. Complete Exam Confirmation Modal */}
      {showConfirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-xl max-w-md w-full p-6 text-center animate-in fade-in zoom-in-95 duration-150">
            <div className="w-12 h-12 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center text-xl font-bold mx-auto mb-4">
              ?
            </div>
            <h3 className="text-lg font-bold text-slate-800 dark:text-white">Submit Practice Exam?</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
              {savingAttempt ? "Saving results to database..." : "Are you sure you want to finalize and submit your test answers? You cannot change your choices after submitting."}
            </p>

            <div className="my-4 p-4 bg-slate-50 dark:bg-slate-700/50 rounded-xl border border-slate-100 dark:border-slate-700 text-sm grid grid-cols-2 gap-2 text-left">
              <div>
                <span className="text-slate-400 block text-xs">Total Items:</span>
                <strong className="text-slate-700 dark:text-slate-200">{totalQuestions}</strong>
              </div>
              <div>
                <span className="text-slate-400 block text-xs">Completed Answers:</span>
                <strong className="text-green-600 dark:text-green-400">{answeredCount}</strong>
              </div>
              <div className="col-span-2 border-t border-slate-200/60 dark:border-slate-700/60 pt-2 mt-1">
                {unansweredCount > 0 ? (
                  <span className="text-red-600 dark:text-red-400 font-semibold text-xs flex items-center gap-1">
                    ⚠️ You have {unansweredCount} unanswered questions remaining.
                  </span>
                ) : (
                  <span className="text-green-600 dark:text-green-400 font-semibold text-xs flex items-center gap-1">
                    ✓ All questions have been answered.
                  </span>
                )}
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={confirmFinish}
                disabled={savingAttempt}
                className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-sm font-bold rounded-xl transition-colors shadow-sm"
              >
                {savingAttempt ? "Saving..." : "Yes, Submit"}
              </button>
              <button
                onClick={() => setShowConfirmModal(false)}
                disabled={savingAttempt}
                className="flex-1 py-2.5 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-350 hover:bg-slate-50 dark:hover:bg-slate-700 text-sm font-semibold rounded-xl transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}