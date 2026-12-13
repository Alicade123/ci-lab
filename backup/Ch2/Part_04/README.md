# Part 4: Prove pull requests do not publish

1. Create a branch, make a harmless change (for example edit the message in `src/app.js`), push, and open a PR.
2. In the PR checks, confirm that `test` runs and that `build-and-push` shows as skipped.
3. Check Docker Hub: no new tag appeared.

**Checkpoint:** you can explain what the `if:` condition protects against. (An unreviewed branch must never overwrite what your registry serves.)
