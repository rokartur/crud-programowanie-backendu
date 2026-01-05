import { Elysia, t } from "elysia";
import { db } from "../db";
import { todos } from "../db/schema";
import { eq } from "drizzle-orm";

export const todosRoutes = new Elysia({ prefix: "/todos" })
  // GET /todos - list all todos
  .get(
    "/",
    async () => {
      const allTodos = await db.select().from(todos);
      return allTodos;
    },
    {
      detail: {
        tags: ["Todos"],
        summary: "Get all todos",
        description: "Retrieve a list of all todo items",
      },
    }
  )

  // GET /todos/:id - get single todo
  .get(
    "/:id",
    async ({ params, set }) => {
      const id = parseInt(params.id);
      if (isNaN(id)) {
        set.status = 400;
        return { error: "Invalid ID format" };
      }

      const todo = await db.select().from(todos).where(eq(todos.id, id));
      if (todo.length === 0) {
        set.status = 404;
        return { error: "Todo not found" };
      }

      return todo[0];
    },
    {
      params: t.Object({
        id: t.String(),
      }),
      detail: {
        tags: ["Todos"],
        summary: "Get todo by ID",
        description: "Retrieve a single todo item by its ID",
      },
    }
  )

  // POST /todos - create new todo
  .post(
    "/",
    async ({ body, set }) => {
      const [newTodo] = await db
        .insert(todos)
        .values({
          title: body.title,
          completed: body.completed ?? false,
        })
        .returning();

      set.status = 201;
      return newTodo;
    },
    {
      body: t.Object({
        title: t.String({ minLength: 1, maxLength: 200 }),
        completed: t.Optional(t.Boolean()),
      }),
      detail: {
        tags: ["Todos"],
        summary: "Create a new todo",
        description: "Create a new todo item with title and optional completed status",
      },
    }
  )

  // PUT /todos/:id - update todo
  .put(
    "/:id",
    async ({ params, body, set }) => {
      const id = parseInt(params.id);
      if (isNaN(id)) {
        set.status = 400;
        return { error: "Invalid ID format" };
      }

      const existing = await db.select().from(todos).where(eq(todos.id, id));
      if (existing.length === 0) {
        set.status = 404;
        return { error: "Todo not found" };
      }

      const [updatedTodo] = await db
        .update(todos)
        .set({
          title: body.title,
          completed: body.completed,
          updatedAt: new Date(),
        })
        .where(eq(todos.id, id))
        .returning();

      return updatedTodo;
    },
    {
      params: t.Object({
        id: t.String(),
      }),
      body: t.Object({
        title: t.String({ minLength: 1, maxLength: 200 }),
        completed: t.Boolean(),
      }),
      detail: {
        tags: ["Todos"],
        summary: "Update a todo",
        description: "Update an existing todo item by ID",
      },
    }
  )

  // DELETE /todos/:id - delete todo
  .delete(
    "/:id",
    async ({ params, set }) => {
      const id = parseInt(params.id);
      if (isNaN(id)) {
        set.status = 400;
        return { error: "Invalid ID format" };
      }

      const existing = await db.select().from(todos).where(eq(todos.id, id));
      if (existing.length === 0) {
        set.status = 404;
        return { error: "Todo not found" };
      }

      await db.delete(todos).where(eq(todos.id, id));
      set.status = 204;
      return null;
    },
    {
      params: t.Object({
        id: t.String(),
      }),
      detail: {
        tags: ["Todos"],
        summary: "Delete a todo",
        description: "Delete a todo item by ID",
      },
    }
  );
