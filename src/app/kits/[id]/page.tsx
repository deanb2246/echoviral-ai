'use client';

import { useState, useEffect, use } from 'react';
import { Check, Clipboard, Loader2, Video, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

interface Asset {
  id: string;
  platform: string;
  type: string;
  content: string;
}

interface Kit {
  id: string;
  title: string;
  source_url: string;
  status: string;
  assets: Asset[];
}

export default function KitDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [kit, setKit] = useState<Kit | null>(null);
  const [loading, setLoading] = useState(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activeAssetId, setActiveAssetId] = useState<string | null>(null);

  useEffect(() => {
    fetch(`/api/kits/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setKit(data);
        if (data.assets && data.assets.length > 0) {
          setActiveAssetId(data.assets[0].id);
        }
        setLoading(false);
      });
  }, [id]);

  const copyToClipboard = async (content: string, asset: Asset) => {
    navigator.clipboard.writeText(content);
    setCopiedId(asset.id);
    setTimeout(() => setCopiedId(null), 2000);

    try {
      await fetch('/api/kpi', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          event_type: 'copy_to_clipboard',
          kit_id: id,
          asset_id: asset.id,
          platform: asset.platform,
        }),
      });
    } catch (error) {
      console.error('Failed to log KPI:', error);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="animate-spin text-blue-600" size={48} />
      </div>
    );
  }

  if (!kit || (kit as any).error) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-slate-900">Kit not found</h2>
        <Link href="/" className="text-blue-600 hover:underline mt-4 inline-block">Back to Dashboard</Link>
      </div>
    );
  }

  const activeAsset = kit.assets?.find((a) => a.id === activeAssetId);

  return (
    <div className="space-y-6">
      <Link href="/" className="inline-flex items-center gap-2 text-slate-500 hover:text-slate-800 mb-2 transition-colors">
        <ArrowLeft size={20} />
        Back to Dashboard
      </Link>

      <header className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">{kit.title}</h1>
          <div className="flex items-center gap-2 text-slate-500 mt-2">
            <Video size={16} />
            <a href={kit.source_url} target="_blank" rel="noopener noreferrer" className="hover:underline text-sm">{kit.source_url}</a>
          </div>
        </div>
        <div className={`px-3 py-1 rounded-full text-sm font-medium capitalize ${
          kit.status === 'completed' ? 'bg-green-100 text-green-700' : 
          kit.status === 'pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-slate-100 text-slate-700'
        }`}>
          {kit.status}
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Scannable Sidebar for Assets */}
        <div className="md:col-span-4 space-y-4">
          <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Distribution Kit</h2>
          <div className="space-y-2">
            {!kit.assets || kit.assets.length === 0 ? (
              <div className="bg-white p-6 rounded-xl border border-dashed border-slate-300 text-center">
                <p className="text-slate-400 italic text-sm">No assets generated yet.</p>
                <p className="text-xs text-slate-400 mt-1">AI agents are working on it...</p>
              </div>
            ) : (
              kit.assets.map((asset) => (
                <button
                  key={asset.id}
                  onClick={() => setActiveAssetId(asset.id)}
                  className={`w-full text-left p-4 rounded-xl border transition-all ${
                    activeAssetId === asset.id
                      ? 'bg-white border-blue-500 shadow-md ring-1 ring-blue-500'
                      : 'bg-white border-slate-200 hover:border-slate-300 shadow-sm'
                  }`}
                >
                  <div className="font-bold text-slate-900">{asset.platform}</div>
                  <div className="text-sm text-slate-500">{asset.type}</div>
                </button>
              ))
            )}
          </div>
        </div>

        {/* Content Area */}
        <div className="md:col-span-8">
          {activeAsset ? (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                <h3 className="font-bold text-slate-800">{activeAsset.platform} {activeAsset.type}</h3>
                <button
                  onClick={() => copyToClipboard(activeAsset.content, activeAsset)}
                  className="flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-sm"
                >
                  {copiedId === activeAsset.id ? (
                    <><Check size={16} /> Copied!</>
                  ) : (
                    <><Clipboard size={16} /> Copy to Clipboard</>
                  )}
                </button>
              </div>
              <div className="p-8">
                <div className="whitespace-pre-wrap text-slate-700 leading-relaxed bg-slate-50 p-8 rounded-xl border border-slate-100 font-sans text-lg">
                  {activeAsset.content}
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-12 text-center text-slate-400 h-full flex flex-col items-center justify-center">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                <Clipboard size={32} className="text-slate-300" />
              </div>
              <p className="text-lg font-medium text-slate-600">Select an asset</p>
              <p className="text-sm">Choose an asset from the kit to view and copy its content.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
