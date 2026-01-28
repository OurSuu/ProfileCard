"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

// Define locally or import type
interface ProductModalProps {
    product: {
        title: string;
        description: string;
        images?: string[];
        highlights?: string[];
    };
    onClose: () => void;
}

export function ProductModal({ product, onClose }: ProductModalProps) {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const images = product.images || []; // Fallback empty array if missing

    // Lock body scroll
    useEffect(() => {
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = "auto";
        };
    }, []);

    const handleNext = (e: React.MouseEvent) => {
        e.stopPropagation();
        setCurrentImageIndex((prev) => (prev + 1) % images.length);
    };

    const handlePrev = (e: React.MouseEvent) => {
        e.stopPropagation();
        setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
    };

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 sm:p-6"
                onClick={onClose}
            >
                <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 20 }}
                    transition={{ duration: 0.3 }}
                    className="bg-white rounded-2xl w-[95vw] max-w-[1400px] h-[90vh] overflow-hidden flex flex-col md:flex-row relative shadow-2xl"
                    onClick={(e) => e.stopPropagation()}
                >
                    {/* Close Button */}
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 z-20 p-2 bg-white/10 hover:bg-black/10 rounded-full transition-colors backdrop-blur-md border border-white/20 text-slate-500 hover:text-slate-900 md:bg-white/50 md:hover:bg-white"
                    >
                        <X size={28} />
                    </button>

                    {/* Left: Image Gallery (70%) */}
                    <div className="w-full md:w-[70%] bg-slate-50 relative h-[60vh] md:h-full flex items-center justify-center flex-shrink-0">
                        <div className="relative w-full h-full">
                            {/* Main Image */}
                            <Image
                                src={images[currentImageIndex]}
                                alt={product.title}
                                fill
                                className="object-contain"
                                priority
                                sizes="(max-width: 768px) 100vw, 70vw"
                            />

                            {/* Navigation Controls */}
                            {images.length > 1 && (
                                <>
                                    <button
                                        onClick={handlePrev}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-white/80 rounded-full shadow-lg hover:bg-white text-slate-700 transition"
                                    >
                                        <ChevronLeft size={32} />
                                    </button>
                                    <button
                                        onClick={handleNext}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-white/80 rounded-full shadow-lg hover:bg-white text-slate-700 transition"
                                    >
                                        <ChevronRight size={32} />
                                    </button>

                                    {/* Indicators */}
                                    <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-2 z-10">
                                        {images.map((_, idx) => (
                                            <button
                                                key={idx}
                                                onClick={() => setCurrentImageIndex(idx)}
                                                className={cn(
                                                    "h-2 rounded-full transition-all shadow-sm border border-white/20",
                                                    idx === currentImageIndex ? "bg-blue-600 w-8" : "bg-slate-300 w-2 hover:bg-slate-400"
                                                )}
                                            />
                                        ))}
                                    </div>
                                </>
                            )}
                        </div>
                    </div>

                    {/* Right: Content (30%) */}
                    <div className="w-full md:w-[30%] p-6 md:p-8 overflow-y-auto flex-1 md:flex-auto md:h-full bg-white border-t md:border-t-0 md:border-l border-slate-100 min-h-0">
                        <div className="flex flex-col">
                            <h3 className="text-2xl font-heading font-bold text-blue-900 mb-4 leading-snug">
                                {product.title}
                            </h3>

                            <div className="w-16 h-1 bg-blue-500 rounded-full mb-6" />

                            <div className="prose prose-slate prose-sm max-w-none">
                                <p className="text-base text-slate-600 leading-relaxed mb-6">
                                    {product.description}
                                </p>

                                {product.highlights && (
                                    <div className="bg-blue-50/50 rounded-xl p-5 border border-blue-100">
                                        <h4 className="font-bold text-blue-800 mb-3 flex items-center gap-2 text-sm">
                                            ไฮไลท์ผลิตภัณฑ์
                                        </h4>
                                        <ul className="space-y-2">
                                            {product.highlights.map((item, idx) => (
                                                <li key={idx} className="flex items-start gap-2">
                                                    <span className="mt-1 flex-shrink-0 w-4 h-4 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
                                                        <Check size={10} strokeWidth={3} />
                                                    </span>
                                                    <span className="text-slate-700 font-medium text-sm">{item}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}
