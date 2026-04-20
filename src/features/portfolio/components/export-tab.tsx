"use client";

import { useState } from "react";
import { generatePortfolioHTML } from "@/features/portfolio/code-generator";
import type { PortfolioData } from "@/features/portfolio/types";
import { ShareButton } from "@/neynar-farcaster-sdk/mini";

interface ExportTabProps {
  data: PortfolioData;
}

type DeployOption = "github" | "netlify" | "domain" | "code";

export function ExportTab({ data }: ExportTabProps) {
  const [copied, setCopied] = useState(false);
  const [activeOption, setActiveOption] = useState<DeployOption>("github");

  const isReady = data.name && data.title;
  const html = isReady ? generatePortfolioHTML(data) : "";

  async function copyCode() {
    if (!html) return;
    await navigator.clipboard.writeText(html);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function downloadHTML() {
    if (!html) return;
    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "index.html";
    a.click();
    URL.revokeObjectURL(url);
  }

  if (!isReady) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center px-4">
        <div className="text-5xl mb-4">⚡</div>
        <p className="text-white font-semibold mb-1">Almost ready!</p>
        <p className="text-gray-500 text-sm">Fill in your name and title in the Build tab first.</p>
      </div>
    );
  }

  const options: { id: DeployOption; icon: string; label: string; desc: string }[] = [
    { id: "github", icon: "⌥", label: "GitHub Pages", desc: "Free hosting via GitHub" },
    { id: "netlify", icon: "◈", label: "Netlify Drop", desc: "Drag & drop to deploy" },
    { id: "domain", icon: "🌐", label: "Custom Domain", desc: "Use your own domain" },
    { id: "code", icon: "< >", label: "Get the Code", desc: "Copy or download HTML" },
  ];

  return (
    <div className="space-y-5">
      {/* Deploy Options */}
      <div>
        <p className="text-sm font-semibold text-purple-300 mb-3">How do you want to deploy?</p>
        <div className="grid grid-cols-2 gap-2">
          {options.map((opt) => (
            <button
              key={opt.id}
              onClick={() => setActiveOption(opt.id)}
              className="text-left p-3 rounded-xl border transition-all"
              style={{
                background: activeOption === opt.id ? "#1a1a2e" : "#0f0f1a",
                borderColor: activeOption === opt.id ? "#7c3aed" : "#2d2d4e",
              }}
            >
              <div className="text-lg mb-1">{opt.icon}</div>
              <div className="text-xs font-bold text-white">{opt.label}</div>
              <div className="text-xs text-gray-500 mt-0.5">{opt.desc}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Instructions per option */}
      {activeOption === "github" && (
        <div className="bg-[#111120] border border-[#2d2d4e] rounded-xl p-4 space-y-3">
          <p className="text-sm font-semibold text-white">Deploy to GitHub Pages</p>
          <ol className="space-y-2 text-sm text-gray-400">
            <li className="flex gap-2">
              <span className="w-5 h-5 rounded-full bg-purple-900 text-purple-300 text-xs flex items-center justify-center shrink-0 mt-0.5 font-bold">1</span>
              <span>Create a new repo named <code className="text-purple-300 bg-[#1a1a2e] px-1 rounded">username.github.io</code> on GitHub</span>
            </li>
            <li className="flex gap-2">
              <span className="w-5 h-5 rounded-full bg-purple-900 text-purple-300 text-xs flex items-center justify-center shrink-0 mt-0.5 font-bold">2</span>
              <span>Copy your portfolio code (button below) and save it as <code className="text-purple-300 bg-[#1a1a2e] px-1 rounded">index.html</code></span>
            </li>
            <li className="flex gap-2">
              <span className="w-5 h-5 rounded-full bg-purple-900 text-purple-300 text-xs flex items-center justify-center shrink-0 mt-0.5 font-bold">3</span>
              <span>Push to GitHub — your site goes live at <code className="text-purple-300 bg-[#1a1a2e] px-1 rounded">username.github.io</code></span>
            </li>
          </ol>
        </div>
      )}

      {activeOption === "netlify" && (
        <div className="bg-[#111120] border border-[#2d2d4e] rounded-xl p-4 space-y-3">
          <p className="text-sm font-semibold text-white">Deploy with Netlify Drop</p>
          <ol className="space-y-2 text-sm text-gray-400">
            <li className="flex gap-2">
              <span className="w-5 h-5 rounded-full bg-purple-900 text-purple-300 text-xs flex items-center justify-center shrink-0 mt-0.5 font-bold">1</span>
              <span>Download your <code className="text-purple-300 bg-[#1a1a2e] px-1 rounded">index.html</code> file below</span>
            </li>
            <li className="flex gap-2">
              <span className="w-5 h-5 rounded-full bg-purple-900 text-purple-300 text-xs flex items-center justify-center shrink-0 mt-0.5 font-bold">2</span>
              <span>Go to <code className="text-purple-300 bg-[#1a1a2e] px-1 rounded">app.netlify.com/drop</code></span>
            </li>
            <li className="flex gap-2">
              <span className="w-5 h-5 rounded-full bg-purple-900 text-purple-300 text-xs flex items-center justify-center shrink-0 mt-0.5 font-bold">3</span>
              <span>Drag and drop your file — live in seconds, free forever</span>
            </li>
          </ol>
        </div>
      )}

      {activeOption === "domain" && (
        <div className="bg-[#111120] border border-[#2d2d4e] rounded-xl p-4 space-y-3">
          <p className="text-sm font-semibold text-white">Use a Custom Domain</p>
          <ol className="space-y-2 text-sm text-gray-400">
            <li className="flex gap-2">
              <span className="w-5 h-5 rounded-full bg-purple-900 text-purple-300 text-xs flex items-center justify-center shrink-0 mt-0.5 font-bold">1</span>
              <span>Deploy to GitHub Pages or Netlify first (see other options)</span>
            </li>
            <li className="flex gap-2">
              <span className="w-5 h-5 rounded-full bg-purple-900 text-purple-300 text-xs flex items-center justify-center shrink-0 mt-0.5 font-bold">2</span>
              <span>Buy a domain at <code className="text-purple-300 bg-[#1a1a2e] px-1 rounded">namecheap.com</code> or <code className="text-purple-300 bg-[#1a1a2e] px-1 rounded">cloudflare.com</code></span>
            </li>
            <li className="flex gap-2">
              <span className="w-5 h-5 rounded-full bg-purple-900 text-purple-300 text-xs flex items-center justify-center shrink-0 mt-0.5 font-bold">3</span>
              <span>Point your domain's DNS to GitHub/Netlify — your portfolio is live on your own domain!</span>
            </li>
          </ol>
        </div>
      )}

      {activeOption === "code" && (
        <div className="bg-[#111120] border border-[#2d2d4e] rounded-xl p-4 space-y-3">
          <p className="text-sm font-semibold text-white">Your Portfolio Code</p>
          <p className="text-xs text-gray-500">One self-contained HTML file — no dependencies, works anywhere.</p>
          <div className="bg-[#0a0a0f] border border-[#2d2d4e] rounded-lg p-3 max-h-32 overflow-y-auto">
            <pre className="text-xs text-gray-400 whitespace-pre-wrap font-mono leading-relaxed">
              {html.slice(0, 500)}...
            </pre>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex gap-3">
        <button
          onClick={copyCode}
          className="flex-1 py-3.5 rounded-xl font-semibold text-sm transition-all"
          style={{
            background: copied ? "#059669" : "#7c3aed",
            color: "#fff",
          }}
        >
          {copied ? "✓ Copied!" : "Copy Code"}
        </button>
        <button
          onClick={downloadHTML}
          className="flex-1 py-3.5 rounded-xl font-semibold text-sm transition-colors bg-[#1a1a2e] hover:bg-[#22224a] text-white border border-[#2d2d4e]"
        >
          ↓ Download
        </button>
      </div>

      {/* Share Section */}
      <div className="border-t border-[#2d2d4e] pt-5">
        <p className="text-sm font-semibold text-purple-300 mb-3">Share with your network</p>
        <ShareButton
          text="I just built my portfolio with Portfolio Studio on Farcaster! Build yours too"
          variant="default"
          className="w-full bg-[#7c3aed] text-white"
        >
          Share on Farcaster
        </ShareButton>
      </div>

      <p className="text-xs text-center text-gray-600">
        Your portfolio is a single HTML file — no frameworks, loads instantly.
      </p>
    </div>
  );
}
