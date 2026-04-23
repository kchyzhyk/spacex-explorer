import {LaunchQueryParams, LaunchQueryResponse, Launch, Rocket, Launchpad} from '@/types';

const API_BASE = 'https://api.spacexdata.com/v4';

interface LaunchQuery {
    upcoming?: boolean;
    success?: boolean;
    date_utc?: {
        $gte?: string;
        $lte?: string;
    };
    $text?: {
        $search: string;
    };
}

class SpaceXAPI {
    private async fetchWithRetry<T>(
        url: string,
        options?: RequestInit,
        retryCount = 0
    ): Promise<T> {
        const retryDelays = [1000, 2000, 4000];

        try {
            const response = await fetch(url, options);

            if (response.status === 429 || response.status >= 500) {
                if (retryCount < retryDelays.length) {
                    await new Promise(resolve => setTimeout(resolve, retryDelays[retryCount]));
                    return this.fetchWithRetry<T>(url, options, retryCount + 1);
                }
            }

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            return await response.json();
        } catch (error) {
            if (retryCount < retryDelays.length) {
                await new Promise(resolve => setTimeout(resolve, retryDelays[retryCount]));
                return this.fetchWithRetry<T>(url, options, retryCount + 1);
            }
            throw error;
        }
    }

    async queryLaunches(params: LaunchQueryParams): Promise<LaunchQueryResponse> {
        const {page, limit, sort, sortBy, upcoming, success, startDate, endDate, search} = params;

        const query: LaunchQuery = {};

        if (upcoming !== undefined) {
            query.upcoming = upcoming;
        }

        if (success !== undefined && !query.upcoming) {
            query.success = success;
        }

        if (startDate || endDate) {
            query.date_utc = {};
            if (startDate) query.date_utc.$gte = startDate;
            if (endDate) query.date_utc.$lte = endDate;
        }

        if (search) {
            query.$text = {$search: search};
        }

        const options: RequestInit = {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({
                query,
                options: {
                    page,
                    limit,
                    sort: {[sortBy]: sort === 'asc' ? 1 : -1},
                },
            }),
        };

        return this.fetchWithRetry<LaunchQueryResponse>(`${API_BASE}/launches/query`, options);
    }

    async getRocket(id: string): Promise<Rocket> {
        return this.fetchWithRetry<Rocket>(`${API_BASE}/rockets/${id}`);
    }

    async getLaunchpad(id: string): Promise<Launchpad> {
        return this.fetchWithRetry<Launchpad>(`${API_BASE}/launchpads/${id}`);
    }

    async getLaunch(id: string): Promise<Launch> {
        return this.fetchWithRetry<Launch>(`${API_BASE}/launches/${id}`);
    }
}

export const spacexApi = new SpaceXAPI();