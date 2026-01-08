"use client";

import { useEffect, useState, useMemo } from "react";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  ReferenceLine
} from "recharts";
import { motion } from "framer-motion";
import { GraduationCap, ArrowLeft, TrendingUp, Award } from "lucide-react";
import Link from "next/link";
import { calculateStats } from "../utils/calculations";

interface ProgressViewProps {
  initialGrades: Record<string, string>;
  user: { username: string } | null;
}

export default function ProgressView({ initialGrades, user }: ProgressViewProps) {
  const [grades, setGrades] = useState<Record<string, string>>(initialGrades);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (!user) {
      const stored = localStorage.getItem("guest_grades");
      if (stored) {
        setGrades(JSON.parse(stored));
      }
    }
  }, [user]);

  const stats = useMemo(() => calculateStats(grades), [grades]);

  // If not mounted yet (SSR), render a simpler state or nothing to avoid hydration mismatch
  if (!mounted) return <div className="min-h-screen bg-gray-50 dark:bg-zinc-950" />;

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md p-4 rounded-xl shadow-xl border border-gray-100 dark:border-white/10 text-sm">
          <p className="font-bold text-gray-900 dark:text-gray-100 mb-2">{label}</p>
          <div className="space-y-1">
            <p className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400">
              <span className="w-2 h-2 rounded-full bg-indigo-500" />
              Semester GPA: <span className="font-bold">{payload[0].value}</span>
            </p>
            <p className="flex items-center gap-2 text-purple-600 dark:text-purple-400">
              <span className="w-2 h-2 rounded-full bg-purple-500" />
              Cumulative GPA: <span className="font-bold">{payload[1].value}</span>
            </p>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-zinc-950 text-gray-900 dark:text-gray-100 transition-colors duration-300 font-sans selection:bg-indigo-500 selection:text-white">
      {/* Background Gradients */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[50%] bg-indigo-400/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-20%] left-[-10%] w-[50%] h-[50%] bg-purple-400/10 rounded-full blur-[120px]" />
      </div>

      <main className="relative max-w-5xl mx-auto px-4 py-8">
        {/* Navigation */}
        <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="mb-8"
        >
            <Link 
                href="/"
                className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-gray-900 dark:hover:text-gray-100 transition-colors"
            >
                <ArrowLeft className="w-4 h-4" />
                Back to Tracker
            </Link>
        </motion.div>

        {/* Header Section */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="md:col-span-2 space-y-2"
            >
                <h1 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-400">
                    Academic Progress
                </h1>
                <p className="text-gray-500 dark:text-gray-400">
                    Visualizing your performance journey across semesters.
                </p>
            </motion.div>

            <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 }}
                className="bg-white dark:bg-zinc-900 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-white/5 flex flex-col justify-center relative overflow-hidden"
            >
                <div className="absolute right-0 top-0 p-4 opacity-5">
                    <Award className="w-24 h-24" />
                </div>
                <span className="text-sm font-medium text-gray-500 uppercase tracking-wider">Current CGPA</span>
                <div className="text-4xl font-black text-indigo-600 dark:text-indigo-400 mt-1">
                    {stats.cumulative.gpa.toFixed(2)}
                </div>
            </motion.div>
        </div>

        {/* Chart Section */}
        <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white/80 dark:bg-zinc-900/80 backdrop-blur-xl rounded-3xl shadow-xl ring-1 ring-black/5 dark:ring-white/10 p-6 md:p-8 h-[500px] w-full"
        >
            <div className="flex items-center justify-between mb-8">
                <h3 className="text-lg font-bold flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-indigo-500" />
                    GPA Trend Analysis
                </h3>
                <div className="flex gap-4 text-xs font-medium">
                    <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 shadow shadow-indigo-500/50"></span>
                        Semester GPA
                    </div>
                    <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-purple-500 shadow shadow-purple-500/50"></span>
                        Cumulative GPA
                    </div>
                </div>
            </div>

            <ResponsiveContainer width="100%" height="85%">
                <AreaChart data={stats.trendData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                    <defs>
                        <linearGradient id="colorGpa" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                        </linearGradient>
                        <linearGradient id="colorCumulative" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#a855f7" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#a855f7" stopOpacity={0}/>
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(128,128,128,0.1)" />
                    <XAxis 
                        dataKey="name" 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{ fill: '#9ca3af', fontSize: 12 }} 
                        dy={10}
                    />
                    <YAxis 
                        domain={[0, 4]} 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{ fill: '#9ca3af', fontSize: 12 }}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    
                    <Area 
                        type="monotone" 
                        dataKey="gpa" 
                        stroke="#6366f1" 
                        strokeWidth={3}
                        fillOpacity={1} 
                        fill="url(#colorGpa)" 
                    />
                    <Area 
                        type="monotone" 
                        dataKey="cumulative" 
                        stroke="#a855f7" 
                        strokeWidth={3}
                        strokeDasharray="5 5"
                        fillOpacity={1} 
                        fill="url(#colorCumulative)" 
                    />
                </AreaChart>
            </ResponsiveContainer>
        </motion.div>

        {/* Insights Grid to make the page less empty */} 
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
             {/* Simple stats cards could go here if needed later */}
        </div>
      </main>
    </div>
  );
}
