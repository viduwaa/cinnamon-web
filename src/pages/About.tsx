import { Link } from 'react-router-dom';
import { ShieldCheck, Leaf, Globe, Users, Cpu, Lock, CheckCircle, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <div className="relative">
            {/* Hero Section */}
            <section className="relative pt-20 pb-32 px-6 overflow-hidden">
                <div className="absolute top-0 right-0 -z-10 w-full h-full">
                    <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-accent/10 rounded-full blur-3xl opacity-50" />
                    <div className="absolute bottom-[10%] left-[-5%] w-[400px] h-[400px] bg-primary/5 rounded-full blur-3xl opacity-50" />
                </div>

                <div className="max-w-5xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-accent/10 text-accent font-semibold text-sm mb-8 border border-accent/20">
                            <ShieldCheck size={16} />
                            Trustless Verification
                        </div>
                        <h1 className="text-5xl md:text-7xl font-black text-primary leading-[1.1] mb-8 tracking-tight">
                            About <span className="text-accent italic font-light">CinnamonChain</span>
                        </h1>
                        <p className="text-xl text-primary/70 mb-12 max-w-2xl mx-auto leading-relaxed">
                            The world's first blockchain-powered traceability system for Ceylon cinnamon,
                            ensuring transparency from farm to consumer.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Mission Section */}
            <section className="py-24 px-6 bg-white/50 backdrop-blur-sm border-y border-black/5">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-4xl font-bold text-primary mb-6">Our Mission</h2>
                            <div className="w-20 h-1 bg-accent rounded-full mb-8" />
                            <p className="text-lg text-primary/70 leading-relaxed mb-6">
                                CinnamonChain was founded with a singular vision: to bring complete transparency to the cinnamon supply chain through cutting-edge blockchain technology.
                            </p>
                            <p className="text-lg text-primary/70 leading-relaxed mb-6">
                                We believe that every consumer deserves to know the true origin of their products, and every farmer deserves recognition for their hard work. By creating an immutable, decentralized record of each batch's journey, we ensure authenticity, quality, and fair trade practices.
                            </p>
                            <div className="flex flex-wrap gap-4 mt-8">
                                <div className="flex items-center gap-2 px-4 py-2 bg-green-50 text-green-700 rounded-full border border-green-100">
                                    <CheckCircle size={16} />
                                    <span className="font-semibold text-sm">100% Transparent</span>
                                </div>
                                <div className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-full border border-blue-100">
                                    <CheckCircle size={16} />
                                    <span className="font-semibold text-sm">Immutable Records</span>
                                </div>
                                <div className="flex items-center gap-2 px-4 py-2 bg-purple-50 text-purple-700 rounded-full border border-purple-100">
                                    <CheckCircle size={16} />
                                    <span className="font-semibold text-sm">Fair Trade Verified</span>
                                </div>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-6">
                            <div className="glass p-8 rounded-3xl border border-black/5 text-center">
                                <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                                    <Users className="text-accent" size={32} />
                                </div>
                                <h3 className="text-3xl font-black text-primary mb-2">500+</h3>
                                <p className="text-primary/60 text-sm">Verified Farmers</p>
                            </div>
                            <div className="glass p-8 rounded-3xl border border-black/5 text-center mt-8">
                                <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                                    <Leaf className="text-accent" size={32} />
                                </div>
                                <h3 className="text-3xl font-black text-primary mb-2">10K+</h3>
                                <p className="text-primary/60 text-sm">Batches Tracked</p>
                            </div>
                            <div className="glass p-8 rounded-3xl border border-black/5 text-center -mt-4">
                                <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                                    <Globe className="text-accent" size={32} />
                                </div>
                                <h3 className="text-3xl font-black text-primary mb-2">25+</h3>
                                <p className="text-primary/60 text-sm">Export Countries</p>
                            </div>
                            <div className="glass p-8 rounded-3xl border border-black/5 text-center mt-4">
                                <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                                    <ShieldCheck className="text-accent" size={32} />
                                </div>
                                <h3 className="text-3xl font-black text-primary mb-2">100%</h3>
                                <p className="text-primary/60 text-sm">Verified Supply Chain</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Technology Section */}
            <section className="py-24 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-primary mb-4">How It Works</h2>
                        <div className="w-20 h-1 bg-accent mx-auto rounded-full mb-4" />
                        <p className="text-primary/60 max-w-2xl mx-auto">
                            Our blockchain technology creates an immutable record of every transaction in the supply chain
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <motion.div
                            whileHover={{ y: -8 }}
                            transition={{ type: "spring", stiffness: 300, damping: 20 }}
                            className="bg-white p-8 rounded-3xl shadow-sm border border-black/5 hover:shadow-xl transition-shadow duration-300"
                        >
                            <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 text-blue-600">
                                <Cpu size={28} />
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-primary">Distributed Ledger</h3>
                            <p className="text-primary/60 leading-relaxed">
                                Every transaction is recorded across multiple nodes, making it impossible to alter historical data without detection.
                            </p>
                        </motion.div>

                        <motion.div
                            whileHover={{ y: -8 }}
                            transition={{ type: "spring", stiffness: 300, damping: 20 }}
                            className="bg-white p-8 rounded-3xl shadow-sm border border-black/5 hover:shadow-xl transition-shadow duration-300"
                        >
                            <div className="w-14 h-14 bg-green-50 rounded-2xl flex items-center justify-center mb-6 text-green-600">
                                <Lock size={28} />
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-primary">Cryptographic Security</h3>
                            <p className="text-primary/60 leading-relaxed">
                                Each record is cryptographically signed by the responsible party, ensuring authenticity and accountability.
                            </p>
                        </motion.div>

                        <motion.div
                            whileHover={{ y: -8 }}
                            transition={{ type: "spring", stiffness: 300, damping: 20 }}
                            className="bg-white p-8 rounded-3xl shadow-sm border border-black/5 hover:shadow-xl transition-shadow duration-300"
                        >
                            <div className="w-14 h-14 bg-purple-50 rounded-2xl flex items-center justify-center mb-6 text-purple-600">
                                <ShieldCheck size={28} />
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-primary">Real-Time Verification</h3>
                            <p className="text-primary/60 leading-relaxed">
                                Instant verification of batch authenticity through our public verification portal accessible to anyone, anywhere.
                            </p>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="py-24 px-6 bg-primary text-surface relative overflow-hidden">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-surface/5 rounded-full pointer-events-none" />
                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold mb-4">Our Core Values</h2>
                        <div className="w-20 h-1 bg-accent mx-auto rounded-full" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { title: 'Transparency', desc: 'Open access to supply chain data for all stakeholders' },
                            { title: 'Sustainability', desc: 'Supporting eco-friendly farming and fair trade practices' },
                            { title: 'Innovation', desc: 'Leveraging cutting-edge technology for social good' },
                            { title: 'Integrity', desc: 'Uncompromising commitment to data accuracy and honesty' }
                        ].map((value, index) => (
                            <div key={index} className="text-center p-6">
                                <div className="w-12 h-12 bg-accent rounded-full mx-auto mb-4 flex items-center justify-center text-surface font-black text-xl">
                                    {index + 1}
                                </div>
                                <h3 className="text-xl font-bold mb-2">{value.title}</h3>
                                <p className="text-surface/70 text-sm leading-relaxed">{value.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 px-6">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-3xl md:text-5xl font-black text-primary mb-8 leading-tight">
                        Ready to Verify Your <br />
                        <span className="text-accent italic">Cinnamon's Journey?</span>
                    </h2>
                    <p className="text-lg text-primary/70 max-w-2xl mx-auto mb-12 leading-relaxed">
                        Enter your batch number to trace the complete journey from farm to your hands
                    </p>
                    <Link to="/" className="btn-primary px-10 py-4 text-lg inline-flex items-center gap-2 shadow-xl">
                        Start Verification <ArrowRight size={20} />
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default About;
