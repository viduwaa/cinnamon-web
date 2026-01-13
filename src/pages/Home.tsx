import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Search, ShieldCheck, TreeDeciduous, Package, Globe, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const FeatureCard = ({ icon: Icon, title, desc }: { icon: any, title: string, desc: string }) => (
    <motion.div
        whileHover={{ y: -8 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="bg-white p-8 rounded-3xl shadow-sm border border-black/5 hover:shadow-xl transition-shadow duration-300"
    >
        <div className="w-14 h-14 bg-surface-dark rounded-2xl flex items-center justify-center mb-6 text-accent">
            <Icon size={28} />
        </div>
        <h3 className="text-xl font-bold mb-3 text-primary">{title}</h3>
        <p className="text-primary/60 leading-relaxed">{desc}</p>
    </motion.div>
);

const Home = () => {
    const [batchNo, setBatchNo] = useState('');
    const navigate = useNavigate();

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (batchNo.trim()) {
            navigate(`/verify/${batchNo}`);
        }
    };

    return (
        <div className="relative overflow-hidden">
            {/* Hero Section */}
            <section className="relative pt-20 pb-32 px-6">
                {/* Background Decorative Elements */}
                <div className="absolute top-0 right-0 -z-10 w-full h-full overflow-hidden">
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
                            Secured by Real-time Blockchain
                        </div>
                        <h1 className="text-5xl md:text-7xl font-black text-primary leading-[1.1] mb-8 tracking-tight">
                            Trace Your Cinnamon<br />
                            <span className="text-accent italic font-light">From Soil to Soul.</span>
                        </h1>
                        <p className="text-xl text-primary/70 mb-12 max-w-2xl mx-auto leading-relaxed">
                            Enter the batch number provided on your package to verify its authenticity,
                            origin, and transparent journey through our blockchain network.
                        </p>
                    </motion.div>

                    <motion.form
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        onSubmit={handleSearch}
                        className="relative max-w-2xl mx-auto group"
                    >
                        <div className="relative flex items-center">
                            <div className="absolute left-6 text-primary/30 group-focus-within:text-accent transition-colors">
                                <Search size={24} />
                            </div>
                            <input
                                type="text"
                                value={batchNo}
                                onChange={(e) => setBatchNo(e.target.value)}
                                placeholder="Enter Batch Number (e.g., BATCH-1234)"
                                className="w-full h-20 pl-16 pr-44 rounded-full bg-white shadow-2xl border-2 border-black/5 focus:border-accent outline-none text-xl font-medium transition-all group-focus-within:shadow-accent/5 placeholder:text-primary/20"
                            />
                            <button
                                type="submit"
                                className="absolute right-3 top-3 bottom-3 px-8 bg-primary hover:bg-primary-light text-white rounded-full font-bold text-lg shadow-lg transition-all flex items-center gap-2"
                            >
                                Verify <ArrowRight size={20} />
                            </button>
                        </div>
                    </motion.form>
                </div>
            </section>

            {/* Features Section */}
            <section className="bg-white/50 backdrop-blur-sm py-24 px-6 border-y border-black/5">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Why Blockchain?</h2>
                        <div className="w-20 h-1 bg-accent mx-auto rounded-full" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <FeatureCard
                            icon={TreeDeciduous}
                            title="Verified Origin"
                            desc="Pinpoint the exact farm where your cinnamon was harvested. We track GPS coordinates and harvest methods."
                        />
                        <FeatureCard
                            icon={Package}
                            title="Immutable Journey"
                            desc="Every step from processing to export is recorded as a block. No data can be altered or falsely claimed."
                        />
                        <FeatureCard
                            icon={Globe}
                            title="Ethical Quality"
                            desc="Verify that the farmers were paid fairly and that all processing standards were met with transparency."
                        />
                    </div>
                </div>
            </section>

            {/* Trust Section */}
            <section className="py-24 px-6 relative overflow-hidden">
                <div className="max-w-7xl mx-auto rounded-[3rem] bg-primary p-12 md:p-24 text-center relative overflow-hidden shadow-2xl">
                    {/* Animated Background Rings */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-surface/5 rounded-full animate-ping pointer-events-none" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-surface/10 rounded-full pointer-events-none" />

                    <div className="relative z-10">
                        <h2 className="text-3xl md:text-5xl font-black text-surface mb-8 leading-tight">
                            Building Trust Through <br />
                            <span className="text-accent italic">Digital Integrity.</span>
                        </h2>
                        <p className="text-surface/70 text-lg max-w-2xl mx-auto mb-12 leading-relaxed">
                            Our blockchain network connects farmers, collectors, processors, and exporters into ONE immutable reality. 100% Transparency. 0% Doubt.
                        </p>
                        <div className="flex flex-wrap justify-center gap-4">
                            <button className="btn-primary px-10">Get Started</button>
                            <button className="px-10 py-3 rounded-full border border-surface/20 text-surface hover:bg-surface/5 transition-all">Support Center</button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
