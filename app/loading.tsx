export default function Loading() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-zinc-950 pb-20 p-4 md:p-8 overflow-hidden">
      {/* Background Gradients */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
         <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-400/10 rounded-full blur-[100px]" />
         <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-400/10 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-4xl mx-auto space-y-8 relative z-10 animate-pulse">
        {/* Header Skeleton */}
        <div className="flex flex-col items-center gap-4 py-8">
           <div className="w-full h-10 flex justify-end">
               <div className="w-24 h-10 bg-gray-200 dark:bg-zinc-800 rounded-lg"></div>
           </div>
           
           <div className="w-12 h-12 bg-gray-200 dark:bg-zinc-800 rounded-lg"></div>
           <div className="h-8 w-64 bg-gray-200 dark:bg-zinc-800 rounded-lg"></div>
           
           <div className="flex gap-4 mt-2">
               <div className="w-32 h-16 bg-gray-200 dark:bg-zinc-800 rounded-2xl"></div>
               <div className="w-12 h-12 bg-gray-200 dark:bg-zinc-800 rounded-xl"></div>
           </div>
        </div>

        {/* Semester Skeletons */}
        <div className="space-y-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm rounded-3xl p-6 md:p-8 h-24 border border-white/20 dark:border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-gray-200 dark:bg-zinc-800"></div>
                    <div className="space-y-2">
                        <div className="w-40 h-6 bg-gray-200 dark:bg-zinc-800 rounded"></div>
                        <div className="w-24 h-4 bg-gray-200 dark:bg-zinc-800 rounded"></div>
                    </div>
                </div>
                <div className="w-6 h-6 bg-gray-200 dark:bg-zinc-800 rounded-full"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
