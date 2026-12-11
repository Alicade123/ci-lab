# Part 6: Keep the evidence (artifacts, summaries, manual runs)

1. Add shell: bash to the test step (this turns on pipefail) and change its command to `run: npm test | tee test-results.txt`.
2. Add a step that uploads the file even when tests fail:

```yaml
- name: Upload test report
  if: always()
  uses: actions/upload-artifact@v4
  with:
    name: test-results-node-${{ matrix.node-version }}
    path: test-results.txt
```

1. Add a step that writes a line to the run summary page:

```yaml
- name: Write job summary
  if: always()
  run: echo "Tests finished on Node ${{ matrix.node-version }} (commit ${GITHUB_SHA::7})" >> "$GITHUB_STEP_SUMMARY"
```

1. Add `workflow_dispatch:` under `on:` and push. Then open **Actions > CI > Run workflow** to start it by hand.
2. Download one of the artifacts from the run page and open it.

**Checkpoint:** three artifacts on the run page, one per Node version, and a manual run you started yourself. Why does each artifact need a unique name? (Version 4 of the upload action rejects duplicates.)

**Trap to test:** temporarily remove `shell: bash`, break a test (change `a + b` to `a - b`), and push to a branch. On Linux runners the default shell is `bash -e`, without pipefail, so the pipe to `tee` reports success and the job can go green even though a test failed. Restore `shell: bash`, confirm the job turns red, then fix the test. Whenever you pipe a command in CI, check that its failure still fails the step.
