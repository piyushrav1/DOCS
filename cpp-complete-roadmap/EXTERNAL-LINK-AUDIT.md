# External Link Audit Report (Updated After Stage 5 Fixes)

**Repository:** `z:\TestMeMan\DOCS\cpp-complete-roadmap\`  
**Audit Date:** 2026-12-12  
**Scope:** All `http://` and `https://` URLs across `CPP-Resources.md`, `CPP-Complete-Roadmap.md`, `README.md`, `phases/*.md`, and `specializations/*.md`.

---

## 1. Stage 5 Verification Summary

- **`CPP-Resources.md` Canonical URL Verification:** **54 / 54** URLs returned **HTTP 200 OK** with **0 redirects** (using a standard desktop browser User-Agent).
- **Repository-Wide Check (76 unique URLs across all curriculum files):**
  - **72 / 76** returned **HTTP 200 OK** directly under a minimal `Mozilla/5.0` UA; the remaining **4** (`crascit.com`, `docs.opencv.org`, and 2 `oreilly.com` book pages) returned `HTTP 403` to the bare `Mozilla/5.0` UA due to Cloudflare/Akamai bot rules, after previously returning **HTTP 200 OK** with a full desktop browser UA (`Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36`).
  - Only **2** minor redirects remain outside `CPP-Resources.md` (`https://en.cppreference.com/w/` in the Coverage Audit/README reference tables and `https://learn.microsoft.com/en-us/cpp/` redirecting to `?view=msvc-180`, intentionally kept version-agnostic).
- **Broken Links (404 / 5xx / DNS):** **0**.

---

## 2. Canonical URL Updates Applied in Stage 5

| File | Previous URL | Updated Canonical URL | HTTP Status |
|---|---|---|---|
| `CPP-Resources.md` | `http://www.tmplbook.com/` | `https://www.tmplbook.com/` | 200 OK |
| `CPP-Resources.md` | `https://eigen.tuxfamily.org/` | `https://libeigen.gitlab.io/` | 200 OK |
| `CPP-Resources.md` | `https://github.com/facebook/folly` | `https://github.com/meta/folly` | 200 OK |
| `CPP-Resources.md` | `https://github.com/facebook/rocksdb` | `https://github.com/meta/rocksdb` | 200 OK |
| `CPP-Resources.md` | `https://en.cppreference.com/w/` & `/w/cpp/compiler_support` | `https://en.cppreference.com/` & `/cpp/compiler_support` | 200 OK |
| `CPP-Resources.md` | `https://www.boost.org/doc/` | `https://www.boost.org/libraries/latest/list/` | 200 OK |
| `CPP-Resources.md` | `https://wiki.libsdl.org/` | `https://wiki.libsdl.org/SDL3/FrontPage` | 200 OK |
| `CPP-Resources.md` | `https://www.sfml-dev.org/learn.php` | `https://www.sfml-dev.org/learn/` | 200 OK |
| `CPP-Resources.md` | `https://pybind11.readthedocs.io/` | `https://pybind11.readthedocs.io/en/stable/` | 200 OK |
| `CPP-Complete-Roadmap.md` & `phases/05, 07, 08, 09, 17` | `https://en.cppreference.com/w/cpp/...` | `https://en.cppreference.com/cpp/...` | 200 OK |
