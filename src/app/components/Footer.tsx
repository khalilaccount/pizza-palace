
'use client';

import Link from 'next/link';
import {
    UtensilsCrossed,
    Facebook,
    Instagram,
    Twitter,
    Youtube,
    Phone,
    Mail,
    MapPin
} from 'lucide-react';

const Footer = () => {
    const footerLinks = {
        'Quick Links': [
            { name: 'Home', href: '/' },
            { name: 'Menu', href: '/menu' },
            { name: 'About Us', href: '/about' },
            { name: 'Services', href: '/services' },
            { name: 'Contact', href: '/contact' },
        ],
        'Our Menu': [
            { name: 'Vegetarian Pizzas', href: '/menu#vegetarian' },
            { name: 'Meat Lovers', href: '/menu#meat' },
            { name: 'Specialty Pizzas', href: '/menu#specialty' },
            { name: 'Appetizers', href: '/menu#appetizers' },
            { name: 'Desserts', href: '/menu#desserts' },
        ],
        'Support': [
            { name: 'FAQ', href: '/faq' },
            { name: 'Privacy Policy', href: '/privacy' },
            { name: 'Terms of Service', href: '/terms' },
            { name: 'Contact Support', href: '/support' },
            { name: 'Delivery Areas', href: '/delivery' },
        ],
    };

    const socialLinks = [
        { icon: <Facebook className="w-5 h-5" />, href: '#', label: 'Facebook' },
        { icon: <Instagram className="w-5 h-5" />, href: '#', label: 'Instagram' },
        { icon: <Twitter className="w-5 h-5" />, href: '#', label: 'Twitter' },
        { icon: <Youtube className="w-5 h-5" />, href: '#', label: 'YouTube' },
    ];

    return (
        <footer className="bg-[#1B1212] text-white pt-16 pb-8">
            <div className="container mx-auto px-4 xl:px-8">
                {/* Main Footer Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
                    {/* Logo & Description */}
                    <div className="lg:col-span-2">
                        <div className="flex items-center space-x-3 mb-6">
                            <div className="flex items-center justify-center w-14 h-14 bg-orange-500 rounded-xl">
                                <UtensilsCrossed className="text-white w-8 h-8" />
                            </div>
                            <div>
                                <h2 className="text-3xl font-bold text-white">PizzaPalace</h2>
                                <p className="text-orange-500 font-medium text-sm">FAST DELIVERY</p>
                            </div>
                        </div>
                        <p className="text-gray-400 mb-6 max-w-md">
                            Bringing you the finest pizzas made with love and tradition since 1995.
                            Fast delivery, fresh ingredients, and unforgettable taste.
                        </p>

                        {/* Contact Info */}
                        <div className="space-y-4">
                            <div className="flex items-center space-x-3">
                                <Phone className="w-5 h-5 text-orange-500" />
                                <span className="text-gray-300">+1 (555) 123-4567</span>
                            </div>
                            <div className="flex items-center space-x-3">
                                <Mail className="w-5 h-5 text-orange-500" />
                                <span className="text-gray-300">hello@pizzapalace.com</span>
                            </div>
                            <div className="flex items-center space-x-3">
                                <MapPin className="w-5 h-5 text-orange-500" />
                                <span className="text-gray-300">123 Pizza Street, NY 10001</span>
                            </div>
                        </div>
                    </div>

                    {/* Footer Links */}
                    {Object.entries(footerLinks).map(([category, links]) => (
                        <div key={category}>
                            <h3 className="text-xl font-bold text-white mb-6">{category}</h3>
                            <ul className="space-y-3">
                                {links.map((link) => (
                                    <li key={link.name}>
                                        <Link
                                            href={link.href}
                                            className="text-gray-400 hover:text-orange-500 transition-colors cursor-pointer flex items-center group"
                                        >
                                            <span className="w-0 group-hover:w-2 h-0.5 bg-orange-500 mr-0 group-hover:mr-2 transition-all duration-200"></span>
                                            {link.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Divider */}
                <div className="border-t border-gray-800 my-8"></div>

                {/* Bottom Footer */}
                <div className="flex flex-col md:flex-row justify-between items-center">
                    {/* Social Links */}
                    <div className="flex space-x-4 mb-6 md:mb-0">
                        {socialLinks.map((social) => (
                            <a
                                key={social.label}
                                href={social.href}
                                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-orange-500 transition-colors cursor-pointer"
                                aria-label={social.label}
                            >
                                {social.icon}
                            </a>
                        ))}
                    </div>

                    {/* Newsletter Signup */}
                    <div className="flex items-center space-x-4">
                        <span className="text-gray-400">Get the latest updates:</span>
                        <div className="relative">
                            <input
                                type="email"
                                placeholder="Your email"
                                className="px-4 py-2 bg-gray-800 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 pr-12"
                            />
                            <button className="absolute right-2 top-1/2 transform -translate-y-1/2 px-3 py-1 bg-orange-500 text-white rounded text-sm hover:bg-orange-600 transition-colors">
                                Sign Up
                            </button>
                        </div>
                    </div>
                </div>

                {/* Copyright */}
                <div className="mt-8 pt-8 border-t border-gray-800 text-center">
                    <p className="text-gray-500">
                        © {new Date().getFullYear()} PizzaPalace. All rights reserved.
                    </p>
                    <p className="text-gray-600 text-sm mt-2">
                        Made with ❤️ for pizza lovers everywhere
                    </p>
                </div>

                {/* Delivery Info */}
                <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                    <div className="p-4 bg-gray-900/50 rounded-lg">
                        <div className="text-orange-500 font-bold mb-1">30min</div>
                        <div className="text-gray-400 text-sm">Delivery Guarantee</div>
                    </div>
                    <div className="p-4 bg-gray-900/50 rounded-lg">
                        <div className="text-orange-500 font-bold mb-1">24/7</div>
                        <div className="text-gray-400 text-sm">Online Ordering</div>
                    </div>
                    <div className="p-4 bg-gray-900/50 rounded-lg">
                        <div className="text-orange-500 font-bold mb-1">100%</div>
                        <div className="text-gray-400 text-sm">Fresh Ingredients</div>
                    </div>
                    <div className="p-4 bg-gray-900/50 rounded-lg">
                        <div className="text-orange-500 font-bold mb-1">4.9★</div>
                        <div className="text-gray-400 text-sm">Customer Rating</div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;