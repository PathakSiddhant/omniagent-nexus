import Link from 'next/link';

export default function HomePage() {
  const months = [
    { 
      id: 1, 
      title: "AI Core", 
      subtitle: "Foundations & Memory", 
      desc: "Master LLMs, prompting, tool use, and vector databases for long-term memory." 
    },
    { 
      id: 2, 
      title: "Autonomous Swarms", 
      subtitle: "Multi-Agent & Workflows", 
      desc: "Build inter-agent communication, autonomous workflows, and self-improving systems." 
    },
    { 
      id: 3, 
      title: "Production Deploy", 
      subtitle: "Web UI & Backend", 
      desc: "Scale agents via FastAPI, integrate React UIs, and deploy to the cloud." 
    }
  ];

  return (
    <div className="space-y-16 animate-in fade-in slide-in-from-bottom-4 duration-1000">
      
      {/* Hero Header */}
      <header className="space-y-4 text-center md:text-left">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter text-slate-900 dark:text-white">
          The 90-Day <br className="hidden md:block" /> Agentic Blueprint.
        </h1>
        <p className="text-slate-600 dark:text-zinc-400 text-lg md:text-xl max-w-2xl font-medium">
          A step-by-step roadmap to mastering AI, LLMs, and Multi-Agent Systems.
        </p>
      </header>

      {/* 3 Months Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {months.map((m) => (
          <Link href={`/month/${m.id}`} key={m.id} className="group block">
            {/* Card styling for both light and dark mode */}
            <div className="h-full p-8 rounded-3xl bg-white dark:bg-white/2 border border-slate-200 dark:border-white/10 hover:shadow-xl dark:hover:shadow-none dark:hover:bg-white/4 hover:border-blue-500/30 dark:hover:border-white/20 transition-all duration-300 flex flex-col relative overflow-hidden">
              <div className="h-12 w-12 rounded-full border border-slate-200 dark:border-white/10 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:bg-blue-50 dark:group-hover:bg-white/10 transition-all duration-300 text-slate-800 dark:text-white">
                <span className="text-lg font-bold">{m.id}</span>
              </div>
              <h2 className="text-2xl font-bold mb-1 tracking-tight text-slate-900 dark:text-white">Month {m.id}: {m.title}</h2>
              <h3 className="text-md font-semibold text-blue-600 dark:text-blue-400 mb-4">{m.subtitle}</h3>
              <p className="text-sm text-slate-600 dark:text-zinc-400 leading-relaxed mt-auto font-medium">{m.desc}</p>
            </div>
          </Link>
        ))}
      </div>

      {/* The Final Boss Card */}
      <div className="p-8 rounded-3xl bg-linear-to-br from-indigo-50 via-white to-purple-50 dark:from-indigo-500/10 dark:via-purple-500/5 dark:to-black border border-indigo-200 dark:border-indigo-500/20 relative overflow-hidden group shadow-lg dark:shadow-none transition-all duration-300 hover:border-indigo-400">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 blur-3xl rounded-full group-hover:bg-indigo-500/20 transition-all duration-500"></div>
        <div className="relative z-10">
          <span className="inline-block py-1 px-3 rounded-full bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 text-xs font-mono font-bold tracking-widest mb-6 border border-indigo-300 dark:border-indigo-500/30 shadow-sm">
            CAPSTONE PROJECT
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white mb-4 tracking-tight">AI Startup Co-Founder WebApp</h2>
          <p className="text-slate-600 dark:text-zinc-400 mb-6 max-w-2xl font-medium">
            Architect a fully functional multi-agent system combining frontend, backend, monitoring, and agent collaboration. This is your portfolio masterpiece.
          </p>
        </div>
      </div>

    </div>
  );
}