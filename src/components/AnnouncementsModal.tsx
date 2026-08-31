import React, { useState } from 'react';
import { Announcement } from '../types';

interface AnnouncementsModalProps {
  announcements: Announcement[];
  onClose: () => void;
}

export const AnnouncementsModal: React.FC<AnnouncementsModalProps> = ({
  announcements,
  onClose
}) => {
  const [filter, setFilter] = useState<'all' | 'meeting' | 'scheme' | 'notice'>('all');
  const [search, setSearch] = useState('');

  const filtered = announcements.filter(a => {
    const matchesFilter = filter === 'all' || a.category === filter;
    const matchesSearch =
      a.title.toLowerCase().includes(search.toLowerCase()) ||
      (a.content && a.content.toLowerCase().includes(search.toLowerCase()));
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="fixed inset-0 bg-black/65 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-2xl border border-[#bfcaba] relative max-h-[88vh] flex flex-col animate-scale-up">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#bfcaba] pb-3">
          <div className="flex items-center gap-2 text-[#0d631b]">
            <span className="material-symbols-outlined text-2xl text-[#F4A261]">campaign</span>
            <h2 className="text-xl font-bold">Gram Panchayat Public Notices</h2>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-700 p-1">
            <span className="material-symbols-outlined text-xl">close</span>
          </button>
        </div>

        {/* Filters */}
        <div className="py-3 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 border-b border-[#bfcaba]">
          <div className="flex items-center gap-1.5 overflow-x-auto">
            {(['all', 'meeting', 'scheme', 'notice'] as const).map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1 text-xs font-bold rounded-lg transition-colors capitalize ${
                  filter === f
                    ? 'bg-[#0d631b] text-white'
                    : 'bg-[#f0f1f0] text-[#5d5f5f] hover:text-[#181d17]'
                }`}
              >
                {f === 'all' ? 'All Notices' : f}
              </button>
            ))}
          </div>

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search notices..."
            className="text-xs bg-[#fcfdfc] border border-[#bfcaba] rounded-lg px-3 py-1.5 outline-none focus:border-[#0d631b]"
          />
        </div>

        {/* List */}
        <div className="overflow-y-auto py-3 space-y-3 flex-1 pr-1">
          {filtered.length === 0 ? (
            <p className="text-center py-8 text-xs text-[#5d5f5f]">No notices found in this category.</p>
          ) : (
            filtered.map((ann, idx) => (
              <div
                key={ann.id || idx}
                className="bg-[#fafcf7] p-4 rounded-xl border border-[#bfcaba] shadow-xs space-y-1.5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-[#5d5f5f]">{ann.date}</span>
                  <span className="text-[10px] bg-[#e8f5e9] text-[#1b5e20] font-bold px-2 py-0.5 rounded-full border border-[#a3f69c] uppercase">
                    {ann.category}
                  </span>
                </div>
                <h3 className="text-sm font-bold text-[#0d631b]">{ann.title}</h3>
                {ann.content && (
                  <p className="text-xs text-[#40493d] leading-relaxed">{ann.content}</p>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
