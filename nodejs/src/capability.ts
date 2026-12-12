import { createCsharpNodejsProviderPackage } from "./provider/package.js";

export function createTsonicPlugin() {
  return createCsharpNodejsProviderPackage();
}
