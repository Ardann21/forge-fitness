"use client";

import { cn } from "@/lib/utils";
import React from "react";

export interface BentoItem {
    title: string;
    description: string;
    icon: React.ReactNode;
    status?: string;
    tags?: string[];
    meta?: string;
    cta?: string;
    colSpan?: number;
    hasPersistentHover?: boolean;
    className?: string;
}

interface BentoGridProps {
    items: BentoItem[];
    className?: string;
    onItemClick?: (item: BentoItem) => void;
}

export function BentoGrid({ items, className, onItemClick }: BentoGridProps) {
    return (
        <div className={cn("grid grid-cols-1 md:grid-cols-3 gap-4 p-4 max-w-7xl mx-auto", className)}>
            {items.map((item, index) => (
                <div
                    key={index}
                    onClick={() => onItemClick?.(item)}
                    className={cn(
                        "group relative p-6 rounded-none overflow-hidden transition-all duration-500",
                        onItemClick ? "cursor-pointer" : "",
                        "border border-neutral-800 bg-neutral-900/10",
                        "hover:shadow-[0_0_20px_rgba(234,88,12,0.1)] hover:border-orange-600/50",
                        "hover:-translate-y-1 will-change-transform",
                        item.colSpan === 2 ? "md:col-span-2" : "col-span-1",
                        item.hasPersistentHover ? "border-orange-600/30 shadow-[0_0_20px_rgba(234,88,12,0.05)]" : "",
                        item.className
                    )}
                >
                    <div
                        className={cn(
                            "absolute inset-0 transition-opacity duration-500",
                            item.hasPersistentHover ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                        )}
                    >
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(234,88,12,0.03)_1px,transparent_1px)] bg-[length:8px_8px]" />
                    </div>

                    <div className="relative flex flex-col h-full space-y-4">
                        <div className="flex items-center justify-between">
                            <div className="w-10 h-10 rounded-none flex items-center justify-center bg-neutral-900 border border-neutral-800 group-hover:bg-orange-600 group-hover:border-orange-600 group-hover:text-black transition-all duration-500">
                                {item.icon}
                            </div>
                            <span
                                className={cn(
                                    "text-[9px] font-black px-2 py-1 uppercase tracking-widest text-neutral-400 border border-neutral-800",
                                    "transition-colors duration-300 group-hover:text-orange-600 group-hover:border-orange-600/30"
                                )}
                            >
                                {item.status || "Active"}
                            </span>
                        </div>

                        <div className="space-y-2 flex-grow">
                            <h3 className="font-black text-white tracking-tighter uppercase text-xl md:text-2xl leading-none">
                                {item.title}
                                <span className="ml-3 text-[10px] text-neutral-500 font-bold uppercase tracking-[0.2em]">
                                    {item.meta}
                                </span>
                            </h3>
                            <p className="text-sm text-neutral-400 leading-relaxed font-light">
                                {item.description}
                            </p>
                        </div>

                        <div className="flex items-center justify-between mt-auto pt-4 border-t border-neutral-900/50">
                            <div className="flex items-center space-x-2 text-[8px] font-black uppercase tracking-widest text-neutral-500">
                                {item.tags?.map((tag, i) => (
                                    <span
                                        key={i}
                                        className="px-2 py-1 border border-neutral-900 hover:text-orange-600 hover:border-orange-600/30 transition-all duration-300"
                                    >
                                        #{tag}
                                    </span>
                                ))}
                            </div>
                            <span className="text-[9px] font-black uppercase tracking-widest text-orange-600 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-2 group-hover:translate-x-0">
                                {item.cta || "Explore →"}
                            </span>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}
