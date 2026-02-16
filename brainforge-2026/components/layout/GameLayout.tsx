import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";

interface GameLayoutProps {
    title: string;
    description: string;
    theme: string; // Gradient "from-color to-color"
    children: React.ReactNode;
    stats?: React.ReactNode;
    icon?: React.ReactNode;
    className?: string;
}

export function GameLayout({
    title,
    description,
    theme,
    children,
    stats,
    className,
}: GameLayoutProps) {
    return (
        <div className="min-h-screen w-full flex flex-col p-4 md:p-8 relative overflow-hidden font-sans text-slate-800">
            <header className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 max-w-6xl mx-auto w-full">
                <div className="flex items-center gap-4">
                    <Link href="/dashboard">
                        <Button variant="ghost" size="icon" className="text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors rounded-full">
                            <ArrowLeft className="w-5 h-5" />
                        </Button>
                    </Link>
                    <div>
                        <h1 className={cn(
                            "text-3xl md:text-4xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r",
                            theme
                        )}>
                            {title}
                        </h1>
                        <p className="text-slate-500 text-sm md:text-base hidden md:block mt-1">
                            {description}
                        </p>
                    </div>
                </div>
            </header>

            <main className="relative z-10 flex-1 w-full max-w-6xl mx-auto flex flex-col gap-6 animate-fade-in">
                {/* Stats Section */}
                {stats && (
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 w-full">
                        {stats}
                    </div>
                )}

                {/* Game Container */}
                <div className={cn(
                    "flex-1 relative bg-white border border-gray-200 rounded-3xl shadow-lg overflow-hidden p-6 md:p-10 flex flex-col items-center justify-center",
                    className
                )}>
                    <div className="relative z-10 w-full">
                        {children}
                    </div>
                </div>
            </main>
        </div>
    );
}
