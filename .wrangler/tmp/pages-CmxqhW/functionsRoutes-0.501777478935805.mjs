import { onRequest as __api_keep_alive_js_onRequest } from "/Users/kundankumar/Desktop/knee-care-app/functions/api/keep-alive.js"

export const routes = [
    {
      routePath: "/api/keep-alive",
      mountPath: "/api",
      method: "",
      middlewares: [],
      modules: [__api_keep_alive_js_onRequest],
    },
  ]