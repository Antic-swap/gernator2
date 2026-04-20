"use client";

import { ACCENT_COLORS, type PortfolioData } from "@/features/portfolio/types";

interface ProfileStepProps {
  data: PortfolioData;
  onChange: (updates: Partial<PortfolioData>) => void;
}

export function ProfileStep({ data, onChange }: ProfileStepProps) {
  return (
    <div className="space-y-5">
      <div>
        <label className="block text-sm font-semibold text-purple-300 mb-1.5">
          Full Name *
        </label>
        <input
          type="text"
          value={data.name}
          onChange={(e) => onChange({ name: e.target.value })}
          placeholder="Alex Johnson"
          className="w-full bg-[#111120] border border-[#2d2d4e] rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-purple-500 transition-colors text-sm"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-purple-300 mb-1.5">
          Title / Role *
        </label>
        <input
          type="text"
          value={data.title}
          onChange={(e) => onChange({ title: e.target.value })}
          placeholder="Full-Stack Developer"
          className="w-full bg-[#111120] border border-[#2d2d4e] rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-purple-500 transition-colors text-sm"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-purple-300 mb-1.5">
          Bio
        </label>
        <textarea
          value={data.bio}
          onChange={(e) => onChange({ bio: e.target.value })}
          placeholder="I build beautiful web apps and love open source..."
          rows={3}
          className="w-full bg-[#111120] border border-[#2d2d4e] rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-purple-500 transition-colors text-sm resize-none"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-purple-300 mb-1.5">
          Avatar URL
        </label>
        <input
          type="url"
          value={data.avatarUrl}
          onChange={(e) => onChange({ avatarUrl: e.target.value })}
          placeholder="https://github.com/yourname.png"
          className="w-full bg-[#111120] border border-[#2d2d4e] rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-purple-500 transition-colors text-sm"
        />
        <p className="text-xs text-gray-600 mt-1">
          Tip: use your GitHub avatar — github.com/USERNAME.png
        </p>
      </div>

      <div>
        <label className="block text-sm font-semibold text-purple-300 mb-2">
          Accent Color
        </label>
        <div className="flex gap-2 flex-wrap">
          {ACCENT_COLORS.map((c) => (
            <button
              key={c.value}
              onClick={() => onChange({ accentColor: c.value })}
              className="w-9 h-9 rounded-full border-2 transition-all"
              style={{
                backgroundColor: c.value,
                borderColor:
                  data.accentColor === c.value ? "#fff" : "transparent",
                transform:
                  data.accentColor === c.value ? "scale(1.15)" : "scale(1)",
              }}
              title={c.label}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
