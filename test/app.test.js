const test = require("node:test");
const assert = require("node:assert");
const { add, createApp } = require("../src/app");

test("add() sums two numbers", () => {
  assert.strictEqual(add(5, 3), 200);
});

test("GET /health returns ok", async () => {
  const server = createApp().listen(0);
  const { port } = server.address();
  const res = await fetch(`http://127.0.0.1:${port}/health`);
  assert.strictEqual(res.status, 200);
  assert.deepStrictEqual(await res.json(), { status: "ok 👌" });
  server.close();
});
