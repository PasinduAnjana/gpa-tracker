"use client";

import { useState, useMemo, useEffect } from "react";
import { GraduationCap, TrendingUp, ChevronDown, ChevronUp, Calculator, LogOut, User, RotateCcw } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { GRADE_POINTS, Grade, GRADES } from "../utils/grades";
import { SEMESTER_DATA, Semester } from "../data/semesters";
import { saveGrades } from "../actions/grades";
import { logout } from "../actions/auth";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface TrackerProps {
  initialGrades: Record<string, string>;
  user: { username: string } | null;
}

export default function Tracker({ initialGrades, user }: TrackerProps) {
  // State: Map of "subjectCode" -> Grade
  const [grades, setGrades] = useState<Record<string, Grade | "">>(initialGrades as Record<string, Grade | "">);
  const [isSaving, setIsSaving] = useState(false);
  // Prevent overwriting local storage before load
  const [isLoaded, setIsLoaded] = useState(!!user);

  const [expandedSemesters, setExpandedSemesters] = useState<Record<string, boolean>>({});

  const toggleSemester = (id: string) => {
    setExpandedSemesters(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleReset = () => {
    if (confirm("Are you sure you want to reset all data? This action cannot be undone.")) {
        const emptyState: Record<string, ""> = {};
        SEMESTER_DATA.forEach(sem => sem.subjects.forEach(sub => {
            emptyState[sub.code] = "";
        }));
        
        setGrades(emptyState as Record<string, Grade | "">);
        
        if (user) {
            setIsSaving(true);
        } else {
            localStorage.removeItem("guest_grades");
        }
    }
  };

  const handleGradeChange = (code: string, grade: Grade | "") => {
    const newGrades = { ...grades, [code]: grade };
    setGrades(newGrades);
    
    // Auto-save if user is logged in
    if (user) {
        setIsSaving(true);
    }
  };

  // Debounced save effect
  useEffect(() => {
    if (!user) {
        // Local storage for guest
        if (isLoaded) {
             localStorage.setItem("guest_grades", JSON.stringify(grades));
        }
        return;
    }

    const timeout = setTimeout(async () => {
        if (isSaving) {
            await saveGrades(grades as Record<string, string>);
            setIsSaving(false);
        }
    }, 1000);

    return () => clearTimeout(timeout);
  }, [grades, user, isSaving, isLoaded]);

  // Load guest data on mount
  useEffect(() => {
      if (!user) {
          const stored = localStorage.getItem("guest_grades");
          if (stored) {
              setGrades(JSON.parse(stored));
          }
          setIsLoaded(true);
      }
  }, [user]);

  // Calculations
  const results = useMemo(() => {
    const semesterResults: Record<string, { gpa: number; totalCredits: number; earnedPoints: number }> = {};
    let grandTotalPoints = 0;
    let grandTotalCredits = 0;

    SEMESTER_DATA.forEach(sem => {
      let semPoints = 0;
      let semCredits = 0;

      sem.subjects.forEach(sub => {
        if (sub.isNonGpa) return; // Skip non-GPA subjects

        const grade = grades[sub.code];
        if (grade && grade in GRADE_POINTS) {
           const points = GRADE_POINTS[grade as Grade];
           const credits = sub.credits; // Use fixed credits from data
           semPoints += points * credits;
           semCredits += credits;
        }
      });

      semesterResults[sem.id] = {
        gpa: semCredits > 0 ? semPoints / semCredits : 0,
        totalCredits: semCredits,
        earnedPoints: semPoints
      };

      grandTotalPoints += semPoints;
      grandTotalCredits += semCredits;
    });

    return {
      semesterResults,
      cumulative: {
        gpa: grandTotalCredits > 0 ? grandTotalPoints / grandTotalCredits : 0,
        totalCredits: grandTotalCredits
      }
    };
  }, [grades]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-zinc-950 text-gray-900 dark:text-gray-100 transition-colors duration-300 font-sans selection:bg-indigo-500 selection:text-white pb-20">
      {/* Background Gradients */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-400/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-400/20 rounded-full blur-[100px]" />
      </div>

      <main className="relative max-w-4xl mx-auto px-4 py-8 md:py-16">
        {/* Header */}
        <header className="mb-8 md:mb-12 text-center space-y-4 flex flex-col items-center">
          {/* Top Bar - Always stacked above title to prevent overlap */}
          <div className="w-full flex items-center justify-end gap-3 mb-2 md:mb-4 z-10">
             <Link 
                href="/progress" 
                className="flex items-center gap-2 px-3 py-2 bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-zinc-800 transition-colors text-sm font-medium"
             >
                <TrendingUp className="w-4 h-4 text-indigo-500" />
                <span className="hidden xs:inline">View Progress</span>
                <span className="inline xs:hidden">Progress</span>
             </Link>

             {user ? (
                 <div className="flex items-center gap-3">
                     <span className="text-sm font-medium text-gray-600 dark:text-gray-400 hidden md:block">
                         Hi, {user.username}
                     </span>
                     <form action={logout}>
                        <button className="p-2 bg-white/50 dark:bg-black/20 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-gray-600 dark:text-gray-300 hover:text-red-500 transition-colors" title="Logout">
                            <LogOut className="w-5 h-5" />
                        </button>
                     </form>
                 </div>
             ) : (
                 <Link href="/login" className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors text-sm font-medium shadow-lg shadow-indigo-500/20">
                     <User className="w-4 h-4" />
                     Login / Save
                 </Link>
             )}
          </div>

          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-center gap-3 mb-6 pt-2 md:pt-0"
          >
            <GraduationCap className="w-10 h-10 md:w-12 md:h-12 text-gray-900 dark:text-white" />
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white">
              IS GPA Tracker
            </h1>
          </motion.div>
          
          <div className="flex items-center justify-center gap-4">
             <div className="px-5 py-3 bg-white dark:bg-zinc-900 rounded-2xl shadow-lg ring-1 ring-black/5 flex flex-col items-center min-w-[140px]">
                <span className="text-xs text-gray-400 uppercase tracking-wider font-bold mb-0.5">Cumulative GPA</span>
                <span className="text-3xl font-black text-indigo-600 dark:text-indigo-400 tracking-tight">{results.cumulative.gpa.toFixed(2)}</span>
             </div>

             <button 
                onClick={handleReset}
                className="p-3 bg-white dark:bg-zinc-900 rounded-xl shadow-md ring-1 ring-black/5 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all active:scale-95" 
                title="Reset All Data"
             >
                <RotateCcw className="w-5 h-5" />
             </button>
          </div>
          
          {user && isSaving && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2">
                  <span className="text-xs text-gray-400 animate-pulse">Saving...</span>
              </div>
          )}
        </header>

        <div className="space-y-6">
          {SEMESTER_DATA.map((sem, index) => {
             const stats = results.semesterResults[sem.id];
             const isExpanded = expandedSemesters[sem.id];

             return (
              <motion.div
                key={sem.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + (index * 0.1) }}
                className="bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md rounded-3xl shadow-xl ring-1 ring-black/5 dark:ring-white/5 overflow-hidden"
              >
                <div 
                  className="p-6 md:p-8 flex items-center justify-between cursor-pointer hover:bg-black/5 dark:hover:bg-white/5 transition-colors select-none"
                  onClick={() => toggleSemester(sem.id)}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 dark:text-indigo-400 font-bold text-lg">
                      {index + 1}
                    </div>
                    <div>
                      <h2 className="text-xl font-bold">{sem.title}</h2>
                      <div className="flex gap-4 text-sm text-gray-500 font-medium">
                         <span>GPA: <strong className="text-indigo-600 dark:text-indigo-400">{stats?.gpa.toFixed(2) || "0.00"}</strong></span>
                         <span>Credits: {stats?.totalCredits || 0}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-gray-400">
                    {isExpanded ? <ChevronUp /> : <ChevronDown />}
                  </div>
                </div>

                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: "auto" }}
                      exit={{ height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="p-6 md:p-8 pt-0 border-t border-gray-100 dark:border-zinc-800">
                        <div className="space-y-3 mt-6">
                            {sem.subjects.map(sub => (
                                <div key={sub.code} className="grid grid-cols-12 gap-4 items-center p-3 hover:bg-gray-50 dark:hover:bg-zinc-800/50 rounded-xl transition-colors">
                                    <div className="col-span-2 md:col-span-2 text-xs font-mono text-gray-400">
                                        {sub.code}
                                    </div>
                                    <div className="col-span-6 md:col-span-7 font-medium text-sm md:text-base leading-tight flex items-center gap-2 flex-wrap">
                                        {sub.title}
                                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-gray-100 dark:bg-zinc-800 text-gray-500 border border-gray-200 dark:border-zinc-700">
                                            {sub.credits} CR
                                        </span>
                                        {sub.isNonGpa && <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300">Non-GPA</span>}
                                    </div>
                                    <div className="col-span-4 md:col-span-3">
                                      {sub.isNonGpa ? (
                                        <div className="text-xs text-center text-gray-400 italic">Not Graded</div>
                                      ) : (
                                        <select
                                            value={grades[sub.code] || ""}
                                            onChange={(e) => handleGradeChange(sub.code, e.target.value as Grade)}
                                            className="w-full bg-gray-50 dark:bg-zinc-800 border-0 rounded-lg py-2 px-3 text-sm font-semibold focus:ring-2 focus:ring-indigo-500 cursor-pointer"
                                        >
                                            <option value="">-</option>
                                            {GRADES.map(g => (
                                                <option key={g} value={g}>{g}</option>
                                            ))}
                                        </select>
                                      )}
                                    </div>
                                </div>
                            ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
             )
          })}
        </div>

        {/* Floating Bottom Bar (Mobile Friendly Summary) */}
        <motion.div 
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            className="fixed bottom-6 inset-x-4 md:inset-x-auto md:w-full md:max-w-2xl md:mx-auto bg-white/90 dark:bg-zinc-900/90 backdrop-blur-xl border border-gray-200 dark:border-white/10 p-4 rounded-2xl shadow-2xl flex items-center justify-between z-50"
        >
             <div className="flex items-center gap-3">
                 <div className="p-2 bg-indigo-600 rounded-lg text-white">
                     <TrendingUp className="w-5 h-5" />
                 </div>
                 <div>
                     <div className="text-xs text-gray-500 dark:text-gray-400 font-medium">Cumulative GPA</div>
                     <div className="text-xl font-bold text-gray-900 dark:text-white leading-none">
                         {results.cumulative.gpa.toFixed(2)}
                     </div>
                 </div>
             </div>
             
             <div className="h-8 w-[1px] bg-gray-200 dark:bg-white/10 mx-2" />

             <div className="text-right">
                  <div className="text-xs text-gray-500 dark:text-gray-400 font-medium">Total Credits</div>
                  <div className="text-lg font-bold text-gray-900 dark:text-white leading-none">
                      {results.cumulative.totalCredits}
                  </div>
             </div>
        </motion.div>

      </main>
      
      {/* Spacer for floating bar */}
      <div className="h-24"></div>
    </div>
  );
}
