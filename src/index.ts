import { Elysia } from "elysia";
import { swagger } from "@elysiajs/swagger";
import { rateLimit } from "elysia-rate-limit";
import { todosRoutes } from "./routes/todos";

const app = new Elysia()
  .use(
    rateLimit({
      duration: 60000, // 1 minute window
      max: 100, // max 100 requests per minute
      errorResponse: new Response(
        JSON.stringify({
          error: "Too Many Requests",
          message: "Rate limit exceeded. Please try again later.",
        }),
        {
          status: 429,
          headers: { "Content-Type": "application/json" },
        }
      ),
    })
  )
  .use(
    swagger({
      documentation: {
        info: {
          title: "Todo API",
          version: "1.0.0",
          description: "CRUD API for managing todo items",
        },
        tags: [
          {
            name: "Todos",
            description: "Todo CRUD operations",
          },
        ],
      },
    })
  )
  .use(todosRoutes)
  .get("/", () => ({ message: "Todo API - visit /swagger for documentation" }))
  .listen(3000);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);
console.log(`📚 API documentation available at http://localhost:3000/swagger`);

