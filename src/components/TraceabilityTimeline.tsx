import { motion } from 'framer-motion';
import {
    Sprout,
    Leaf,
    Package,
    Truck,
    Box,
    Globe,
    ShieldCheck,
    ChevronDown,
    Clock,
    Hash,
    Database,
    Star,
    Droplets,
    ExternalLink
} from 'lucide-react';
import { useState } from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

const TIMELINE_ICONS: Record<string, any> = {
    'HARVEST': Leaf,
    'CULTIVATION': Sprout,
    'COLLECTION': Package,
    'TRANSPORT': Truck,
    'TRANSPORT_END': Truck,
    'PROCESS_START': Database,
    'DRYING_START': Droplets,
    'DRYING_END': Box,
    'GRADING': Star,
    'PACKING': Package,
    'DISTRIBUTION': Globe,
    'EXPORT_COLLECT': Package,
    'EXPORT': Globe
};

const STAGE_COLORS: Record<string, string> = {
    'HARVEST': 'bg-amber-100 text-amber-700 border-amber-200',
    'CULTIVATION': 'bg-emerald-100 text-emerald-700 border-emerald-200',
    'COLLECTION': 'bg-blue-100 text-blue-700 border-blue-200',
    'TRANSPORT': 'bg-purple-100 text-purple-700 border-purple-200',
    'TRANSPORT_END': 'bg-purple-100 text-purple-700 border-purple-200',
    'PROCESS': 'bg-pink-100 text-pink-700 border-pink-200',
    'DRYING': 'bg-sky-100 text-sky-700 border-sky-200',
    'GRADING': 'bg-indigo-100 text-indigo-700 border-indigo-200',
    'PACKING': 'bg-slate-100 text-slate-700 border-slate-200',
    'DISTRIBUTION': 'bg-cyan-100 text-cyan-700 border-cyan-200',
    'EXPORT': 'bg-rose-100 text-rose-700 border-rose-200'
};

const TimelineItem = ({ tx, isLast }: { tx: any, isLast: boolean }) => {
    const [isExpanded, setIsExpanded] = useState(false);
    const Icon = TIMELINE_ICONS[tx.transactionType] || ShieldCheck;
    const date = new Date(tx.timestamp).toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
    });
    const time = new Date(tx.timestamp).toLocaleTimeString('en-GB', {
        hour: '2-digit',
        minute: '2-digit'
    });

    return (
        <div className="relative pl-8 pb-12 group last:pb-0">
            {/* Line */}
            {!isLast && (
                <div className="absolute left-[15px] top-8 bottom-0 w-[2px] bg-gradient-to-b from-accent/30 to-transparent group-hover:from-accent transition-colors duration-500" />
            )}

            {/* Point */}
            <div className="absolute left-0 top-0 w-8 h-8 rounded-full bg-surface border-2 border-accent shadow-lg flex items-center justify-center z-10 group-hover:scale-110 transition-transform duration-300">
                <Icon size={16} className="text-accent" />
            </div>

            <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                whileHover={{ y: -4, boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)" }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="glass rounded-3xl p-6 border border-black/5 shadow-sm"
            >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded-full border tracking-wider uppercase", STAGE_COLORS[tx.transactionType.split('_')[0]] || 'bg-gray-100 text-gray-700 border-gray-200')}>
                                {tx.transactionType.replace(/_/g, ' ')}
                            </span>
                            <div className="flex items-center gap-1 text-[10px] text-primary/40 font-medium">
                                <Clock size={12} /> {date} • {time}
                            </div>
                        </div>
                        <h3 className="text-xl font-black text-primary tracking-tight">
                            {tx.transactionType === 'EXPORT' ? `Shipped to ${tx.transactionData?.exported_to}` :
                                tx.transactionType === 'HARVEST' ? 'Cinnamon Harvest Recorded' :
                                    tx.transactionType === 'COLLECTION' ? 'Collected by Agent' :
                                        tx.transactionType.replace(/_/g, ' ')}
                        </h3>
                    </div>

                    <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1.5 px-3 py-1.5 bg-green-50 text-green-700 rounded-full text-xs font-bold border border-green-100 shadow-sm">
                            <ShieldCheck size={14} /> Verified Block
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-primary/60 mb-6 bg-surface-dark/30 p-4 rounded-2xl">
                    {tx.transactionData && Object.entries(tx.transactionData).map(([key, value]: [string, any]) => {
                        if (['signature', 'photo', 'hashes'].includes(key.toLowerCase()) || typeof value === 'object') return null;
                        return (
                            <div key={key} className="flex flex-col">
                                <span className="text-[10px] uppercase tracking-widest font-bold opacity-50 mb-0.5">{key.replace(/_/g, ' ')}</span>
                                <span className="font-semibold text-primary">{String(value)}</span>
                            </div>
                        );
                    })}
                </div>

                {/* Blockchain Details Accordion */}
                <button
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-accent hover:text-primary transition-colors mt-2"
                >
                    {isExpanded ? 'Hide Technical Details' : 'View Blockchain Details'}
                    <ChevronDown size={14} className={cn("transition-transform", isExpanded && "rotate-180")} />
                </button>

                {isExpanded && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        className="mt-6 pt-6 border-t border-black/5 space-y-4 overflow-hidden"
                    >
                        <div className="flex flex-col gap-3">
                            <div className="flex flex-col bg-black/5 p-4 rounded-xl border border-black/5">
                                <div className="flex items-center gap-2 text-[10px] font-bold text-primary/40 uppercase mb-1.5">
                                    <Hash size={12} /> Transaction Hash
                                </div>
                                <code className="text-[11px] break-all text-primary font-mono bg-white/50 p-2 rounded-lg border border-black/5">
                                    {tx.transactionHash}
                                </code>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div className="bg-black/5 p-4 rounded-xl border border-black/5">
                                    <div className="flex items-center gap-2 text-[10px] font-bold text-primary/40 uppercase mb-1.5">
                                        <Database size={12} /> Block Number
                                    </div>
                                    <span className="text-sm font-mono font-bold text-primary">#{tx.blockNumber}</span>
                                </div>
                                <div className="bg-black/5 p-4 rounded-xl border border-black/5">
                                    <div className="flex items-center gap-2 text-[10px] font-bold text-primary/40 uppercase mb-1.5">
                                        <ShieldCheck size={12} /> Block Hash
                                    </div>
                                    <span className="text-[10px] font-mono truncate text-primary/60">{tx.blockHash}</span>
                                </div>
                            </div>

                            <div className="flex items-center justify-between p-4 bg-accent/5 rounded-xl border border-accent/10">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-lg bg-accent/20 flex items-center justify-center text-accent">
                                        <ShieldCheck size={18} />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-bold uppercase tracking-wider text-accent leading-none mb-1">Status</p>
                                        <p className="text-xs font-bold text-primary">Cryptographically Verified</p>
                                    </div>
                                </div>
                                <button className="text-accent hover:text-primary p-2 transition-colors">
                                    <ExternalLink size={16} />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </motion.div>
        </div>
    );
};

const TraceabilityTimeline = ({ history }: { history: any[] }) => {
    // Sorting history by timestamp descending (newest first)
    const sortedHistory = [...history].sort((a, b) =>
        new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );

    return (
        <div className="max-w-4xl mx-auto py-12 px-4">
            <div className="flex flex-col gap-0">
                {sortedHistory.map((tx, index) => (
                    <TimelineItem
                        key={tx.transactionHash}
                        tx={tx}
                        isLast={index === sortedHistory.length - 1}
                    />
                ))}
            </div>
        </div>
    );
};

export default TraceabilityTimeline;
