'use client';

import { useState, useEffect } from 'react';
import { ArrowDown, Play, Pause, Volume2, VolumeX } from 'lucide-react';
import Link from 'next/link';

const HeroSection = () => {
    const [isVideoLoaded, setIsVideoLoaded] = useState(false);
    const [isMuted, setIsMuted] = useState(true);
    const [isPlaying, setIsPlaying] = useState(true);

    // Handle video play/pause
    const togglePlayPause = () => {
        const video = document.getElementById('hero-video') as HTMLVideoElement;
        if (video) {
            if (isPlaying) {
                video.pause();
            } else {
                video.play();
            }
            setIsPlaying(!isPlaying);
        }
    };

    // Handle video mute/unmute
    const toggleMute = () => {
        const video = document.getElementById('hero-video') as HTMLVideoElement;
        if (video) {
            video.muted = !isMuted;
            setIsMuted(!isMuted);
        }
    };

    // Scroll to next section function
    const scrollToNextSection = () => {
        const nextSection = document.getElementById('content-section');
        if (nextSection) {
            nextSection.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section className="relative w-full h-[800px] overflow-hidden">
            {/* Background Video Container */}
            <div className="absolute inset-0 w-full h-full">
                {/* Video Fallback Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/20 to-orange-700/10" />

                {/* Background Video */}
                <video
                    id="hero-video"
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${isVideoLoaded ? 'opacity-100' : 'opacity-0'
                        }`}
                    onLoadedData={() => setIsVideoLoaded(true)}
                >
                    <source src="/hero-video.mp4" type="video/mp4" />
                    <source src="/hero-video.webm" type="video/webm" />
                    Your browser does not support the video tag.
                </video>

                {/* Video Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent" />
            </div>

            {/* Content Container - Same width as navbar */}
            <div className="relative z-10 h-full container mx-auto px-4 xl:px-8 flex flex-col justify-center">
                {/* Main Content */}
                <div className="max-w-2xl">
                    {/* Badge */}
                    <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full mb-6">
                        <span className="text-white text-sm font-semibold">🔥 30-Minute Guarantee</span>
                    </div>

                    {/* Main Headline */}
                    <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
                        Taste the <span className="text-orange-500">Best Pizza</span> in Town
                    </h1>

                    {/* Subtitle */}
                    <p className="text-xl text-white/90 mb-10 max-w-xl">
                        Freshly baked pizzas delivered hot to your doorstep. Order now and get 20% off your first order!
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 mb-16">
                        <Link
                            href="/order"
                            className="px-8 py-4 bg-orange-500 text-white rounded-xl font-bold text-lg hover:bg-orange-600 transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105 text-center"
                        >
                            Order Now
                        </Link>
                        <Link
                            href="/menu"
                            className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white rounded-xl font-bold text-lg hover:bg-white/20 transition-all duration-300 border-2 border-white/30 text-center"
                        >
                            View Menu
                        </Link>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-4 max-w-md">
                        <div className="text-center">
                            <div className="text-3xl font-bold text-white">4.9</div>
                            <div className="text-white/80 text-sm">Customer Rating</div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl font-bold text-white">30min</div>
                            <div className="text-white/80 text-sm">Delivery Time</div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl font-bold text-white">50+</div>
                            <div className="text-white/80 text-sm">Pizza Varieties</div>
                        </div>
                    </div>
                </div>

                {/* Video Controls */}
                <div className="absolute bottom-8 right-4 flex items-center gap-3">
                    <button
                        onClick={toggleMute}
                        className="p-3 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition-colors"
                        aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                    >
                        {isMuted ? (
                            <VolumeX className="w-5 h-5 text-white" />
                        ) : (
                            <Volume2 className="w-5 h-5 text-white" />
                        )}
                    </button>
                    <button
                        onClick={togglePlayPause}
                        className="p-3 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition-colors"
                        aria-label={isPlaying ? 'Pause video' : 'Play video'}
                    >
                        {isPlaying ? (
                            <Pause className="w-5 h-5 text-white" />
                        ) : (
                            <Play className="w-5 h-5 text-white" />
                        )}
                    </button>
                </div>
            </div>

            {/* View More Button at Bottom */}
            <button
                onClick={scrollToNextSection}
                className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center group"
                aria-label="View more content"
            >
                <span className="text-white text-sm font-medium mb-2 opacity-80 group-hover:opacity-100 transition-opacity">
                    View More
                </span>
                <div className="w-10 h-10 flex items-center justify-center bg-white/10 backdrop-blur-sm rounded-full group-hover:bg-white/20 transition-all duration-300 group-hover:scale-110">
                    <ArrowDown className="w-5 h-5 text-white animate-bounce" />
                </div>
            </button>
        </section>
    );
};

export default HeroSection;