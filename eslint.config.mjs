import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

// eslint-config-next 16 ships flat config, so FlatCompat is no longer needed.
// Its default ignores (.next, out, build, next-env.d.ts) come with it.
const eslintConfig = [...nextVitals, ...nextTs];

export default eslintConfig;
