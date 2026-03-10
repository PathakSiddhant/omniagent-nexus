import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';
import { ThemeToggle } from '@/components/ThemeToggle';
import Link from 'next/link';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'OmniAgent Nexus',
  description: 'My Journey to Mastering Agentic AI',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      {/* Yahan 'h-screen overflow-hidden' main page ko lock kar dega */}
      <body className={`${inter.className} bg-slate-50 dark:bg-[#0a0a0a] text-slate-900 dark:text-white flex h-screen overflow-hidden transition-colors duration-300`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          
          {/* Sleek Fixed Sidebar */}
          <aside className="w-64 bg-white dark:bg-[#0f0f0f] border-r border-slate-200 dark:border-white/5 flex-col hidden md:flex transition-colors duration-300 z-20">
            <div className="p-6 flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-linear-to-br from-blue-500 to-teal-500 flex items-center justify-center font-bold text-xl text-white shadow-lg">
                O
              </div>
              <h1 className="text-xl font-bold tracking-tight">OmniAgent</h1>
            </div>
            
            <nav className="flex-1 overflow-y-auto p-4 space-y-1">
              <Link href="/" className="flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl bg-slate-100 dark:bg-white/5 text-slate-900 dark:text-white hover:bg-slate-200 dark:hover:bg-white/10 transition-colors">
                <span className="text-lg">🌟</span> Dashboard
              </Link>

              <div className="pt-6 pb-2 px-4">
                <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Roadmap</p>
              </div>
              
              <Link href="/month/1" className="flex items-center gap-3 px-4 py-2.5 text-sm font-medium rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white transition-colors">
                <span className="text-lg">🧠</span> Month 1: AI Core
              </Link>
              <Link href="/month/2" className="flex items-center gap-3 px-4 py-2.5 text-sm font-medium rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white transition-colors">
                <span className="text-lg">🐝</span> Month 2: Swarms
              </Link>
              <Link href="/month/3" className="flex items-center gap-3 px-4 py-2.5 text-sm font-medium rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white transition-colors">
                <span className="text-lg">🚀</span> Month 3: Deploy
              </Link>
            </nav>

            <div className="p-4">
              <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/5">
                <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-sm font-bold text-white">SP</div>
                <div>
                  <p className="text-sm font-medium text-slate-900 dark:text-white">Developer</p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">Agentic Builder</p>
                </div>
              </div>
            </div>
          </aside>

          {/* Main Workspace */}
          <main className="flex-1 flex flex-col h-screen overflow-hidden">
            {/* Fixed Top Header */}
            <header className="h-16 border-b border-slate-200 dark:border-white/5 flex items-center justify-between px-8 bg-white dark:bg-[#0a0a0a] transition-colors duration-300 z-10">
              <div className="flex items-center gap-4">
                <span className="text-xs font-mono px-2 py-1 rounded-md bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-400 font-semibold border border-slate-200 dark:border-white/5">Blueprint v1.0</span>
              </div>
              
              <div className="flex items-center gap-4">
                <ThemeToggle />
              </div>
            </header>
            
            {/* Yahan pe apna Main Content scroll hoga (flex-1 overflow-y-auto) */}
            <div className="flex-1 overflow-y-auto p-8 relative">
              <div className="max-w-5xl mx-auto">
                {children}
              </div>
            </div>
          </main>

        </ThemeProvider>
      </body>
    </html>
  );
}