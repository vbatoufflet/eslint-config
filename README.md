# eslint-config

This package provides a reusable ESLint configuration with JavaScript and
TypeScript support.

## Usage

Get started by installing the required packages:

```bash
npm install --save-dev eslint @batou.dev/eslint-config
```

Then, if you use JavaScript, configure your `eslint.config.mjs` file:

```javascript
import batou from "@batou.dev/eslint-config";
import { defineConfig } from "eslint/config";

export default defineConfig(
  batou.gitignore(import.meta.url),
  ...batou.configs.javascript,
);
```

For TypeScript, configure your `eslint.config.ts` file:

```typescript
import batou from "@batou.dev/eslint-config";
import { defineConfig } from "eslint/config";

export default defineConfig(
  batou.gitignore(import.meta.url),
  ...batou.configs.javascript,
  ...batou.configs.typescriptTypeChecked,
  // or ...batou.configs.typescript for syntax-only linting (omit
  // languageOptions below)
  {
    languageOptions: {
      parserOptions: {
        projectService: true,
      },
    },
  },
);
```

## Links

* [Changelog][0]
* [npm package][1]

## License

This code is licensed and distributed under the term of the [MIT][2] license.

[0]: https://github.com/vbatoufflet/eslint-config/blob/main/CHANGELOG.md
[1]: https://www.npmjs.com/package/@batou.dev/eslint-config
[2]: https://github.com/vbatoufflet/eslint-config/blob/main/LICENSE
