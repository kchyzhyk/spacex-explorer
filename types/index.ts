export interface Launch {
  id: string;
  name: string;
  date_utc: string;
  date_local: string;
  success: boolean | null;
  details: string | null;
  links: {
    patch: {
      small: string | null;
      large: string | null;
    };
    flickr: {
      small: string[];
      original: string[];
    };
    webcast: string | null;
    wikipedia: string | null;
    article: string | null;
  };
  rocket: string;
  launchpad: string;
  upcoming: boolean;
  flight_number: number;
}

export interface Rocket {
  id: string;
  name: string;
  type: string;
  description: string;
  height: { meters: number | null };
  diameter: { meters: number | null };
  mass: { kg: number | null };
  first_flight: string;
  country: string;
  company: string;
  success_rate_pct: number;
  cost_per_launch: number;
  flickr_images: string[];
}

export interface Launchpad {
  id: string;
  name: string;
  full_name: string;
  status: string;
  locality: string;
  region: string;
  timezone: string;
  latitude: number;
  longitude: number;
  launch_attempts: number;
  launch_successes: number;
  details: string;
  images: {
    large: string[];
  };
}

export interface LaunchQueryParams {
  page: number;
  limit: number;
  sort: "asc" | "desc";
  sortBy: "date_utc" | "name";
  upcoming?: boolean;
  success?: boolean;
  startDate?: string;
  endDate?: string;
  search?: string;
}

export interface LaunchQueryResponse {
  docs: Launch[];
  totalDocs: number;
  limit: number;
  totalPages: number;
  page: number;
  pagingCounter: number;
  hasPrevPage: boolean;
  hasNextPage: boolean;
  prevPage: number | null;
  nextPage: number | null;
}

export interface FavoriteLaunch extends Launch {
  addedAt: number;
}
