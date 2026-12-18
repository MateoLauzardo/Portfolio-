# Reviews

One file per task, `T<n>.md`, written only by the reviewer. `tooling/merge.ps1` reads the first line:

```
APPROVED <full commit sha>
```
or
```
CHANGES <full commit sha>
1. site/src/components/Hero.astro:12, style guide (raw hex), use var(--color-accent).
```

A new commit on the branch needs a new review.
