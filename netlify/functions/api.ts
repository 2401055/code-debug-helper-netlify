import "dotenv/config";
import type { Handler } from "@netlify/functions";
import express from "express";
import { createExpressMiddleware } from "@trpc/server/adapters/express";
import { registerOAuthRoutes } from "../../server/_core/oauth";
import { appRouter } from "../../server/routers";
import { createContext } from "../../server/_core/context";

// Create Express app for the serverless function
const app = express();

// Configure body parser with larger size limit for file uploads
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

// OAuth callback routes
registerOAuthRoutes(app);

// tRPC API
app.use(
  "/api/trpc",
  createExpressMiddleware({
    router: appRouter,
    createContext,
  })
);

// Netlify Functions handler
export const handler: Handler = async (event, context) => {
  // Handle CORS preflight
  if (event.httpMethod === "OPTIONS") {
    return {
      statusCode: 200,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type, Authorization",
      },
    };
  }

  return new Promise((resolve) => {
    // Parse body if it exists
    let body = event.body || "";
    let parsedBody: any = {};

    if (body && event.headers["content-type"]?.includes("application/json")) {
      try {
        parsedBody = JSON.parse(body);
      } catch (e) {
        // Body is not valid JSON, leave it as string
      }
    }

    // Create a mock request object
    const req = {
      method: event.httpMethod,
      url: event.path,
      path: event.path,
      query: event.queryStringParameters || {},
      headers: event.headers || {},
      body: parsedBody,
      originalUrl: event.rawUrl || event.path,
      on: function (eventName: string, handler: Function) {
        // For streaming, we'll handle it differently
      },
    } as any;

    // Create a mock response object
    let statusCode = 200;
    let responseHeaders: Record<string, string> = {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*",
    };
    let responseBody = "";

    const res = {
      statusCode: 200,
      headers: responseHeaders,
      body: "",
      status: function (code: number) {
        statusCode = code;
        this.statusCode = code;
        return this;
      },
      setHeader: function (key: string, value: string | string[]) {
        if (Array.isArray(value)) {
          responseHeaders[key] = value.join(", ");
        } else {
          responseHeaders[key] = value;
        }
      },
      set: function (key: string, value: string) {
        responseHeaders[key] = value;
        return this;
      },
      write: function (data: string | Buffer) {
        responseBody += data.toString();
        return this;
      },
      end: function (data?: string | Buffer) {
        if (data) {
          responseBody += data.toString();
        }
        resolve({
          statusCode: statusCode,
          headers: responseHeaders,
          body: responseBody,
        });
      },
      json: function (data: any) {
        responseHeaders["Content-Type"] = "application/json";
        responseBody = JSON.stringify(data);
        resolve({
          statusCode: statusCode,
          headers: responseHeaders,
          body: responseBody,
        });
      },
      send: function (data: any) {
        if (typeof data === "object") {
          this.json(data);
        } else {
          this.end(String(data));
        }
      },
      sendFile: function (path: string) {
        // For Netlify, we can't serve files directly from functions
        // This should be handled by static file serving
        statusCode = 404;
        responseBody = "Not Found";
        resolve({
          statusCode: statusCode,
          headers: responseHeaders,
          body: responseBody,
        });
      },
      clearCookie: function (name: string, options?: any) {
        const cookieValue = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
        if (responseHeaders["Set-Cookie"]) {
          if (Array.isArray(responseHeaders["Set-Cookie"])) {
            responseHeaders["Set-Cookie"].push(cookieValue);
          } else {
            responseHeaders["Set-Cookie"] = [
              responseHeaders["Set-Cookie"],
              cookieValue,
            ];
          }
        } else {
          responseHeaders["Set-Cookie"] = cookieValue;
        }
      },
    } as any;

    // Route the request through Express
    app(req, res);
  });
};
