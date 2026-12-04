# Changelog

All notable changes to this project will be documented in this file. See [commit-and-tag-version](https://github.com/absolute-version/commit-and-tag-version) for commit guidelines.

## [4.2.1](https://github.com/battis/qui-cli/compare/plugin/4.2.0...plugin/4.2.1) (2026-12-04)

### Bug Fixes

* bump dependencies ([2c9339c](https://github.com/battis/qui-cli/commit/2c9339c52490d4b4c08a15c1d98961078f5a7e4b))
## [4.2.0](https://github.com/battis/qui-cli/compare/plugin/4.1.2...plugin/4.2.0) (2026-08-01)

### Features

* add documentation hook to plugins ([cfbee3c](https://github.com/battis/qui-cli/commit/cfbee3c95ddd6be0faffe7f3524e35d33914b906))

### Bug Fixes

* args passed to init() hook are now typed correctly ([10a397e](https://github.com/battis/qui-cli/commit/10a397e0b23c4c99a2d72ff9b0f7b9834470fad6)), closes [#36](https://github.com/battis/qui-cli/issues/36)
* expected args are union of config types ([6f6f862](https://github.com/battis/qui-cli/commit/6f6f862b09b300e9468d70f14bcf39467b67cf8e))
## [4.2.0-0](https://github.com/battis/qui-cli/compare/plugin/4.1.2...plugin/4.2.0-0) (2026-07-08)


### Features

* add documentation hook to plugins ([cfbee3c](https://github.com/battis/qui-cli/commit/cfbee3c95ddd6be0faffe7f3524e35d33914b906))


### Bug Fixes

* args passed to init() hook are now typed correctly ([10a397e](https://github.com/battis/qui-cli/commit/10a397e0b23c4c99a2d72ff9b0f7b9834470fad6)), closes [#36](https://github.com/battis/qui-cli/issues/36)
* expected args are union of config types ([6f6f862](https://github.com/battis/qui-cli/commit/6f6f862b09b300e9468d70f14bcf39467b67cf8e))

## [4.1.2](https://github.com/battis/qui-cli/compare/plugin/4.1.1...plugin/4.1.2) (2026-04-27)


### Bug Fixes

* explicitly move to Node LTS (as opposed to implicitly) ([5381e1d](https://github.com/battis/qui-cli/commit/5381e1dddf90b59563e05700a548fdaaae76bebb))
* more detail on duplicate plugin error ([900c500](https://github.com/battis/qui-cli/commit/900c500ac6ffbc9406f0114daddc169e371ff830))

## [4.1.1](https://github.com/battis/qui-cli/compare/plugin/4.1.0...plugin/4.1.1) (2026-03-10)

Update README

## [4.1.0](https://github.com/battis/qui-cli/compare/plugin/4.0.0...plugin/4.1.0) (2026-01-18)

### Features

- deprecated Plugin.hydrate() ([4194966](https://github.com/battis/qui-cli/commit/41949660396847f2560675242aed460370a3b7b4))
- simple Plugin.Conf.defaultHook() factory ([ee881f6](https://github.com/battis/qui-cli/commit/ee881f6bf91b39876dc05a49f434260725e52301))

### Bug Fixes

- compile against Node.js v24 ([7b06b4f](https://github.com/battis/qui-cli/commit/7b06b4f4ac4f9688719041ab8b1d837b3a0ee214))
- no longer require ESM modules only as plugins ([cbf178c](https://github.com/battis/qui-cli/commit/cbf178c8a6f3cec49aff8b6de08fd547e66fb9f7))

## [4.0.0](https://github.com/battis/qui-cli/compare/plugin/3.0.0...plugin/4.0.0) (2025-11-07)

### ⚠ BREAKING CHANGES

- group arguments by plugin in usage
- auto-document default arg values

### revert

- group arguments by plugin in usage ([ec3d4bf](https://github.com/battis/qui-cli/commit/ec3d4bf6ef9c59a6da3ede8603554d2dcd2581ad))

### Features

- auto-document default arg values ([e01e157](https://github.com/battis/qui-cli/commit/e01e157f06a3a801628ca79366e3f0060be2322e))

## [3.0.0](https://github.com/battis/qui-cli/compare/plugin/2.4.2...plugin/3.0.0) (2025-08-02)

### ⚠ BREAKING CHANGES

- rename @battis/qui-cli.plugin --> @qui-cli/plugin

- rename @battis/qui-cli.plugin --> @qui-cli/plugin ([82033e6](https://github.com/battis/qui-cli/commit/82033e6d44db2a1cccca02da547f33fc63015ba9))

### Bug Fixes

- update dependencies to renamed @qui-cli/colors ([ff80e86](https://github.com/battis/qui-cli/commit/ff80e8625ef98834afdf04e57bfedb1906834e2b))
- update dependencies to renamed @qui-cli/core ([f834c5a](https://github.com/battis/qui-cli/commit/f834c5a475f908585f1e17865917a092516168a0))
- update dependencies to renamed @qui-cli/env ([5ff9ee8](https://github.com/battis/qui-cli/commit/5ff9ee844222dc4c73fd8cbdbfeaaa16541a158b))
- update dependencies to renamed @qui-cli/shell ([906bc22](https://github.com/battis/qui-cli/commit/906bc22776f1c96e4215d7aa509820f27a9de3ab))

## [2.4.2](https://github.com/battis/qui-cli/compare/plugin/2.4.1...plugin/2.4.2) (2025-06-28)

### Bug Fixes

- use a K.I.S.S. approach to determining package conflicts ([6d77af9](https://github.com/battis/qui-cli/commit/6d77af99b8764efe8c990f76796552dabe6f8b19))

## [2.4.1](https://github.com/battis/qui-cli/compare/plugin/2.4.0...plugin/2.4.1) (2025-06-23)

### Bug Fixes

- update peer dependency versions to minimum viable ([a776908](https://github.com/battis/qui-cli/commit/a7769085adef6da665da7a67cb143af1e0bba6be))

## [2.4.0](https://github.com/battis/qui-cli/compare/plugin/2.3.3...plugin/2.4.0) (2025-06-23)

### Features

- alternate plugin formats ([8edd1df](https://github.com/battis/qui-cli/commit/8edd1df21f34e7fa1e4b8eaec319aa3a844d47cf))
- no longer explicitly checking for circular dependencies ([06f427d](https://github.com/battis/qui-cli/commit/06f427d057b375bb3dc9420123e1f47dbbad2967))
- no longer internally tracking dependencies ([fdf2b17](https://github.com/battis/qui-cli/commit/fdf2b1718c10f4901881d74c3ffa3978f3a78757))
- src property no longer required for plugins ([5ccd2ab](https://github.com/battis/qui-cli/commit/5ccd2ab67b618ec7121dacacc9fbf059f163f3b8))

## [2.3.3](https://github.com/battis/qui-cli/compare/plugin/2.3.2...plugin/2.3.3) (2025-06-21)

### Bug Fixes

- allow imports to determine plugin order ([74063d1](https://github.com/battis/qui-cli/commit/74063d15a9ef8a4330dc6eefd26dfa28e1887edf))

## [2.3.2](https://github.com/battis/qui-cli/compare/plugin/2.3.1...plugin/2.3.2) (2025-06-18)

## [2.3.1](https://github.com/battis/qui-cli/compare/plugin/2.3.0...plugin/2.3.1) (2025-04-18)

### Bug Fixes

- **:** less restrictive plugin registration check ([749ac59](https://github.com/battis/qui-cli/commit/749ac59f763ea322dd9de628026ed01a24298221))

## [2.3.0](https://github.com/battis/qui-cli/compare/plugin/2.2.0...plugin/2.3.0) (2025-03-09)

### Features

- **plugin:** Registrar.reset() ([afe8bae](https://github.com/battis/qui-cli/commit/afe8bae79b57c3f5dd1d7e3cdbda2911d35665dd))

## [2.2.0](https://github.com/battis/qui-cli/compare/plugin/2.1.0...plugin/2.2.0) (2025-02-28)

### Features

- **plugin:** detect circular plugin dependencies ([3b6fd72](https://github.com/battis/qui-cli/commit/3b6fd7239b3e239324a317c4536bafbe0a49ccff))
- **plugin:** ExpectedArguments ([057bc5c](https://github.com/battis/qui-cli/commit/057bc5c4f1b0b55d51a2fe3bb8e9cd14ea731b05))
- **plugin:** expose Plugin.AccumulatedResults ([fb18e58](https://github.com/battis/qui-cli/commit/fb18e58adf3fa0439ebc46a2bb521ce625c00fd6))
- **plugin:** run() hook ([ce67be9](https://github.com/battis/qui-cli/commit/ce67be9cddb1db23d351966f48f652d44f95894b))

## [2.1.0](https://github.com/battis/qui-cli/compare/plugin/2.0.0...plugin/2.1.0) (2025-02-23)

### Features

- **plugin:** list registered() plugins ([2aa8097](https://github.com/battis/qui-cli/commit/2aa8097c01a52971c21815424d9c2b8cae28b9c7))
- **plugin:** return registered() plugins sorted in load order ([e057251](https://github.com/battis/qui-cli/commit/e05725100c9d66dbb409657f2e8fe5f828b069df))

## [2.0.0](https://github.com/battis/qui-cli/compare/plugin/1.0.0...plugin/2.0.0) (2025-02-23)

### ⚠ BREAKING CHANGES

- **plugin:** async hooks

### Features

- **plugin:** async hooks ([8b8a1e4](https://github.com/battis/qui-cli/commit/8b8a1e48938a9be19adc700571350d04b5fc49b9))

## [1.0.0](https://github.com/battis/qui-cli/compare/plugin/0.1.2...plugin/1.0.0) (2025-02-21)

### ⚠ BREAKING CHANGES

- **plugin:** plugin modules and Plugin.Registrar
- **plugin:** merge() options

### Features

- **plugin:** merge() options ([a9b55c5](https://github.com/battis/qui-cli/commit/a9b55c53e7d41ffa13648765b8308046132e79d9))
- **plugin:** plugin modules and Plugin.Registrar ([4f95013](https://github.com/battis/qui-cli/commit/4f95013c1d21e01545346f957b87ca2d551eec77)), closes [#15](https://github.com/battis/qui-cli/issues/15)

## 0.1.2

### Patch Changes

- 6badb2b: fix(?) incompatibility with v0.7.x scripts

## 0.1.1

### Patch Changes

- a259210: fix init (with janky literals)

## 0.1.0

### Minor Changes

- 97d48ef: refactored for plugin architecture
