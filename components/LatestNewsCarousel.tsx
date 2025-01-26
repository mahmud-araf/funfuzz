"use client";
import React, { useEffect, useState } from 'react';
import useNews from '@/hooks/useNews';
import { Carousel } from 'react-responsive-carousel';
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { format } from 'date-fns';
import { FaNewspaper, FaCalendarAlt, FaClock } from 'react-icons/fa';
import { News } from '@/types/News_Type';
import { sriracha } from "@/lib/font";
import { useSignIn } from '@/contexts/SignIn_Context';

const LatestNewsCarousel = () => {
    const [news, setNews] = useState<News[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const { getLatestNews } = useNews();

    const {isSignIn} = useSignIn();

    useEffect(() => {
        const fetchNews = async () => {
            try {
                setLoading(true);
                const data = await getLatestNews();
                if ('message' in data) {
                    setNews([]);
                } else {
                    setNews(data);
                }
                setError(null);
            } catch (err) {
                setError(err instanceof Error ? err.message : 'An error occurred');
            } finally {
                setLoading(false);
            }
        };

        fetchNews();
        // Fetch news every 5 minutes
        const interval = setInterval(fetchNews, 5 * 60 * 1000);
        
        return () => clearInterval(interval);
    }, []);

    if (loading) {
        return (
            <div className={`${isSignIn?"w-full py-4":"hidden"}`}>
                <div className="max-w-7xl mx-auto px-6">
                    <div className="animate-pulse space-y-4">
                        <div className="h-8 w-64 bg-gray-200 rounded"></div>
                        <div className="h-4 w-full max-w-2xl bg-gray-200 rounded"></div>
                        <div className="h-40 w-full bg-gray-200 rounded"></div>
                    </div>
                </div>
            </div>
        );
    }

    if (error || !news.length) {
        return null;
    }

    return (
        <div className={`${isSignIn?"w-full py-4":"hidden"}`}>
            <div className="text-center px-6 mb-2">
                <div className="flex items-center justify-center gap-3">
                    <FaNewspaper className="text-[var(--sec-bg)] text-2xl md:text-3xl" />
                    <h1 className={`${sriracha.className} text-2xl md:text-4xl text-[var(--sec-bg)] font-bold tracking-wider animate-fade-up`}>
                        Latest News
                    </h1>
                </div>
            </div>

            <div className="w-full">
                <Carousel
                    showThumbs={false}
                    showStatus={false}
                    infiniteLoop
                    autoPlay
                    interval={5000}
                    className="w-full"
                    showArrows={false}
                    showIndicators={true}
                >
                    {news.map((item) => {
                        const date = new Date(item.createdAt);
                        const dateStr = format(date, 'dd/MMM/yyyy');
                        const timeStr = format(date, 'hh:mm a'); // 12-hour format with AM/PM

                        return (
                            <div key={item.id} className="px-4 md:px-20 py-6 min-h-[250px] flex flex-col justify-center items-center">
                                <div className="text-center space-y-4 max-w-4xl mx-auto">
                                    <span className={`${sriracha.className} text-2xl md:text-3xl font-bold mb-4`}>
                                        <p className="text-xl md:text-2xl text-slate-700 leading-relaxed inline">New </p>
                                        <p className="text-xl md:text-2xl text-[var(--p-bg)] leading-relaxed inline">{item.type} </p>
                                        <p className="text-xl md:text-2xl text-slate-700 leading-relaxed inline">Added: </p>
                                        <p className="text-xl md:text-2xl text-[var(--p-bg)] leading-relaxed inline">{item.content}</p>
                                    </span>
                                    <div className="flex justify-center items-center gap-6 mt-6 text-sm text-slate-500">
                                        <div className="flex items-center gap-2">
                                            <FaCalendarAlt className="w-5 h-5" />
                                            {dateStr}
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <FaClock className="w-5 h-5" />
                                            {timeStr}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </Carousel>
            </div>
        </div>
    );
};

export default LatestNewsCarousel;
