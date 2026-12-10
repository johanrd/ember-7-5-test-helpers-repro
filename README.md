# ember-source 7.5 with @ember/test-helpers 5.4

A new app from `@ember/app-blueprint` with one rendering test
(`tests/integration/hello-test.gjs`), pinned to `ember-source@7.5.0-beta.4` and
`@ember/test-helpers@5.4.3`.

```sh
pnpm install
pnpm test
```

```
not ok 1 Chrome - Integration | hello: it renders
    TypeError: Cannot read properties of undefined (reading 'create')
    Promise rejected before "it renders": Cannot read properties of undefined (reading 'create')
```

| ember-source | @ember/test-helpers | result |
|---|---|---|
| 7.4.2 | 5.4.3 | pass |
| 7.5.0-alpha.1 | 5.4.3 | pass |
| 7.5.0-alpha.2 | 5.4.3 | fail |
| 7.5.0-beta.4 | 5.4.3 | fail |
| 7.5.0-beta.4 | 5.5.1 | pass |

7.5.0-alpha.2 includes emberjs/ember.js#21460, which stops registering `view:-outlet`.
@ember/test-helpers before 5.5 builds each rendering test's root view from it.
ember-source declares no @ember/test-helpers range, so nothing warns on upgrade.
