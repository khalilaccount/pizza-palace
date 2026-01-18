'use client';

import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, Check } from 'lucide-react';
import SectionSeparator from '../SectionSeparator';

const ContactSection = () => {
    const [email, setEmail] = useState('');
    const [isSubscribed, setIsSubscribed] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubscribe = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email || !email.includes('@')) return;

        setIsSubmitting(true);

        // Simulate API call
        setTimeout(() => {
            setIsSubscribed(true);
            setIsSubmitting(false);
            setEmail('');

            // Reset success message after 3 seconds
            setTimeout(() => {
                setIsSubscribed(false);
            }, 3000);
        }, 1000);
    };

    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-4 xl:px-8">
                <SectionSeparator
                    title="Get In Touch"
                    subtitle="Contact Us"
                    description="Have questions or feedback? We'd love to hear from you. Reach out to us through any of these channels."
                    center={true}
                />

                {/* Two Column Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-16">
                    {/* Left Column - Contact Info & Newsletter (70%) */}
                    <div className="lg:col-span-8">
                        {/* Contact Info Cards */}
                        <div className="grid md:grid-cols-2 gap-6 mb-12">
                            <div className="bg-gray-50 rounded-2xl p-6 hover:shadow-lg transition-shadow duration-300 cursor-pointer">
                                <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mb-4">
                                    <MapPin className="w-6 h-6 text-orange-500" />
                                </div>
                                <h4 className="text-xl font-bold text-gray-900 mb-2">Our Location</h4>
                                <p className="text-gray-600">
                                    123 Pizza Street<br />
                                    Food District<br />
                                    New York, NY 10001
                                </p>
                            </div>

                            <div className="bg-gray-50 rounded-2xl p-6 hover:shadow-lg transition-shadow duration-300 cursor-pointer">
                                <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mb-4">
                                    <Phone className="w-6 h-6 text-orange-500" />
                                </div>
                                <h4 className="text-xl font-bold text-gray-900 mb-2">Call Us</h4>
                                <p className="text-gray-600">
                                    +1 (555) 123-4567<br />
                                    Mon-Sun: 10 AM - 11 PM
                                </p>
                            </div>

                            <div className="bg-gray-50 rounded-2xl p-6 hover:shadow-lg transition-shadow duration-300 cursor-pointer">
                                <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mb-4">
                                    <Mail className="w-6 h-6 text-orange-500" />
                                </div>
                                <h4 className="text-xl font-bold text-gray-900 mb-2">Email Us</h4>
                                <p className="text-gray-600">
                                    hello@pizzapalace.com<br />
                                    support@pizzapalace.com
                                </p>
                            </div>

                            <div className="bg-gray-50 rounded-2xl p-6 hover:shadow-lg transition-shadow duration-300 cursor-pointer">
                                <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mb-4">
                                    <Clock className="w-6 h-6 text-orange-500" />
                                </div>
                                <h4 className="text-xl font-bold text-gray-900 mb-2">Opening Hours</h4>
                                <p className="text-gray-600">
                                    Monday - Sunday<br />
                                    10:00 AM - 11:00 PM
                                </p>
                            </div>
                        </div>

                        {/* Newsletter Section */}
                        <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl p-8 shadow-xl">
                            <div className="flex items-center mb-6">
                                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mr-4">
                                    <Send className="w-6 h-6 text-white" />
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold text-white">Stay Updated</h3>
                                    <p className="text-white/90">Subscribe to our newsletter for exclusive offers</p>
                                </div>
                            </div>

                            {isSubscribed ? (
                                <div className="bg-white rounded-xl p-6 text-center">
                                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <Check className="w-8 h-8 text-green-600" />
                                    </div>
                                    <h4 className="text-xl font-bold text-gray-900 mb-2">Successfully Subscribed!</h4>
                                    <p className="text-gray-600">Thank you for joining our newsletter. Check your email for a welcome offer!</p>
                                </div>
                            ) : (
                                <form onSubmit={handleSubscribe} className="space-y-4">
                                    <div className="flex flex-col sm:flex-row gap-4">
                                        <input
                                            type="email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            placeholder="Enter your email address"
                                            className="flex-grow px-6 py-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50"
                                            required
                                        />
                                        <button
                                            type="submit"
                                            disabled={isSubmitting}
                                            className="px-8 py-4 bg-white text-orange-600 rounded-xl font-bold hover:bg-gray-100 transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
                                        >
                                            {isSubmitting ? 'Subscribing...' : 'Subscribe'}
                                        </button>
                                    </div>
                                    <p className="text-white/70 text-sm">
                                        By subscribing, you agree to our Privacy Policy and consent to receive updates.
                                    </p>
                                </form>
                            )}

                            {/* Newsletter Benefits */}
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-8">
                                <div className="text-center">
                                    <div className="text-white text-2xl font-bold mb-1">20% OFF</div>
                                    <div className="text-white/80 text-sm">First Order</div>
                                </div>
                                <div className="text-center">
                                    <div className="text-white text-2xl font-bold mb-1">Free</div>
                                    <div className="text-white/80 text-sm">Birthday Pizza</div>
                                </div>
                                <div className="text-center">
                                    <div className="text-white text-2xl font-bold mb-1">Early</div>
                                    <div className="text-white/80 text-sm">Special Offers</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Map (30%) */}
                    <div className="lg:col-span-4">
                        <div className="sticky top-24">
                            {/* Map Container */}
                            <div className="rounded-2xl overflow-hidden shadow-2xl mb-8">
                                <div className="h-[400px] bg-gradient-to-br from-gray-900 to-gray-800 relative">
                                    {/* Map Placeholder - In production, replace with Google Maps or Mapbox */}
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="text-center text-white p-8">
                                            <div className="text-6xl mb-4">🗺️</div>
                                            <h3 className="text-2xl font-bold mb-2">Our Location</h3>
                                            <p className="text-white/80">123 Pizza Street, NY 10001</p>
                                            <button className="mt-4 px-6 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors">
                                                Open in Maps
                                            </button>
                                        </div>
                                    </div>

                                    {/* Map Marker */}
                                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                                        <div className="relative">
                                            <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center animate-pulse">
                                                <MapPin className="w-6 h-6 text-white" />
                                            </div>
                                            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-orange-500 rotate-45"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Quick Contact Form */}
                            <div className="bg-gray-50 rounded-2xl p-6">
                                <h4 className="text-xl font-bold text-gray-900 mb-4">Quick Message</h4>
                                <form className="space-y-4">
                                    <input
                                        type="text"
                                        placeholder="Your Name"
                                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                                    />
                                    <input
                                        type="email"
                                        placeholder="Your Email"
                                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                                    />
                                    <textarea
                                        placeholder="Your Message"
                                        rows={4}
                                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                                    ></textarea>
                                    <button
                                        type="submit"
                                        className="w-full px-6 py-3 bg-orange-500 text-white rounded-lg font-bold hover:bg-orange-600 transition-colors"
                                    >
                                        Send Message
                                    </button>
                                </form>
                            </div>


                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContactSection;