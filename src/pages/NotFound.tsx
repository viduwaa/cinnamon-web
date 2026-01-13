import { Link } from 'react-router-dom';
import { Home, Search, AlertTriangle } from 'lucide-react';
import { motion } from 'framer-motion';

const NotFound = () => {
    return (
        <div className="min-h-[70vh] flex flex-col items-center justify-center px-6 py-20 relative overflow-hidden">
            {/* Background Effects */}
            <div className="absolute inset-0 -z-10">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
                <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
            </div>

            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="text-center"
            >
                {/* Icon */}
                <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-amber-50 text-amber-500 mb-8 border-2 border-amber-100 shadow-inner">
                    <AlertTriangle size={48} />
                </div>

                {/* Big 404 */}
                <h1 className="text-[180px] md:text-[220px] font-black text-primary/5 leading-none select-none -mb-16 md:-mb-20">
                    404
                </h1>

                {/* Message */}
                <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4 tracking-tight">
                    Page Not Found
                </h2>
                <p className="text-lg text-primary/60 max-w-md mx-auto mb-10 leading-relaxed">
                    The page you're looking for doesn't exist in our blockchain network.
                    It might have been moved or the URL is incorrect.
                </p>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Link
                        to="/"
                        className="btn-primary px-8 py-4 text-lg flex items-center gap-2 shadow-xl"
                    >
                        <Home size={20} /> Go to Homepage
                    </Link>
                    <Link
                        to="/"
                        className="px-8 py-4 text-lg font-semibold text-primary border-2 border-black/10 rounded-full hover:bg-black/5 transition-colors flex items-center gap-2"
                    >
                        <Search size={20} /> Search a Batch
                    </Link>
                </div>
            </motion.div>
        </div>
    );
};

export default NotFound;
