import { Elysia } from "elysia";
import { swagger } from "@elysiajs/swagger";
import { todosRoutes } from "./routes/todos";

const app = new Elysia()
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
