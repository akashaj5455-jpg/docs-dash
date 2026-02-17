"use client";

import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { Sparkles, BarChart2, Zap, ArrowRight, ShieldCheck } from "lucide-react";

export default function LandingPage() {
    return (
        <div className="min-h-screen bg-dark-bg text-white relative overflow-hidden font-geist-sans">
            {/* Navbar */}
            <nav className="fixed top-0 left-0 right-0 z-50 glass-panel border-b border-white/5 px-6 py-4 flex items-center justify-between">
                <Logo />
                <div className="flex items-center gap-4">
                    <Link href="/login" className="text-gray-300 hover:text-white transition-colors font-medium text-sm">
                        Sign In
                    </Link>
                    <Link
                        href="/signup"
                        className="bg-white text-dark-bg px-4 py-2 rounded-full font-bold text-sm hover:bg-gray-200 transition-colors"
                    >
                        Get Started
                    </Link>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 px-6 flex flex-col items-center text-center">
                <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-brand-purple/20 rounded-full blur-3xl pointer-events-none opacity-50" />

                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-brand-cyan text-xs font-semibold uppercase tracking-wider mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
                    <Sparkles size={14} />
                    AI-Powered Learning
                </div>

                <h1 className="text-5xl md:text-7xl font-bold max-w-4xl mb-6 bg-clip-text text-transparent bg-gradient-to-r from-brand-purple via-white to-brand-cyan animate-in fade-in slide-in-from-bottom-6 duration-1000">
                    Master Your Studies with <br /> Intelligent Insights
                </h1>

                <p className="text-xl text-gray-400 max-w-2xl mb-10 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-150">
                    Transform YouTube videos into concise study notes instantly. Track your progress with advanced analytics and join a community of smarter learners.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
                    <Link
                        href="/signup"
                        className="px-8 py-4 rounded-full bg-gradient-to-r from-brand-purple to-brand-pink text-white font-bold text-lg shadow-lg shadow-brand-purple/25 hover:opacity-90 transition-all flex items-center gap-2"
                    >
                        Start Learning Free <ArrowRight size={20} />
                    </Link>
                    <Link
                        href="#features"
                        className="px-8 py-4 rounded-full bg-white/5 border border-white/10 text-white font-semibold text-lg hover:bg-white/10 transition-all"
                    >
                        Explore Features
                    </Link>
                </div>

                {/* Dashboard Preview Mockup */}
                <div className="mt-20 relative z-10 w-full max-w-5xl rounded-2xl overflow-hidden border border-white/10 shadow-2xl animate-in fade-in zoom-in duration-1000 delay-500">
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-transparent to-transparent z-10" />
                    <img
                        src="https://placehold.co/1200x800/1e293b/8B5CF6?text=Dashboard+Preview"
                        alt="Dashboard Preview"
                        className="w-full object-cover opacity-80"
                    />
                </div>
            </section>

            {/* Features Grid */}
            <section id="features" className="py-24 px-6 relative z-10">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
                    <FeatureCard
                        icon={<Zap size={32} className="text-brand-cyan" />}
                        title="Instant Summaries"
                        description="Paste any educational video link and get structured notes in seconds. Save hours of manual note-taking."
                    />
                    <FeatureCard
                        icon={<BarChart2 size={32} className="text-brand-purple" />}
                        title="Progress Analytics"
                        description="Visualize your learning journey with detailed charts and KPIs. Track study time and completed topics."
                    />
                    <FeatureCard
                        icon={<ShieldCheck size={32} className="text-brand-pink" />}
                        title="Secure Platform"
                        description="Your data is encrypted and safe. Admin-verified user access ensures a high-quality community."
                    />
                </div>
            </section>

            <footer className="border-t border-white/10 py-12 text-center text-gray-500 text-sm">
                <p>&copy; {new Date().getFullYear()} AI-Dash. All rights reserved.</p>
            </footer>
        </div>
    );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
    return (
        <div className="glass-card p-8 hover:bg-white/10 transition-colors group">
            <div className="mb-6 p-4 rounded-2xl bg-white/5 w-fit group-hover:scale-110 transition-transform">
                {icon}
            </div>
            <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
            <p className="text-gray-400 leading-relaxed">{description}</p>
        </div>
    );
}
