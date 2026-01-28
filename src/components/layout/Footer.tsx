import { COMPANY_DATA } from "@/data/company";

export function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-slate-900 text-slate-400 py-8">
            <div className="container mx-auto px-4 text-center">
                <p className="font-heading text-white text-lg font-semibold mb-2">
                    {COMPANY_DATA.name}
                </p>
                <p className="text-sm">
                    &copy; {currentYear} {COMPANY_DATA.name}. All rights reserved.
                </p>
            </div>
        </footer>
    );
}
