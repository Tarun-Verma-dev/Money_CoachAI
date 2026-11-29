import assert from "node:assert/strict";
import test from "node:test";
import { createCorsMiddleware } from "./cors.js";

function createResponse() {
  const headers = new Map();
  const variedHeaders = new Set();
  const response = {
    headers,
    variedHeaders,
    set(name, value) {
      headers.set(name.toLowerCase(), value);
      return this;
    },
    vary(name) {
      variedHeaders.add(name);
      return this;
    },
    sendStatus(status) {
      this.statusCode = status;
      return this;
    },
  };
  return response;
}

function createRequest(origin, method = "POST") {
  return {
    method,
    get(name) {
      return name.toLowerCase() === "origin" ? origin : undefined;
    },
  };
}

test("allows the configured frontend origin", () => {
  const middleware = createCorsMiddleware("https://rupee-voice.onrender.com");
  const response = createResponse();
  let continued = false;

  middleware(createRequest("https://rupee-voice.onrender.com"), response, () => {
    continued = true;
  });

  assert.equal(
    response.headers.get("access-control-allow-origin"),
    "https://rupee-voice.onrender.com"
  );
  assert.equal(response.variedHeaders.has("Origin"), true);
  assert.equal(continued, true);
});

test("answers allowed preflight requests", () => {
  const middleware = createCorsMiddleware("https://rupee-voice.onrender.com");
  const response = createResponse();
  let continued = false;

  middleware(
    createRequest("https://rupee-voice.onrender.com", "OPTIONS"),
    response,
    () => {
      continued = true;
    }
  );

  assert.equal(response.statusCode, 204);
  assert.equal(
    response.headers.get("access-control-allow-methods"),
    "GET, POST, PUT, OPTIONS"
  );
  assert.equal(continued, false);
});

test("does not grant access to unconfigured origins", () => {
  const middleware = createCorsMiddleware("https://rupee-voice.onrender.com");
  const response = createResponse();
  let continued = false;

  middleware(createRequest("https://untrusted.example"), response, () => {
    continued = true;
  });

  assert.equal(response.headers.has("access-control-allow-origin"), false);
  assert.equal(continued, true);
});
