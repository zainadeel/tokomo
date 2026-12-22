# Changelog

All notable changes to `@ds-mo/tokens` are documented here.

Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).
Versioning follows [Semantic Versioning](https://semver.org/).

---

## [10.4.1](https://github.com/zainadeel/tokomo/compare/v10.4.0...v10.4.1) (2026-12-22)


### Fixed

* **tokens:** make zero-length and no-shadow tokens combinable ([230c4f5](https://github.com/zainadeel/tokomo/commit/230c4f5bf03166419f17d50b386343319eab8230))
* **tokens:** make zero-length and no-shadow tokens combinable ([1fa00b9](https://github.com/zainadeel/tokomo/commit/1fa00b9b69e01b33ec04ea49eefae4a74a5500db))

## [10.4.0](https://github.com/zainadeel/tokomo/compare/v10.3.1...v10.4.0) (2026-12-18)


### Added

* **colors:** add @ds-mo/tokens/ramps for chart scales beyond the data tokens ([c20c6ba](https://github.com/zainadeel/tokomo/commit/c20c6ba365ac574c868307f6fd046baaa5f03279))
* **colors:** add 1-step sequence and 3-step diverging data tokens ([16ae672](https://github.com/zainadeel/tokomo/commit/16ae6726c70cb5f0c0e2ea34a338b0568580ae0e))
* **colors:** add chart ramps and new data sequence/diverging tokens ([b07725b](https://github.com/zainadeel/tokomo/commit/b07725bae95506f497b199b6f9cd3e0610afc3e4))
* **colors:** output oklch from ramps by default with a hex fallback ([1577f44](https://github.com/zainadeel/tokomo/commit/1577f4463d369bded452a51e9e258ae8d5e65b86))


### Fixed

* **colors:** point dark diverging-blue-orange-7-5 at orange faint ([8223197](https://github.com/zainadeel/tokomo/commit/822319783d6251723dc990a6d1260304bf794aba))

## [10.3.1](https://github.com/zainadeel/tokomo/compare/v10.3.0...v10.3.1) (2026-12-18)


### Documentation

* **agent:** document root opacity as the disabled-control treatment ([701daab](https://github.com/zainadeel/tokomo/commit/701daab91535164854097942ac61c3db31854038))
* **agent:** document root opacity as the disabled-control treatment ([5a67fb2](https://github.com/zainadeel/tokomo/commit/5a67fb2e7f7186f1b75f5c54d93e8524543297d7))

## [10.3.0](https://github.com/zainadeel/tokomo/compare/v10.2.0...v10.3.0) (2026-12-03)


### Added

* **colors:** retune light safety score and record its contrast exception ([a47f31c](https://github.com/zainadeel/tokomo/commit/a47f31cc78ae61363e4ce4015d9666651e5ad7cf))
* **dimensions:** add mobile size-icon 3xl and 4xl tokens ([9858c47](https://github.com/zainadeel/tokomo/commit/9858c479bb413763fd1bf63223c827fd1a4f40cc))
* retune light safety score and add mobile icon sizes ([1dab9e3](https://github.com/zainadeel/tokomo/commit/1dab9e3467ae4db7695d94ffcd450a72513d6cc6))

## [10.2.0](https://github.com/zainadeel/tokomo/compare/v10.1.0...v10.2.0) (2026-12-02)


### Added

* **colors:** add media overlay token and align interaction scopes ([25a6cba](https://github.com/zainadeel/tokomo/commit/25a6cba337c446c7bb29fc6f31ff05792706ff7f))
* **colors:** add media overlay token and align interaction scopes ([bb940da](https://github.com/zainadeel/tokomo/commit/bb940da58b3862a302272dbb9ce22de2b63ff50f))

## [10.1.0](https://github.com/zainadeel/tokomo/compare/v10.0.0...v10.1.0) (2026-12-01)


### Added

* **dimensions:** add space 225, size 350/450, and card width xl/2xl tokens ([8d1f55f](https://github.com/zainadeel/tokomo/commit/8d1f55f4dc0d166cb39695d5bb8088234a6de965))
* **dimensions:** add space 225, size 350/450, and card width xl/2xl tokens ([a458100](https://github.com/zainadeel/tokomo/commit/a458100aed00a7eaf7930b3f53194b4f9c5f81da))

## [10.0.0](https://github.com/zainadeel/tokomo/compare/v9.1.0...v10.0.0) (2026-11-05)


### ⚠ BREAKING CHANGES

* the mobile text style mobile/display/display is renamed to mobile/display/small (values unchanged). Native consumers must update references to the old name.

### Added

* add mobile display large/medium and title extra-large styles ([9135b52](https://github.com/zainadeel/tokomo/commit/9135b52035b37386fb160c06c5b0ec5b97632030))

## [9.1.0](https://github.com/zainadeel/tokomo/compare/v9.0.0...v9.1.0) (2026-10-13)


### Added

* **mobile:** add a native token export ([3b1be29](https://github.com/zainadeel/tokomo/commit/3b1be2925548a4edc332d862df432ce99939bb44))
* **mobile:** add a native token export ([827b7aa](https://github.com/zainadeel/tokomo/commit/827b7aa4cade375114bbbc9c33688f62290fedcd))


### Documentation

* **mobile:** clarify public token visibility ([fb7af20](https://github.com/zainadeel/tokomo/commit/fb7af20877549fd8d376a26dfa9856e19f091f53))

## [9.0.0](https://github.com/zainadeel/tokomo/compare/v8.0.1...v9.0.0) (2026-10-03)


### ⚠ BREAKING CHANGES

* **colors:** replace --color-translucent-translucent with --color-translucent-background and colorTranslucentTranslucent with colorTranslucentBackground. Values are unchanged.
* remove the utilities export and stylesheet. Consumers must remove utilities imports and replace helper-class usage with application or component styles.

### Fixed

* **colors:** rename translucent surface to background ([f2505fb](https://github.com/zainadeel/tokomo/commit/f2505fbe00d96c7c7c18c3e7d59b3a6fc0e00a51))


### Changed

* remove generic CSS utilities ([d10f272](https://github.com/zainadeel/tokomo/commit/d10f2722df052231c69f4b10ddcfdd4e9f5cebf5))


### Documentation

* clarify document-root token theming ([8b6d546](https://github.com/zainadeel/tokomo/commit/8b6d546ff33f13df368bdb6e88aba1d9edef6f20))
* qualify translucent contrast and add backdrop recipe ([c8245a2](https://github.com/zainadeel/tokomo/commit/c8245a290b881623ee9bc2af264b55867875f1c8))

## [8.0.1](https://github.com/zainadeel/tokomo/compare/v8.0.0...v8.0.1) (2026-09-28)


### Fixed

* **docs:** unify site navigation and theme preferences ([#156](https://github.com/zainadeel/tokomo/issues/156)) ([8a6bcb2](https://github.com/zainadeel/tokomo/commit/8a6bcb225f4088ab915c5152f89b7e32b74f11b5))

## [8.0.0](https://github.com/zainadeel/tokomo/compare/v7.0.0...v8.0.0) (2026-09-24)


### ⚠ BREAKING CHANGES

* **colors:** consolidate map marker tokens ([#154](https://github.com/zainadeel/tokomo/issues/154))

### Added

* **colors:** consolidate map marker tokens ([#154](https://github.com/zainadeel/tokomo/issues/154)) ([f2950c9](https://github.com/zainadeel/tokomo/commit/f2950c93adf41cc5d1e02f714728a646694ebad8))

## [7.0.0](https://github.com/zainadeel/tokomo/compare/v6.9.0...v7.0.0) (2026-09-24)


### ⚠ BREAKING CHANGES

* **docs:** consolidate usage guidance into the agent contract and refresh the docs site ([#152](https://github.com/zainadeel/tokomo/issues/152))

### Added

* **docs:** consolidate usage guidance into the agent contract and refresh the docs site ([#152](https://github.com/zainadeel/tokomo/issues/152)) ([669a48f](https://github.com/zainadeel/tokomo/commit/669a48f42496f62cb5cac006de87decb62e5a207))

## [6.9.0](https://github.com/zainadeel/tokomo/compare/v6.8.0...v6.9.0) (2026-09-23)


### Added

* **docs:** render color graph groups as square grids ([#150](https://github.com/zainadeel/tokomo/issues/150)) ([bb9d47f](https://github.com/zainadeel/tokomo/commit/bb9d47f92c9d2aab8db2d4f7a99b41dd152fffb0))

## [6.8.0](https://github.com/zainadeel/tokomo/compare/v6.7.0...v6.8.0) (2026-09-22)


### Added

* **docs:** expand color graph relationships ([#148](https://github.com/zainadeel/tokomo/issues/148)) ([62792bc](https://github.com/zainadeel/tokomo/commit/62792bcf7c7a8a23e85d94366c54a6a8804861bc))

## [6.7.0](https://github.com/zainadeel/tokomo/compare/v6.6.1...v6.7.0) (2026-09-22)


### Added

* **docs:** add interactive color graph ([#146](https://github.com/zainadeel/tokomo/issues/146)) ([1396ff9](https://github.com/zainadeel/tokomo/commit/1396ff9e6e9fba841aa282cc9619d4446b8078cd))

## [6.6.1](https://github.com/zainadeel/tokomo/compare/v6.6.0...v6.6.1) (2026-09-17)


### Fixed

* **colors:** retune chrome background alphas from figma export ([#144](https://github.com/zainadeel/tokomo/issues/144)) ([bd51d35](https://github.com/zainadeel/tokomo/commit/bd51d356d85ee38901f3cdcff79182dbe676809d))

## [6.6.0](https://github.com/zainadeel/tokomo/compare/v6.5.2...v6.6.0) (2026-09-17)


### Added

* **colors:** add chrome semantic color family from figma export ([#142](https://github.com/zainadeel/tokomo/issues/142)) ([7483523](https://github.com/zainadeel/tokomo/commit/7483523d59b7bd10118071daeeb537d5ceed6c46))

## [6.5.2](https://github.com/zainadeel/tokomo/compare/v6.5.1...v6.5.2) (2026-09-16)


### Fixed

* **globals:** preserve component focus ownership ([#140](https://github.com/zainadeel/tokomo/issues/140)) ([a4d9d96](https://github.com/zainadeel/tokomo/commit/a4d9d96556965c70246ad90b919169ba34f8dad7))

## [6.5.1](https://github.com/zainadeel/tokomo/compare/v6.5.0...v6.5.1) (2026-08-31)


### Changed

* compile tokens from normalized graph ([#136](https://github.com/zainadeel/tokomo/issues/136)) ([0a27053](https://github.com/zainadeel/tokomo/commit/0a270530be10d188ffb134bdcf8cd411444a8eef)), closes [#135](https://github.com/zainadeel/tokomo/issues/135)

## [6.5.0](https://github.com/zainadeel/tokomo/compare/v6.4.0...v6.5.0) (2026-08-18)


### Added

* **colors:** resolve selected-state contrast and restructure driver-status ([#133](https://github.com/zainadeel/tokomo/issues/133)) ([4476b0e](https://github.com/zainadeel/tokomo/commit/4476b0eaeeb75923214260aaef423680e7f43063))

## [6.4.0](https://github.com/zainadeel/tokomo/compare/v6.3.1...v6.4.0) (2026-08-18)


### Added

* **colors:** add selected-state contrast matrix to report:contrast ([#131](https://github.com/zainadeel/tokomo/issues/131)) ([dfd3846](https://github.com/zainadeel/tokomo/commit/dfd3846119fee3a2a52b837f2b83856d0431a02e))

## [6.3.1](https://github.com/zainadeel/tokomo/compare/v6.3.0...v6.3.1) (2026-08-17)


### Fixed

* **typography:** align font sizes with Figma ([#128](https://github.com/zainadeel/tokomo/issues/128)) ([1f2e039](https://github.com/zainadeel/tokomo/commit/1f2e0391acd0da506c89d44d78e80a027c6078ea))

## [6.3.0](https://github.com/zainadeel/tokomo/compare/v6.2.2...v6.3.0) (2026-08-17)


### Added

* **colors:** add selected-state tokens for color-intent surfaces ([#126](https://github.com/zainadeel/tokomo/issues/126)) ([f8a14be](https://github.com/zainadeel/tokomo/commit/f8a14be730f11fe1aa12baac73416012d589b4e3))

## [6.2.2](https://github.com/zainadeel/tokomo/compare/v6.2.1...v6.2.2) (2026-08-14)


### Documentation

* refactor token guidance pages ([#124](https://github.com/zainadeel/tokomo/issues/124)) ([5a7a9c1](https://github.com/zainadeel/tokomo/commit/5a7a9c1ab2866d4b97dace5786ebd0f656a7d701))

## [6.2.1](https://github.com/zainadeel/tokomo/compare/v6.2.0...v6.2.1) (2026-08-12)


### Fixed

* rename ui font-family token to --typography-font-family-ui ([#122](https://github.com/zainadeel/tokomo/issues/122)) ([529898b](https://github.com/zainadeel/tokomo/commit/529898b0bcdff0a8c95e001556e438e5baf69b25))

## [6.2.0](https://github.com/zainadeel/tokomo/compare/v6.1.0...v6.2.0) (2026-08-12)


### Added

* publish font-family tokens for ui and code ([#120](https://github.com/zainadeel/tokomo/issues/120)) ([1ae8441](https://github.com/zainadeel/tokomo/commit/1ae8441b53d8dabeb6704b250b56cf0c6bec1611))

## [6.1.0](https://github.com/zainadeel/tokomo/compare/v6.0.2...v6.1.0) (2026-08-08)


### Added

* **docs:** publish generalized token usage guidance ([#118](https://github.com/zainadeel/tokomo/issues/118)) ([44dcbfd](https://github.com/zainadeel/tokomo/commit/44dcbfd65d98f43c1a78f9919ade90cb7372e810))

## [6.0.2](https://github.com/zainadeel/tokomo/compare/v6.0.1...v6.0.2) (2026-08-05)


### Fixed

* lighten elevation shadow/highlight color and widen stroke to 1px ([#114](https://github.com/zainadeel/tokomo/issues/114)) ([daaf7a5](https://github.com/zainadeel/tokomo/commit/daaf7a513dfb0888c58098e0d9dbcf27a900db34))

## [6.0.1](https://github.com/zainadeel/tokomo/compare/v6.0.0...v6.0.1) (2026-08-05)


### Fixed

* **colors:** rework safety score foregrounds and interaction overlays ([#112](https://github.com/zainadeel/tokomo/issues/112)) ([8942bb8](https://github.com/zainadeel/tokomo/commit/8942bb88fec9493e47a24b8015fc0dc3b9cea728))

## [6.0.0](https://github.com/zainadeel/tokomo/compare/v5.1.2...v6.0.0) (2026-08-05)


### ⚠ BREAKING CHANGES

* hand text styles to ds-text and rework effects previews ([#109](https://github.com/zainadeel/tokomo/issues/109))

### Added

* hand text styles to ds-text and rework effects previews ([#109](https://github.com/zainadeel/tokomo/issues/109)) ([76ddac9](https://github.com/zainadeel/tokomo/commit/76ddac9bedf8ebc87ab1d0dd247dda0ae1e33a53))

## [5.1.2](https://github.com/zainadeel/tokomo/compare/v5.1.1...v5.1.2) (2026-08-04)


### Fixed

* **tokens:** update line-height and icon size 3xl to 56 ([#107](https://github.com/zainadeel/tokomo/issues/107)) ([0ec99f8](https://github.com/zainadeel/tokomo/commit/0ec99f8fbc4242ed383fcbff4966108827cc8bd4))

## [5.1.1](https://github.com/zainadeel/tokomo/compare/v5.1.0...v5.1.1) (2026-07-31)


### Fixed

* **colors:** update safety-score foreground on-fair token ([#104](https://github.com/zainadeel/tokomo/issues/104)) ([958a3ba](https://github.com/zainadeel/tokomo/commit/958a3baf4972d817bbacd1108b3add6dd0936274))

## [5.1.0](https://github.com/zainadeel/tokomo/compare/v5.0.0...v5.1.0) (2026-07-30)


### Added

* **effects:** add opacity low/medium/high tokens ([#102](https://github.com/zainadeel/tokomo/issues/102)) ([b169d99](https://github.com/zainadeel/tokomo/commit/b169d99c3a5c0917dddd498daf7ba6ee6cdbb113))

## [5.0.0](https://github.com/zainadeel/tokomo/compare/v4.0.1...v5.0.0) (2026-07-29)


### ⚠ BREAKING CHANGES

* **colors:** align border ladder, lift contrast floors, and add APCA diagnostics ([#100](https://github.com/zainadeel/tokomo/issues/100))

### Added

* **colors:** align border ladder, lift contrast floors, and add APCA diagnostics ([#100](https://github.com/zainadeel/tokomo/issues/100)) ([036689c](https://github.com/zainadeel/tokomo/commit/036689c8c6eb2cc7253fe2b175bbeeb42ce50ee5))

## [4.0.1](https://github.com/zainadeel/tokomo/compare/v4.0.0...v4.0.1) (2026-07-29)


### Fixed

* **colors:** align always-dark tokens with dark reference variables ([#98](https://github.com/zainadeel/tokomo/issues/98)) ([ae7aa4c](https://github.com/zainadeel/tokomo/commit/ae7aa4c42ac5f0c67ff20b5e491175b67009ad1f))

## [4.0.0](https://github.com/zainadeel/tokomo/compare/v3.1.1...v4.0.0) (2026-07-28)


### ⚠ BREAKING CHANGES

* **colors:** retune blue/cyan strong tones and realign oklch parity ([#96](https://github.com/zainadeel/tokomo/issues/96))

### Added

* **colors:** retune blue/cyan strong tones and realign oklch parity ([#96](https://github.com/zainadeel/tokomo/issues/96)) ([81748c3](https://github.com/zainadeel/tokomo/commit/81748c396ed32536cbe8aaacac556fcedbe0f1a1))

## [3.1.1](https://github.com/zainadeel/tokomo/compare/v3.1.0...v3.1.1) (2026-07-16)


### Fixed

* **colors:** update on-bold/on-medium active interaction token values ([#94](https://github.com/zainadeel/tokomo/issues/94)) ([d154ce3](https://github.com/zainadeel/tokomo/commit/d154ce36262b133c89e2608eaf6ac113923f1f4d))

## [3.1.0](https://github.com/zainadeel/tokomo/compare/v3.0.1...v3.1.0) (2026-07-15)


### Added

* **colors:** add active brand interaction token ([#92](https://github.com/zainadeel/tokomo/issues/92)) ([47dcb0e](https://github.com/zainadeel/tokomo/commit/47dcb0e99bfbcd527e2eb090a5b8b0064cd9efc5))

## [3.0.1](https://github.com/zainadeel/tokomo/compare/v3.0.0...v3.0.1) (2026-07-13)


### Fixed

* **colors:** update active interaction token values ([#90](https://github.com/zainadeel/tokomo/issues/90)) ([c1a2df0](https://github.com/zainadeel/tokomo/commit/c1a2df016ca5706c7918d06c17388c764e4a9a6b))

## [3.0.0](https://github.com/zainadeel/tokomo/compare/v2.15.0...v3.0.0) (2026-07-13)


### ⚠ BREAKING CHANGES

* **colors:** reorganize semantic color tokens ([#88](https://github.com/zainadeel/tokomo/issues/88))

### Added

* **colors:** reorganize semantic color tokens ([#88](https://github.com/zainadeel/tokomo/issues/88)) ([be72eef](https://github.com/zainadeel/tokomo/commit/be72eefb7238d7d6d525891e8369c087ec70573a))

## [2.15.0](https://github.com/zainadeel/tokomo/compare/v2.14.0...v2.15.0) (2026-07-11)


### Added

* add mode-aware token agent contract ([#86](https://github.com/zainadeel/tokomo/issues/86)) ([a772448](https://github.com/zainadeel/tokomo/commit/a7724487c226604a307e72def741c52d02f7fc02))

## [2.14.0](https://github.com/zainadeel/tokomo/compare/v2.13.2...v2.14.0) (2026-07-09)


### Added

* **dimensions:** add card and modal height tokens ([#84](https://github.com/zainadeel/tokomo/issues/84)) ([b3f6428](https://github.com/zainadeel/tokomo/commit/b3f64285ae0856a694ee22c1a9c90beb8b96f4f0))

## [2.13.2](https://github.com/zainadeel/tokomo/compare/v2.13.1...v2.13.2) (2026-07-09)


### Documentation

* group data status-device colors under one section ([#82](https://github.com/zainadeel/tokomo/issues/82)) ([ac1353f](https://github.com/zainadeel/tokomo/commit/ac1353ff948db28dc379797b06cd89370f283353))

## [2.13.1](https://github.com/zainadeel/tokomo/compare/v2.13.0...v2.13.1) (2026-07-09)


### Fixed

* **ci:** pin npm 11.x for OIDC publish on Node 20 ([#80](https://github.com/zainadeel/tokomo/issues/80)) ([b727ce4](https://github.com/zainadeel/tokomo/commit/b727ce4000ef3b5ce101b7fb9a71893cee658ed0))

## [2.13.0](https://github.com/zainadeel/tokomo/compare/v2.12.1...v2.13.0) (2026-07-09)


### Added

* **colors:** sync data color tokens from Figma export ([#78](https://github.com/zainadeel/tokomo/issues/78)) ([e29f8ac](https://github.com/zainadeel/tokomo/commit/e29f8acd1ef38c77d84529840698c80c688d44f7))

## [2.12.1](https://github.com/zainadeel/tokomo/compare/v2.12.0...v2.12.1) (2026-07-03)


### Fixed

* **docs:** use vector SVG favicon instead of pixel trace ([#76](https://github.com/zainadeel/tokomo/issues/76)) ([936ac3f](https://github.com/zainadeel/tokomo/commit/936ac3ff6627fdf747e0997c60ccf247ef9ea989))

## [2.12.0](https://github.com/zainadeel/tokomo/compare/v2.11.3...v2.12.0) (2026-07-03)


### Added

* **docs:** add package favicon with system dark mode ([#74](https://github.com/zainadeel/tokomo/issues/74)) ([88e3f35](https://github.com/zainadeel/tokomo/commit/88e3f354bafcdc804235627680b84b2a06a898b2))

## [2.11.3](https://github.com/zainadeel/tokomo/compare/v2.11.2...v2.11.3) (2026-07-03)


### Fixed

* **ci:** use valid wretry.action tag for Pages deploy ([#72](https://github.com/zainadeel/tokomo/issues/72)) ([12563bd](https://github.com/zainadeel/tokomo/commit/12563bd13789fbc1c0e2f8d250fa03450e6ea8d2))

## [2.11.2](https://github.com/zainadeel/tokomo/compare/v2.11.1...v2.11.2) (2026-07-03)


### Documentation

* fix token paths, elevation names, and build pipeline ([#70](https://github.com/zainadeel/tokomo/issues/70)) ([4c54629](https://github.com/zainadeel/tokomo/commit/4c546295caf1edb695b0f9c9328fe2a739db3f28))

## [2.11.1](https://github.com/zainadeel/tokomo/compare/v2.11.0...v2.11.1) (2026-07-03)


### Fixed

* **ci:** deploy token browser to Pages only after successful npm publish ([#67](https://github.com/zainadeel/tokomo/issues/67)) ([b3ad236](https://github.com/zainadeel/tokomo/commit/b3ad236638681f0baca03c1bcb31c87f58299ac9))

## [2.11.0](https://github.com/zainadeel/tokomo/compare/v2.10.0...v2.11.0) (2026-06-29)


### Added

* **effects:** adopt figma duration and easing variable types ([#64](https://github.com/zainadeel/tokomo/issues/64)) ([2df3e4a](https://github.com/zainadeel/tokomo/commit/2df3e4a2e541b0f406eff4032be7dbe880d877fb))

## [2.10.0](https://github.com/zainadeel/tokomo/compare/v2.9.1...v2.10.0) (2026-06-19)


### Added

* **effects:** add linear easing token ([#62](https://github.com/zainadeel/tokomo/issues/62)) ([c64d688](https://github.com/zainadeel/tokomo/commit/c64d68837645b108609ab8f75c469bfa9bc75000))

## [2.9.1](https://github.com/zainadeel/tokomo/compare/v2.9.0...v2.9.1) (2026-06-17)


### Fixed

* **effects:** reduce elevation border rings to 0.5px ([#60](https://github.com/zainadeel/tokomo/issues/60)) ([fb4211d](https://github.com/zainadeel/tokomo/commit/fb4211d5bcd5e1b2bda60fd22b7090f069466669))

## [2.9.0](https://github.com/zainadeel/tokomo/compare/v2.8.0...v2.9.0) (2026-06-08)


### Added

* **dimensions:** add size-075 token (6px) ([#57](https://github.com/zainadeel/tokomo/issues/57)) ([0c119c2](https://github.com/zainadeel/tokomo/commit/0c119c2f3c1bf52e577d44e2c6ee5f3915ada8f7))

## [2.8.0](https://github.com/zainadeel/tokomo/compare/v2.7.1...v2.8.0) (2026-05-22)


### Added

* **build:** add tokens-index.json grouped by category ([#55](https://github.com/zainadeel/tokomo/issues/55)) ([c43c5f9](https://github.com/zainadeel/tokomo/commit/c43c5f91e01b1b3e9fec48ccdef128b6aa3b251c))

## [2.7.1](https://github.com/zainadeel/tokomo/compare/v2.7.0...v2.7.1) (2026-05-20)


### Fixed

* **colors:** remove duplicate magenta color-intent tokens ([#53](https://github.com/zainadeel/tokomo/issues/53)) ([0305d04](https://github.com/zainadeel/tokomo/commit/0305d04baee6d37ff39920485a2255ee65a5b867))

## [2.7.0](https://github.com/zainadeel/tokomo/compare/v2.6.0...v2.7.0) (2026-05-19)


### Added

* **colors, dimensions, typography:** update tokens from Figma export ([#51](https://github.com/zainadeel/tokomo/issues/51)) ([c3f5589](https://github.com/zainadeel/tokomo/commit/c3f55898c589f6ed25b8fb5545b3563d6f836238))

## [2.6.0](https://github.com/zainadeel/tokomo/compare/v2.5.1...v2.6.0) (2026-05-15)


### Added

* **colors, dimensions:** update semantic color and dimension tokens from Figma ([#49](https://github.com/zainadeel/tokomo/issues/49)) ([0a7d9b0](https://github.com/zainadeel/tokomo/commit/0a7d9b0a02a67214a7129f0e772a3a48a09e394c))

## [2.5.1](https://github.com/zainadeel/tokomo/compare/v2.5.0...v2.5.1) (2026-05-04)


### Fixed

* **dimensions:** update size-icon values from mobile Figma export ([#45](https://github.com/zainadeel/tokomo/issues/45)) ([61eb2a5](https://github.com/zainadeel/tokomo/commit/61eb2a5872517560e8f99038e8ed0e12d3b768f6))


### Reverted

* **dimensions:** restore web size-icon values (revert [#45](https://github.com/zainadeel/tokomo/issues/45)) ([#47](https://github.com/zainadeel/tokomo/issues/47)) ([f37aeba](https://github.com/zainadeel/tokomo/commit/f37aeba6fbf03c307b4f7a5e88c644ad1c542a5f))

## [2.5.0](https://github.com/zainadeel/tokomo/compare/v2.4.0...v2.5.0) (2026-05-01)


### Added

* **colors:** add navigation sub-theme, shimmer, and interaction.active tokens ([#42](https://github.com/zainadeel/tokomo/issues/42)) ([62edfc6](https://github.com/zainadeel/tokomo/commit/62edfc6ade2aa7f85d01dbb4858100509ee41b2b))

## [2.4.0](https://github.com/zainadeel/tokomo/compare/v2.3.1...v2.4.0) (2026-04-29)


### Added

* **colors:** add active state to interaction tokens ([#38](https://github.com/zainadeel/tokomo/issues/38)) ([561e258](https://github.com/zainadeel/tokomo/commit/561e25873be948095209d04d0674b5b5deca69a1))

## [2.3.1](https://github.com/zainadeel/tokomo/compare/v2.3.0...v2.3.1) (2026-04-28)


### Fixed

* **dimensions:** correct string-typed tokens to number in offset and z-index ([#36](https://github.com/zainadeel/tokomo/issues/36)) ([de867ef](https://github.com/zainadeel/tokomo/commit/de867ef251d589a5513459d3a5d0f2a025601cb0))

## [2.3.0](https://github.com/zainadeel/tokomo/compare/v2.2.0...v2.3.0) (2026-04-28)


### Added

* **dimensions:** add offset base and modal-width fill tokens ([#34](https://github.com/zainadeel/tokomo/issues/34)) ([3cf1e5b](https://github.com/zainadeel/tokomo/commit/3cf1e5b54848cac32a1ecc9c9fc1fae00796bd2b))

## [2.2.0](https://github.com/zainadeel/tokomo/compare/v2.1.1...v2.2.0) (2026-04-28)


### Added

* add C-Link and bidirectional contrast coupling to color tool ([#32](https://github.com/zainadeel/tokomo/issues/32)) ([c7a8e8a](https://github.com/zainadeel/tokomo/commit/c7a8e8ab732bf111b836ed562a2bf81265491eb1))

## [2.1.1](https://github.com/zainadeel/tokomo/compare/v2.1.0...v2.1.1) (2026-04-27)


### Fixed

* clean up cross-links between docs and color tool ([#30](https://github.com/zainadeel/tokomo/issues/30)) ([4e2ef57](https://github.com/zainadeel/tokomo/commit/4e2ef57eff96aff092bc9f59bd11e1d3290f9ade))

## [2.1.0](https://github.com/zainadeel/tokomo/compare/v2.0.1...v2.1.0) (2026-04-27)


### Added

* add visual core color tool ([#28](https://github.com/zainadeel/tokomo/issues/28)) ([d976b83](https://github.com/zainadeel/tokomo/commit/d976b831225dbdd7739b5e5f4cca61ad8cb87e7e))

## [2.0.1](https://github.com/zainadeel/tokomo/compare/v2.0.0...v2.0.1) (2026-04-27)


### Documentation

* add color, elevation, and typography usage guidelines ([#26](https://github.com/zainadeel/tokomo/issues/26)) ([8987b1a](https://github.com/zainadeel/tokomo/commit/8987b1aba29bbf6e0bef2478e472b96b41242370))

## [2.0.0](https://github.com/zainadeel/tokomo/compare/v1.0.1...v2.0.0) (2026-04-23)


### ⚠ BREAKING CHANGES

* **colors:** restructure border colors into strong/bold/medium/faint tiers ([#24](https://github.com/zainadeel/tokomo/issues/24))

### Added

* **colors:** restructure border colors into strong/bold/medium/faint tiers ([#24](https://github.com/zainadeel/tokomo/issues/24)) ([54a1369](https://github.com/zainadeel/tokomo/commit/54a136965d97d728fa008cfa18c4cb9afd56efe5))

## [1.0.1](https://github.com/zainadeel/tokomo/compare/v1.0.0...v1.0.1) (2026-04-23)


### Fixed

* add npm version badge to readme ([#22](https://github.com/zainadeel/tokomo/issues/22)) ([c967cab](https://github.com/zainadeel/tokomo/commit/c967cab42ff463249aae08b9953d0586247b8cc9))

## [1.0.0](https://github.com/zainadeel/tokomo/compare/v0.4.3...v1.0.0) (2026-04-23)


### Chores

* release v1.0.0 ([#20](https://github.com/zainadeel/tokomo/issues/20)) ([aaf0c8f](https://github.com/zainadeel/tokomo/commit/aaf0c8fa7fab0e9d705ed9eada33cd5a4be2c27a))

## [0.4.3](https://github.com/zainadeel/tokomo/compare/v0.4.2...v0.4.3) (2026-04-22)


### Fixed

* **docs:** restructure elevation section with atoms and composed styles ([#16](https://github.com/zainadeel/tokomo/issues/16)) ([f17da68](https://github.com/zainadeel/tokomo/commit/f17da68d12c25f5f505bd73c8b29830b15cbc36e))

## [0.4.2](https://github.com/zainadeel/tokomo/compare/v0.4.1...v0.4.2) (2026-04-22)


### Fixed

* raise sub-toolbar height to 48px to match header ([#13](https://github.com/zainadeel/tokomo/issues/13)) ([3e0102b](https://github.com/zainadeel/tokomo/commit/3e0102bf78a13f275e817e8d2f0a497b0e326caf))

## [0.4.1](https://github.com/zainadeel/tokomo/compare/v0.4.0...v0.4.1) (2026-04-22)


### Fixed

* cluster background intensity tokens in docs site ([#12](https://github.com/zainadeel/tokomo/issues/12)) ([af86e4b](https://github.com/zainadeel/tokomo/commit/af86e4bdda71248a2e1538ff63e8e5e44754adff))
* cluster foreground intensity tokens in docs site ([#10](https://github.com/zainadeel/tokomo/issues/10)) ([85fe997](https://github.com/zainadeel/tokomo/commit/85fe9978564a0de1c766e6b72d41455a01ea87e4))

## [0.4.0](https://github.com/zainadeel/tokomo/compare/v0.3.0...v0.4.0) (2026-04-17)


### Added

* add GitHub Pages token browser ([2b81660](https://github.com/zainadeel/tokomo/commit/2b816602effdc2cc33dc0f09df98562652beb1fb))
* add inverted color category and remove always-dark-foreground-quinary token ([2b0642f](https://github.com/zainadeel/tokomo/commit/2b0642fb4d4881f849f7e23b6dcd419e0e3ca976))
* add offset/scale/z-index tokens, rename color JSONs, fix utilities ([4d3fa94](https://github.com/zainadeel/tokomo/commit/4d3fa94596ff0881e7fee3f391a117fd741d5298))
* rework token browser UX with global search and smarter ordering ([e426f0f](https://github.com/zainadeel/tokomo/commit/e426f0f7d3956c25b19f16e92412798d2ec3976f))
* **tokens:** add border and divider semantic color tokens from Figma ([f451771](https://github.com/zainadeel/tokomo/commit/f451771a720a53006df2069b5a5ad2d252c80962))
* **tokens:** add dimension, typography, and effects generators from Figma JSON ([8366209](https://github.com/zainadeel/tokomo/commit/83662093f8edf67bfbc11d60ac798cecd2648ae9))
* **tokens:** add elevation tokens from Figma with shadow/highlight split ([5e1756f](https://github.com/zainadeel/tokomo/commit/5e1756f8203f01dcc4009fe9219376f365cfb56e))


### Fixed

* correct elevation color token references in effects.css ([4a73c7f](https://github.com/zainadeel/tokomo/commit/4a73c7f6e3eba0c1f94b882e1c716b2b2855770b))
* correct elevation color token references in generate-effects-tokens.mjs ([ace4dae](https://github.com/zainadeel/tokomo/commit/ace4daefcf8b3e2b8395bb637574ef98b7d7cbfc))
* **docs:** clean up token browser UI ([b422381](https://github.com/zainadeel/tokomo/commit/b422381bfac29547625b1a57bf4cfeb2ed1c7017))
* **tokens:** round alpha to 2dp to clean up near-zero float noise ([3aa5376](https://github.com/zainadeel/tokomo/commit/3aa5376ff144ea7a6a428e6bc38730eebd6f80f7))
* use npm install instead of npm ci in CI (no lock file) ([4dbbacd](https://github.com/zainadeel/tokomo/commit/4dbbacd79019d3cddaf9bcba1f30484b4cc22d9e))


### Changed

* flatten to single package, remove component tokens ([1a32600](https://github.com/zainadeel/tokomo/commit/1a32600b8c185df0add22f7950174b5af612a49a))
* rebrand as TokoMo ([c06e517](https://github.com/zainadeel/tokomo/commit/c06e5178fa033e4d600f9c57a7f531a2f942a05d))
* **tokens:** calc()-based dimensions and tokenize font-family ([86490ae](https://github.com/zainadeel/tokomo/commit/86490aed1a619b4f8c27132f26c2e7ebb7e0e225))
* **tokens:** remove divider and focus-ring aliases ([5b186d9](https://github.com/zainadeel/tokomo/commit/5b186d9904a793588fe93c2f929cfc462cc1394d))
* **tokens:** rename effect tokens to match Figma naming ([272df58](https://github.com/zainadeel/tokomo/commit/272df58ee65ec4bdf87df5d194d8a1bdccf5b0fc))


### Documentation

* add AGENTS.md and CLAUDE.md ([51ce8a9](https://github.com/zainadeel/tokomo/commit/51ce8a9d040dcffaf196a9b2c4be25ae89611cdb))
* add AGENTS.md and CLAUDE.md ([aa1d4e9](https://github.com/zainadeel/tokomo/commit/aa1d4e91791b9e46e2bf64221a2ee21307d8c446))
* **tokens:** correct data colors description — visualization not domain ([5b132ac](https://github.com/zainadeel/tokomo/commit/5b132ac06ac76c8c01ad095c4c3f1fb09b93082f))

## [0.3.0] — 2026-04-15

### Added

- **Inverted color tokens** — new `--color-inverted-*` category (30 CSS custom properties per theme) for inverted-UI surfaces such as tooltips and dark overlays on light themes. Covers `background`, `divider`, `foreground/*` (primary/secondary/tertiary/quaternary/neutral/brand/AI/negative/warning/caution/positive/walkthrough/guide), `border/*`, and `interaction/*` (hover/pressed/focus) tokens.

### Removed

- **`--color-always-dark-foreground-quinary`** — token dropped from Figma source. Replace usages with `--color-always-dark-foreground-neutral`.

---

## [0.2.0] — 2026-04-15

### Added

- **Offset tokens** — `--dimension-offset-*` for use in `transform` and `background-position`. Includes positive and negative variants mirroring the spacing scale.
- **Scale tokens** — `--dimension-scale-100` (1) and `--dimension-scale-subtle` (0.99) for `transform: scale()`.
- **Z-index tokens** — `--dimension-z-index-base/raised/overlay/modal/floating/tooltip` replacing magic numbers in components.
- **Token browser** — self-contained GitHub Pages site (`npm run build:docs`) for browsing all 692 tokens by category. Deployed automatically on push to `main`.

### Fixed

- **Elevation color references** — `--effect-shadow-*` and `--effect-highlight-*` tokens were referencing non-existent `--color-surface-shadow/highlight` variables. Corrected to `--color-elevation-shadow/highlight` as defined in the semantic color JSON. Shadows were silently rendering as `none` for any consumer using the elevation tokens.

### Changed

- **Package scope renamed** from `@tokomo/tokens` to `@ds-mo/tokens` to align with the design system monorepo convention (`@ds-mo/icons`, `@ds-mo/ui`).
- **Color JSON filenames** standardised — token JSON files renamed to follow a consistent `color.{type}.{variant}.tokens.json` pattern.
- **Node engine** requirement raised to `>=25.9.0` (chokidar v5 requirement for watch mode).

---

## [0.1.0] — 2025-04-09

### Added

- **Colors** — semantic color tokens (light + dark themes), reference palette (oklch), data visualization colors. Generated from Figma variable JSON.
- **Dimensions** — space, radius, size, stroke-width tokens. All expressed as `calc()` from `--dimension-base: 8px`, making the entire scale overridable with one variable.
- **Typography** — weight, font-size, line-height, letter-spacing, paragraph-spacing tokens. Composite `.text-*` classes for display, title, body, and caption styles.
- **Effects** — animation duration, delay, and easing tokens matching Figma naming (`short-1/2/3`, `medium-1/2/3`, `long-1/2/3`). Motion preset tokens composing duration + easing. Elevation shadow tokens with three-token split (`--effect-shadow-*`, `--effect-highlight-*`, `--effect-elevation-*`) to handle `overflow: hidden` clipping.
- **Multiple output formats** — CSS custom properties, `dist/tokens.json` (W3C-compatible), per-category JSON, TypeScript constants.
- **Light/dark theming** — via `data-theme` attribute on `<html>`. No JavaScript required.
- **Optional extras** — `globals.css` (font loading, focus rings, reduced-motion), `reset.css`, `utilities.css`.
