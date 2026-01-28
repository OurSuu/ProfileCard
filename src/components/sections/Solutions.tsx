"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { COMPANY_DATA } from "@/data/company";
import { cn } from "@/lib/utils";
import { ProductModal } from "@/components/ui/ProductModal";
import { Plus } from "lucide-react";

export function Solutions() {
    const [selectedProduct, setSelectedProduct] = useState<typeof COMPANY_DATA.solutions[0] | null>(null);

    return (
        <section id="products" className="py-24 bg-slate-50 scroll-mt-24">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-heading font-bold text-slate-900 mb-4">
                        โซลูชันของเรา
                    </h2>
                    <p className="text-slate-600 max-w-2xl mx-auto">
                        ผลิตภัณฑ์และบริการที่เราเชี่ยวชาญเพื่อความปลอดภัยและสุขอนามัยที่ดี
                    </p>
                </div>

                <div className="flex flex-col gap-12 sm:gap-20 max-w-5xl mx-auto">
                    {COMPANY_DATA.solutions.map((item, index) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            onClick={() => setSelectedProduct(item)}
                            className="flex flex-col md:flex-row gap-8 items-center bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-lg hover:border-blue-100 transition-all cursor-pointer group relative overflow-hidden"
                        >
                            {/* Click instruction overlay */}
                            <div className="absolute top-4 right-4 bg-blue-50 text-blue-600 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-10">
                                <Plus size={20} />
                            </div>

                            {/* Image Area - Always Left on Desktop */}
                            <div className="w-full md:w-1/2 flex-shrink-0 relative aspect-video md:aspect-[4/3] rounded-xl overflow-hidden bg-slate-100">
                                <Image
                                    src={item.image}
                                    alt={item.title}
                                    fill
                                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                                    sizes="(max-width: 768px) 100vw, 50vw"
                                />
                            </div>

                            {/* Text Area - Always Right on Desktop */}
                            <div className="w-full md:w-1/2 flex flex-col justify-center text-left">
                                <h3 className="text-2xl font-heading font-bold text-blue-900 mb-4 leading-snug group-hover:text-blue-700 transition-colors">
                                    {item.title}
                                </h3>
                                <p className="text-slate-600 text-lg leading-relaxed mb-4">
                                    {item.description}
                                </p>
                                <div className="text-blue-600 font-medium text-sm flex items-center gap-2 opacity-0 -translate-x-4 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">
                                    ดูรายละเอียดเพิ่มเติม &rarr;
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Modal */}
            {selectedProduct && (
                <ProductModal
                    product={selectedProduct}
                    onClose={() => setSelectedProduct(null)}
                />
            )}
        </section>
    );
}
