# Part 2: A real CI workflow (checkout, setup, install, test)

1. Delete `hello.yml` and create `.github/workflows/ci.yml` with one job named `test`.
2. Trigger it on `push` and `pull_request`, both limited to the `main` branch.
3. Give the job four steps, in this order:
   - Fetches your code onto the runner
   - Setup node
   - `npm ci`: a clean, lockfile-exact install
   - `npm test`
4. Push to `main` and watch it go green.

**Checkpoint:** a green check on your latest commit. Then delete the `actions/checkout` step, push again, and read the error. A runner starts empty, so without checkout there is no code to test. Put the step back.

> Compare `uses` and `run` - what is the difference?
