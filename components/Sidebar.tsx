import Link from 'next/link';

export default function Sidebar() {
  // Hum 12 weeks ka data map karenge yahan
  const weeks = Array.from({ length: 12 }, (_, i) => i + 1);

  return (
    <aside className="w-64 bg-slate-900 text-white h-screen fixed left-0 top-0 overflow-y-auto border-r border-slate-800">
      <div className="p-6">
        <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-linear-to-r from-blue-400 to-teal-400">
          OmniAgent Nexus
        </h2>
        <p className="text-slate-400 text-sm mt-2">The Ultimate 90-Day Blueprint</p>
      </div>
      <nav className="mt-6">
        <ul className="space-y-2 px-4">
          <li>
            <Link href="/" className="block py-2 px-4 rounded hover:bg-slate-800 transition-colors">
              Dashboard Home
            </Link>
          </li>
          {/* Loop through all 12 weeks */}
          {weeks.map((week) => (
            <li key={week}>
              <Link
                href={`/week-${week}`}
                className="block py-2 px-4 rounded text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
              >
                Week {week}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}