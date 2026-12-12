import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypeScript from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTypeScript,
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "third_party/**",
    "vendor/**", // Reviewed third-party source; tested by test:security.
    "src/components/liquid-glass/**", // Liquid Glass UI kit, copied verbatim (MIT); not ours to restyle.
    "next-env.d.ts",
  ]),
]);
