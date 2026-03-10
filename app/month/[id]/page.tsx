import Link from 'next/link';
import { ArrowLeft, ChevronRight } from 'lucide-react';

const roadmapData = {
  "1": {
    title: "AI Core", subtitle: "Foundations & Memory",
    weeks: [
      { num: 1, title: "LLM & Prompt Foundations", projects: ["CLI Chatbot", "Text Summarizer"] },
      { num: 2, title: "Advanced Prompting & Structure", projects: ["Structured Q&A", "Resume Parser"] },
      { num: 3, title: "Tool Use & Memory Basics", projects: ["Weather Agent", "Knowledge Base"] },
      { num: 4, title: "Orchestration & Advanced RAG", projects: ["Research Pipeline", "Support Router"] }
    ]
  },
  "2": {
    title: "Autonomous Swarms", subtitle: "Multi-Agent & Workflows",
    weeks: [
      { num: 5, title: "Intro to Multi-Agent Systems", projects: ["Task Delegator", "Debating Agents"] },
      { num: 6, title: "Planning & Autonomous Workflows", projects: ["Research + Write", "Data Analyst"] },
      { num: 7, title: "Multi-Modal & Self-Improving", projects: ["Receipt Scanner", "Code Reviewer"] },
      { num: 8, title: "Enterprise Workflows", projects: ["Email + Calendar", "Startup Idea Crew"] }
    ]
  },
  "3": {
    title: "Production Deploy", subtitle: "Web UI & Backend",
    weeks: [
      { num: 9, title: "Scaling & Guardrails", projects: ["High-Volume Q&A", "Safe Legal Assistant"] },
      { num: 10, title: "Agent Ecosystems & Plugins", projects: ["Plugin Marketplace", "Research Lab"] },
      { num: 11, title: "Python Backend (FastAPI)", projects: ["FastAPI Backend", "Swarm API Manager"] },
      { num: 12, title: "Frontend & Cloud Deployment", projects: ["SaaS Frontend", "Cloud Deployment"] }
    ]
  }
};

export default async function MonthPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const monthId = resolvedParams.id as keyof typeof roadmapData;
  const data = roadmapData[monthId];

  if (!data) return <div className="text-center mt-20 text-xl font-bold">Month not found!</div>;

  return (
    <div className="max-w-4xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700 pt-8">
      
      {/* Minimal Header */}
      <div>
        <Link href="/" className="text-sm font-medium text-slate-500 dark:text-zinc-500 hover:text-slate-900 dark:hover:text-white flex items-center gap-2 mb-8 w-fit transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to Dashboard
        </Link>
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Month {monthId}: {data.title}
        </h1>
        <p className="text-lg text-slate-500 dark:text-zinc-400 mt-2 font-medium">
          {data.subtitle}
        </p>
      </div>

      {/* Clean, Minimalist List */}
      <div className="flex flex-col gap-4">
        {data.weeks.map((week) => (
          <Link 
            href={`/sandbox`} // Baad mein isko actual week page pe link karenge
            key={week.num} 
            className="group flex items-center justify-between p-5 rounded-2xl bg-white dark:bg-white/2 border border-slate-200 dark:border-white/5 hover:border-blue-500/30 dark:hover:border-white/10 hover:shadow-md dark:hover:bg-white/4 transition-all duration-300"
          >
            <div className="flex items-center gap-6">
              {/* Clean Number Badge */}
              <div className="w-12 h-12 rounded-full bg-slate-50 dark:bg-white/5 flex items-center justify-center text-slate-400 dark:text-zinc-500 font-mono font-bold text-lg group-hover:bg-blue-50 dark:group-hover:bg-white/10 group-hover:text-blue-600 dark:group-hover:text-white transition-colors">
                W{week.num}
              </div>
              
              {/* Title & Core Tags */}
              <div>
                <h3 className="text-xl font-semibold text-slate-800 dark:text-zinc-200 group-hover:text-slate-900 dark:group-hover:text-white transition-colors">
                  {week.title}
                </h3>
                <div className="flex items-center gap-2 mt-2">
                  {week.projects.map((proj, i) => (
                    <span key={i} className="text-xs font-medium px-2 py-1 rounded-md bg-slate-100 dark:bg-white/5 text-slate-500 dark:text-zinc-400 border border-slate-200 dark:border-white/5">
                      {proj}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Subtle Arrow Icon */}
            <div className="w-10 h-10 rounded-full flex items-center justify-center text-slate-300 dark:text-zinc-600 group-hover:text-blue-600 dark:group-hover:text-white group-hover:bg-blue-50 dark:group-hover:bg-white/10 transition-all duration-300 transform group-hover:translate-x-1">
              <ChevronRight className="w-5 h-5" />
            </div>
          </Link>
        ))}
      </div>

    </div>
  );
}