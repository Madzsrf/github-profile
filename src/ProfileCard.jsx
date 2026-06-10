import React from 'react';

function ProfileCard({ data }) {
  if (!data) return null;

  return (
    <div className="w-full bg-neutral-900 border border-neutral-800 rounded-xl p-6 shadow-2xl space-y-6 text-left font-mono">
      
      {/* Top Section: Tracker Target Details */}
      <div className="flex items-center gap-4">
        <img 
          src={data.avatar_url} 
          alt={`${data.name || data.login}'s avatar`} 
          className="w-20 h-20 rounded-lg border border-emerald-500/30 p-1 bg-neutral-950 shadow-md"
        />
        <div className="space-y-1">
          <h2 className="text-lg font-bold text-neutral-100 tracking-tight">
            {data.name || "N/A"}
          </h2>
          <a 
            href={data.html_url} 
            target="_blank" 
            rel="noreferrer" 
            className="inline-block text-xs font-semibold text-emerald-400 hover:text-emerald-300 transition-colors"
          >
            // @{data.login}
          </a>
        </div>
      </div>

      {/* Profile Intelligence / Bio */}
      <div className="bg-neutral-950/50 p-3 rounded border border-neutral-800/60">
        <span className="block text-[10px] text-neutral-500 uppercase tracking-widest mb-1 font-bold">Biography Intel:</span>
        <p className="text-neutral-300 text-xs leading-relaxed">
          {data.bio || "No public logs available for this agent profile."}
        </p>
      </div>

      {/* Grid Stats Tracker */}
      <div className="grid grid-cols-3 gap-2 bg-neutral-950 p-4 rounded-lg border border-neutral-800 text-center">
        <div>
          <span className="block text-[10px] font-bold text-neutral-500 uppercase tracking-widest">
            Repos
          </span>
          <span className="text-base font-bold text-emerald-400">
            {data.public_repos}
          </span>
        </div>
        <div>
          <span className="block text-[10px] font-bold text-neutral-500 uppercase tracking-widest">
            Followers
          </span>
          <span className="text-base font-bold text-emerald-400">
            {data.followers}
          </span>
        </div>
        <div>
          <span className="block text-[10px] font-bold text-neutral-500 uppercase tracking-widest">
            Following
          </span>
          <span className="text-base font-bold text-emerald-400">
            {data.following}
          </span>
        </div>
      </div>

    </div>
  );
}

export default ProfileCard;