# Testing Remix actions with Cypress and Applitools

One riddle, three ways to test it. Submit an empty answer, try a wrong one, then enter `egg`. The same form shows what to check on the server, what needs a browser, and what a visual snapshot adds.

[Original tutorial](https://dvinnik.dev/articles/2022/remix-app-testing-with-applitools/) · [Form and action](app/routes/demos/actions.tsx) · [Browser tests](cypress/integration/)

> This repository preserves the Remix 1 and Cypress 9 APIs from the 2022 tutorial. It is a local teaching example, not a current production starter. Use an isolated development environment and synthetic data. For a new application, see [React Router](https://reactrouter.com/start/framework/installation).

## Start with the server tests

Use Node.js 22 and npm. No running app, browser, or Applitools account is needed for this path.

```sh
CYPRESS_INSTALL_BINARY=0 npm ci
npm test
```

`npm test` builds the app, then [invokes the compiled action](test/actions.test.mjs) with real `Request` bodies. The tests check response status, JSON feedback and the redirect destination.

| Input | Expected result | Where to check |
| --- | --- | --- |
| Missing, blank or file | 400 · validation message | Server tests |
| `toast` | 400 · feedback and focus back on the input | Server + Cypress |
| `egg`, `Egg`, or ` EGG ` | 302 to `/demos/correct` and a success heading | Server + Cypress |
| Empty form before and after submit | Layout at desktop and narrow widths | Optional visual test |

## Try it in a browser

```sh
npm run dev
```

Open [the riddle](http://localhost:3000/demos/actions). In a second terminal, install the Cypress browser binary if you skipped it above, then run the functional tests:

```sh
npx --no-install cypress install
npm run test:e2e
```

`npm run cypress-open` opens the interactive runner. A pending visual spec is expected during a normal run. If your server uses another port, set `CYPRESS_BASE_URL` for the test command instead of editing specs. Older Cypress binaries may not support every current platform.

## Optional visual comparison

With the local app running, supply `APPLITOOLS_API_KEY` to the test process via a secret manager. Do not put a key in source, a browser variable, or a screenshot. The visual run sends page snapshots to Applitools and may use paid credits.

```sh
npm run test:visual
```

The [visual spec](cypress/integration/visual.spec.js) captures the initial form and its validation state. Review the first baseline in Eyes. Try changing the error spacing and rerun: the functional assertions may still pass while a visual comparison notices the change. The [viewport settings](applitools.config.js) use Chrome at two sizes.

If the legacy tutorial differs, follow this README: the visual plugin is now opt-in, and the default test command only checks the compiled server action.
