import React from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, Github, Linkedin, Twitter } from "lucide-react";

const Footer: React.FC = () => {
    return (
        <footer className="bg-gray-900 text-gray-300 py-10 px-6 md:px-20 footer">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
                {/* Social Section */}
                <div>
                    <h2 className="text-2xl font-bold text-white mb-4">Connect with Us</h2>
                    <p className="text-sm text-gray-400 mb-4">
                        Follow Tickven for real-time market insights, updates, and announcements.
                    </p>
                    <div className="flex space-x-4">
                        <Link
                            href="https://x.com/mrraja018"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-400 hover:text-white transition-colors"
                        >
                            <Twitter className="w-5 h-5" />
                        </Link>

                        <Link
                            href="https://www.linkedin.com/in/riteshbafna25/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-400 hover:text-white transition-colors"
                        >
                            <Linkedin className="w-5 h-5" />
                        </Link>

                        <Link
                            href="https://github.com/ritesh025"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-400 hover:text-white transition-colors"
                        >
                            <Github className="w-5 h-5" />
                        </Link>
                    </div>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
                    <ul className="space-y-2 text-sm">
                        <li className="flex flex-col space-y-1">
                            <Link href="/" className="hover:text-white transition-colors">
                                Terms & Conditions
                            </Link>
                            <Link href="/" className="hover:text-white transition-colors">
                                Privacy Policy
                            </Link>
                            <Link href="/" className="hover:text-white transition-colors">
                                Contact
                            </Link>
                        </li>
                    </ul>
                </div>

                {/* Contact Info */}
                <div>
                    <h3 className="text-lg font-semibold text-white mb-4">Contact Us</h3>
                    <ul className="space-y-2 text-sm">
                        <li className="flex items-center gap-2">
                            <Mail className="w-4 h-4 text-gray-400" />
                            <a href="mailto:support@tickven.com" className="hover:text-white">
                                support@tickven.com
                            </a>
                        </li>
                        <li className="flex items-center gap-2">
                            <Phone className="w-4 h-4 text-gray-400" />
                            <span className="hover:text-white">+91 700XXXXXX1</span>
                        </li>
                        <li className="flex items-center gap-2">
                            <MapPin className="w-4 h-4 text-gray-400" />
                            <span>India</span>
                        </li>
                    </ul>
                </div>
            </div>

            {/* Divider */}
            <div className="border-t border-gray-700 mt-10 pt-6 pb-8 text-center text-sm text-gray-500">
                © {new Date().getFullYear()} Tickven | Ritesh Bafna. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;
