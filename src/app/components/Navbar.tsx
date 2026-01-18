'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
    UtensilsCrossed,
    Menu,
    X,
    Home,
    ChefHat,
    Info,
    ShoppingBag,
    Phone,
    ShoppingCart
} from 'lucide-react';
import { useKindeBrowserClient, LoginLink, LogoutLink } from '@kinde-oss/kinde-auth-nextjs';

interface NavbarProps {
    cartItemCount?: number; // Optional prop for future cart item count
}

const Navbar = ({ cartItemCount = 0 }: NavbarProps) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const { isAuthenticated, user } = useKindeBrowserClient();

    // Handle scroll effect for navbar
    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 10) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close mobile menu when clicking a link
    const closeMenu = () => setIsMenuOpen(false);

    // Navigation links data
    const navLinks = [
        { name: 'Home', href: '/', icon: <Home size={18} /> },
        { name: 'Kitchen', href: '/kitchen', icon: <ChefHat size={18} /> },
        { name: 'About', href: '/about', icon: <Info size={18} /> },
        { name: 'Services', href: '/services', icon: <ShoppingBag size={18} /> },
        { name: 'Contact', href: '/contact', icon: <Phone size={18} /> },
    ];

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-lg py-3'
            : 'bg-white py-4'
            }`}>
            <div className="container mx-auto px-4 xl:px-8">
                <div className="flex items-center justify-between">

                    {/* Logo Section */}
                    <div className="flex items-center space-x-3">
                        <Link
                            href="/"
                            className="flex items-center space-x-3 group"
                            onClick={closeMenu}
                        >
                            <div className="flex items-center justify-center w-12 h-12 bg-orange-500 rounded-xl group-hover:bg-orange-600 transition-colors duration-300 shadow-md">
                                <UtensilsCrossed className="text-white w-7 h-7" />
                            </div>
                            <div className="hidden lg:flex flex-col">
                                <span className="text-2xl font-bold text-gray-900">PizzaPalace</span>
                                <span className="text-xs text-orange-500 font-medium">FAST DELIVERY</span>
                            </div>
                            <div className="lg:hidden flex flex-col">
                                <span className="text-xl font-bold text-gray-900">PizzaPalace</span>
                                <span className="text-[10px] text-orange-500 font-medium">FAST DELIVERY</span>
                            </div>
                        </Link>
                    </div>

                    {/* Desktop Navigation Links */}
                    <div className="hidden lg:flex items-center space-x-1">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="flex items-center space-x-2 px-4 py-2 rounded-lg text-gray-700 hover:text-orange-600 hover:bg-orange-50 transition-all duration-200 font-medium"
                            >
                                <span>{link.icon}</span>
                                <span>{link.name}</span>
                            </Link>
                        ))}
                    </div>

                    {/* Authentication, Cart & Mobile Menu Toggle */}
                    <div className="flex items-center space-x-4">
                        {/* Shopping Cart Icon - Desktop */}
                        <Link
                            href="/cart"
                            className="hidden lg:flex relative p-3 rounded-lg hover:bg-gray-100 transition-colors group"
                            aria-label="Shopping Cart"
                        >
                            <ShoppingCart className="w-6 h-6 text-gray-700 group-hover:text-orange-600 transition-colors" />

                            {/* Badge Placeholder - Empty for now, ready for future implementation */}
                            {cartItemCount > 0 && (
                                <div className="absolute -top-1 -right-1 w-5 h-5 bg-orange-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                                    {cartItemCount}
                                </div>
                            )}
                            {cartItemCount === 0 && (
                                <div className="absolute -top-1 -right-1 w-5 h-5 bg-transparent rounded-full border-2 border-white"></div>
                            )}
                        </Link>

                        {/* Desktop Auth Button */}
                        {isAuthenticated ? (
                            <div className="hidden lg:flex items-center space-x-4">
                                <span className="text-sm text-gray-600">
                                    Hi, {user?.given_name || 'User'}
                                </span>
                                <LogoutLink className="flex items-center space-x-2 px-6 py-3 bg-gray-900 text-white rounded-xl hover:bg-gray-800 transition-all duration-300 font-semibold shadow-md hover:shadow-lg">
                                    <span>Logout</span>
                                </LogoutLink>
                            </div>
                        ) : (
                            <LoginLink className="hidden lg:flex items-center space-x-2 px-6 py-3 bg-orange-500 text-white rounded-xl hover:bg-orange-600 transition-all duration-300 font-semibold shadow-md hover:shadow-lg">
                                <span>Login / Sign Up</span>
                            </LoginLink>
                        )}

                        {/* Mobile Shopping Cart Icon - Show on medium & small screens */}
                        <Link
                            href="/cart"
                            className="lg:hidden relative p-2 rounded-lg hover:bg-gray-100 transition-colors"
                            aria-label="Shopping Cart"
                        >
                            <ShoppingCart className="w-6 h-6 text-gray-700" />

                            {/* Badge Placeholder for mobile */}
                            {cartItemCount > 0 && (
                                <div className="absolute -top-1 -right-1 w-4 h-4 bg-orange-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                                    {cartItemCount}
                                </div>
                            )}
                            {cartItemCount === 0 && (
                                <div className="absolute -top-1 -right-1 w-4 h-4 bg-transparent rounded-full border-2 border-white"></div>
                            )}
                        </Link>

                        {/* Mobile Auth Button - Show on medium & small screens */}
                        <div className="lg:hidden">
                            {isAuthenticated ? (
                                <LogoutLink className="flex items-center space-x-2 px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors text-sm font-semibold">
                                    Logout
                                </LogoutLink>
                            ) : (
                                <LoginLink className="flex items-center space-x-2 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors text-sm font-semibold">
                                    Login
                                </LoginLink>
                            )}
                        </div>

                        {/* Mobile Menu Toggle - Show on medium & small screens */}
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="lg:hidden w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors"
                            aria-label="Toggle menu"
                        >
                            {isMenuOpen ? (
                                <X className="w-6 h-6 text-gray-700" />
                            ) : (
                                <Menu className="w-6 h-6 text-gray-700" />
                            )}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu - Show on medium & small screens */}
                {isMenuOpen && (
                    <div className="lg:hidden mt-4 pb-4 animate-fadeIn">
                        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
                            {/* Mobile Navigation Links */}
                            <div className="py-2">
                                {navLinks.map((link) => (
                                    <Link
                                        key={link.name}
                                        href={link.href}
                                        onClick={closeMenu}
                                        className="flex items-center space-x-3 px-6 py-4 hover:bg-orange-50 transition-colors border-b border-gray-100 last:border-b-0"
                                    >
                                        <div className="text-orange-500">{link.icon}</div>
                                        <span className="font-medium text-gray-700">{link.name}</span>
                                    </Link>
                                ))}
                            </div>

                            {/* Mobile Cart Link in Menu */}
                            <div className="px-6 py-4 border-b border-gray-100">
                                <Link
                                    href="/cart"
                                    onClick={closeMenu}
                                    className="flex items-center space-x-3 px-6 py-4 hover:bg-orange-50 transition-colors rounded-lg"
                                >
                                    <div className="text-orange-500 relative">
                                        <ShoppingCart className="w-5 h-5" />
                                        {cartItemCount > 0 && (
                                            <div className="absolute -top-1 -right-1 w-4 h-4 bg-orange-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                                                {cartItemCount}
                                            </div>
                                        )}
                                    </div>
                                    <span className="font-medium text-gray-700">
                                        Shopping Cart {cartItemCount > 0 && `(${cartItemCount})`}
                                    </span>
                                </Link>
                            </div>

                            {/* Mobile Auth User Info */}
                            <div className="px-6 py-4 bg-gray-50">
                                {isAuthenticated && (
                                    <div className="mb-4">
                                        <div className="flex items-center space-x-3">
                                            <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                                                <span className="text-orange-600 font-bold">
                                                    {(user?.given_name?.[0] || user?.email?.[0] || 'U').toUpperCase()}
                                                </span>
                                            </div>
                                            <div>
                                                <p className="font-semibold text-gray-900">
                                                    {user?.given_name || 'User'}
                                                </p>
                                                <p className="text-sm text-gray-500">
                                                    {user?.email}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;