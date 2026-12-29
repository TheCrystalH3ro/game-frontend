export const GAME_ENDPOINTS =
{
  state: (id: number) => `/api/${id}/state`,
  subscribe: (id: number) => `/api/${id}/subscribe`,
  move: (id: number) => `/api/${id}/move`,
  attack: (id: number) => `/api/${id}/attack`,
  loot: (id: number) => `/api/${id}/loot`,
  pickup: (id: number) => `/api/${id}/pickup`,
  openChest: (id: number) => `/api/${id}/open-chest`,
} as const;
