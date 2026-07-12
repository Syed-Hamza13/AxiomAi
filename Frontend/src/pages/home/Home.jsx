import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
// Github, Twitter aur Linkedin hata diye hain, unki jagah Globe aur Mail add kiye hain
import { Search, MessageSquare, Shield, Zap, ChevronRight, Globe, Mail } from "lucide-react";

function Home() {
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState("");

    // Dummy array, aage chalke ye backend / Node.js se fetch hoga
    const companiesList = [
        { id: "comp_001", name: "ABC Technologies Private Limited" },
        { id: "comp_002", name: "Global Innovators Inc." },
        { id: "comp_003", name: "Tech Mahindra Systems" },
        { id: "comp_004", name: "NextGen Software Solutions" }
    ];

    const filteredCompanies = companiesList.filter((company) =>
        company.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleChatRedirect = (companyId, companyName) => {
        navigate("/chat", { state: { companyId, companyName } });
    };

    return (
        <div className="w-full min-h-screen dark:bg-zinc-950 bg-zinc-50 dark:text-zinc-200 font-sans selection:bg-blue-500/30 flex flex-col">
            
            {/* Navbar */}
            <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/70 dark:bg-zinc-950/70 border-b border-zinc-200 dark:border-zinc-800">
                <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center text-white font-bold text-xl">
                            A
                        </div>
                        <h1 className="text-2xl font-bold tracking-tight">Axiom AI</h1>
                    </div>
                    <div className="space-x-4 text-sm font-medium">
                        <a href="/login" className="px-4 py-2 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Log in</a>
                        <a href="/signup" className="px-4 py-2 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 rounded-full hover:scale-105 transition-transform shadow-lg">
                            Get Started
                        </a>
                    </div>
                </div>
            </nav>

            {/* Main Content Area */}
            <div className="flex-grow">
                {/* Hero Section */}
                <div className="max-w-6xl mx-auto px-6 pt-20 pb-16 text-center">
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-zinc-900 to-zinc-500 dark:from-white dark:to-zinc-400">
                            Company Policies, <br /> Now Conversational.
                        </h1>
                        <p className="text-lg md:text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto mb-10">
                            Empower your employees with instant answers. Axiom AI turns complex HR guidelines, POSH rules, and leave policies into an easy-to-use smart chatbot.
                        </p>
                    </motion.div>

                    {/* Features Grid */}
                    <motion.div 
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-20"
                    >
                        {[
                            { icon: <Zap className="text-yellow-500" />, title: "Instant Answers", desc: "No more digging through 50-page PDFs." },
                            { icon: <Shield className="text-green-500" />, title: "Private & Secure", desc: "Your enterprise data stays within your silo." },
                            { icon: <MessageSquare className="text-blue-500" />, title: "Context Aware", desc: "Understands your specific company guidelines." }
                        ].map((feature, idx) => (
                            <div key={idx} className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm hover:shadow-md transition-shadow">
                                <div className="w-12 h-12 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center mb-4 mx-auto">
                                    {feature.icon}
                                </div>
                                <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                                <p className="text-sm text-zinc-500 dark:text-zinc-400">{feature.desc}</p>
                            </div>
                        ))}
                    </motion.div>
                </div>

                {/* Interactive Search & Connect Section */}
                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="max-w-3xl mx-auto px-6 pb-24"
                >
                    <div className="bg-white dark:bg-zinc-900 rounded-3xl p-8 border border-zinc-200 dark:border-zinc-800 shadow-xl shadow-blue-900/5">
                        <h2 className="text-2xl font-bold mb-2">Find Your Workspace</h2>
                        <p className="text-zinc-500 dark:text-zinc-400 mb-8 text-sm">
                            Search for your registered company to access your dedicated policy assistant.
                        </p>
                        
                        {/* Search Bar */}
                        <div className="relative mb-8">
                            <Search className="absolute left-4 top-3.5 text-zinc-400 w-5 h-5" />
                            <input
                                type="text"
                                placeholder="Search your company (e.g. Tech Mahindra)..."
                                className="w-full pl-12 pr-4 py-3 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-700 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>

                        {/* Company List */}
                        <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                            {filteredCompanies.length > 0 ? (
                                filteredCompanies.map((company) => (
                                    <motion.div 
                                        key={company.id} 
                                        whileHover={{ scale: 1.01 }}
                                        whileTap={{ scale: 0.99 }}
                                        className="group flex justify-between items-center p-4 rounded-xl dark:bg-zinc-950/50 bg-zinc-50 border border-zinc-200 dark:border-zinc-800 hover:border-blue-500/50 transition-colors cursor-pointer"
                                        onClick={() => handleChatRedirect(company.id, company.name)}
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 font-bold">
                                                {company.name.charAt(0)}
                                            </div>
                                            <span className="text-md font-medium">{company.name}</span>
                                        </div>
                                        <button className="flex items-center gap-1 text-sm font-medium text-zinc-500 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                            Connect <ChevronRight className="w-4 h-4" />
                                        </button>
                                    </motion.div>
                                ))
                            ) : (
                                <div className="text-center py-12">
                                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-zinc-100 dark:bg-zinc-800 mb-4">
                                        <Search className="w-6 h-6 text-zinc-400" />
                                    </div>
                                    <p className="text-zinc-500 dark:text-zinc-400 font-medium">No companies match your search.</p>
                                    <p className="text-sm text-zinc-400 mt-1">Try a different keyword or register your company.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Footer */}
            <footer className="border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 pt-16 pb-8">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                        {/* Brand Section */}
                        <div className="col-span-1 md:col-span-1">
                            <div className="flex items-center gap-2 mb-4">
                                <div className="w-6 h-6 rounded-md bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center text-white font-bold text-sm">
                                    A
                                </div>
                                <h2 className="text-xl font-bold tracking-tight">Axiom AI</h2>
                            </div>
                            <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-6">
                                Simplifying enterprise compliance and human resource policies through intelligent conversational AI.
                            </p>
                            <div className="flex gap-4 text-zinc-400">
                                {/* Generic icons used here */}
                                <a href="#" className="hover:text-blue-500 transition-colors"><Globe className="w-5 h-5" /></a>
                                <a href="#" className="hover:text-blue-500 transition-colors"><MessageSquare className="w-5 h-5" /></a>
                                <a href="#" className="hover:text-blue-500 transition-colors"><Mail className="w-5 h-5" /></a>
                            </div>
                        </div>

                        {/* Product Links */}
                        <div>
                            <h3 className="font-semibold mb-4 text-zinc-900 dark:text-zinc-100">Product</h3>
                            <ul className="space-y-3 text-sm text-zinc-500 dark:text-zinc-400">
                                <li><a href="#" className="hover:text-blue-500 transition-colors">Features</a></li>
                                <li><a href="#" className="hover:text-blue-500 transition-colors">Integrations</a></li>
                                <li><a href="#" className="hover:text-blue-500 transition-colors">Enterprise Pricing</a></li>
                                <li><a href="#" className="hover:text-blue-500 transition-colors">Changelog</a></li>
                            </ul>
                        </div>

                        {/* Resources Links */}
                        <div>
                            <h3 className="font-semibold mb-4 text-zinc-900 dark:text-zinc-100">Resources</h3>
                            <ul className="space-y-3 text-sm text-zinc-500 dark:text-zinc-400">
                                <li><a href="#" className="hover:text-blue-500 transition-colors">Documentation</a></li>
                                <li><a href="#" className="hover:text-blue-500 transition-colors">API Reference</a></li>
                                <li><a href="#" className="hover:text-blue-500 transition-colors">Blog</a></li>
                                <li><a href="#" className="hover:text-blue-500 transition-colors">Community</a></li>
                            </ul>
                        </div>

                        {/* Company Links */}
                        <div>
                            <h3 className="font-semibold mb-4 text-zinc-900 dark:text-zinc-100">Company</h3>
                            <ul className="space-y-3 text-sm text-zinc-500 dark:text-zinc-400">
                                <li><a href="#" className="hover:text-blue-500 transition-colors">About Us</a></li>
                                <li><a href="#" className="hover:text-blue-500 transition-colors">Contact Sales</a></li>
                                <li><a href="#" className="hover:text-blue-500 transition-colors">Privacy Policy</a></li>
                                <li><a href="#" className="hover:text-blue-500 transition-colors">Terms of Service</a></li>
                            </ul>
                        </div>
                    </div>

                    {/* Bottom Copyright */}
                    <div className="pt-8 border-t border-zinc-200 dark:border-zinc-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-zinc-500 dark:text-zinc-400">
                        <p>© {new Date().getFullYear()} Axiom AI. All rights reserved.</p>
                        <div className="flex gap-6">
                            <span className="flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-green-500"></span>
                                Systems Operational
                            </span>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}

export default Home;