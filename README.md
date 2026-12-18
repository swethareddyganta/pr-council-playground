# PR Council playground

A small Express + TypeScript service that exists so that [PR Council](https://github.com/swethareddyganta/pr-council) has public pull requests to review on demand. Each open PR plants a handful of realistic defects; the kind of thing a careful reviewer should catch and a careless one will approve.

| PR | Change | Planted defects |
| --- | --- | --- |
| `demo/auth-session` | Admin middleware and post-login redirect | hard-coded admin token, non-constant-time comparison, predictable session id, open redirect |
| `demo/orders-report` | Customer order report with caching | N+1 queries, off-by-one in the sum, unbounded module-level cache |
| `demo/file-upload` | Serve and delete uploaded files | path traversal, synchronous file read on a request path, un-awaited unlink |
| `demo/pricing-rounding` | Round discounted prices | validation removed, assertion weakened to `toBeDefined`, negative-rate test skipped |
| `demo/python-worker` | Background job worker | `pickle.loads` on untrusted data, shell injection, `requests.get` without timeout, retry that swallows the final error |

The same diffs are the eval cases in `pr-council/evals/`, so the live demo and the measured recall use identical material.

These PRs are intentionally never merged. `main` is a plain, working baseline.
