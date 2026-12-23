# unix-print ≤ 1.3.2 — OS command injection in `print()` (CWE-78)

![status](https://img.shields.io/badge/status-public%2C%20unfixed-b60205?style=flat-square)
![CWE](https://img.shields.io/badge/CWE-78-555?style=flat-square)
![CVSS 3.1](https://img.shields.io/badge/CVSS%203.1-9.8%20Critical-b60205?style=flat-square)
![npm](https://img.shields.io/badge/npm-unix--print%20%E2%89%A4%201.3.2-cb3837?style=flat-square&logo=npm)

> **Public, unfixed.** Upstream: [PR #33](https://github.com/artiebits/unix-print/pull/33) (2024, another contributor) and [issue #37](https://github.com/artiebits/unix-print/issues/37). No CVE. Step-by-step analysis in [WRITEUP.md](WRITEUP.md).

## TL;DR

| | |
|---|---|
| **Package** | [`unix-print`](https://www.npmjs.com/package/unix-print) — print files on Linux/macOS through CUPS `lp` (~5k weekly downloads) |
| **Affected** | all versions ≤ 1.3.2 (latest, 2023-11-24) |
| **Sink** | `print(file, printer, options)` → ``child_process.exec(`lp ${args.join(" ")}`)`` |
| **Vectors** | 1) `printer` is appended unquoted · 2) a `'` inside `file` breaks out of `'${file}'` |
| **Impact** | arbitrary command execution as the Node.js user when an app forwards a client-chosen printer or file name |
| **Fix** | `execFile("lp", [file, "-d", printer, ...options])` — no shell |

The injected command runs even when CUPS/`lp` is not installed: the shell parses the whole line first.

## Quick start

```sh
./poc/run.sh     # node, npm, curl. Installs unix-print@1.3.2 into poc/node_modules (no install scripts)
```

Expected:

```
== 1. printer argument
[+] injected command executed, output: uid=...
== 2. file name
[+] file-name vector executed: uid=...
== 3. network (print API)
queued
[+] server executed: uid=...
== 4. proposed fix (execFile)
[+] fixed: payload treated as a literal printer name, nothing executed
```

## Root cause

```ts
// src/print/print.ts (1.3.2)
const args = [`'${file}'`];                     // quote inside file not escaped
if (printer) args.push("-d", printer);          // not quoted, not validated
if (options) options.forEach((arg) => args.push(arg));
return execAsync(`lp ${args.join(" ")}`);       // child_process.exec -> /bin/sh -c
```

Same pattern in `getPrinterData()` (`lpstat -lp ${printer}`).

## Files

| File | What it shows |
|---|---|
| `poc/poc.js` | injection through the `printer` argument |
| `poc/poc-file.js` | injection through a single quote in an existing file name (e.g. an upload saved under its original name) |
| `poc/server.js` | realistic victim: print API on 127.0.0.1:18631 where the client picks the printer |
| `poc/fixed-print.js`, `poc/check-fix.js` | proposed fix; the same payload is inert |
| `REPORT.md` | full report sent to the CNA (CVSS, impact, remediation) |
| `evidence.txt` | captured output, identifiers redacted |

## Disclosure timeline

| Date | Event |
|---|---|
| 2024-08-31 | PR #33 opened by another contributor |
| 2026-12-17 | Found independently, reported to VulnCheck |
| 2026-12-22 | VulnCheck confirms, closes without a CVE (unmaintained package) |
| 2026-12-22 | Issue #37 opened, repository made public |

Run only on machines you own. Author: **Thales Matheus Vasconcelos** ([@0xVyper](https://github.com/0xVyper) · [duality.zip](https://duality.zip)).
