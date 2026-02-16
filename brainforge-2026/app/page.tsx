import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center relative overflow-hidden p-8 sm:p-24 bg-[#F5F7F6]">
      {/* Layered Radial Glow Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(27,94,75,0.08),transparent)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(106,168,79,0.06),transparent)] pointer-events-none" />

      {/* Grid Overlay for subtle texture */}
      <div className="absolute inset-0 bg-grid-slate-900/[0.02] bg-[size:40px_40px] pointer-events-none" />

      {/* Header / Nav */}
      <div className="z-10 w-full max-w-5xl items-center justify-between text-sm lg:flex animate-fade-in absolute top-0 p-6">
        <p className="flex w-full justify-center lg:justify-start">
          <span className="text-slate-900 font-semibold tracking-tight text-lg">BrainForge 2026</span>
          <span className="mx-3 text-slate-300">|</span>
          <code className="font-mono font-bold text-[#1B5E4B]">v2.0 AI</code>
        </p>
      </div>

      {/* Hero Section */}
      <div className="relative z-10 flex flex-col items-center text-center mt-10 animate-fade-in">

        {/* Main Heading with Glow */}
        <div className="relative">
          <div className="absolute inset-0 blur-3xl opacity-20 bg-gradient-to-r from-[#1B5E4B] to-[#6AA84F] rounded-full pointer-events-none" />
          <h1 className="relative text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-slate-900 via-slate-800 to-slate-600 drop-shadow-sm leading-tight">
            IGNITE <br className="hidden md:block" />
            <span className="bg-gradient-to-r from-[#1B5E4B] to-[#6AA84F] bg-clip-text text-transparent">YOUR MIND</span>
          </h1>
        </div>

        {/* Subtitle */}
        <p className="mt-8 text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed font-medium">
          Unlock your cognitive potential with next-generation AI training.
          Master reflexes, patterns, and logic in a distraction-free environment.
        </p>

        {/* Action Buttons */}
        <div className="mt-12 flex flex-col sm:flex-row justify-center gap-6 items-center">
          <Link href="/dashboard">
            <Button
              size="lg"
              className="h-auto px-8 py-4 text-lg rounded-full bg-gradient-to-r from-[#1B5E4B] to-[#6AA84F] hover:scale-105 transition-transform shadow-lg border-0 text-white font-bold tracking-wide"
            >
              Start Training
            </Button>
          </Link>
          <Link href="https://github.com/your-repo">
            <Button
              variant="outline"
              size="lg"
              className="h-auto px-8 py-4 text-lg rounded-full bg-white border border-gray-200 text-slate-700 hover:bg-gray-50 hover:text-[#1B5E4B] hover:border-[#1B5E4B]/30 transition-all font-medium"
            >
              View System
            </Button>
          </Link>
        </div>
      </div>

      {/* Footer / Status */}
      <div className="absolute bottom-6 text-center w-full text-slate-400 text-xs animate-fade-in" style={{ animationDelay: "500ms" }}>
        System Operational • All Systems Normal
      </div>

    </main>
  );
}
