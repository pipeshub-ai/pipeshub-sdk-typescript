import { describe, expect, test } from "vitest";
import { RequestIDHook } from "../hooks/requestid.js";
import { PipeshubError } from "../models/errors/pipeshub-error.js";

const jwt = (claims: object): string =>
  `x.${Buffer.from(JSON.stringify(claims)).toString("base64url")}.y`;
const send = (headers: Record<string, string>): Request =>
  new RequestIDHook().beforeRequest(
    {} as never,
    new Request("https://pipeshub.example/api", { headers }),
  );

describe("request id", () => {
  test("an sdk-ts id with no user id in it", () => {
    const id = send({ authorization: `Bearer ${jwt({ userId: "u-secret" })}` })
      .headers.get("x-request-id");
    expect(id).toMatch(/^sdk-ts-[0-9a-f]{32}$/);
    expect(id).not.toContain("u-secret");
  });

  test("an id the request already carries is kept", () => {
    expect(send({ "x-request-id": "web-outer" }).headers.get("x-request-id"))
      .toBe("web-outer");
  });

  test("an error has the id to quote", () => {
    const request = new Request("https://pipeshub.example/api");
    const answered = new Response("", {
      status: 500,
      headers: { "x-request-id": "sdk-ts-answered" },
    });
    const error = new PipeshubError("boom", {
      response: answered,
      request,
      body: "",
    });
    expect(error.requestId).toBe("sdk-ts-answered");
  });
});
