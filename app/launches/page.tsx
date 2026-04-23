"use client";

import { useState } from "react";
import { useLaunches } from "@/hooks/useLaunches";
import { LaunchFilters } from "@/components/LaunchFilters";
import { LaunchCard } from "@/components/LaunchCard";
import { LaunchQueryParams } from "@/types";

export default function LaunchesPage() {
  const [filters, setFilters] = useState<
    Omit<LaunchQueryParams, "page" | "limit">
  >({
    sort: "desc",
    sortBy: "date_utc",
  });

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    error,
    refetch,
  } = useLaunches(filters);

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="text-center py-12 bg-red-50 dark:bg-red-900/10 rounded-lg">
          <p className="text-red-600 dark:text-red-400 mb-4">
            Failed to load launches: {error.message}
          </p>
          <button
            onClick={() => refetch()}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  const allLaunches = data?.pages.flatMap((page) => page.docs) || [];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">
        SpaceX Launches
      </h1>

      <LaunchFilters filters={filters} onFilterChange={setFilters} />

      {isLoading && (
        <div className="space-y-4">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 animate-pulse"
            >
              <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-3/4 mb-3"></div>
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
            </div>
          ))}
        </div>
      )}

      {!isLoading && allLaunches.length === 0 && (
        <div className="text-center py-12 bg-gray-50 dark:bg-gray-800 rounded-lg">
          <p className="text-gray-500 dark:text-gray-400">No launches found</p>
        </div>
      )}

      {allLaunches.length > 0 && (
        <>
          <div className="space-y-4">
            {allLaunches.map((launch) => (
              <LaunchCard key={launch.id} launch={launch} />
            ))}
          </div>

          {hasNextPage && (
            <div className="mt-8 text-center">
              <button
                onClick={() => fetchNextPage()}
                disabled={isFetchingNextPage}
                className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isFetchingNextPage ? "Loading..." : "Load More"}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
