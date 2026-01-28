"use client";

import { motion } from "framer-motion";
import { CheckCircle, Target, ShieldCheck, Building2 } from "lucide-react";
import { COMPANY_DATA } from "@/data/company";

const iconMap = {
    CheckCircle: CheckCircle,
    Target: Target,
    ShieldCheck: ShieldCheck,
    Building2: Building2,
};

export function WhyChooseUs() {
    return (
        <section id="why-us" className="py-24 bg-white scroll-mt-24">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-heading font-bold text-slate-900 mb-4">
                        ทำไมต้องเลือกเรา
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {COMPANY_DATA.whyChooseUs.map((item, index) => {
                        const Icon = iconMap[item.icon as keyof typeof iconMap] || CheckCircle;
                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="text-center p-6 rounded-xl hover:bg-slate-50 transition-colors"
                            >
                                <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 text-blue-600 rounded-lg mb-4">
                                    <Icon size={24} />
                                </div>
                                <h3 className="text-lg font-heading font-bold text-slate-900 mb-2">
                                    {item.title}
                                </h3>
                                <p className="text-slate-600 text-sm">
                                    {item.description}
                                </p>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
