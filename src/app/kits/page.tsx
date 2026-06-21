'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Video, Calendar, ArrowRight, Loader2, Library } from 'lucide-react';

interface Kit {
  id: string;
  title: string;
  source_url: string;
  status: string;
  created_at: string;
}

export default function KitsList() {
  const [kits, setKits] = useState<Kit[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/kits')
      .then((res) => res.json())
      .then((data) => {
        setKits(data);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="animate-spin text-blue-600" size={48} />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">My Kits</h1>
          <p className="text-slate-500 mt-1">Manage and view all your generated distribution kits.</p>
        </div>
        <Link href="/generate" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg transition-colors">
          New Kit
        </Link>
      </header>

      {kits.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-16 text-center text-slate-400">
          <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Library size={32} className="text-slate-300" />
          </div>
          <p className="text-lg font-medium text-slate-600 mb-1">No kits found</p>
          <p className="text-sm mb-6">You haven't created any viral distribution kits yet.</p>
          <Link href="/generate" className="text-blue-600 font-bold hover:underline">
            Create your first kit now &rarr;
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {kits.map((kit) => (
            <Link 
              key={kit.id} 
              href={`/kits/${kit.id}`}
              className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:border-blue-400 hover:shadow-md transition-all group"
            >
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{kit.title}</h3>
                  <div className="flex items-center gap-4 text-sm text-slate-500">
                    <div className="flex items-center gap-1.5">
                      <Video size={14} />
                      <span className="truncate max-w-xs">{kit.source_url}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Calendar size={14} />
                      <span>{new Date(kit.created_at).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                    kit.status === 'completed' ? 'bg-green-100 text-green-700' : 
                    kit.status === 'pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-slate-100 text-slate-700'
                  }`}>
                    {kit.status}
                  </span>
                  <ArrowRight size={20} className="text-slate-300 group-hover:text-blue-500 transition-all group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
