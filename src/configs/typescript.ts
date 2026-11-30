import ts from "typescript-eslint";

type ConfigArray = typeof ts.configs.recommended;

const commonRules: ConfigArray = [
  {
    rules: {
      "@typescript-eslint/consistent-type-imports": [
        "error",
        {
          fixStyle: "inline-type-imports",
          prefer: "type-imports",
        },
      ],
      "@typescript-eslint/method-signature-style": ["error", "property"],
      "@typescript-eslint/naming-convention": [
        "error",
        {
          selector: "enumMember",
          format: ["UPPER_CASE"],
        },
        {
          selector: "typeLike",
          format: ["PascalCase"],
        },
        {
          selector: "variableLike",
          format: ["camelCase"],
          leadingUnderscore: "allow",
        },
      ],
      "no-use-before-define": "off",
      "@typescript-eslint/no-use-before-define": [
        "error",
        {
          functions: false,
          classes: true,
          variables: true,
          allowNamedExports: true,
          enums: true,
          typedefs: false,
          ignoreTypeReferences: true,
        },
      ],
    },
  },
];

export const typescript: ConfigArray = [
  ...ts.configs.recommended,
  ...ts.configs.stylistic,
  ...commonRules,
];

export const typescriptTypeChecked: ConfigArray = [
  ...ts.configs.recommendedTypeChecked,
  ...ts.configs.stylisticTypeChecked,
  ...commonRules,
  {
    rules: {
      "@typescript-eslint/no-unnecessary-condition": "error",
    },
  },
];
