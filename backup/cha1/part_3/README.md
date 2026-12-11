# Part 3: Make it fail on purpose (the point of CI)

1. Create a branch: `git switch -c break-it`.
2. In `src/app.js`, change `return a + b;` to `return a - b;`. Commit and push the branch.
3. Open a pull request into `main`. Wait for the checks at the bottom of the PR.
4. Open the failing run, find the failing test in the log, and read the assertion message.
5. Fix the bug on the same branch and push. Watch the PR turn green without opening a new one.

**Checkpoint:** you saw a red X, found the cause using only the log, and fixed it. Merge the PR once it is green.

**Stretch:** in the repository **Settings > Branches**, add a branch protection rule for `main` that requires the `test` check. Try to merge a failing PR and see GitHub block it.
![alt text](image.png)
