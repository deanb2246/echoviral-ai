import Link from 'next/link';
import { LayoutDashboard, Library, PlusCircle, Settings } from 'lucide-react';

export default function Sidebar() {
  return (
    <aside className="w-64 bg-slate-900 text-white h-screen fixed left-0 top-0 p-4 border-r border-slate-800 flex flex-col">
      <div className="text-xl font-bold mb-8 px-2 flex items-center gap-2">
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">E</div>
        EchoViral AI
      </div>
      <nav className="space-y-1 flex-1">
        <Link href="/" className="flex items-center gap-3 p-2 hover:bg-slate-800 rounded transition-colors text-slate-300 hover:text-white">
          <LayoutDashboard size={20} />
          Dashboard
        </Link>
        <Link href="/kits" className="flex items-center gap-3 p-2 hover:bg-slate-800 rounded transition-colors text-slate-300 hover:text-white">
          <Library size={20} />
          My Kits
        </Link>
      </nav>
      <div className="mt-auto pt-4 border-t border-slate-800 space-y-1">
        <Link href="/generate" className="flex items-center gap-3 p-2 bg-blue-600 hover:bg-blue-700 rounded text-white font-medium mb-4 justify-center transition-colors">
          <PlusCircle size={20} />
          New Kit
        </Link>
        <Link href="/settings" className="flex items-center gap-3 p-2 hover:bg-slate-800 rounded transition-colors text-slate-300 hover:text-white">
          <Settings size={20} />
          Settings
        </Link>
      </div>
    </aside>
  );
}
