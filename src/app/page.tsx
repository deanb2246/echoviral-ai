'use client';

import { useState, useEffect } from 'react';
import { Loader2, Zap, BarChart3, ClipboardCheck, Video, Calendar, ArrowRight } from 'lucide-react';
import Link from 'next/link';

interface Stats {
  totalKits: number;
  totalAssets: number;
  totalCopies: number;
  recentKits: any[];
}

export default function Dashboard() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/stats')
      .then(res => res.json())
      .then(data => {
        setStats(data);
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

  const copyRate = stats && stats.totalAssets > 0 
    ? Math.round((stats.totalCopies / stats.totalAssets) * 100) 
    : 0;

  return (
    <div className="space-y-6">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Dashboard</h1>
          <p className="text-slate-500 mt-1">Welcome back! Here's what's happening with your content.</p>
        </div>
        <Link href="/generate" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg transition-colors flex items-center gap-2">
          <Zap size={18} />
          New Kit
        </Link>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-slate-500 text-sm font-medium uppercase tracking-wider">Total Kits</h3>
              <p className="text-3xl font-bold mt-2">{stats?.totalKits}</p>
            </div>
            <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
              <Zap size={24} />
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-slate-500 text-sm font-medium uppercase tracking-wider">Assets Generated</h3>
              <p className="text-3xl font-bold mt-2">{stats?.totalAssets}</p>
            </div>
            <div className="p-2 bg-green-50 rounded-lg text-green-600">
              <BarChart3 size={24} />
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-slate-500 text-sm font-medium uppercase tracking-wider">Copy Rate</h3>
              <p className="text-3xl font-bold mt-2">{copyRate}%</p>
            </div>
            <div className="p-2 bg-purple-50 rounded-lg text-purple-600">
              <ClipboardCheck size={24} />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <h2 className="text-lg font-bold text-slate-800">Recent Kits</h2>
          <Link href="/kits" className="text-sm text-blue-600 hover:underline font-medium">View all</Link>
        </div>
        
        {stats?.recentKits && stats.recentKits.length > 0 ? (
          <div className="divide-y divide-slate-100">
            {stats.recentKits.map((kit) => (
              <Link 
                key={kit.id} 
                href={`/kits/${kit.id}`}
                className="flex items-center justify-between p-6 hover:bg-slate-50 transition-colors group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center text-slate-400">
                    <Video size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{kit.title}</h4>
                    <p className="text-sm text-slate-500 flex items-center gap-2">
                      <Calendar size={12} />
                      {new Date(kit.created_at).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <ArrowRight size={20} className="text-slate-300 group-hover:text-blue-500 transition-all group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        ) : (
          <div className="p-16 text-center text-slate-400">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Zap size={32} className="text-slate-300" />
            </div>
            <p className="text-lg font-medium text-slate-600 mb-1">No kits generated yet</p>
            <p className="text-sm">Get started by creating your first kit!</p>
          </div>
        )}
      </div>
    </div>
  );
}
