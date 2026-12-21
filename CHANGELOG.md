# @gravitational/design-system

## 0.7.0

### Minor Changes

- update zod to 4.6.7 ([#168](https://github.com/gravitational/design-system/pull/168))

### Patch Changes

- Disable transitions during theme changes with a class instead of an injected `<style>` element, so ThemeProvider works under a Content Security Policy without `'unsafe-inline'` styles. ([#172](https://github.com/gravitational/design-system/pull/172))

## 0.6.0

### Minor Changes

- `ThemeProvider` no longer depends on `next-themes`. It now applies the color mode you pass it directly. ([#165](https://github.com/gravitational/design-system/pull/165))

## 0.5.0

### Minor Changes

- Added `ComposedEmptyState`, a placeholder for when there is no content to show. ([#162](https://github.com/gravitational/design-system/pull/162))

- Added the `HardDrivesFillIcon`, `PushPinIcon`, `MagnifyingGlassFillIcon`, `PushPinFillIcon` and `WarningCircleFillIcon` icons. ([#162](https://github.com/gravitational/design-system/pull/162))

## 0.4.0

### Minor Changes

- Add a pill-shaped text input and a search input wrapper ([#159](https://github.com/gravitational/design-system/pull/159))

## 0.3.1

### Patch Changes

- Update Chakra UI to 3.37.0 ([#155](https://github.com/gravitational/design-system/pull/155))

## 0.3.0

### Minor Changes

- Add the CSCO light and dark theme. ([#153](https://github.com/gravitational/design-system/pull/153))

## 0.2.0

### Minor Changes

- Added indeterminate state support for `ComposedCheckbox` (set `checked="indeterminate"` to render a horizontal bar) and a bold `Minus` icon. ([#144](https://github.com/gravitational/design-system/pull/144))

### Patch Changes

- Fix Chakra type generation on Windows by resolving the generated types path from the package URL before converting it to an OS-specific filesystem path. ([#148](https://github.com/gravitational/design-system/pull/148))

- Add a bunch of icons ([#149](https://github.com/gravitational/design-system/pull/149))

## 0.1.3

### Patch Changes

- Add TypeScript as a dependency to support pnpm virtual store ([#145](https://github.com/gravitational/design-system/pull/145))

## 0.1.2

### Patch Changes

- Change yellow color reference to sunflower ([#134](https://github.com/gravitational/design-system/pull/134))

## 0.1.1

### Patch Changes

- Fix `resolveColorToken` returning empty for conditional tokens ([#131](https://github.com/gravitational/design-system/pull/131))

## 0.1.0

### Minor Changes

- Add `Menu` component ([#113](https://github.com/gravitational/design-system/pull/113))

- Add Alert and Banner components ([#101](https://github.com/gravitational/design-system/pull/101))

- Add Popover component ([#111](https://github.com/gravitational/design-system/pull/111))

- add card component ([#120](https://github.com/gravitational/design-system/pull/120))

- add shimmerbox component ([#118](https://github.com/gravitational/design-system/pull/118))

- add input, field, toggle, checkbox, radio components ([#103](https://github.com/gravitational/design-system/pull/103))

- add datatable component ([#104](https://github.com/gravitational/design-system/pull/104))

- Add Dialog component ([#110](https://github.com/gravitational/design-system/pull/110))

- add date picker to design system ([#102](https://github.com/gravitational/design-system/pull/102))

- add iconbutton to design system ([#123](https://github.com/gravitational/design-system/pull/123))

- add typography ([#119](https://github.com/gravitational/design-system/pull/119))

### Patch Changes

- Add a helper for resolving an object of tokens ([#130](https://github.com/gravitational/design-system/pull/130))

- Update dependencies ([#125](https://github.com/gravitational/design-system/pull/125))

## 0.0.14

### Patch Changes

- Add `resolveColorToken` and `resolveTeleportColor` helpers ([#106](https://github.com/gravitational/design-system/pull/106))

## 0.0.13

### Patch Changes

- Add risk level colors, tooltip.inverseLinkDefault to theme ([#95](https://github.com/gravitational/design-system/pull/95))

## 0.0.12

### Patch Changes

- Use tertiary colors for editor in light theme ([#86](https://github.com/gravitational/design-system/pull/86))

## 0.0.11

### Patch Changes

- Change the legacy theme color type definitions so that `spotBackground` is properly marked as deprecated when used ([#79](https://github.com/gravitational/design-system/pull/79))

- Add the colors for the session recording player ([#79](https://github.com/gravitational/design-system/pull/79))

## 0.0.10

### Patch Changes

- Add `spotBackground` (deprecated) back to the color definitions ([#77](https://github.com/gravitational/design-system/pull/77))

## 0.0.9

### Patch Changes

- Add `ubuntu.css` to `package.json` exports so it can be imported ([#75](https://github.com/gravitational/design-system/pull/75))

## 0.0.8

### Patch Changes

- Removes fonts from the bundle, adds `@fontsource/ubuntu` as peer dependency ([#69](https://github.com/gravitational/design-system/pull/69))

## 0.0.7

### Patch Changes

- Do not read the release.tar.gz in as utf-8 ([#67](https://github.com/gravitational/design-system/pull/67))

## 0.0.6

### Patch Changes

- Sets the content-type on the release asset so hopefully it downloads now ([#63](https://github.com/gravitational/design-system/pull/63))

## 0.0.5

### Patch Changes

- Another test for testing the GitHub release ([#61](https://github.com/gravitational/design-system/pull/61))

## 0.0.4

### Patch Changes

- Another test to verify custom GitHub release ([#59](https://github.com/gravitational/design-system/pull/59))

## 0.0.3

### Patch Changes

- [#56](https://github.com/gravitational/design-system/pull/56) [`3769905`](https://github.com/gravitational/design-system/commit/37699050bb028509701e4b5355076f0bae59b992) Thanks [@ryanclark](https://github.com/ryanclark)! - Test changeset to test publishing

## 0.0.2

### Patch Changes

- [#2](https://github.com/gravitational/design-system/pull/2) [`1d4fd9a`](https://github.com/gravitational/design-system/commit/1d4fd9a1e4a6cc28e9abff17d4badbcd44f5354a) Thanks [@ryanclark](https://github.com/ryanclark)! - this is a test changeset to test publishing

- [#6](https://github.com/gravitational/design-system/pull/6) [`35922c7`](https://github.com/gravitational/design-system/commit/35922c7a20f9229a4ff1a888049ce5fd66577f29) Thanks [@ryanclark](https://github.com/ryanclark)! - Adds the Apache-2.0 license
