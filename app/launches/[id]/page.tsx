"use client";

import {useParams, notFound} from "next/navigation";
import {useLaunch, useRocket, useLaunchpad} from "@/hooks/useLaunches";
import {useFavorites} from "@/hooks/useFavorites";
import {Star, Calendar, Rocket, MapPin, ExternalLink} from "lucide-react";
import {format} from "date-fns";
import Image from "next/image";
import {useState} from "react";

export default function LaunchDetailPage() {
    const {id} = useParams();
    const {
        data: launch,
        isLoading: launchLoading,
        error: launchError,
    } = useLaunch(id as string);
    const {data: rocket} = useRocket(launch?.rocket || "");
    const {data: launchpad} = useLaunchpad(launch?.launchpad || "");
    const {isFavorite, toggleFavorite} = useFavorites();
    const [selectedImage, setSelectedImage] = useState<string | null>(null);

    if (launchLoading) {
        return (
            <div className="max-w-4xl mx-auto px-4 py-8">
                <div className="animate-pulse">
                    <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-3/4 mb-4"></div>
                    <div className="h-64 bg-gray-200 dark:bg-gray-700 rounded mb-4"></div>
                    <div className="space-y-2">
                        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full"></div>
                        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-5/6"></div>
                    </div>
                </div>
            </div>
        );
    }

    if (launchError || !launch) {
        notFound();
    }

    const flickrImages = launch.links.flickr.original;

    return (
        <div className="max-w-4xl mx-auto px-4 py-8">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
                <div className="relative h-64 bg-gradient-to-r from-blue-900 to-purple-900">
                    {launch.links.patch.large ? (
                        <div className="relative h-full w-full">
                            <Image
                                src={launch.links.patch.large}
                                alt={launch.name}
                                fill
                                className="object-contain p-4"
                                priority
                            />
                        </div>
                    ) : (
                        <div className="flex items-center justify-center h-full">
                            <Rocket className="w-20 h-20 text-gray-400"/>
                        </div>
                    )}
                </div>

                <div className="p-6">
                    <div className="flex justify-between items-start mb-4">
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                            {launch.name}
                        </h1>
                        <button
                            onClick={() => toggleFavorite(launch)}
                            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                            aria-label={
                                isFavorite(launch.id)
                                    ? "Remove from favorites"
                                    : "Add to favorites"
                            }
                        >
                            <Star
                                className={`w-6 h-6 ${
                                    isFavorite(launch.id)
                                        ? "fill-yellow-400 text-yellow-400"
                                        : "text-gray-400"
                                }`}
                            />
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <div className="space-y-2">
                            <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                                <Calendar className="w-4 h-4"/>
                                <time dateTime={launch.date_utc}>
                                    {format(new Date(launch.date_utc), "PPP p")}
                                </time>
                            </div>

                            {rocket && (
                                <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                                    <Rocket className="w-4 h-4"/>
                                    <span>Rocket: {rocket.name}</span>
                                </div>
                            )}

                            {launchpad && (
                                <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                                    <MapPin className="w-4 h-4"/>
                                    <span>Launchpad: {launchpad.name}</span>
                                </div>
                            )}
                        </div>

                        <div className="flex gap-2 flex-wrap">
                            {launch.links.webcast && (
                                <a
                                    href={launch.links.webcast}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 px-3 py-1 bg-red-600 text-white rounded-md hover:bg-red-700"
                                >
                                    Watch Webcast
                                    <ExternalLink className="w-4 h-4"/>
                                </a>
                            )}
                            {launch.links.wikipedia && (
                                <a
                                    href={launch.links.wikipedia}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 px-3 py-1 bg-gray-600 text-white rounded-md hover:bg-gray-700"
                                >
                                    Wikipedia
                                    <ExternalLink className="w-4 h-4"/>
                                </a>
                            )}
                        </div>
                    </div>

                    {launch.details && (
                        <div className="mb-6">
                            <h2 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
                                Details
                            </h2>
                            <p className="text-gray-700 dark:text-gray-300">
                                {launch.details}
                            </p>
                        </div>
                    )}

                    {flickrImages && flickrImages.length > 0 && (
                        <div>
                            <h2 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">
                                Gallery
                            </h2>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                {flickrImages.slice(0, 6).map((image, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setSelectedImage(image)}
                                        className="relative h-40 rounded-lg overflow-hidden hover:opacity-90 transition-opacity"
                                    >
                                        <Image
                                            src={image}
                                            alt={`${launch.name} ${index + 1}`}
                                            fill
                                            className="object-cover"
                                        />
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {selectedImage && (
                <div
                    className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-4"
                    onClick={() => setSelectedImage(null)}
                >
                    <div className="relative max-w-4xl max-h-full">
                        <Image
                            src={selectedImage}
                            alt="Full size"
                            width={1200}
                            height={800}
                            className="object-contain max-h-screen"
                        />
                        <button
                            onClick={() => setSelectedImage(null)}
                            className="absolute top-4 right-4 text-white bg-black bg-opacity-50 rounded-full p-2 hover:bg-opacity-75"
                            aria-label="Close"
                        >
                            ✕
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
