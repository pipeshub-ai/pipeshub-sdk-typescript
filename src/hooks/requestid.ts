/*
 * Stamp an x-request-id trace header onto every outbound SDK request, and give
 * every HTTP error the id to quote when reporting it.
 */

import { PipeshubError } from "../models/errors/pipeshub-error.js";
import { BeforeRequestContext, BeforeRequestHook } from "./types.js";

const REQUEST_ID_HEADER = "x-request-id";

export class RequestIDHook implements BeforeRequestHook {
  beforeRequest(_hookCtx: BeforeRequestContext, request: Request): Request {
    if (request.headers.get(REQUEST_ID_HEADER)) {
      return request;
    }
    // No user id in it: PipesHub writes this id on every log line.
    const random = crypto.randomUUID().replace(/-/g, "");
    request.headers.set(REQUEST_ID_HEADER, `sdk-ts-${random}`);
    return request;
  }
}

declare module "../models/errors/pipeshub-error.js" {
  interface PipeshubError {
    /** The id PipesHub logged the failed request under, to quote when reporting it. */
    readonly requestId: string | undefined;
  }
}

// PipeshubError is generated; the getter is attached here so regeneration keeps it.
Object.defineProperty(PipeshubError.prototype, "requestId", {
  get(this: PipeshubError): string | undefined {
    return this.headers.get(REQUEST_ID_HEADER) ?? undefined;
  },
  configurable: true,
});
