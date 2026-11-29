const LOCAL_DEVELOPMENT_ORIGINS = [
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  "http://localhost:8081",
  "http://127.0.0.1:8081",
];

export function createCorsMiddleware(configuredOrigins = "") {
  const allowedOrigins = new Set([
    ...LOCAL_DEVELOPMENT_ORIGINS,
    ...configuredOrigins
      .split(",")
      .map((origin) => origin.trim())
      .filter(Boolean),
  ]);

  return (request, response, next) => {
    const origin = request.get("Origin");
    if (!origin || !allowedOrigins.has(origin)) {
      next();
      return;
    }

    response.set("Access-Control-Allow-Origin", origin);
    response.vary("Origin");

    if (request.method === "OPTIONS") {
      response
        .vary("Access-Control-Request-Method")
        .vary("Access-Control-Request-Headers")
        .set("Access-Control-Allow-Methods", "GET, POST, PUT, OPTIONS")
        .set("Access-Control-Allow-Headers", "Content-Type, Authorization")
        .set("Access-Control-Max-Age", "600")
        .sendStatus(204);
      return;
    }

    next();
  };
}
