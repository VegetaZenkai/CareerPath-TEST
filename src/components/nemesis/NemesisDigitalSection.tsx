import { Globe, Palette, Type, Calendar, Code, DollarSign } from 'lucide-react';

const ColorSwatch = ({ name, hex, className }: { name: string; hex: string; className: string }) => (
    <div className="flex items-center gap-4">
        <div className={`w-16 h-16 rounded-full ${className} border-2 border-white border-opacity-20 flex-shrink-0`}></div>
        <div>
            <p className="text-white font-medium">{name}</p>
            <p className="text-white text-opacity-60 font-mono text-sm">{hex}</p>
        </div>
    </div>
);

export default function NemesisDigitalSection() {
    return (
        <section id="nemesis-digital" className="fade-in">
            <div className="text-center mb-16">
                <h2 className="text-sm font-light text-white text-opacity-70 mb-3 uppercase tracking-widest">Section 4</h2>
                <p className="text-4xl md:text-5xl font-extralight text-white tracking-tight">Digital Potential Solution</p>
            </div>

            {/* Browser Window with Homepage & Product Page - Combined */}
            <div className="glass-card rounded-2xl overflow-hidden mb-12 relative">
                {/* Browser Bar - Top of Card */}
                <div className="px-4 py-3 flex items-center justify-between border-b border-white border-opacity-10">
                    {/* Window Controls */}
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    </div>
                    {/* Address Bar */}
                    <div className="flex-1 flex justify-center">
                        <span className="text-white text-opacity-80 font-mono text-sm">localhost:3000</span>
                    </div>
                    {/* Spacer for symmetry */}
                    <div className="w-16"></div>
                </div>
                {/* Background Image Effect */}
                <div className="absolute inset-0 opacity-20">
                    <div className="w-full h-full bg-gradient-to-br from-gray-800 via-gray-700 to-gray-900">
                        <div className="absolute inset-0" style={{
                            backgroundImage: `radial-gradient(circle at 30% 50%, rgba(255,255,255,0.1) 0%, transparent 50%),
                                            radial-gradient(circle at 70% 80%, rgba(255,255,255,0.05) 0%, transparent 50%)`,
                            backgroundSize: '200% 200%',
                            animation: 'pulse 8s ease-in-out infinite'
                        }}></div>
                    </div>
                </div>
                
                <div className="relative z-10 p-8 md:p-12">
                    <div className="flex items-center gap-3 mb-8">
                        <Globe className="w-5 h-5 text-white/70" />
                        <h3 className="text-lg font-medium text-white uppercase tracking-widest">Homepage & Product Page</h3>
                    </div>
                    
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                        {/* Left: Homepage Hero Copy */}
                        <div className="space-y-6">
                            <div>
                                <h4 className="text-sm font-light text-white text-opacity-70 mb-3 uppercase tracking-widest">Homepage Hero Copy</h4>
                                <p className="text-3xl md:text-4xl font-light text-white italic leading-tight mb-3">
                                    "Coffee that's from a place — roasted with purpose."
                                </p>
                                <p className="text-white text-opacity-80 font-light text-lg">
                                    Nemesis curates roasters and producers. Taste the origin.
                                </p>
                            </div>
                            
                            <div className="flex flex-col sm:flex-row gap-4">
                                <button className="px-6 py-3 bg-white text-black font-medium rounded-lg hover:bg-gray-100 transition-colors">
                                    Shop Coffee
                                </button>
                                <button className="px-6 py-3 bg-black bg-opacity-40 backdrop-blur-sm border border-white border-opacity-20 text-white font-medium rounded-lg hover:bg-opacity-60 transition-colors">
                                    Reserve Events
                                </button>
                            </div>
                        </div>

                        {/* Right: Product Page Elements */}
                        <div className="space-y-4">
                            <h4 className="text-sm font-light text-white text-opacity-70 mb-4 uppercase tracking-widest">Product Page Elements</h4>
                            <ul className="space-y-3 text-white text-opacity-90 font-light">
                                <li className="flex items-start gap-2">
                                    <span className="text-[#D7263D] mt-1">•</span>
                                    <span>Hero image, Tasting ribbon (acidity/roast icons), Short origin line with link.</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-[#D7263D] mt-1">•</span>
                                    <span>Subscription toggle: weekly / bi-weekly.</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-[#D7263D] mt-1">•</span>
                                    <span>Microcopy: "Each purchase supports the producer. Learn why."</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            {/* Visual System & Typography - Side by Side */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
                {/* Visual System & Palette */}
                <div className="glass-card rounded-2xl p-8">
                    <div className="flex items-center gap-3 mb-8">
                        <Palette className="w-5 h-5 text-white/70" />
                        <h3 className="text-lg font-medium text-white uppercase tracking-widest">Visual System & Palette</h3>
                    </div>
                    <div className="space-y-5">
                        <ColorSwatch name="Nemesis Red" hex="#D7263D" className="bg-[#D7263D]" />
                        <ColorSwatch name="Off-White" hex="#F7F7F7" className="bg-[#F7F7F7]" />
                        <ColorSwatch name="Charcoal" hex="#1D1D1F" className="bg-[#1D1D1F]" />
                        <ColorSwatch name="Soft Sand" hex="#E6D8C3" className="bg-[#E6D8C3]" />
                    </div>
                </div>

                {/* Typographic System */}
                <div className="glass-card rounded-2xl p-8">
                    <div className="flex items-center gap-3 mb-8">
                        <Type className="w-5 h-5 text-white/70" />
                        <h3 className="text-lg font-medium text-white uppercase tracking-widest">Typographic System</h3>
                    </div>
                    <div className="space-y-6">
                        <div>
                            <h4 className="text-white font-medium mb-2">Display</h4>
                            <p className="text-white text-opacity-80 font-light text-sm mb-1">Neue Haas Grotesk</p>
                            <p className="text-white text-opacity-60 font-mono text-xs">48–72 px</p>
                        </div>
                        <div>
                            <h4 className="text-white font-medium mb-2">UI & Body</h4>
                            <p className="text-white text-opacity-80 font-light text-sm mb-1">Rajdhani</p>
                            <p className="text-white text-opacity-60 font-mono text-xs">16–18 px / 1.45 line height</p>
                        </div>
                        <div>
                            <h4 className="text-white font-medium mb-2">Accent</h4>
                            <p className="text-white text-opacity-80 font-light text-sm mb-1">Tiempos Text</p>
                            <p className="text-white text-opacity-60 text-xs">For editorial headlines</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Implementation Roadmap */}
            <div className="glass-card rounded-2xl p-8 mb-12">
                <div className="flex items-center gap-3 mb-6">
                    <Calendar className="w-5 h-5 text-white/70" />
                    <h3 className="text-lg font-medium text-white uppercase tracking-widest">Implementation Roadmap</h3>
                </div>
                <div className="space-y-4">
                    <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-full bg-[#D7263D] bg-opacity-20 border-2 border-[#D7263D] border-opacity-30 flex items-center justify-center flex-shrink-0">
                            <span className="text-[#D7263D] font-bold text-sm">1</span>
                        </div>
                        <div className="flex-1">
                            <h4 className="text-white font-medium mb-1">Week 1–2: Brand Guidelines & Social Templates</h4>
                            <p className="text-white text-opacity-70 font-light text-sm">Establish the core visual and tonal rules.</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-full bg-[#D7263D] bg-opacity-20 border-2 border-[#D7263D] border-opacity-30 flex items-center justify-center flex-shrink-0">
                            <span className="text-[#D7263D] font-bold text-sm">2</span>
                        </div>
                        <div className="flex-1">
                            <h4 className="text-white font-medium mb-1">Week 3: Packaging Label Proof (1 SKU)</h4>
                            <p className="text-white text-opacity-70 font-light text-sm">Integrate QR code and producer story.</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-full bg-[#D7263D] bg-opacity-20 border-2 border-[#D7263D] border-opacity-30 flex items-center justify-center flex-shrink-0">
                            <span className="text-[#D7263D] font-bold text-sm">3</span>
                        </div>
                        <div className="flex-1">
                            <h4 className="text-white font-medium mb-1">Week 4–5: Web Prototypes & Usability Testing</h4>
                            <p className="text-white text-opacity-70 font-light text-sm">Build and test new page designs in Figma.</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-full bg-[#D7263D] bg-opacity-20 border-2 border-[#D7263D] border-opacity-30 flex items-center justify-center flex-shrink-0">
                            <span className="text-[#D7263D] font-bold text-sm">4</span>
                        </div>
                        <div className="flex-1">
                            <h4 className="text-white font-medium mb-1">Week 6: Environmental Graphics Proofs</h4>
                            <p className="text-white text-opacity-70 font-light text-sm">Finalize designs for GNW & Gastown locations.</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-full bg-[#D7263D] bg-opacity-20 border-2 border-[#D7263D] border-opacity-30 flex items-center justify-center flex-shrink-0">
                            <span className="text-[#D7263D] font-bold text-sm">5</span>
                        </div>
                        <div className="flex-1">
                            <h4 className="text-white font-medium mb-1">Week 7: Front‑end Dev & Shop Adjustments</h4>
                            <p className="text-white text-opacity-70 font-light text-sm">Implement subscription toggles and UX improvements.</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-full bg-[#D7263D] bg-opacity-20 border-2 border-[#D7263D] border-opacity-30 flex items-center justify-center flex-shrink-0">
                            <span className="text-[#D7263D] font-bold text-sm">6</span>
                        </div>
                        <div className="flex-1">
                            <h4 className="text-white font-medium mb-1">Week 8: Soft Launch & Staff Training</h4>
                            <p className="text-white text-opacity-70 font-light text-sm">Roll out changes internally and launch social campaign.</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Tools & Budget */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="glass-card rounded-xl p-6">
                    <div className="flex items-center gap-3 mb-4">
                        <Code className="w-5 h-5 text-white/70" />
                        <h4 className="text-base font-medium text-white uppercase tracking-widest">Tools</h4>
                    </div>
                    <div className="space-y-2 text-white text-opacity-80 font-light">
                        <p>• Figma</p>
                        <p>• Illustrator/InDesign</p>
                    </div>
                </div>
                <div className="glass-card rounded-xl p-6">
                    <div className="flex items-center gap-3 mb-4">
                        <DollarSign className="w-5 h-5 text-white/70" />
                        <h4 className="text-base font-medium text-white uppercase tracking-widest">Budget</h4>
                    </div>
                    <p className="text-2xl font-light text-white">$6–12k CAD</p>
                </div>
            </div>
        </section>
    );
}
