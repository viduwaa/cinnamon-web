import { useParams, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { verifyBatch } from '../services/api';
import {
    ShieldCheck,
    AlertCircle,
    Loader2,
    ChevronRight,
    CheckCircle2,
    Activity,
    Calendar,
    Layers,
    Search,
    Globe
} from 'lucide-react';
import { motion } from 'framer-motion';
import TraceabilityTimeline from '../components/TraceabilityTimeline';

const VerifyBatch = () => {
    const { batchNo } = useParams<{ batchNo: string }>();
    const [loading, setLoading] = useState(true);
    const [data, setData] = useState<any>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchData = async () => {
            if (!batchNo) return;
            setLoading(true);
            try {
                const result = await verifyBatch(batchNo);
                if (result.success) {
                    setData(result);
                } else {
                    setError(result.message || 'Batch not found');
                }
            } catch (err: any) {
                setError(err.response?.data?.message || 'Error connecting to blockchain network');
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [batchNo]);

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[70vh] gap-6">
                <div className="relative">
                    <Loader2 className="animate-spin text-accent" size={64} />
                    <div className="absolute inset-0 flex items-center justify-center">
                        <Layers className="text-primary/20" size={24} />
                    </div>
                </div>
                <div className="text-center">
                    <p className="text-xl font-bold text-primary mb-1 italic">Fetching Blockchain Records</p>
                    <p className="text-sm text-primary/40 font-medium tracking-widest uppercase">Validating Cryptographic Integrity...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="max-w-4xl mx-auto px-6 py-20 text-center">
                <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-red-50 text-red-500 mb-8 shadow-inner border border-red-100">
                    <AlertCircle size={48} />
                </div>
                <h1 className="text-4xl font-black text-primary mb-4">Verification Failed</h1>
                <p className="text-xl text-primary/60 mb-12 max-w-md mx-auto">{error}</p>
                <Link to="/" className="btn-primary inline-flex">
                    <Search size={20} /> Try Another Batch
                </Link>
            </div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="pb-32"
        >
            {/* Verification Header */}
            <div className="bg-primary pt-12 pb-24 px-6 relative overflow-hidden">
                {/* Background Texture/Pattern */}
                <div className="absolute top-0 right-0 w-1/3 h-full bg-accent/5 -skew-x-12 translate-x-1/2" />

                <div className="max-w-7xl mx-auto flex flex-col items-start lg:flex-row lg:items-center justify-between gap-8 relative z-10">
                    <div>
                        <nav className="flex items-center gap-2 text-surface/50 text-xs font-bold uppercase tracking-widest mb-6">
                            <Link to="/" className="hover:text-accent transition-colors">Home</Link>
                            <ChevronRight size={14} />
                            <span className="text-surface">Verification</span>
                        </nav>

                        <div className="flex flex-wrap items-center gap-4 mb-4">
                            <h1 className="text-4xl md:text-5xl font-black text-surface tracking-tight">
                                Batch <span className="text-accent">{data?.batchNo}</span>
                            </h1>
                            <div className="px-4 py-2 bg-green-500/20 text-green-400 rounded-full text-xs font-black uppercase tracking-widest border border-green-500/30 flex items-center gap-2">
                                <CheckCircle2 size={16} /> 100% Verified
                            </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-6 text-surface/70">
                            <div className="flex items-center gap-2">
                                <Layers className="text-accent" size={18} />
                                <span className="text-sm">Blocks: <span className="font-bold text-surface">{data?.totalTransactions}</span></span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Calendar className="text-accent" size={18} />
                                <span className="text-sm">First Record: <span className="font-bold text-surface">{new Date(data?.firstRecordedAt).toLocaleDateString()}</span></span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Activity className="text-accent" size={18} />
                                <span className="text-sm">Status: <span className="font-bold text-surface">Live Network</span></span>
                            </div>
                        </div>
                    </div>

                    <div className="glass-dark p-6 rounded-3xl border border-white/10 shadow-2xl min-w-[300px]">
                        <p className="text-[10px] font-black uppercase tracking-widest text-accent mb-4">Current Stage</p>
                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-14 h-14 bg-accent rounded-2xl flex items-center justify-center text-surface shadow-lg">
                                <Globe size={32} />
                            </div>
                            <div>
                                <p className="text-2xl font-black text-surface leading-none mb-1 uppercase tracking-tight">{data?.currentStage}</p>
                                <p className="text-surface/50 text-xs font-medium italic">Final Blockchain Checkpoint</p>
                            </div>
                        </div>
                        <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: '100%' }}
                                transition={{ duration: 1.5, ease: "easeOut" }}
                                className="h-full bg-accent"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Timeline Section */}
            <div className="max-w-7xl mx-auto px-6 -mt-12 relative z-20">
                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Summary Sidebar (Desktop) */}
                    <div className="hidden lg:block w-80 space-y-6">
                        <div className="glass rounded-[2rem] p-8 border border-black/5 shadow-xl">
                            <h3 className="text-lg font-black text-primary mb-6 flex items-center gap-3">
                                <ShieldCheck className="text-accent" size={24} />
                                Transparency Repo
                            </h3>
                            <div className="space-y-4">
                                <div className="p-4 bg-surface-dark/50 rounded-2xl border border-black/5">
                                    <p className="text-[10px] font-black text-primary/30 uppercase tracking-widest mb-1">Last Sync</p>
                                    <p className="text-xs font-bold text-primary">{new Date().toLocaleString()}</p>
                                </div>
                                <div className="p-4 bg-surface-dark/50 rounded-2xl border border-black/5">
                                    <p className="text-[10px] font-black text-primary/30 uppercase tracking-widest mb-1">Nodes Participating</p>
                                    <p className="text-xs font-bold text-primary">Global Distributed Network</p>
                                </div>
                                <div className="p-4 bg-surface-dark/50 rounded-2xl border border-black/5">
                                    <p className="text-[10px] font-black text-primary/30 uppercase tracking-widest mb-1">Integrity Score</p>
                                    <p className="text-xs font-bold text-primary">Cryptographically Ideal</p>
                                </div>
                            </div>
                        </div>

                        <div className="p-8 rounded-[2rem] bg-accent/5 border border-accent/10">
                            <p className="text-sm text-accent font-bold mb-4 italic">Consumer Note:</p>
                            <p className="text-xs text-primary/60 leading-relaxed italic">
                                "Every block shown in the timeline is cryptographically signed by the responsible party, ensuring absolute accountability at every stage of the supply chain."
                            </p>
                        </div>
                    </div>

                    {/* Timeline Feed */}
                    <div className="flex-1">
                        <div className="bg-white rounded-[2rem] p-4 sm:p-12 shadow-2xl border border-black/5 overflow-hidden">
                            <div className="flex items-center justify-between mb-12 border-b border-black/5 pb-8">
                                <h2 className="text-2xl font-black text-primary tracking-tight">Immutable History</h2>
                                <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-primary/40">
                                    <Activity size={12} className="text-green-500 animate-pulse" /> Live Tracking Enabled
                                </div>
                            </div>

                            <TraceabilityTimeline history={data?.history || []} />
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default VerifyBatch;
