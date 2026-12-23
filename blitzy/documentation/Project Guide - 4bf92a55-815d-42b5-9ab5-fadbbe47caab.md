# 1. Executive Summary

## 1.1 Project Overview

`hello_world` is a single-file Node.js HTTP service. This release adopts Express as its HTTP framework and serves two plain-text routes from one 12-line `server.js`: the pre-existing `GET /` response — 200, `text/plain`, `Hello, World!\n` — preserved byte for byte, and a new `GET /good-evening` returning 200, `text/plain`, `Good evening\n`. Express is the manifest's only dependency, and the process still binds `127.0.0.1:3000`, prints the same readiness line and exports nothing. Local clients gain per-path routing under a maintained framework with no change to the response the service already produced.

## 1.2 Completion Status

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'pie1': '#5B39F3', 'pie2': '#FFFFFF', 'pieStrokeColor': '#B23AF2', 'pieOuterStrokeColor': '#B23AF2'}}}%%
pie title Project Completion — 75% Complete
    "Completed Work (12h)" : 12
    "Remaining Work (4h)" : 4
```

| Metric | Hours |
|---|---|
| Total Hours | 16 |
| Completed Hours (Baseline: Human with agentic-assist) | 12 |
| Remaining Hours | 4 |

Completion covers the work the Agent Action Plan scoped plus the path-to-production work it implies: **12h completed out of 16h total = 75% complete** (12 ÷ 16 × 100). All 25 AAP requirements are delivered; the 4 outstanding hours are release-gate work, itemised in Section 2.2.

## 1.3 Key Accomplishments

- ✅ `GET /` preserved byte for byte — 200, literal `text/plain`, 14-byte body `Hello, World!\n` — now served from an Express registration.
- ✅ `GET /good-evening` added — 200, literal `text/plain`, 13-byte body `Good evening\n` ending in a single `0x0A`.
- ✅ Express adopted as the only dependency, declared `^5.0.0` in the existing manifest; 5.3.0 resolves inside the range.
- ✅ Routing boundary left to framework defaults — 404 for unregistered paths and non-GET methods, automatic `OPTIONS`, header-only `HEAD`.
- ✅ Startup identity unchanged — same loopback bind, same single readiness line, empty module export, no configuration file and no environment read.
- ✅ Change held to three replaced passages in `server.js` and one manifest object: 9 insertions, 8 deletions, two files.

## 1.4 Critical Unresolved Issues

**4 open items, 4 of 16 scoped hours outstanding.** All 25 AAP requirements are delivered; these are the remaining gates to a production deployment.

| Issue | Impact | Owner | ETA |
|---|---|---|---|
| `package-lock.json` carries no `express` entry, so `npm ci` installs a tree the service cannot start from | Any automated install produces a failing start; only the documented ad-hoc install works | Release engineering | Before the first CI run |
| A bind failure is silent: an occupied port prints the readiness line and exits 0 where the previous script exited non-zero | A supervisor trusting the log line or exit code treats a failed start as healthy | Backend owner | Before an orchestrated deploy |
| No automated test pins the two responses, so the literal header and the 14-/13-byte bodies are guarded only by review | A future switch to `res.set`/`res.type`/`res.send` would silently reintroduce `; charset=utf-8` | QA owner | Before the next release |
| `node_modules/` is untracked with no `.gitignore` (ignore and documentation files were out of scope) | A broad `git add` could commit ~65 installed packages | Repository owner | Before the next commit |

## 1.5 Access Issues

Repository write access, registry reachability, the loopback port and the runtime were all exercised successfully: the dependency installed, the service bound `127.0.0.1:3000`, and no credential or environment variable is needed anywhere.

No access issues identified.

## 1.6 Recommended Next Steps

1. **[High]** Regenerate and commit `package-lock.json` against `express ^5.0.0`, then prove `npm ci` followed by a start serves both routes.
2. **[High]** Add a CI contract check asserting status 200, `Content-Type` exactly `text/plain`, and body byte counts 14 and 13 for both routes.
3. **[Medium]** Give the listener an error-aware callback so an occupied port exits non-zero instead of reporting readiness.
4. **[Low]** Add a `.gitignore` for `node_modules/` and run artifacts, and confirm the tracked file set is unchanged.

# 2. Project Hours Breakdown

## 2.1 Completed Work Detail

| Component | Hours | Description |
|---|---|---|
| Express adoption in `server.js` | 2.5 | `require('express')` replaces the `http` require; `const app = express();` replaces the `createServer` dispatch; `GET /` and `GET /good-evening` are registered as one chained statement each; the listener receiver becomes `app.listen(`; the file lands at 12 lines with no comment and no export. |
| Dependency declaration in the existing manifest | 0.5 | `"license": "MIT"` gains its trailing comma and one three-line `dependencies` object carrying `"express": "^5.0.0"`; all seven pre-existing fields keep their values; one diff hunk. |
| Route contract construction and validation | 2.5 | Both responses built to the contract and checked at the wire: status 200, literal `text/plain` with no charset parameter, bodies of exactly 14 and 13 bytes ending in a single `0x0A`, framing compared against the pre-change script so it is demonstrably unchanged. |
| Bind, readiness, lifecycle and module shape | 2.0 | Bind on the unchanged `127.0.0.1`/`3000` literals, exactly one readiness line per boot with empty stderr, clean kill and re-bind on restart, empty module export, configuration-free boot. |
| Security and exposure verification | 1.5 | Loopback-only reachability, injection payloads across path, query, headers and body left unreflected, no secret or environment value in any response or log line, accepted header surface. |
| Dependency resolution and lockfile discipline | 1.0 | Documented install proven to write neither manifest nor lockfile, `express@5.3.0` resolved inside the declared range, `package-lock.json` byte-identical. |
| Integration and reconciliation | 1.5 | The unit landed with no conflicts, seam checks found nothing dangling, the change accounted for exactly three `server.js` hunks and one manifest hunk, whole-package acceptance passed. |
| Scope-boundary compliance verification | 0.5 | Eleven out-of-scope prohibitions verified absent, manifest field limit honoured, no file created, no documentation or ignore file added. |
| **Total** | **12.0** | |

## 2.2 Remaining Work Detail

| Category | Hours | Priority |
|---|---|---|
| Lockfile synchronisation for automated installs — regenerate and commit `package-lock.json` against `express ^5.0.0`, prove `npm ci` then a start serves both routes | 1.0 | High |
| Bind-failure surfacing — error-aware `app.listen` callback (or an explicit `'error'` listener) so an occupied port exits non-zero, relaxing the 12-line constraint, plus a startup-failure check | 1.0 | Medium |
| Contract regression check in CI — assert 200, `Content-Type` exactly `text/plain`, and body byte counts 14 and 13 for both routes | 1.5 | Medium |
| Repository hygiene — `.gitignore` for `node_modules/` and run artifacts, verified against the tracked file set | 0.5 | Low |
| **Total** | **4.0** | |

## 2.3 Estimation Basis

Hours are estimated per deliverable, not per artefact: the implementation hours cover building the change (two files, three replaced passages, one manifest object), and the verification hours cover proving each delivered behaviour against the contract — the wire-level route checks, the lifecycle and bind behaviour, the exposure surface, the dependency resolution and the integration seams. Remaining hours are path-to-production work only, because every AAP requirement is delivered; three of the four items trace to a divergence recorded in Section 5.2 and the fourth to the repository hygiene noted in Section 1.4, and together they sum to the 4h outstanding against the 16h total.

Confidence: **high** for the completed estimate (every hour maps to work with an observable result), **high** for the lockfile, hygiene and bind-failure items (single-file changes with a stated definition of done), **medium** for the contract regression check, which depends on the CI host that is not yet chosen.

# 3. Test Results

Every result below was produced against this repository: `node --check`, `npm`, and hand-issued `curl.exe` probes against the running service on a loopback port. No coverage tooling or test suite exists to instrument, so the Coverage column is uniform.

| Area / Category | Framework | Tests | Passed | Failed | Coverage | What This Proves |
|---|---|---|---|---|---|---|
| Preserved route `GET /` | `curl.exe` (hand-run HTTP acceptance) | 4 | 4 | 0 | Not instrumented | The status line, `Content-Type` and `Content-Length` are as contracted, the decoded body is 14 bytes, and its bytes are exactly `Hello, World!\n`. |
| New route `GET /good-evening` | `curl.exe` | 4 | 4 | 0 | Not instrumented | The second route answers 200 with the literal `text/plain` header and a 13-byte body whose last byte is `0x0A`. |
| Routing boundary (unregistered path, non-GET method, `HEAD`, `OPTIONS`, trailing slash, case variant) | `curl.exe` | 6 | 6 | 0 | Not instrumented | Anything outside the two registrations is answered by framework defaults, with no handler of ours involved. |
| Startup, bind and lifecycle | `node`, `curl.exe`, `Get-NetTCPConnection` | 6 | 6 | 0 | Not instrumented | One loopback listener, one readiness line, empty stderr, port released on kill — and a held port is not reported as a failure. |
| Module shape and syntax | `node --check`, `node -e "require(…)"` | 2 | 2 | 0 | Not instrumented | The file parses, imports nothing undeclared, starts its listener on import and still exports an empty object. |
| Dependency declaration, resolution and install side effects | `npm` 10.9.9, `node`, SHA256 file hashes | 5 | 5 | 0 | Not instrumented | `express@5.3.0` resolves inside `^5.0.0`, and the documented install changes neither the manifest nor the lockfile. |
| Manifest test gate (`npm test`) | `npm` 10.9.9 | 1 | 0 | 1 | Not instrumented | The manifest's `test` script is the npm-init placeholder and exits 1 by design; it is not a gate for this project. |
| **Total** | | **28** | **27** | **1** | | |

**Not Covered**

- **No automated tests exist in the repository.** Nothing above is exercised by a suite; every result came from a hand-run probe, so no regression guard exists for any behaviour reported in this section.
- **The literal `text/plain` header and the 14-/13-byte bodies are unguarded.** A future edit that replaces the native setter with `res.set`, `res.type` or `res.send` would reintroduce `; charset=utf-8` and no test would fail.
- **The automated-install path is known-broken and untested end to end.** `npm ci` installs from `package-lock.json`, which carries no `express` entry, so a pipeline using it produces a service that cannot start. Only the documented ad-hoc install was exercised.
- **Supervised or orchestrated start-up is untested.** The readiness line and the exit code are known to misreport a failed bind; behaviour under a process supervisor or container orchestrator was not exercised.
- **Concurrency and sustained load were not exercised** in this validation — only sequential single requests, including `HEAD` and `OPTIONS`.
- **Dependency upgrade compatibility is untested.** `^5.0.0` is unpinned and no lockfile entry fixes the resolved tree, so a future 5.x release is unverified against the contracted responses.
- **No interface exists to test:** both routes serve plain text, so there is no rendering, layout or accessibility surface.

A human should close the first three items before release by adding a contract check that pins status, header and byte counts for both routes, and by running the CI install path once the lockfile is reconciled.

# 4. Runtime Validation & UI Verification

The service was driven for real: started from the repository's own `server.js` (port substituted in a copy so as not to collide with anything else bound to 3000), probed with `curl.exe`, and stopped by its own pid.

- ✅ **Start-up and readiness** — one line printed (`Server running at http://…/`), stderr empty, exactly one listening socket on the loopback address.
- ✅ **`GET /`** — 200, `X-Powered-By: Express`, `Content-Type: text/plain` with no charset parameter, `Content-Length: 14`, body `Hello, World!\n` verified at the byte level.
- ✅ **`GET /good-evening`** — 200, same header shape, `Content-Length: 13`, body `Good evening\n` verified at the byte level.
- ✅ **`HEAD /good-evening`** — 200 with the same header set and no body.
- ✅ **`OPTIONS /`** — 200 with `Allow: GET, HEAD` and a 9-byte body, answered by the framework's router.
- ✅ **Unregistered path and non-GET method** — `GET /nope` → 404 with the framework's 143-byte default page; `POST /good-evening` → 404.
- ✅ **Path variants** — `/good-evening/` and `/GOOD-EVENING` → 200 with the contracted body, from the framework's non-strict, case-insensitive matching.
- ✅ **Shutdown and re-bind** — killing the process released the port; a restart re-bound it and served both routes again.
- ⚠ **Bind conflict** — with the port already held, the process printed the readiness line and exited 0; the pre-change script, run as a control, exited 1 with `EADDRINUSE`.
- ✅ **External integrations** — none exist: no outbound call, data store, authentication provider, message broker or file write is reachable from either route.

**Never exercised at runtime:** sustained or concurrent load; operation under a process supervisor, container or reverse proxy; reachability from any address other than loopback (the bind is loopback-only, and requests to the machine's other addresses were not attempted); and any upgrade of the Express dependency. There is no UI, no login flow and no data layer, so no screen, session or persistence path exists to verify.

# 5. Compliance & Quality Review

## 5.1 Compliance Matrix

| # | Deliverable | Benchmark | Status | Progress |
|---|---|---|---|---|
| 1 | Express application constructed in the existing `server.js` and serving both routes from one process | Functional completeness | ✅ PASS | 100% |
| 2 | `GET /` preserved byte for byte — 200, literal `text/plain`, 14-byte body | Contract fidelity and regression safety | ✅ PASS | 100% |
| 3 | `GET /good-evening` added — 200, `text/plain`, 13-byte body | Functional completeness | ✅ PASS | 100% |
| 4 | Unspecified paths and methods left to framework defaults | Predictable degradation | ✅ PASS | 100% |
| 5 | Bind, readiness line and startup identity unchanged; loopback only | Operational continuity | ✅ PASS | 100% |
| 6 | Empty module export; process still started with `node server.js` | Integration compatibility | ✅ PASS | 100% |
| 7 | One declared dependency, `express ^5.0.0`, in the existing manifest; no other field touched | Supply-chain minimalism | ✅ PASS | 100% |
| 8 | `package-lock.json` neither regenerated nor committed | Directive compliance | ⚠ PASS with open consequence | 100% of the directive; 0% of npm-ci compatibility |
| 9 | Change held to three replaced passages in `server.js` and one manifest object; 12-line body, no comments | Change discipline | ✅ PASS | 100% |
| 10 | Every out-of-scope prohibition honoured — no new file, doc, ignore file, test, handler, configuration or hardening | Scope discipline | ✅ PASS | 100% |
| 11 | Security baseline — no secret, no request-derived sink, loopback-only bind, no internal detail in responses | Security controls | ✅ PASS | 100% |
| 12 | Automated test coverage | Verifiability | ➖ Not applicable — tests were explicitly out of scope | 0% (accepted; carried as remaining work) |

## 5.2 AAP & Rule Divergences and Gaps

| What the AAP/Rule Required | What Was Delivered Instead | Why It Diverged | Impact | Remediation |
|---|---|---|---|---|
| §0.5, §0.7 and §0.8.2 spell the header call as `res.set('Content-Type', 'text/plain')` | Both handlers call Node's native `res.setHeader('Content-Type', 'text/plain')` (`server.js:7-8`) | Express 5 funnels every `Content-Type` through `mime.contentType()` (`node_modules/express/lib/response.js`), so `res.set`, `res.type` and `res.send` emit `text/plain; charset=utf-8` and would break §0.6's own requirement that the header stay the literal `text/plain`. No code satisfies both; the wire contract governs. **Sanctioned** — the requirement is unsatisfiable as written and the delivered call meets the binding contract | None on the wire; the source departs from the plan's spelling, and nothing in the file records why | None. Guard against a future "correction" with the contract check in Section 2.2 |
| §0.4 requires that start-up output not change, and §0.6 fixes `app.listen(port, hostname, () => { … })` | Binding a port that is already held prints the readiness line and exits 0; the previous script threw `EADDRINUSE` and exited 1 (both directions measured) | Express 5's `app.listen` registers the trailing callback as a one-shot `'error'` listener and consumes the bind error. An error argument would add a line, rewrite the carried-over log line and add an error handler — all excluded by §0.8.2, §0.9.1 and §0.9.2. **Accepted with a caveat** | A supervisor that trusts the log line or the exit code treats a failed start as healthy | Adopt an error-aware callback (1.0h) or probe the port; recorded in Sections 1.4 and 2.2 |
| §0.3 and §0.9.2 forbid creating, regenerating, editing or committing a lockfile | `package-lock.json` is byte-identical to its pre-change state and carries no `express` entry while the manifest declares `^5.0.0` | The constraint came from the request itself through the AAP; the sanctioned install (`npm install express --no-save --package-lock=false`) deliberately writes neither file. **Sanctioned** | `npm ci` installs a tree without `express`, so the service cannot start in any pipeline that uses it | Regenerate and commit the lockfile once the constraint is lifted (1.0h); recorded in Sections 1.4 and 2.2 |
| §0.6 states that any path other than the two registered is answered by Express's default 404 | `/good-evening/` and `/GOOD-EVENING` answer 200, and `OPTIONS` is answered automatically with `Allow: GET, HEAD` | The same section delegates unspecified inputs to framework defaults and §0.4/§0.9.2 forbid routing configuration, so strict matching is unreachable in scope. **Sanctioned by the AAP** | A client that assumes strict, case-sensitive path matching will see additional 200s | None in scope. Document both paths as case-insensitive and non-strict (Low priority, Section 1.6) |
| §0.6 and §0.9.2 forbid test suites, test files and test commands; acceptance is a reviewer's hand-issued request | The repository contains no tests; both responses were verified by hand-run probes only | The prohibition came from the request through the AAP. **Sanctioned** | The byte-exact contract, the empty export and the start-up shape have no regression guard; nothing stops a future edit from silently reintroducing a charset parameter | Add a contract check in CI (1.5h); recorded in Sections 1.4 and 2.2 |

**The header call: an unsatisfiable requirement resolved in favour of the contract.** The plan asserts that `res.set('Content-Type', 'text/plain')` writes the header verbatim. On the installed Express 5.3.0 it does not: `res.set`, `res.type` and `res.send` all pass the value through `mime.contentType()` and emit `text/plain; charset=utf-8`, which would break the plan's own requirement that the preserved route keep the literal header. The delivered code therefore calls Node's native setter at `server.js:7-8`, which Express never overrides and which returns the response, so the one-line chained style survives. The wire result is exactly what the contract demands — verified as `Content-Type: text/plain` with `Content-Length: 14` and `13`. What a reviewer must decide is only this: keep the native setter, and treat any future change to those two lines as a contract change requiring the byte-level check.

**Bind failure no longer surfaces, and the plan's own constraints prevent fixing it.** With a port already held, the delivered process prints `Server running at http://…/`, writes nothing to stderr and exits 0; the pre-change script, run as a control on the same host, exits 1 with `listen EADDRINUSE`. The cause is framework behaviour: `app.listen` wraps a trailing callback and registers it as a one-shot `'error'` listener, so the bind error is handed to a callback that ignores it (`server.js:10-12`). Every remedy — an error-first argument, an explicit `'error'` listener, a rethrow — adds a line to a file the plan fixes at twelve, rewrites the carried-over readiness line, or introduces the error handler the plan excludes. The decision a human owes is whether start-up failure detection matters for the deployment: if it does, spend the hour and relax the line constraint; if a supervisor probes the port, the current behaviour is harmless.

**The lockfile and the manifest disagree by design, and any pipeline will find out.** `package-lock.json` declares `hello_world` 1.0.0 and nothing else; `package.json` declares `express ^5.0.0`. The request forbade a lockfile in the change, so the documented install is the only path that produces a runnable tree, and `npm ci` — the default in most CI systems — yields a checkout whose `require('express')` fails at start-up with `Cannot find module 'express'`, a failure that appears at runtime rather than at install time. The remedy is a single deliberate act: regenerate the lockfile against the declared range, commit it, and prove `npm ci` followed by a start answers both routes. Until that happens the deployment depends on an ad-hoc command that no pipeline knows about.

**No test guards the contract, and nothing in the file explains the call choice.** Both responses depend on a non-obvious choice: `res.set`, `res.type` or `res.send` would each reintroduce `; charset=utf-8` and silently change the preserved route's header. The file carries no comment — the plan fixes it at twelve lines — and there is no test at all, so the only things standing between a future editor and that regression are review attention and this document. A contract check — four assertions per route on status, header value and body byte count — costs about 1.5h and turns the trap into a failing build. It is the highest-value remaining item after the lockfile.

No user-specified Rules existed for this project, so no Rule divergence was possible; every constraining directive above came from the request itself as recorded in the Agent Action Plan.

# 6. Risk Assessment

| Risk | Category | Severity | Probability | Mitigation | Status |
|---|---|---|---|---|---|
| A future edit "aligns" `server.js:7-8` to the plan's spelling (`res.set`/`res.type`/`res.send`), silently reintroducing `; charset=utf-8` and breaking the preserved route's header | Technical | Medium | Medium | Add the CI contract check (Section 2.2); treat those two lines as a contract change | Open |
| A pipeline runs `npm ci` against the committed lockfile, which has no `express` entry, producing a tree that fails at `require` time | Operational | High | High once CI exists | Regenerate and commit the lockfile; assert a boot in CI | Open |
| A failed bind is reported as success — readiness line printed, exit code 0 — so a supervisor or container health check treats a dead process as healthy | Operational | Medium | Medium | Probe the port rather than the log line or exit code; adopt an error-aware listen callback | Open |
| The dependency range `^5.0.0` is unpinned and no lockfile entry fixes the resolved tree, so a future 5.x release may change header or listener behaviour unnoticed | Integration | Medium | Low–Medium | Lockfile pinning; re-run the contract check after every dependency update | Open |
| The loopback bind is the entire access control: widening the host literal to `0.0.0.0` or `::` would expose two unauthenticated routes and the framework identity header | Security | Medium | Low | Treat the host literal as a security boundary; require authentication and hardening in the same change that widens it | Accepted, monitored |
| Untracked `node_modules/` with no `.gitignore` lets a broad `git add` commit ~65 installed packages into the repository | Operational | Low | Medium | Add `.gitignore`; review staged paths before committing | Open |
| Framework routing tolerances mean matching is not strict — trailing slashes, case variants and automatic `OPTIONS` all succeed — surprising a client written to a strict path model | Technical | Low | Low | Document both paths as case-insensitive and non-strict; strict routing would need configuration outside this scope | Accepted |
| With no automated coverage, a refactor could regress the byte-exact bodies, the empty export or the start-up shape without any signal | Technical | Medium | Medium | CI contract check plus a start-up smoke test | Open |

No risk above is an implementation defect: each follows either from framework behaviour the plan elected to inherit or from a constraint the change was required to honour, and each has a stated mitigation with an owner-priority in Section 1.4.

# 7. Visual Project Status

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'pie1': '#5B39F3', 'pie2': '#FFFFFF', 'pieStrokeColor': '#B23AF2', 'pieOuterStrokeColor': '#B23AF2'}}}%%
pie title Project Hours Breakdown
    "Completed Work (12h)" : 12
    "Remaining Work (4h)" : 4
