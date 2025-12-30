import React from 'react';
import { AlertTriangle, CheckCircle, FileText, QrCode, MapPin, ShoppingCart, Calendar } from 'lucide-react';

const ProblemSolutionCard = ({ number, problem, solution, problemIcon: ProblemIcon, solutionIcon: SolutionIcon, index }) => (
    <div className="glass-card rounded-2xl p-8 hover:bg-black/20 transition-colors mb-8" style={{ animationDelay: `${index * 100}ms` }}>
        <div className="flex items-start gap-6">
            <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-xl bg-[#D7263D] bg-opacity-20 border border-[#D7263D] border-opacity-30 flex items-center justify-center">
                    <span className="text-[#D7263D] font-bold text-xl">{number}</span>
                </div>
            </div>
            <div className="flex-1 space-y-6">
                <div>
                    <div className="flex items-center gap-3 mb-3">
                        <ProblemIcon className="w-5 h-5 text-red-400" />
                        <h4 className="text-xl font-medium text-white">Problem #{number}: {problem}</h4>
                    </div>
                    <p className="text-white text-opacity-80 font-light leading-relaxed pl-8">
                        {problem === "Inconsistent Tone" && "Website, social, and in-store voice feel disjointed, creating brand friction for new visitors."}
                        {problem === "Underleveraged Storytelling" && "Origin/producer stories are not integrated at key touchpoints like menus or packaging, missing a chance to add value."}
                        {problem === "Generic Environmental Signage" && "The iconic pavilion's interior signage and wayfinding lack a consistent, branded vocabulary."}
                        {problem === "Conversion & UX Gaps" && "Digital shop and event pages have friction points that hinder online purchases and bookings."}
                    </p>
                </div>
                <div className="border-t border-white/10 pt-6">
                    <div className="flex items-center gap-3 mb-3">
                        <SolutionIcon className="w-5 h-5 text-green-400" />
                        <h4 className="text-xl font-medium text-white">Solution: {solution}</h4>
                    </div>
                    <p className="text-white text-opacity-80 font-light leading-relaxed pl-8">
                        {solution === "Brand Guidelines & Grid" && "Create a compact brand playbook and social templates for a consistent tone and faster content creation."}
                        {solution === "Provenance Integration" && "Add origin modules (farm blurbs, QR codes) to packaging, menus, and web pages to link product to story."}
                        {solution === "Environmental Graphics System" && "Develop a kit (vinyl, menus, aprons) that echoes the pavilion's architecture and brand identity."}
                        {solution === "E-commerce & Events UX Overhaul" && "Redesign product/event pages with clearer info, single-click actions, and better booking flows."}
                    </p>
                </div>
            </div>
        </div>
    </div>
);

export default function NemesisProblemsSolutionsSection() {
    return (
        <section id="nemesis-problems-solutions" className="fade-in">
            <div className="text-center mb-16">
                <h2 className="text-sm font-light text-white text-opacity-70 mb-3 uppercase tracking-widest">Section 2</h2>
                <p className="text-4xl md:text-5xl font-extralight text-white tracking-tight">Problems & Strategic Solutions</p>
            </div>

            <div className="glass-card rounded-2xl p-8 mb-12 border-l-4 border-[#D7263D]">
                <div className="flex items-center gap-3 mb-4">
                    <AlertTriangle className="w-5 h-5 text-[#D7263D]" />
                    <h3 className="text-lg font-medium text-white uppercase tracking-widest">Theme</h3>
                </div>
                <p className="text-2xl md:text-3xl font-light text-white italic leading-relaxed">
                    "Anchor the story — unify the system."
                </p>
                <p className="text-white text-opacity-80 font-light mt-4 leading-relaxed">
                    Center every touchpoint on three pillars: <strong className="text-white">Hospitality</strong>, <strong className="text-white">Provenance</strong>, & <strong className="text-white">Design</strong>.
                </p>
            </div>

            <ProblemSolutionCard 
                number={1}
                problem="Inconsistent Tone"
                solution="Brand Guidelines & Grid"
                problemIcon={AlertTriangle}
                solutionIcon={FileText}
                index={0}
            />
            <ProblemSolutionCard 
                number={2}
                problem="Underleveraged Storytelling"
                solution="Provenance Integration"
                problemIcon={AlertTriangle}
                solutionIcon={QrCode}
                index={1}
            />
            <ProblemSolutionCard 
                number={3}
                problem="Generic Environmental Signage"
                solution="Environmental Graphics System"
                problemIcon={AlertTriangle}
                solutionIcon={MapPin}
                index={2}
            />
            <ProblemSolutionCard 
                number={4}
                problem="Conversion & UX Gaps"
                solution="E-commerce & Events UX Overhaul"
                problemIcon={AlertTriangle}
                solutionIcon={ShoppingCart}
                index={3}
            />
        </section>
    );
}
