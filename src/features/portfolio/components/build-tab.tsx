"use client";

import { useState } from "react";
import { BUILD_STEPS, STEP_EMOJIS, STEP_LABELS, type BuildStep, type PortfolioData } from "@/features/portfolio/types";
import { ProfileStep } from "@/features/portfolio/components/profile-step";
import { SkillsStep } from "@/features/portfolio/components/skills-step";
import { ProjectsStep } from "@/features/portfolio/components/projects-step";
import { SocialsStep } from "@/features/portfolio/components/socials-step";

interface BuildTabProps {
  data: PortfolioData;
  onChange: (updates: Partial<PortfolioData>) => void;
  onFinish: () => void;
}

export function BuildTab({ data, onChange, onFinish }: BuildTabProps) {
  const [currentStep, setCurrentStep] = useState<BuildStep>("profile");
  const stepIndex = BUILD_STEPS.indexOf(currentStep);
  const isFirst = stepIndex === 0;
  const isLast = stepIndex === BUILD_STEPS.length - 1;

  function goNext() {
    if (isLast) {
      onFinish();
    } else {
      setCurrentStep(BUILD_STEPS[stepIndex + 1]);
    }
  }

  function goPrev() {
    if (!isFirst) setCurrentStep(BUILD_STEPS[stepIndex - 1]);
  }

  return (
    <div className="flex flex-col h-full">
      {/* Step indicator */}
      <div className="shrink-0 px-4 pt-4 pb-3">
        <div className="flex items-center justify-between gap-1">
          {BUILD_STEPS.map((step, i) => {
            const isActive = step === currentStep;
            const isDone = i < stepIndex;
            return (
              <button
                key={step}
                onClick={() => setCurrentStep(step)}
                className="flex-1 flex flex-col items-center gap-1 group"
              >
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-sm transition-all"
                  style={{
                    background: isActive ? "#7c3aed" : isDone ? "#4c1d95" : "#1a1a2e",
                    border: `2px solid ${isActive ? "#a78bfa" : isDone ? "#7c3aed" : "#2d2d4e"}`,
                  }}
                >
                  {isDone ? (
                    <span className="text-purple-300 text-xs">✓</span>
                  ) : (
                    <span>{STEP_EMOJIS[step]}</span>
                  )}
                </div>
                <span
                  className="text-xs font-medium"
                  style={{ color: isActive ? "#a78bfa" : isDone ? "#7c3aed" : "#4b5563" }}
                >
                  {STEP_LABELS[step]}
                </span>
              </button>
            );
          })}
        </div>
        {/* Progress bar */}
        <div className="mt-3 h-1 rounded-full bg-[#1a1a2e]">
          <div
            className="h-1 rounded-full transition-all duration-300"
            style={{
              width: `${((stepIndex + 1) / BUILD_STEPS.length) * 100}%`,
              background: "linear-gradient(90deg, #7c3aed, #a78bfa)",
            }}
          />
        </div>
      </div>

      {/* Step Content */}
      <div className="flex-1 overflow-y-auto px-4 pb-4">
        <div className="mb-4">
          <h2 className="text-base font-bold text-white">
            {STEP_EMOJIS[currentStep]} {STEP_LABELS[currentStep]}
          </h2>
        </div>

        {currentStep === "profile" && <ProfileStep data={data} onChange={onChange} />}
        {currentStep === "skills" && <SkillsStep data={data} onChange={onChange} />}
        {currentStep === "projects" && <ProjectsStep data={data} onChange={onChange} />}
        {currentStep === "socials" && <SocialsStep data={data} onChange={onChange} />}
      </div>

      {/* Navigation */}
      <div className="shrink-0 px-4 pb-4 pt-2 flex gap-3 border-t border-[#1a1a2e]">
        {!isFirst && (
          <button
            onClick={goPrev}
            className="flex-1 py-3 rounded-xl font-semibold text-sm bg-[#1a1a2e] hover:bg-[#22224a] text-gray-300 border border-[#2d2d4e] transition-colors"
          >
            ← Back
          </button>
        )}
        <button
          onClick={goNext}
          className="flex-1 py-3 rounded-xl font-semibold text-sm text-white transition-colors"
          style={{ background: "linear-gradient(135deg, #7c3aed, #6d28d9)" }}
        >
          {isLast ? "✨ Done — Preview it" : "Next →"}
        </button>
      </div>
    </div>
  );
}

