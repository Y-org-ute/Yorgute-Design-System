declare const process: { env?: { NODE_ENV?: string } } | undefined;

/** true fora de produção. Seguro no navegador sem bundler (onde `process` não existe). */
export function isDev() {
  return typeof process === "undefined" || process?.env?.NODE_ENV !== "production";
}
