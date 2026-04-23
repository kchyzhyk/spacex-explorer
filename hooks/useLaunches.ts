import {useInfiniteQuery, useQuery} from "@tanstack/react-query";
import {spacexApi} from "@/services/spacexApi";
import {LaunchQueryParams} from "@/types";

export function useLaunches(
    filters: Omit<LaunchQueryParams, "page" | "limit">,
) {
    return useInfiniteQuery({
        queryKey: ["launches", filters],
        queryFn: ({pageParam = 1}) =>
            spacexApi.queryLaunches({...filters, page: pageParam, limit: 20}),
        initialPageParam: 1,
        getNextPageParam: (lastPage) => {
            if (lastPage.hasNextPage) {
                return lastPage.nextPage;
            }
            return undefined;
        },
        staleTime: 5 * 60 * 1000,
        gcTime: 10 * 60 * 1000,
        retry: 3,
    });
}

export function useLaunch(id: string) {
    return useQuery({
        queryKey: ["launch", id],
        queryFn: () => spacexApi.getLaunch(id),
        staleTime: 10 * 60 * 1000,
        retry: 2,
        enabled: !!id,
    });
}


export function useRocket(id: string) {
    return useQuery({
        queryKey: ["rocket", id],
        queryFn: () => spacexApi.getRocket(id),
        staleTime: Infinity,
        gcTime: 30 * 60 * 1000,
        enabled: !!id,
    });
}

export function useLaunchpad(id: string) {
    return useQuery({
        queryKey: ["launchpad", id],
        queryFn: () => spacexApi.getLaunchpad(id),
        staleTime: Infinity,
        gcTime: 30 * 60 * 1000,
        enabled: !!id,
    });
}
