import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Mail, Phone, MapPin, Globe } from 'lucide-react';

export const Footer = () => {
    return (
        <footer className="bg-slate-900 text-white py-16">
            <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-5 gap-12 mb-12">
                    {/* Brand */}
                    <div className="md:col-span-2">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                                <GraduationCap className="w-6 h-6 text-white" />
                            </div>
                            <span className="text-xl font-bold">ConnectCampus</span>
                        </div>
                        <p className="text-white/60 text-sm mb-6 max-w-sm">
                            Empowering students to make informed decisions about their higher education journey across Maharashtra.
                        </p>
                        <div className="flex gap-3">
                            {['Twitter', 'Instagram', 'LinkedIn'].map((social) => (
                                <a key={social} href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                                    <Globe className="w-5 h-5" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Links */}
                    <div>
                        <h4 className="font-bold mb-4">Explore</h4>
                        <ul className="space-y-3 text-sm text-white/60">
                            <li><Link to="/colleges" className="hover:text-white transition-colors">Browse Colleges</Link></li>
                            <li><Link to="/eligibility" className="hover:text-white transition-colors">Eligibility Checker</Link></li>
                            <li><Link to="/blogs" className="hover:text-white transition-colors">Blog & Resources</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold mb-4">Account</h4>
                        <ul className="space-y-3 text-sm text-white/60">
                            <li><Link to="/register" className="hover:text-white transition-colors">Create Account</Link></li>
                            <li><Link to="/login" className="hover:text-white transition-colors">Login</Link></li>
                            <li><Link to="/bookmarks" className="hover:text-white transition-colors">Saved Colleges</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold mb-4">Contact</h4>
                        <ul className="space-y-3 text-sm text-white/60">
                            <li className="flex items-center gap-2"><Mail className="w-4 h-4" /> support@connectcampus.in</li>
                            <li className="flex items-center gap-2"><Phone className="w-4 h-4" /> +91 98765 43210</li>
                            <li className="flex items-center gap-2"><MapPin className="w-4 h-4" /> Mumbai, India</li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-sm text-white/40">© 2024 ConnectCampus. All rights reserved.</p>
                    <div className="flex gap-6 text-sm text-white/40">
                        <a href="#" className="hover:text-white transition-colors">Privacy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms</a>
                        <a href="#" className="hover:text-white transition-colors">Cookies</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};
