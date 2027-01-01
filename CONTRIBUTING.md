# Contributing

1. Use `npm ci` in a clean checkout.
2. Use `npm run dev` for the browser edition. See the [README](README.md) for the difference between browser and provider work.
3. Run `npm run lint`, `npm run typecheck`, and `npm test` before sending changes.
4. Keep provider-specific SDK imports inside provider packages or deployment adapters.
5. Add tests for provider behavior, artifact compilation, and migration helpers when changing those areas.

## Reviewing Intelligent Visualization examples

Check all three views against the source values. Keep editor state and standalone download behavior separate. Provider changes need adapter and shared-contract coverage.

1. Reproduce the smallest case. Record the platform and runtime version, the expected result and the observed result. Use synthetic data and leave out secrets and identifying information.
2. For a change under `docs`, add a focused regression check or reproducible example. Keep the existing behavior for unrelated cases.
3. For an edit to the [portable exercise](docs/launch/index.html), disconnect from the network and try all five examples. Change **Format** with the keyboard. Check the saved JSON against the selected values, then reset. Update the [recipes](docs/launch/use-cases.md), image and captioned film if the interaction changes.
4. Open a pull request with the rationale, a before/after example, the checks you ran and anything still untested. Keep generated data, local configuration and unrelated changes out of the diff. Respect the [project license](LICENSE) and separate third-party terms.