```

**Completed against remaining, by area.** The work delivered is concentrated in the two routes and the framework adoption that carries them; the work outstanding is entirely release-gate engineering, with no product capability behind it.

| Status | Area | Hours |
|---|---|---|
| Completed | Express adoption, manifest declaration, route contracts, bind and lifecycle, security surface, dependency discipline, integration and scope compliance | 12 |
| Remaining | Lockfile reconciliation (1.0h), bind-failure surfacing (1.0h), CI contract check (1.5h), repository hygiene (0.5h) | 4 |

**Remaining hours by priority** (from Section 2.2): High — 1.0h; Medium — 2.5h; Low — 0.5h. The High item is the one that decides whether any automated install can start the service at all; the Medium items decide whether a regression or a failed start is caught before a person notices it in production.

# 8. Summary & Recommendations

The delivery does exactly what it set out to do, and does it without collateral change. `hello_world` now runs an Express application from the same single `server.js`: `GET /` still answers 200 with the literal `text/plain` header and the 14-byte body `Hello, World!\n`, and `GET /good-evening` answers 200 with the same header and a 13-byte body `Good evening\n`. Express is the manifest's only dependency, at `^5.0.0` with 5.3.0 resolved inside it. The bind, the readiness line, the module's empty export and the start command are untouched, so nothing that starts, stops or probes the service had to change. The whole change is three replaced passages in `server.js` and one added `dependencies` object in `package.json` — 9 insertions and 8 deletions across two files.

Verification was conducted at the wire, not by inspection alone. Both routes were exercised on a running process: status, the exact header line with no charset parameter, and the decoded body byte by byte. The routing boundary was probed — unregistered paths and non-method requests fall to the framework's default 404, `OPTIONS` and `HEAD` behave as the framework defines, and trailing-slash and case variants resolve to the registered route. Start-up, port release and re-bind were checked, as were the loopback-only listener, the empty module export, the install path's refusal to touch either manifest or lockfile, and the resolved dependency tree. The startup and framing behaviour of the process was also compared against the pre-change script as a control, which is how the one behavioural change — a silent bind failure — is known rather than assumed.

On that basis the project stands at **75% complete: 12h delivered of a 16h scope** (Section 1.2). The 4 remaining hours are not undelivered requirements; all 25 requirements of the plan are met. They are the four gates between a working change and a deployable one: a lockfile that automated installs can use, a bind failure that reports itself, a test that pins the contract, and an ignore file that keeps installed packages out of the repository. Three of the four exist because the plan deliberately excluded the usual mechanism — no lockfile change, no error handler, no tests — so the omission is the agreed scope, not an oversight, and each has a concrete remedy in Section 2.2.

**Production readiness: ready for the specification it implements, not yet ready for an automated pipeline.** The service behaves exactly as contracted on loopback and is safe to run and demonstrate as it stands. Before it goes behind CI or an orchestrator, the critical path is: reconcile the lockfile and prove `npm ci` boots the service (1.0h), add the contract check to CI (1.5h), make a bind failure exit non-zero (1.0h), then add the `.gitignore` (0.5h). Success at that point is easy to state — `npm ci` installs a runnable tree, a start binds `127.0.0.1:3000` and prints one readiness line, a held port fails loudly, and both routes return 200 with the literal `text/plain` header and 14- and 13-byte bodies asserted on every pipeline run.

# 9. Development Guide

## 9.1 System Prerequisites

- **Node.js 22.x** — verified on v22.24.0. The project uses CommonJS and needs no newer or older runtime.
- **npm 10.x** — verified on 10.9.9.
- No build step, transpiler, compiler, bundler, database, message broker, container or external service is involved. There is no `.env` file and no configuration file of any kind.

```powershell
node -v     # v22.24.0
npm -v      # 10.9.9
```

## 9.2 Environment Setup and Dependency Installation

Run from the repository root. The manifest already declares `express ^5.0.0`; the install writes neither the manifest nor the lockfile.

```powershell
npm install express --no-save --package-lock=false
node --check server.js
```

Expected: the install reports `added 65 packages` (or `up to date` if previously installed) and `node --check` exits 0 with no output. Verify the resolved version:

```powershell
node -p "require('express/package.json').version"   # 5.3.0
```

Three rules that keep this project consistent:

- **Never run `npm ci`.** The committed `package-lock.json` contains no `express` entry, so `npm ci` installs a tree the service cannot start from. This is a recorded constraint of the change, not a defect to work around silently — see Section 2.2 for the reconciliation work.
- **Never run a bare `npm install`.** With no lockfile entry for `express`, npm treats it as extraneous and prunes it. If a bare install has already run, restore the manifest with `git checkout -- package.json package-lock.json` and reinstall with the command above.
- **Never commit `node_modules/`.** No `.gitignore` exists yet, so the directory shows as untracked; stage paths explicitly rather than using `git add -A`.

## 9.3 Application Startup

```powershell
node server.js
```

Expected output, exactly once, with nothing on stderr:

```text
Server running at http://127.0.0.1:3000/
```

The process binds `127.0.0.1:3000` — loopback only — and stays in the foreground. Stop it with `Ctrl-C`. If port 3000 is already in use on the machine, take a copy of `server.js`, change the `port` constant **in the copy**, and run the copy; never change the constant in the repository file.

## 9.4 Verification Steps

With the service running, in a second shell:

```powershell
curl.exe -sS -D- http://127.0.0.1:3000/
curl.exe -sS -D- http://127.0.0.1:3000/good-evening
```

Expected headers for both: `HTTP/1.1 200 OK`, `X-Powered-By: Express`, `Content-Type: text/plain` with **no** `charset` parameter, and `Content-Length: 14` for `/` and `13` for `/good-evening`.

Body byte counts, without relying on the header:

```powershell
curl.exe -sS -o NUL -w "%{size_download}`n" http://127.0.0.1:3000/
curl.exe -sS -o NUL -w "%{size_download}`n" http://127.0.0.1:3000/good-evening
```

Expected: `14` then `13`. On macOS or Linux, replace `-o NUL` with `-o /dev/null`.

The routing boundary, for completeness:

```powershell
curl.exe -sS -o NUL -w "%{http_code}`n" http://127.0.0.1:3000/nope          # 404
curl.exe -sS -X POST -o NUL -w "%{http_code}`n" http://127.0.0.1:3000/good-evening   # 404
curl.exe -sS -X OPTIONS -D- -o NUL http://127.0.0.1:3000/                   # 200, Allow: GET, HEAD
```

`npm test` is **not** a gate: the manifest's script is the npm-init placeholder `echo "Error: no test specified" && exit 1` and always exits 1. The repository ships no tests.

## 9.5 Example Usage

```powershell
# Read the new route's body as text
curl.exe -sS http://127.0.0.1:3000/good-evening

