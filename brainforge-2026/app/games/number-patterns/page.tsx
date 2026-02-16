"use client";

import NumberPatternsGame from "@/components/games/NumberPatternsGame";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function NumberPatternsPage() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen p-8">
            <div className="w-full max-w-4xl flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold">Number Patterns</h1>
                <Link href="/dashboard">
                    <Button variant="outline">Back to Dashboard</Button>
                </Link>
            </div>

            <NumberPatternsGame />
        </div>
    );
}
