import Fastify from "fastify";

type User = { id: number; name: string; email: string; signedUpAt: string };

const users: User[] = Array.from({ length: 137 }, (_, i) => ({
  id: i + 1,
  name: `User ${i + 1}`,
  email: `user${i + 1}@example.com`,
  signedUpAt: new Date(Date.UTC(2024, 0, 1 + i)).toISOString().slice(0, 10),
}));

const app = Fastify();

app.get<{ Querystring: { page?: string; pageSize?: string } }>("/api/users", async (request) => {
  const page = Number(request.query.page ?? 1);
  const pageSize = Number(request.query.pageSize ?? 10);
  const start = (page - 1) * pageSize;

  await new Promise((resolve) => setTimeout(resolve, 2000));

  return { rows: users.slice(start, start + pageSize), total: users.length };
});

await app.listen({ port: 3000 });
