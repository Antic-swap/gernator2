"use client";

import { useState } from "react";
import { DEFAULT_PORTFOLIO, type PortfolioData } from "@/features/portfolio/types";
import { BuildTab } from "@/features/portfolio/components/build-tab";
import { PortfolioPreview } from "@/features/portfolio/components/portfolio-preview";
import { ExportTab } from "@/features/portfolio/components/export-tab";

type AppTab = "build" | "preview" | "export";

const TAB_CONFIG: { id: AppTab; label: string; icon: string }[] = [
  { id: "build", label: "Build", icon: "✏️" },
  { id: "preview", label: "Preview", icon: "👁️" },
  { id: "export", label: "Export", icon: "🚀" },
];

export function MiniApp() {
  const [activeTab, setActiveTab] = useState<AppTab>("build");
  const [portfolio, setPortfolio] = useState<PortfolioData>(DEFAULT_PORTFOLIO);

  function handleChange(updates: Partial<PortfolioData>) {
    setPortfolio((prev) => ({ ...prev, ...updates }));
  }

  function handleFinish() {
    setActiveTab("preview");
  }

  return (
    <div className="h-dvh flex flex-col overflow-hidden bg-[#0a0a0f]">
      {/* Header */}
      <header className="shrink-0 px-4 pt-4 pb-3 flex items-center justify-between border-b border-[#1a1a2e]">
        <div>
          <h1 className="text-base font-bold text-white leading-tight">Portfolio Studio</h1>
          <p className="text-xs text-gray-600">Build · Preview · Deploy</p>
        </div>
        {/* Completion pill */}
        <div
          className="px-2.5 py-1 rounded-full text-xs font-semibold"
          style={{
            background: portfolio.name && portfolio.title ? "#4c1d95" : "#1a1a2e",
            color: portfolio.name && portfolio.title ? "#c4b5fd" : "#4b5563",
            border: `1px solid ${portfolio.name && portfolio.title ? "#7c3aed" : "#2d2d4e"}`,
          }}
        >
          {portfolio.name && portfolio.title ? "✓ Ready" : "In Progress"}
        </div>
      </header>

      {/* Tab Bar */}
      <div className="shrink-0 flex border-b border-[#1a1a2e]">
        {TAB_CONFIG.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className="flex-1 flex items-center justify-center gap-1.5 py-3 text-sm font-semibold transition-all relative"
            style={{
              color: activeTab === tab.id ? "#a78bfa" : "#4b5563",
            }}
          >
            <span className="text-base">{tab.icon}</span>
            <span>{tab.label}</span>
            {activeTab === tab.id && (
              <div
                className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full"
                style={{ background: "linear-gradient(90deg, #7c3aed, #a78bfa)" }}
              />
            )}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="flex-1 min-h-0 overflow-hidden">
        {activeTab === "build" && (
          <BuildTab data={portfolio} onChange={handleChange} onFinish={handleFinish} />
        )}

        {activeTab === "preview" && (
          <div className="h-full overflow-y-auto p-4">
            <PortfolioPreview data={portfolio} />
          </div>
        )}

        {activeTab === "export" && (
          <div className="h-full overflow-y-auto p-4">
            <ExportTab data={portfolio} />
          </div>
        )}
      </div>
    </div>
  );
}
