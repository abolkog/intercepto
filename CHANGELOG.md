# [1.5.0](https://github.com/abolkog/intercepto/compare/v1.4.1...v1.5.0) (2026-12-02)

### Bug Fixes

- **ext:** fix invalid props passed to request table ([b76375b](https://github.com/abolkog/intercepto/commit/b76375b72b8ac19f4c4f4a31a549c244365154df))

### Features

- **ext:** add response preview to the capture page ([3dbd177](https://github.com/abolkog/intercepto/commit/3dbd17755ba6b9fb56eb548adaf9b8c5bc18900f))
- **ext:** add support for response headers in rule management ([40f7798](https://github.com/abolkog/intercepto/commit/40f7798f413ef271485517cf0290ad24b579ba38))
- **site:** add Features section and enhance navigation; update styles and content across multiple components ([0b16df1](https://github.com/abolkog/intercepto/commit/0b16df1fb31a2161be8427c537c0812a1feecd89))

## [1.4.1](https://github.com/abolkog/intercepto/compare/v1.4.0...v1.4.1) (2026-10-08)

### Bug Fixes

- **ext:** add URL and method filters to CaptureRequestsPage ([6eb386d](https://github.com/abolkog/intercepto/commit/6eb386d8c44abf1bff1a8e4563ffd9b4f122d2f8))

# [1.4.0](https://github.com/abolkog/intercepto/compare/v1.3.0...v1.4.0) (2026-10-04)

### Bug Fixes

- **ext:** update description to fit the chrome store listing requirements ([41d2a1d](https://github.com/abolkog/intercepto/commit/41d2a1d703dd670cb1cb09bc71d2d761e1a5867c))

### Features

- **ext:** add import/export confirmation dialogs and functionality ([c88a337](https://github.com/abolkog/intercepto/commit/c88a3374229e01f95f858670bae8c505bb462fb2))
- **ext:** implement import/export functionality for rules with drag-and-drop support ([0266550](https://github.com/abolkog/intercepto/commit/0266550df0d441f3af1f90039ec8eed3ccb7d652))
- **ext:** implement request capturing functionality and UI ([5be3887](https://github.com/abolkog/intercepto/commit/5be388763132dce0e99d7817d8c94c3c00d72d71))
- **ext:** implement rule editor and group management hooks ([96f51bd](https://github.com/abolkog/intercepto/commit/96f51bdf07c615065fef82273e8ef4104f99b28f))

# [1.3.0](https://github.com/abolkog/intercepto/compare/v1.2.0...v1.3.0) (2026-09-16)

### Bug Fixes

- **ext:** consolidate mock rule data into single file ([7040274](https://github.com/abolkog/intercepto/commit/704027447ae8aa86f403db64240232d2c9e17436))

### Features

- **ext:** add delayMs property to rules and update related components ([e836371](https://github.com/abolkog/intercepto/commit/e836371f0943dc1e8065bcbcdce00c164a5be18a))
- **ext:** add Tooltip component for enhanced UI interactions ([3234e6a](https://github.com/abolkog/intercepto/commit/3234e6a459e57f0f2dbf60201cfc65ec397e74dc))

# [1.2.0](https://github.com/abolkog/intercepto/compare/v1.1.0...v1.2.0) (2026-09-05)

### Bug Fixes

- **site:** fix missing base path from site config ([7b99627](https://github.com/abolkog/intercepto/commit/7b9962762db02eea1dc5be52ce015e23e5cdab00))
- **site:** hide nav button on mobile ([2ea7fdc](https://github.com/abolkog/intercepto/commit/2ea7fdcbb42d08c9bd0d6d79e5ee29b8c95db755))
- **tsconfig:** correct paths configuration and remove deprecated options ([dec663b](https://github.com/abolkog/intercepto/commit/dec663bd9b93f041264bdd298d951358cb6e567a))

### Features

- **ext:** display matched URL in rule notification toast message ([3cd48b2](https://github.com/abolkog/intercepto/commit/3cd48b257157ae4f29f2ee29fa99a430fff97fa4))
- **ext:** enhance RulesList component with optional menu and add selected rule handling ([52bd036](https://github.com/abolkog/intercepto/commit/52bd036fec4b955fac9e64f604712bdff1ff76cc))
- **ext:** simply the rule forms ui ([028ef91](https://github.com/abolkog/intercepto/commit/028ef911a6306e5fb262c14fbb405bbb992183f1))
- **site:** add extension github pages site ([e8de440](https://github.com/abolkog/intercepto/commit/e8de4404149512bfce71897fb02207712521f6df))

# [1.1.0](https://github.com/abolkog/intercepto/compare/v1.0.0...v1.1.0) (2026-08-29)

### Features

- implement import/export functionality for rules and add validation tests ([1908815](https://github.com/abolkog/intercepto/commit/1908815139c395fc1e9d0b12dd101e9ad20f5d51))
- integrate RuleForm with Dialog component and enhance form functionality ([a788042](https://github.com/abolkog/intercepto/commit/a788042a1d7a67c7784f640ca81847b053fda0e5))
- replace RulesTable with RulesList component and implement rule duplication functionality ([e2cdfa0](https://github.com/abolkog/intercepto/commit/e2cdfa062a8a742523f8b8d7b511486b707510fe))

# 1.0.0 (2026-08-24)

### Features

- add notification for matched rules with react-toastify integration ([c5f9d30](https://github.com/abolkog/intercepto/commit/c5f9d30e92f5384e1f574f0705565a8f5fd0fdd1))
- add options page with rules management skeleton ([5c1dcae](https://github.com/abolkog/intercepto/commit/5c1dcaec80a3f8cf198a20f08ef145f57e8953c3))
- add RuleForm component with validation and editing capabilities ([82fd574](https://github.com/abolkog/intercepto/commit/82fd574980b486befdd5f98aa6bce3eb7a9fd9c9))
- implement interceptor functionality with fetch and XMLHttpRequest handling, add tests and types ([84d1b8e](https://github.com/abolkog/intercepto/commit/84d1b8e76efcf3fb27fef24ed165946f6c11348d))
- implement popup functionality and rule management ([2a5ec50](https://github.com/abolkog/intercepto/commit/2a5ec503262a03bbd729508d91d5e642cf34ef01))
- implement rules management with toggle functionality and background service worker ([786f66f](https://github.com/abolkog/intercepto/commit/786f66f3dfd0d9721026b6a6119e76a7eb9746c4))

# 1.0.0 (2026-08-24)

### Features

- add notification for matched rules with react-toastify integration ([c5f9d30](https://github.com/abolkog/intercepto/commit/c5f9d30e92f5384e1f574f0705565a8f5fd0fdd1))
- add options page with rules management skeleton ([5c1dcae](https://github.com/abolkog/intercepto/commit/5c1dcaec80a3f8cf198a20f08ef145f57e8953c3))
- add RuleForm component with validation and editing capabilities ([82fd574](https://github.com/abolkog/intercepto/commit/82fd574980b486befdd5f98aa6bce3eb7a9fd9c9))
- implement interceptor functionality with fetch and XMLHttpRequest handling, add tests and types ([84d1b8e](https://github.com/abolkog/intercepto/commit/84d1b8e76efcf3fb27fef24ed165946f6c11348d))
- implement popup functionality and rule management ([2a5ec50](https://github.com/abolkog/intercepto/commit/2a5ec503262a03bbd729508d91d5e642cf34ef01))
- implement rules management with toggle functionality and background service worker ([786f66f](https://github.com/abolkog/intercepto/commit/786f66f3dfd0d9721026b6a6119e76a7eb9746c4))
