import { describe, it, expect, beforeAll, afterAll } from "bun:test";
import { Elysia } from "elysia";
import { todosRoutes } from "../routes/todos";
import { db } from "../db";
import { todos } from "../db/schema";
import { eq } from "drizzle-orm";

const app = new Elysia().use(todosRoutes);

describe("Todo API", () => {
  let createdTodoId: number;

  // Clean up test data before tests
  beforeAll(async () => {
    await db.delete(todos);
  });

  // Clean up after tests
  afterAll(async () => {
    await db.delete(todos);
  });

  describe("POST /todos", () => {
    it("should create a new todo", async () => {
      const response = await app.handle(
        new Request("http://localhost/todos", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ title: "Test todo" }),
        })
      );

      expect(response.status).toBe(201);
      const data = await response.json();
      expect(data.title).toBe("Test todo");
      expect(data.completed).toBe(false);
      expect(data.id).toBeDefined();
      createdTodoId = data.id;
    });

    it("should reject empty title", async () => {
      const response = await app.handle(
        new Request("http://localhost/todos", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ title: "" }),
        })
      );

      expect(response.status).toBe(422);
    });

    it("should reject title longer than 200 characters", async () => {
      const response = await app.handle(
        new Request("http://localhost/todos", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ title: "a".repeat(201) }),
        })
      );

      expect(response.status).toBe(422);
    });
  });

  describe("GET /todos", () => {
    it("should return all todos", async () => {
      const response = await app.handle(
        new Request("http://localhost/todos", { method: "GET" })
      );

      expect(response.status).toBe(200);
      const data = await response.json();
      expect(Array.isArray(data)).toBe(true);
      expect(data.length).toBeGreaterThan(0);
    });
  });

  describe("GET /todos/:id", () => {
    it("should return a single todo", async () => {
      const response = await app.handle(
        new Request(`http://localhost/todos/${createdTodoId}`, { method: "GET" })
      );

      expect(response.status).toBe(200);
      const data = await response.json();
      expect(data.id).toBe(createdTodoId);
      expect(data.title).toBe("Test todo");
    });

    it("should return 404 for non-existent todo", async () => {
      const response = await app.handle(
        new Request("http://localhost/todos/99999", { method: "GET" })
      );

      expect(response.status).toBe(404);
      const data = await response.json();
      expect(data.error).toBe("Todo not found");
    });

    it("should return 400 for invalid ID format", async () => {
      const response = await app.handle(
        new Request("http://localhost/todos/invalid", { method: "GET" })
      );

      expect(response.status).toBe(400);
      const data = await response.json();
      expect(data.error).toBe("Invalid ID format");
    });
  });

  describe("PUT /todos/:id", () => {
    it("should update a todo", async () => {
      const response = await app.handle(
        new Request(`http://localhost/todos/${createdTodoId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ title: "Updated todo", completed: true }),
        })
      );

      expect(response.status).toBe(200);
      const data = await response.json();
      expect(data.title).toBe("Updated todo");
      expect(data.completed).toBe(true);
      expect(data.updatedAt).toBeDefined();
    });

    it("should return 404 for non-existent todo", async () => {
      const response = await app.handle(
        new Request("http://localhost/todos/99999", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ title: "Updated", completed: true }),
        })
      );

      expect(response.status).toBe(404);
    });
  });

  describe("DELETE /todos/:id", () => {
    it("should delete a todo", async () => {
      const response = await app.handle(
        new Request(`http://localhost/todos/${createdTodoId}`, {
          method: "DELETE",
        })
      );

      expect(response.status).toBe(204);

      // Verify deletion
      const checkResponse = await app.handle(
        new Request(`http://localhost/todos/${createdTodoId}`, { method: "GET" })
      );
      expect(checkResponse.status).toBe(404);
    });

    it("should return 404 for non-existent todo", async () => {
      const response = await app.handle(
        new Request("http://localhost/todos/99999", { method: "DELETE" })
      );

      expect(response.status).toBe(404);
    });
  });
});
