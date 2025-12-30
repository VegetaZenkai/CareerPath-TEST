import React from 'react';
import { Image as ImageIcon, Layout, Package, Globe, Instagram, Calendar } from 'lucide-react';

const SketchCard = ({ title, description, dimensions, icon: Icon, index }) => (
    <div className="glass-card rounded-xl overflow-hidden hover:bg-black/20 transition-all duration-300 hover:scale-105" style={{ animationDelay: `${index * 100}ms` }}>
        <div className="h-48 bg-black bg-opacity-30 flex items-center justify-center border-b border-white border-opacity-5 relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-[#D7263D] to-transparent opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
            <div className="text-center z-10">
                <Icon className="w-10 h-10 text-white text-opacity-30 mx-auto mb-2 group-hover:scale-110 transition-transform duration-300" />
                <p className="text-white text-opacity-40 text-xs font-light">Sketch Preview</p>
            </div>
        </div>
        <div className="p-6">
            <div className="flex items-center gap-3 mb-2">
                <Icon className="w-4 h-4 text-[#D7263D]" />
                <h4 className="text-lg font-medium text-white">{title}</h4>
            </div>
            <p className="text-white text-opacity-70 font-light text-sm mb-3">{description}</p>
            <div className="flex items-center gap-2 text-white text-opacity-50 text-xs font-mono">
                <span>{dimensions}</span>
            </div>
        </div>
    </div>
);

export default function NemesisSketchesSection() {
    return (
        <section id="nemesis-sketches" className="fade-in">
            <div className="text-center mb-16">
                <h2 className="text-sm font-light text-white text-opacity-70 mb-3 uppercase tracking-widest">Section 3</h2>
                <p className="text-4xl md:text-5xl font-extralight text-white tracking-tight">Thumbnail Sketches</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <SketchCard 
                    title="Logo Lockups"
                    description="Heart mark inverted & stacked with wordmark; used as photo mask."
                    dimensions="3 Variants"
                    icon={Layout}
                    index={0}
                />
                <SketchCard 
                    title="Menu Board Signage"
                    description="Modular cards with serif headlines and small origin snippets."
                    dimensions="1200×600 px"
                    icon={Layout}
                    index={1}
                />
                <SketchCard 
                    title="Packaging Label"
                    description="Large heart mark, roast profile meter, and producer story QR code on back."
                    dimensions="450×300 px"
                    icon={Package}
                    index={2}
                />
                <SketchCard 
                    title="Website Hero"
                    description="GNW pavilion image, tagline, and clear CTAs. Heart mark as SVG stamp."
                    dimensions="1920x1080 px"
                    icon={Globe}
                    index={3}
                />
                <SketchCard 
                    title="Instagram Carousel"
                    description="4-slide template: product hero, tasting notes, origin portrait, CTA."
                    dimensions="1080x1350 px"
                    icon={Instagram}
                    index={4}
                />
                <SketchCard 
                    title="Event Booking Card"
                    description="Compact block with date, time, price, and booking CTA. Aerial GNW visual."
                    dimensions="600x400 px"
                    icon={Calendar}
                    index={5}
                />
            </div>
        </section>
    );
}
