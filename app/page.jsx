"use client";
import { useState } from "react";
import SingleChecker from "@/components/SingleChecker";
import BatchChecker from "@/components/BatchChecker";
import HistoryPanel from "@/components/HistoryPanel";

export default function Home() {
  const [activeTab, setActiveTab] = useState("single");
  const [historyRefresh, setHistoryRefresh] = useState(0);

  const onResult = () => setHistoryRefresh((p) => p + 1);

  return (
    <main className="min-h-screen bg-[#0a0a0f] text-white font-mono">
      {/* Grid background */}
      <div
        className="fixed inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-10">
        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-2xl">🛡️</span>
            <h1 className="text-3xl font-black tracking-tighter text-white">
              JUDOL<span className="text-red-500">SCAN</span>
            </h1>
            <span className="text-xs bg-red-500/20 text-red-400 border border-red-500/30 px-2 py-0.5 rounded">
              v3.0
            </span>
          </div>
          <p className="text-zinc-500 text-sm tracking-wide">
            Sistem Deteksi Situs Judi Online · PERMIKOMNAS
          </p>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-8 bg-zinc-900/50 border border-zinc-800 rounded-lg p-1 w-fit">
          {[
            { id: "single", label: "🔍 Cek URL" },
            { id: "batch", label: "📋 Batch" },
            { id: "history", label: "🕑 Riwayat" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2 rounded-md text-sm font-bold tracking-wide transition-all duration-200
                ${
                  activeTab === tab.id
                    ? "bg-zinc-700 text-white shadow"
                    : "text-zinc-500 hover:text-zinc-300"
                }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        {activeTab === "single" && <SingleChecker onResult={onResult} />}
        {activeTab === "batch" && <BatchChecker onResult={onResult} />}
        {activeTab === "history" && <HistoryPanel refresh={historyRefresh} />}
      </div>
    </main>
  );
}
