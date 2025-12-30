import { BookOpen, Heart } from 'lucide-react';

export default function NemesisCreditsSection() {
    return (
        <section id="nemesis-credits" className="fade-in">
            <div className="text-center mb-16">
                <h2 className="text-sm font-light text-white text-opacity-70 mb-3 uppercase tracking-widest">Section 5</h2>
                <p className="text-4xl md:text-5xl font-extralight text-white tracking-tight">Credits & Resources</p>
            </div>

            <div className="glass-card rounded-2xl p-8 mb-8 text-center">
                <div className="inline-block glass-card rounded-full p-4 mb-6 border-2 border-[#D7263D]/50">
                    <Heart className="w-8 h-8 text-[#D7263D]" />
                </div>
                <h3 className="text-2xl font-light text-white mb-4">Thank You</h3>
                <div className="space-y-2 text-white text-opacity-80 font-light">
                    <p>Instructor: <strong className="text-white">Austin Ndlovu</strong></p>
                </div>
            </div>

            <div className="glass-card rounded-2xl p-8">
                <div className="flex items-center gap-3 mb-6">
                    <BookOpen className="w-5 h-5 text-white/70" />
                    <h3 className="text-lg font-medium text-white uppercase tracking-widest">Credits, Resources & Image Sources</h3>
                </div>
                <div className="space-y-4 text-white text-opacity-80 font-light">
                    <div>
                        <p className="font-medium text-white mb-1">Nemesis Coffee Official Site & Instagram</p>
                        <p className="text-sm text-white text-opacity-60">Brand research and visual references</p>
                    </div>
                    <div>
                        <p className="font-medium text-white mb-1">Scout Magazine</p>
                        <p className="text-sm text-white text-opacity-60">Editorial and content inspiration</p>
                    </div>
                    <div>
                        <p className="font-medium text-white mb-1">Perkins&Will Architecture</p>
                        <p className="text-sm text-white text-opacity-60">GNW Pavilion architectural documentation</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