# Read the preserved route's body as text
curl.exe -sS http://127.0.0.1:3000/
```

Expected output `Good evening` and `Hello, World!`, each followed by a newline. Importing the module is also valid — it starts the listener and exports an empty object:

```powershell
node -e "require('./server.js'); console.log('started, export is empty')"
```

## 9.6 Troubleshooting

| Symptom | Cause | Resolution |
|---|---|---|
| `Error: Cannot find module 'express'` | The install has not been run in this checkout, or a bare `npm install` pruned the package | Run `npm install express --no-save --package-lock=false` |
| `Content-Type: text/plain; charset=utf-8` on a response | A handler was changed to `res.set`, `res.type` or `res.send` | Restore `res.setHeader('Content-Type', 'text/plain').end(<literal>)` on both registrations |
| The readiness line prints but nothing listens on the port | The port was already held; the framework hands the bind error to the readiness callback and the process exits 0 | Check the port with `Get-NetTCPConnection -LocalPort 3000 -State Listen`; start on a free port; see Section 2.2 for the fix |
| `npm ci` installs successfully but the service will not start | The committed lockfile carries no `express` entry | Use the documented install; the lockfile reconciliation is a tracked remaining item |
| `package.json` lost its `dependencies` entry | A bare `npm install` rewrote it | `git checkout -- package.json package-lock.json`, then reinstall with the documented command |
| A request to another machine's address fails to connect | By design: the listener binds `127.0.0.1` only | Reach the service from the same host, or bind a wider address in a change that also adds authentication |

# 10. Appendices

## A. Command Reference

| Purpose | Command | Expected result |
|---|---|---|
| Check the runtime | `node -v` | `v22.24.0` |
| Check the package manager | `npm -v` | `10.9.9` |
| Install the dependency | `npm install express --no-save --package-lock=false` | `added 65 packages`; manifest and lockfile unchanged |
| Verify the resolved dependency | `node -p "require('express/package.json').version"` | `5.3.0` |
| Syntax-check the application | `node --check server.js` | exit 0, no output |
| Start the service | `node server.js` | `Server running at http://127.0.0.1:3000/` |
| Inspect a route's headers and body | `curl.exe -sS -D- http://127.0.0.1:3000/` | 200, `Content-Type: text/plain`, `Content-Length: 14` |
| Count a route's response bytes | `curl.exe -sS -o NUL -w "%{size_download}`n" http://127.0.0.1:3000/good-evening` | `13` |
| Confirm the listener and its owner | `Get-NetTCPConnection -LocalPort 3000 -State Listen` | one row, `LocalAddress 127.0.0.1` |
| Read the change | `git diff 33fce72..HEAD --stat` | `package.json`, `server.js`; 9 insertions, 8 deletions |
| Confirm the lockfile is untouched | `(Get-FileHash package-lock.json -Algorithm SHA256).Hash` | `A942DB9E…9812` |
| Confirm the tree is clean | `git status -sb` | only untracked install/evidence directories |

