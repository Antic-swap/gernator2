"use client";

import type { PortfolioData } from "@/features/portfolio/types";

interface PortfolioPreviewProps {
  data: PortfolioData;
}

const PLATFORM_ICONS: Record<string, string> = {
  github: "G",
  twitter: "𝕏",
  linkedin: "in",
  farcaster: "⬡",
  website: "🌐",
};

export function PortfolioPreview({ data }: PortfolioPreviewProps) {
  const accent = data.accentColor || "#7c3aed";
  const hasContent = data.name || data.title || data.bio || data.skills.length > 0 || data.projects.length > 0;

  if (!hasContent) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center px-4">
        <div className="text-5xl mb-4">👁️</div>
        <p className="text-gray-400 text-sm">Fill in the Build tab to see your portfolio preview here.</p>
      </div>
    );
  }

  return (
    <div
      className="rounded-2xl overflow-hidden border border-[#2d2d4e]"
      style={{ background: "#0a0a0f", fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}
    >
      {/* Hero */}
      <div className="flex flex-col items-center text-center p-6 gap-3">
        {/* Avatar */}
        {data.avatarUrl ? (
          <img
            src={data.avatarUrl}
            alt={data.name}
            className="w-16 h-16 rounded-full object-cover"
            style={{ border: `3px solid ${accent}` }}
          />
        ) : (
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold"
            style={{ border: `3px solid ${accent}`, background: "#1a1a2e", color: accent }}
          >
            {data.name ? data.name[0].toUpperCase() : "?"}
          </div>
        )}

        {/* Name & Title */}
        <div>
          {data.name && <h1 className="text-lg font-bold text-white">{data.name}</h1>}
          {data.title && <p className="text-sm font-semibold mt-0.5" style={{ color: accent }}>{data.title}</p>}
        </div>

        {/* Bio */}
        {data.bio && (
          <p className="text-xs text-gray-400 max-w-[280px] leading-relaxed">{data.bio}</p>
        )}

        {/* Socials */}
        {data.socials.length > 0 && (
          <div className="flex gap-3 mt-1">
            {data.socials.map((s) => (
              <a
                key={s.platform}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold text-gray-400 hover:text-white transition-colors"
                style={{ background: "#1a1a2e", border: "1px solid #2d2d4e" }}
                title={s.platform}
              >
                {PLATFORM_ICONS[s.platform] ?? "?"}
              </a>
            ))}
          </div>
        )}
      </div>

      {/* Divider */}
      <div className="h-px mx-4" style={{ background: "#1e2030" }} />

      {/* Skills */}
      {data.skills.length > 0 && (
        <div className="p-4">
          <h2 className="text-xs font-bold text-white mb-2.5 uppercase tracking-wider">Skills</h2>
          <div className="flex flex-wrap gap-1.5">
            {data.skills.map((s) => (
              <span
                key={s}
                className="px-2.5 py-1 rounded-md text-xs font-medium"
                style={{ background: "#1a1a2e", border: "1px solid #2d2d4e", color: "#c4b5fd" }}
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Projects */}
      {data.projects.length > 0 && (
        <div className="p-4">
          <h2 className="text-xs font-bold text-white mb-2.5 uppercase tracking-wider">Projects</h2>
          <div className="space-y-2">
            {data.projects.map((p) => (
              <div
                key={p.id}
                className="rounded-xl p-3"
                style={{ background: "#111120", border: "1px solid #2d2d4e" }}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-semibold text-white">{p.title}</span>
                  {p.url && (
                    <span className="text-xs font-bold" style={{ color: accent }}>↗</span>
                  )}
                </div>
                {p.description && (
                  <p className="text-xs text-gray-500 mb-1.5 line-clamp-2">{p.description}</p>
                )}
                {p.tags.length > 0 && (
                  <div className="flex gap-1 flex-wrap">
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        className="text-xs px-1.5 py-0.5 rounded"
                        style={{ color: accent, background: `${accent}22` }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="px-4 py-3 text-center">
        <p className="text-xs text-gray-700">Built with Portfolio Studio</p>
      </div>
    </div>
  );
}
