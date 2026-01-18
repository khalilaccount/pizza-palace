'use client';

import SectionSeparator from '../SectionSeparator';
import { ChefHat, Clock, Award, Users } from 'lucide-react';

const AboutSection = () => {
    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-4 xl:px-8">
                <SectionSeparator
                    title="Our Story"
                    subtitle="About PizzaPalace"
                    description="Discover the passion and tradition behind every pizza we serve"
                    center={true}
                />

                {/* Two Column Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-16 items-center">
                    {/* Left Column - Text Content (70%) */}
                    <div className="lg:col-span-8">
                        <div className="space-y-8">
                            {/* Main Introduction */}
                            <div>
                                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                                    A Family Tradition Since 1995
                                </h3>
                                <p className="text-gray-600 mb-4 text-lg leading-relaxed">
                                    Welcome to PizzaPalace, where passion meets perfection in every slice.
                                    What started as a small family-owned pizzeria in downtown has grown
                                    into the city's most beloved pizza destination, all while staying true
                                    to our roots.
                                </p>
                                <p className="text-gray-600 mb-4 text-lg leading-relaxed">
                                    Our founder, Giovanni, brought his grandmother's secret recipes from
                                    Italy and combined them with locally sourced ingredients to create
                                    the authentic taste that our customers have loved for generations.
                                </p>
                            </div>

                            {/* Stats Grid */}
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-8">
                                <div className="text-center">
                                    <div className="flex justify-center mb-3">
                                        <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                                            <ChefHat className="w-6 h-6 text-orange-500" />
                                        </div>
                                    </div>
                                    <div className="text-3xl font-bold text-gray-900 mb-1">25+</div>
                                    <div className="text-gray-600 text-sm">Expert Chefs</div>
                                </div>

                                <div className="text-center">
                                    <div className="flex justify-center mb-3">
                                        <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                                            <Clock className="w-6 h-6 text-orange-500" />
                                        </div>
                                    </div>
                                    <div className="text-3xl font-bold text-gray-900 mb-1">28</div>
                                    <div className="text-gray-600 text-sm">Years Experience</div>
                                </div>

                                <div className="text-center">
                                    <div className="flex justify-center mb-3">
                                        <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                                            <Award className="w-6 h-6 text-orange-500" />
                                        </div>
                                    </div>
                                    <div className="text-3xl font-bold text-gray-900 mb-1">15</div>
                                    <div className="text-gray-600 text-sm">Awards Won</div>
                                </div>

                                <div className="text-center">
                                    <div className="flex justify-center mb-3">
                                        <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                                            <Users className="w-6 h-6 text-orange-500" />
                                        </div>
                                    </div>
                                    <div className="text-3xl font-bold text-gray-900 mb-1">50K+</div>
                                    <div className="text-gray-600 text-sm">Happy Customers</div>
                                </div>
                            </div>

                            {/* Mission Statement */}
                            <div className="bg-orange-50 rounded-2xl p-8 mt-8">
                                <h4 className="text-xl font-bold text-gray-900 mb-4">Our Mission</h4>
                                <p className="text-gray-700 italic">
                                    "To deliver not just pizza, but happiness in every box. We believe that
                                    great food brings people together, and we're honored to be part of your
                                    family meals, celebrations, and everyday moments."
                                </p>
                                <div className="mt-4 flex items-center">
                                    <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center mr-3">
                                        <span className="text-white font-bold text-sm">G</span>
                                    </div>
                                    <div>
                                        <div className="font-semibold text-gray-900">Giovanni Rossi</div>
                                        <div className="text-sm text-gray-600">Founder & Head Chef</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Image (30%) */}
                    <div className="lg:col-span-4">
                        <div className="relative">
                            {/* Main Image */}
                            <div
                                className="w-full h-[400px] rounded-2xl overflow-hidden shadow-2xl"
                                style={{
                                    backgroundImage: 'url("https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80")',
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center'

                                }}
                            >
                                {/* Image Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                            </div>

                            {/* Decorative Elements */}
                            <div className="absolute -top-4 -left-4 w-20 h-20 bg-orange-500 rounded-xl -z-10"></div>
                            <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-orange-300 rounded-xl -z-10"></div>
                        </div>

                        {/* Small Images Grid */}
                        <div className="grid grid-cols-2 gap-4 mt-8">
                            <div
                                className="h-32 rounded-xl overflow-hidden shadow-lg"
                                style={{
                                    backgroundImage: 'url("https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80")',
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center'
                                }}
                            ></div>
                            <div
                                className="h-32 rounded-xl overflow-hidden shadow-lg"
                                style={{
                                    backgroundImage: 'url("https://images.unsplash.com/photo-1565299507177-b0ac66763828?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80")',
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center'
                                }}
                            ></div>
                        </div>
                    </div>
                </div>

                {/* Our Values */}
                <div className="mt-20">
                    <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                        Our Core Values
                    </h3>

                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="bg-gray-50 rounded-2xl p-8 hover:shadow-xl transition-shadow duration-300">
                            <div className="w-14 h-14 bg-orange-100 rounded-xl flex items-center justify-center mb-6">
                                <ChefHat className="w-7 h-7 text-orange-500" />
                            </div>
                            <h4 className="text-xl font-bold text-gray-900 mb-3">Authenticity</h4>
                            <p className="text-gray-600">
                                We stay true to traditional recipes while innovating for modern tastes.
                                Every pizza is made with the same care as our first day.
                            </p>
                        </div>

                        <div className="bg-gray-50 rounded-2xl p-8 hover:shadow-xl transition-shadow duration-300">
                            <div className="w-14 h-14 bg-orange-100 rounded-xl flex items-center justify-center mb-6">
                                <div className="text-orange-500 text-2xl">🌱</div>
                            </div>
                            <h4 className="text-xl font-bold text-gray-900 mb-3">Fresh Ingredients</h4>
                            <p className="text-gray-600">
                                We source locally whenever possible and never compromise on quality.
                                Our ingredients are delivered fresh daily.
                            </p>
                        </div>

                        <div className="bg-gray-50 rounded-2xl p-8 hover:shadow-xl transition-shadow duration-300">
                            <div className="w-14 h-14 bg-orange-100 rounded-xl flex items-center justify-center mb-6">
                                <Users className="w-7 h-7 text-orange-500" />
                            </div>
                            <h4 className="text-xl font-bold text-gray-900 mb-3">Community</h4>
                            <p className="text-gray-600">
                                We believe in giving back to the community that has supported us.
                                From local events to charity initiatives, we're here for our neighbors.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutSection;