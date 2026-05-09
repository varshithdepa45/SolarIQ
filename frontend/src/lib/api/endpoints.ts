/** Single source of truth for backend route paths. */
export const endpoints = {
  health: "/health",
  rooftop: {
    analyze: "/rooftop/analyze",
    byId: (id: string) => `/rooftop/${id}`,
  },
  bills: {
    upload: "/bills/upload",
    byId: (id: string) => `/bills/${id}`,
  },
  weather: {
    irradiance: (lat: number, lon: number) => `/weather/irradiance?lat=${lat}&lon=${lon}`,
  },
  analytics: {
    summary: "/analytics/summary",
    savings: "/analytics/savings",
  },
  chat: {
    message: "/chat/message",
  },
} as const;
