"use client";

import { motion } from "framer-motion";
import { COMPANY_DATA } from "@/data/company";

export function About() {
    return (
        <section id="about" className="py-24 bg-white scroll-mt-24">
            <div className="container mx-auto px-4 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="max-w-3xl mx-auto"
                >
                    <div className="inline-block mb-6">
                        <h2 className="text-3xl font-heading font-bold text-slate-900 mb-2">
                            {COMPANY_DATA.about.title}
                        </h2>
                        <div className="h-1 w-full bg-blue-600 rounded-full opacity-30" />
                    </div>
                    <p className="text-lg text-slate-600 leading-relaxed">
                        {COMPANY_DATA.about.text}
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
