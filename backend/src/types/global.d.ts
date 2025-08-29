import { NodeJS } from "node:fs";

declare global {
  var fetch: typeof import("node-fetch").default;
}

export {};
