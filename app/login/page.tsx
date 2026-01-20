"use client";

import { useActionState, useState } from "react";
import { login, register } from "@/app/actions/auth";
import Link from "next/link";
import { GraduationCap, ArrowRight, Loader2 } from "lucide-react";
import { motion } from "framer-motion";

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [state, formAction, isPending] = useActionState(isLogin ? login : register, null);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-zinc-950 p-4 transition-colors">
        {/* Background Gradients */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-400/20 rounded-full blur-[100px]" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-400/20 rounded-full blur-[100px]" />
        </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white/80 dark:bg-zinc-900/80 backdrop-blur-xl rounded-2xl shadow-xl ring-1 ring-black/5 dark:ring-white/10 p-8 relative z-10"
      >
        <div className="flex flex-col items-center mb-8">
          <div className="p-3 bg-indigo-600 rounded-xl text-white mb-4 shadow-lg shadow-indigo-500/30">
            <GraduationCap className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            {isLogin ? "Welcome Back" : "Create Account"}
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 text-center">
            {isLogin
              ? "Enter your details to access your GPA history"
              : "Start tracking your academic journey today"}
          </p>
        </div>

        <form action={formAction} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Username</label>
            <input
              name="username"
              type="text"
              required
              className="w-full px-4 py-2.5 rounded-xl bg-gray-50 dark:bg-zinc-800 border-transparent focus:bg-white dark:focus:bg-zinc-900 ring-1 ring-transparent focus:ring-indigo-500 transition-all font-medium disabled:opacity-50"
              placeholder="johndoe"
              disabled={isPending}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Password</label>
            <input
              name="password"
              type="password"
              required
              className="w-full px-4 py-2.5 rounded-xl bg-gray-50 dark:bg-zinc-800 border-transparent focus:bg-white dark:focus:bg-zinc-900 ring-1 ring-transparent focus:ring-indigo-500 transition-all font-medium disabled:opacity-50"
              placeholder="••••••••"
              disabled={isPending}
            />
          </div>

          {state?.error && (
            <p className="text-red-500 text-sm text-center font-medium bg-red-50 dark:bg-red-900/20 py-2 rounded-lg">
              {state.error}
            </p>
          )}

          <button
            type="submit"
            disabled={isPending}
            className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold transition-all active:scale-[0.98] shadow-lg shadow-indigo-500/20 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
          >
             {isPending ? (
                 <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Processing...</span>
                 </>
             ) : (
                 <>
                    {isLogin ? "Sign In" : "Sign Up"}
                    <ArrowRight className="w-4 h-4" />
                 </>
             )}
          </button>
        </form>

        <div className="mt-6 flex flex-col items-center gap-4">
           <button
            type="button"
            onClick={() => setIsLogin(!isLogin)}
            disabled={isPending}
            className="text-sm text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors disabled:opacity-50"
           >
             {isLogin ? "Don't have an account? Sign up" : "Already have an account? Sign in"}
           </button>
           
           <div className="w-full h-[1px] bg-gray-200 dark:bg-white/10" />
           
           <Link 
             href="/"
             className={`text-sm font-semibold text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors ${isPending ? 'pointer-events-none opacity-50' : ''}`}
           >
             Continue as Guest
           </Link>
        </div>
      </motion.div>
    </div>
  );
}