## B. Port Reference

| Port | Binding | Protocol | Purpose |
|---|---|---|---|
| 3000 | `127.0.0.1` (loopback only, from the `port` constant at `server.js:4`) | HTTP/1.1, plain text | Both routes — `GET /` and `GET /good-evening` |
| — | — | — | No other port is opened, and the process makes no outbound connection |

The port is a source literal, not configuration: it is read from nothing and cannot be overridden by environment variable. When 3000 is occupied on a machine, change it in a copy of `server.js` for local checks.

## C. Key File Locations

| Path | Role |
|---|---|
| `server.js` | The whole application: express require, host and port constants, application construction, the two route registrations, the listener and the readiness line. 12 lines, no export. |
| `package.json` | The manifest: `name`, `version` and the pre-existing metadata, plus the single `dependencies` entry `"express": "^5.0.0"`. |
| `package-lock.json` | The committed lockfile, byte-identical to its pre-change state and carrying no `express` entry (see Sections 2.2 and 5.2). |
| `README.md` | Pre-existing repository note, untouched by this change. |
| `node_modules/` | Installed dependency tree; untracked and required only to run the service. |
| `100Pages.pdf`, `demo.jpg`, `sample.doc`, `industry.csv`, `LoginTest.java`, `test.txt.txt` | Unrelated pre-existing fixtures, untouched and not part of any build. |

