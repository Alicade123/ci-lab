# Part 5: Test on several Node versions and cache dependencies (matrix)

1. Under the `test` job add:

```yaml
strategy:
  fail-fast: false
  matrix:
    node-version: [18, 20, 22]
```

1. In the `setup-node` step of `test`, set `node-version: ${{ matrix.node-version }}` and add `cache: npm`.
2. Push. The graph should now show three parallel `test` jobs.
3. Re-run the workflow and compare the timing of the install step on the second run.

**Checkpoint:** three green test jobs, and you can say what `fail-fast: false` changes. (With the default `true`, one failing version cancels the others.)
