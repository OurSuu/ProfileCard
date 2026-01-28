"use client";

import { motion } from "framer-motion";
import { Phone, Mail, Facebook, MapPin, ExternalLink } from "lucide-react";
import { COMPANY_DATA } from "@/data/company";

export function Contact() {
    return (
        <section id="contact" className="py-24 bg-slate-900 text-white scroll-mt-24">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-heading font-bold mb-4 text-white">
                        ติดต่อเรา
                    </h2>
                    <p className="text-slate-400 max-w-2xl mx-auto">
                        พร้อมให้คำปรึกษาและบริการ ติดต่อเราได้ผ่านช่องทางด้านล่าง
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
                    {/* Contact Info Buttons */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="flex flex-col gap-6"
                    >
                        <a
                            href={`tel:${COMPANY_DATA.contact.phone}`}
                            className="flex items-center gap-4 bg-white/5 hover:bg-white/10 p-6 rounded-2xl transition-all group border border-white/10"
                        >
                            <div className="bg-blue-600 p-4 rounded-full text-white group-hover:scale-110 transition-transform">
                                <Phone size={24} />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-sm text-slate-400">โทรศัพท์</span>
                                <span className="text-xl font-bold">{COMPANY_DATA.contact.phone}</span>
                            </div>
                        </a>

                        <a
                            href={`mailto:${COMPANY_DATA.contact.email}`}
                            className="flex items-center gap-4 bg-white/5 hover:bg-white/10 p-6 rounded-2xl transition-all group border border-white/10"
                        >
                            <div className="bg-emerald-600 p-4 rounded-full text-white group-hover:scale-110 transition-transform">
                                <Mail size={24} />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-sm text-slate-400">อีเมล</span>
                                <span className="text-xl font-bold">{COMPANY_DATA.contact.email}</span>
                            </div>
                        </a>

                        <a
                            href={`https://line.me/ti/p/~${COMPANY_DATA.contact.line.replace("@", "")}`} // Simple Line link assumption
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-4 bg-white/5 hover:bg-white/10 p-6 rounded-2xl transition-all group border border-white/10"
                        >
                            <div className="bg-[#06C755] p-4 rounded-full text-white group-hover:scale-110 transition-transform">
                                <span className="font-bold text-xl">L</span>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-sm text-slate-400">LINE</span>
                                <span className="text-xl font-bold">{COMPANY_DATA.contact.line}</span>
                            </div>
                        </a>

                        <a
                            href={`https://facebook.com/${COMPANY_DATA.contact.facebook}`} // Simple FB link assumption
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-4 bg-white/5 hover:bg-white/10 p-6 rounded-2xl transition-all group border border-white/10"
                        >
                            <div className="bg-[#1877F2] p-4 rounded-full text-white group-hover:scale-110 transition-transform">
                                <Facebook size={24} />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-sm text-slate-400">Facebook</span>
                                <span className="text-xl font-bold">{COMPANY_DATA.contact.facebook}</span>
                            </div>
                        </a>
                    </motion.div>

                    {/* Map / Address Area */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="bg-white/5 rounded-3xl p-8 border border-white/10 flex flex-col justify-center h-full"
                    >
                        <div className="flex items-start gap-4 mb-6">
                            <MapPin className="text-blue-500 mt-1 flex-shrink-0" size={24} />
                            <div>
                                <h3 className="text-xl font-bold mb-2">ที่อยู่บริษัท</h3>
                                <p className="text-slate-300 leading-relaxed">
                                    {COMPANY_DATA.contact.address}
                                </p>
                            </div>
                        </div>

                        <a
                            href="#"
                            className="mt-auto w-full py-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-center transition-colors flex items-center justify-center gap-2"
                        >
                            ดูแผนที่ Google Maps <ExternalLink size={18} />
                        </a>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
