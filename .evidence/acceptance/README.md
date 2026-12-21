# Bruno acceptance

Plan digest `sha256:2a1712f881fbe2414404204735f0ea1d19cf0095bb5b2d6ca7518663cf7b0b42`. The collection runs with official Bruno CLI 4.3.0 in its safe sandbox.

Pass `--env-var "host=$BRUNO_TEST_HOST"` to target a different test service origin. Set `BRUNO_TEST_HOST` to that origin, for example `http://127.0.0.1:8080`. Evidence manages `environments/test.bru` and its business clocks.

## Local test credentials

Match each credential to its role reference and identity slot below. Append one `--env-var "<Bruno variable>=$LOCAL_TEST_CREDENTIAL"` per variable used by the flow. Use a separate local credential for the `foreign` slot.

| Bruno variable | Role reference | Identity slot |
| --- | --- | --- |
| `auth_primary_73c124a3c9ee0343` | 13995f1a-e06f-5f09-955f-098486f65417 | `primary` |
| `auth_primary_7ffd135da6d4990f` | acd5f879-abfa-5b3e-a716-fd82f0f42158 | `primary` |
| `auth_primary_8dd9c062e25c9e39` | role.unauthorized | `primary` |
| `auth_primary_95fd3a1b8f915f14` | d983f38e-de18-59d6-a8be-6f782be5efcc | `primary` |
| `auth_primary_ecd38601e36de04f` | 63bc742d-5c24-54f1-b692-6863b5dbce7d | `primary` |
| `auth_primary_f0d9419db7fdfc6c` | f1006e68-25c2-5860-9d50-03ee5ea4a347 | `primary` |

From the collection directory, run one flow with `bru run <tier>/<flow> --env test --sandbox safe --bail --env-var "host=$BRUNO_TEST_HOST"`. Each flow folder has the scenario name in its metadata.

Reset the test ledger and reload seeds before each independent flow, including derived flows and retries. When isolation is manual, run one folder at a time.

## Commands from the project root

Use tier commands when the test environment provides per-flow isolation.

- smoke (1 flows, 1 mapped requests)

  ```sh
  (cd .evidence/acceptance && npx @usebruno/cli run 00-smoke -r --env test --bail)
  ```

- happy (11 flows, 211 mapped requests)

  ```sh
  (cd .evidence/acceptance && npx @usebruno/cli run 10-happy-path -r --env test)
  ```

- ruleCounterexamples (1 flows, 17 mapped requests)

  ```sh
  (cd .evidence/acceptance && npx @usebruno/cli run 20-rule-counterexamples -r --env test)
  ```

- full (104 flows, 1377 mapped requests)

  ```sh
  (cd .evidence/acceptance && npx @usebruno/cli run 00-smoke 10-happy-path 20-rule-counterexamples 30-derived-neg -r --env test)
  ```

## Assertion coverage and failure lookup

`bruno-tool-binding.json` maps each flow and occurrence to its ordered requests, negative-case source, and obligation IDs. The full ID is the percent-encoded flow ID, a slash, the percent-encoded occurrence ID, a slash, and the obligation suffix. `requestCount` is the end of the occurrence’s request prefix. `unsupported` lists obligations requiring formal acceptance.

0 flows require the native runner.
- Use formal acceptance for idempotency, true concurrency, async polling, and full response-schema obligations. Prefixes stop after a failing request.
- Location and generated identity checks in Bruno cover conventional ASCII HTTP(S) hostnames and dotted-decimal IPv4. Full URL semantics, including IPv6, internationalized or escaped hostnames, and noncanonical address syntax, require formal acceptance.
- Request counts cover plan-mapped requests. The collection can also contain auxiliary summary checks.

For client verification, read interaction-acceptance.json and copy client-binding.example.json outside the managed directory into the client project. Set kind to ClientBinding, supply build identity and locators, and check stable IDs after each export. Keep credentials separate.
Use the failed request name and its assertion to locate the occurrence. From the project root, open `.evidence/delivery/implementation/manifest.json` to find a capability's slice key. Look up that key under `bySlice` in `bruno-tool-binding.json` for runnable prefixes and negative cases. `.evidence/delivery/implementation/triage.json` lists common failure causes.
