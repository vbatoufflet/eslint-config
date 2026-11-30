# Changelog

## 0.4.0 - 2026-11-30

* Add support for ESLint Stylistic 6
* Replace deprecated core `max-len` with `@stylistic/max-len`
* Require `@eslint/compat` and `typescript-eslint` peers used by the package
  entry point
* Restrict the TypeScript peer range to supported versions
* Enforce property syntax for TypeScript function signatures
* Fix exported config typings for ESLint 10

## 0.3.0 - 2026-07-18

* Enforce inline type imports with `@typescript-eslint/consistent-type-imports`
* Tighten `@typescript-eslint/no-use-before-define` from warning to error with
  explicit options
* Add duplicate import and max line length rules to the JavaScript config
* Disable `perfectionist/sort-modules`
* Broaden peer dependency support to compatible ESLint 9 and TypeScript 5.8
  releases

## 0.2.1 - 2026-04-26

* Fix missing `@eslint/js` peer dependency declaration

## 0.2.0 - 2026-04-26

* Update dependencies and peer dependencies to their latest major versions
* Add TypeScript 6 compatibility for declaration builds and typed linting

## 0.1.1 - 2025-08-25

* Handle pipe override in `@stylistic/operator-linebreak` rule

## 0.1.0 - 2025-08-19

Initial release
