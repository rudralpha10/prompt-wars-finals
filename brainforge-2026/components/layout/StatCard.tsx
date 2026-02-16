import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
    title: string;
    value: string | number;
    icon: LucideIcon;
    color?: string; // Tailwind text color class, e.g., "text-yellow-400"
    className?: string;
    subValue?: string;
}

export function StatCard({
    title,
    value,
    icon: Icon,
    color = "text-brand-primary",
    className,
    subValue
}: StatCardProps) {
    return (
        <Card className={cn(
            "bg-white border-slate-200 shadow-sm hover:shadow-md transition-shadow overflow-hidden relative group",
            className
        )}>

            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-slate-500 uppercase tracking-wider">
                    {title}
                </CardTitle>
                <Icon className={cn("h-4 w-4 opacity-70 group-hover:opacity-100 transition-opacity", color)} />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold text-slate-900 tabular-nums animate-fade-in" aria-live="polite">
                    {value}
                </div>
                {subValue && (
                    <p className="text-xs text-slate-400 mt-1">{subValue}</p>
                )}
            </CardContent>
        </Card>
    );
}
