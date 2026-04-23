"use client";

import Link from "next/link";
import { Star, Calendar, Rocket, CheckCircle, XCircle } from "lucide-react";
import { useFavorites } from "@/hooks/useFavorites";
import { Launch } from "@/types";
import { format } from "date-fns";

interface LaunchCardProps {
  launch: Launch;
}

export function LaunchCard({ launch }: LaunchCardProps) {
  const { isFavorite, toggleFavorite } = useFavorites();

  return (
    <article className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-shadow">
      <div className="p-4">
        <div className="flex justify-between items-start">
          <Link href={`/launches/${launch.id}`} className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <Rocket className="w-4 h-4 text-gray-500" />
              <h3 className="font-semibold text-lg text-gray-900 dark:text-white">
                {launch.name}
              </h3>
            </div>

            <div className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <time dateTime={launch.date_utc}>
                  {format(new Date(launch.date_utc), "PPP")}
                </time>
              </div>

              <div className="flex items-center gap-2">
                {launch.upcoming ? (
                  <span className="inline-flex items-center gap-1 text-blue-600">
                    <Rocket className="w-4 h-4" />
                    Upcoming
                  </span>
                ) : launch.success ? (
                  <span className="inline-flex items-center gap-1 text-green-600">
                    <CheckCircle className="w-4 h-4" />
                    Success
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-red-600">
                    <XCircle className="w-4 h-4" />
                    Failed
                  </span>
                )}
              </div>
            </div>

            {launch.details && (
              <p className="mt-2 text-sm text-gray-500 dark:text-gray-400 line-clamp-2">
                {launch.details}
              </p>
            )}
          </Link>

          <button
            onClick={(e) => {
              e.preventDefault();
              toggleFavorite(launch);
            }}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            aria-label={
              isFavorite(launch.id)
                ? "Remove from favorites"
                : "Add to favorites"
            }
          >
            <Star
              className={`w-5 h-5 ${
                isFavorite(launch.id)
                  ? "fill-yellow-400 text-yellow-400"
                  : "text-gray-400"
              }`}
            />
          </button>
        </div>
      </div>
    </article>
  );
}