## D. Technology Versions

| Component | Version | Notes |
|---|---|---|
| Node.js | v22.24.0 | CommonJS runtime; no build step |
| npm | 10.9.9 | Used only for the single dependency install |
| Express | 5.3.0 installed, `^5.0.0` declared | Supplies the application object, per-path routing and the listener |
| HTTP | 1.1 | Plain text responses; loopback only |

## E. Environment Variable Reference

| Variable | Read by the project | Notes |
|---|---|---|
| `Af` (supplied with the project) | No | Nothing in `server.js` or `package.json` reads the environment; asserting the variable to any value changes nothing |
| `PORT`, `HOST`, `NODE_ENV` | No | The port and host are source literals; changing these variables does not move the bind |
| `NODE_PATH` | Only by the Node runtime, never by the code | Useful only to run a copy of `server.js` from outside the checkout: point it at this repository's `node_modules` so `require('express')` resolves |

No credential, secret, API key or connection string is required by any part of this project.

## F. Developer Tools Guide

| Tool | Use |
|---|---|
| `node --check` | Syntax gate for the single application file |
| `node -e "require('./server.js')"` | Asserts the start-up shape: the listener starts and the export is empty |
| `curl.exe` | Wire-level acceptance for both routes, including `-D-` for headers and `-w "%{size_download}"` for byte counts |
| `Get-NetTCPConnection` | Confirms a single loopback listener and which process owns it (PowerShell on Windows) |
| `Get-FileHash -Algorithm SHA256` | Proves the lockfile and manifest were not rewritten by an install |
| `git diff --numstat`, `git show --stat` | Confirms the change is confined to the intended passages |

## G. Glossary

| Term | Meaning here |
|---|---|
| AAP | Agent Action Plan — the technical specification this change was delivered against |
| Preserved route | `GET /`, whose status, header and body had to survive the framework adoption byte for byte |
| Literal header | The `Content-Type` value `text/plain` emitted with no `; charset=utf-8` parameter |
| Native setter | Node's `res.setHeader`, which stores the header value verbatim and which Express does not override |
| Readiness line | The single `Server running at http://127.0.0.1:3000/` line printed when the listener is attached |
| Empty export | The module's export shape: `{}`, because `server.js` defines no `module.exports` |
| Bind failure | Failure to attach the listener to its port, typically `EADDRINUSE` when the port is already held |
| Lockfile drift | The committed `package-lock.json` not describing the dependency the manifest declares |
