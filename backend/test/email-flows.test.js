import test from "node:test";
import assert from "node:assert/strict";
import User from "../models/user.js";
import Workspace from "../models/workspace.js";
import Verification from "../models/verification.js";
import Invite from "../models/workspace-invite.js";

process.env.ARCJET_KEY = "ajkey_test";
process.env.BREVO_API_KEY = "mock";
process.env.FROM_EMAIL = "sender@example.org";
process.env.JWT_SECRET = "test-only";
process.env.FRONTEND_URL = "https://example.org";

const { resetPasswordRequest } = await import("../controllers/auth-controller.js");
const { inviteUserToWorkspace } = await import("../controllers/workspace.js");

for (const [handler, model, path] of [
  [resetPasswordRequest, Verification, "/reset-password?token="],
  [inviteUserToWorkspace, Invite, "/workspace-invite/space?tk="],
]) {
  test(handler.name + " allows retries only after failure", async (t) => {
    let record;
    t.mock.method(User, "findOne", async () => ({ _id: "user", isEmailVerified: true }));
    t.mock.method(Workspace, "findById", async () => ({
      _id: "space", name: "Example", members: [{ user: "owner", role: "owner" }],
    }));
    t.mock.method(model, "findOne", async () => record);
    t.mock.method(model, "create", async (data) => {
      record = { ...data, _id: "new" };
      return record;
    });
    t.mock.method(model, "deleteOne", async (filter) => {
      assert.deepEqual(filter, { _id: "new" });
      record = null;
    });
    const request = t.mock.method(globalThis, "fetch", async () =>
      Response.json({ messageId: "accepted" }, { status: 201 })
    );
    request.mock.mockImplementationOnce(async () =>
      Response.json({ code: "unauthorized" }, { status: 401 })
    );

    const run = async () => {
      const req = {
        params: { workspaceId: "space" },
        user: { _id: "owner" },
        body: { email: "user@example.org", role: "member" },
      };
      const res = { status(code) { this.code = code; return this; }, json() {} };
      await handler(req, res);
      return res.code;
    };

    assert.equal(await run(), 502);
    assert.equal(record, null);
    assert.equal(await run(), 200);
    const mail = JSON.parse(request.mock.calls[1].arguments[1].body);
    assert.ok(mail.htmlContent.includes(process.env.FRONTEND_URL + path + record.token));
    assert.equal(await run(), 400);
    assert.equal(request.mock.callCount(), 2);
  });
}
