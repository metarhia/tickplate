# Changelog

## [Unreleased][unreleased]

- Fix rendering of repeated and integer-like placeholder names
- Fix expected output in README examples
- Simplify placeholder parsing, package `exports`, and tooling config
- CI: add node.js 26, run lint and type checks in a separate job
- Update dependencies

## [1.1.0][] - 2026-03-08

- Remove metautil dependency; library is now zero-dependency
- Treat null/undefined values argument as empty object
- Add package `exports` field for modern Node.js
- Improve TypeScript declarations (TemplateStringsArray, TickplateTemplate)
- Refactor tests to node:test with `test()`
- Add edge-case tests (null/undefined, empty template, single placeholder)
- CI: run on push to master
- README: API docs, ESM example, zero-dependency note

## [1.0.9][] - 2025-12-17

- Add node.js 24 and 25 to CI, remove 21
- Update dependencies

## [1.0.8][] - 2023-11-20

- Support default values
- Support delimiter passed in options

## [1.0.7][] - 2023-04-29

- Drop node.js 14 support, add node.js 20
- Convert package_lock.json to lockfileVersion 2
- Update dependencies

## [1.0.6][] - 2023-02-20

- Package maintenance

## [1.0.5][] - 2022-07-07

- Package maintenance

## [1.0.4][] - 2022-05-12

- Package maintenance

## [1.0.3][] - 2021-07-17

- Fix d.ts typings and include typings to package publishing files
- Chore: update package files, copyrights, links

## [1.0.2][] - 2021-07-15

- Add d.ts typings
- Package maintenance

## [1.0.1][] - 2021-06-14

- Refresh package (dependencies, ci, badges, code style)

## [1.0.0][] - 2020-12-16

- Reflect data structures to template with tick syntax

## [0.0.x][] Pre-release versions

[unreleased]: https://github.com/metarhia/tickplate/compare/v1.1.0...HEAD
[1.1.0]: https://github.com/metarhia/tickplate/compare/v1.0.9...v1.1.0
[1.0.9]: https://github.com/metarhia/tickplate/compare/v1.0.8...v1.0.9
[1.0.8]: https://github.com/metarhia/tickplate/compare/v1.0.7...v1.0.8
[1.0.7]: https://github.com/metarhia/tickplate/compare/v1.0.6...v1.0.7
[1.0.6]: https://github.com/metarhia/tickplate/compare/v1.0.5...v1.0.6
[1.0.5]: https://github.com/metarhia/tickplate/compare/v1.0.4...v1.0.5
[1.0.4]: https://github.com/metarhia/tickplate/compare/v1.0.3...v1.0.4
[1.0.3]: https://github.com/metarhia/tickplate/compare/v1.0.2...v1.0.3
[1.0.2]: https://github.com/metarhia/tickplate/compare/v1.0.1...v1.0.2
[1.0.1]: https://github.com/metarhia/tickplate/compare/v1.0.0...v1.0.1
[1.0.0]: https://github.com/metarhia/tickplate/compare/v0.0.x...v1.0.0
[0.0.x]: https://github.com/metarhia/tickplate/releases/tag/v0.0.x
