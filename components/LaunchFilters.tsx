"use client";

import {useState} from "react";
import {Search, Filter} from "lucide-react";
import {LaunchQueryParams} from "@/types";

type FiltersType = Omit<LaunchQueryParams, "page" | "limit"> & {
    sortBy?: "date_utc" | "name";
    sort?: "asc" | "desc";
    upcoming?: boolean;
    success?: boolean;
    search?: string;
};

type FilterUpdates = Partial<FiltersType>;

interface LaunchFiltersProps {
    filters: FiltersType;
    onFilterChange: (filters: FiltersType) => void;
}

export function LaunchFilters({filters, onFilterChange}: LaunchFiltersProps) {
    const [isExpanded, setIsExpanded] = useState(false);

    const handleChange = (updates: FilterUpdates) => {
        onFilterChange({...filters, ...updates});
    };

    return (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 mb-6">
            <div className="flex items-center gap-4 flex-wrap">
                <div className="flex-1 min-w-[200px]">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400"/>
                        <input
                            type="text"
                            placeholder="Search missions..."
                            value={filters.search || ""}
                            onChange={(e) => handleChange({search: e.target.value})}
                            className="w-full pl-9 pr-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            aria-label="Search launches"
                        />
                    </div>
                </div>

                <button
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="flex items-center gap-2 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700"
                    aria-expanded={isExpanded}
                >
                    <Filter className="w-4 h-4"/>
                    Filters
                </button>
            </div>

            {isExpanded && (
                <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        <div>
                            <label className="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300">
                                Launch Type
                            </label>
                            <select
                                value={
                                    filters.upcoming === undefined
                                        ? "all"
                                        : filters.upcoming
                                            ? "upcoming"
                                            : "past"
                                }
                                onChange={(e) => {
                                    const type = e.target.value;
                                    if (type === "all") {
                                        handleChange({upcoming: undefined, success: undefined});
                                    } else if (type === "upcoming") {
                                        handleChange({upcoming: true, success: undefined});
                                    } else {
                                        handleChange({upcoming: false});
                                    }
                                }}
                                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                            >
                                <option value="all">All Launches</option>
                                <option value="upcoming">Upcoming</option>
                                <option value="past">Past</option>
                            </select>
                        </div>

                        {filters.upcoming === false && (
                            <div>
                                <label className="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300">
                                    Status
                                </label>
                                <select
                                    value={
                                        filters.success === undefined
                                            ? "all"
                                            : filters.success
                                                ? "success"
                                                : "failed"
                                    }
                                    onChange={(e) => {
                                        const status = e.target.value;
                                        if (status === "all") {
                                            handleChange({success: undefined});
                                        } else if (status === "success") {
                                            handleChange({success: true});
                                        } else {
                                            handleChange({success: false});
                                        }
                                    }}
                                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                >
                                    <option value="all">All</option>
                                    <option value="success">Success</option>
                                    <option value="failed">Failed</option>
                                </select>
                            </div>
                        )}

                        <div>
                            <label className="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300">
                                Sort By
                            </label>
                            <select
                                value={filters.sortBy || "date_utc"}
                                onChange={(e) =>
                                    handleChange({
                                        sortBy: e.target.value as "date_utc" | "name",
                                    })
                                }
                                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                            >
                                <option value="date_utc">Date</option>
                                <option value="name">Name</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300">
                                Sort Order
                            </label>
                            <select
                                value={filters.sort || "desc"}
                                onChange={(e) =>
                                    handleChange({sort: e.target.value as "asc" | "desc"})
                                }
                                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                            >
                                <option value="desc">Newest First</option>
                                <option value="asc">Oldest First</option>
                            </select>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
