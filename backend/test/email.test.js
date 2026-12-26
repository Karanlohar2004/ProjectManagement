import test from "node:test";
import assert from "node:assert/strict";
import { sendEmail } from "../libs/send-email.js";

const send = () => sendEmail("user@example.org", "Test", "<p>Test</p>");

test("Brevo transactional mail", async (t) => {
  const original = process.env;
  process.env = { ...original, BREVO_API_KEY: " example ", FROM_EMAIL: "test@example.org" };
  t.after(() => { process.env = original; });
  const request = t.mock.method(globalThis, "fetch", async () =>
    Response.json({ messageId: "example-id" }, { status: 201 })
  );

  await t.test("submits a single HTML email", async () => {
    assert.equal(await send(), true);
    const [url, options] = request.mock.calls[0].arguments;
    assert.equal(url, "https://api.brevo.com/v3/smtp/email");
    assert.equal(options.method, "POST");
    assert.equal(options.headers["api-key"], "example");
    assert.deepEqual(JSON.parse(options.body), {
      sender: { name: "TaskHub", email: "test@example.org" },
      to: [{ email: "user@example.org" }],
      subject: "Test",
      htmlContent: "<p>Test</p>",
    });
  });

  for (const status of [401, 403, 429, 500, 201]) {
    await t.test("fails without a message ID for HTTP " + status, async () => {
      request.mock.mockImplementationOnce(async () => new Response("", { status }));
      assert.equal(await send(), false);
    });
  }

  await t.test("handles network errors without sending twice", async () => {
    const before = request.mock.callCount();
    request.mock.mockImplementationOnce(async () => { throw new Error("offline"); });
    assert.equal(await send(), false);
    assert.equal(request.mock.callCount(), before + 1);
  });

  for (const name of ["BREVO_API_KEY", "FROM_EMAIL"]) {
    await t.test("skips the request without " + name, async () => {
      const before = request.mock.callCount();
      const saved = process.env[name];
      delete process.env[name];
      assert.equal(await send(), false);
      process.env[name] = saved;
      assert.equal(request.mock.callCount(), before);
    });
  }
});
