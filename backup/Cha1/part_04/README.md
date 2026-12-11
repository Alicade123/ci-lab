# Part 4: Split into jobs and control the order (`needs`)

1. Add a second job `lint` that checks out, sets up Node 20, runs `npm ci`, and runs `npm run lint`.
2. Make `test` depend on it with `needs: lint`.
3. Push and open the run's graph view. You should see `lint` then `test`.
4. Introduce a syntax error in `src/app.js` (for example delete a closing brace) and push to a branch. Which job fails? Does `test` still run? Why?

**Checkpoint:** you can explain why each job starts with its own checkout and setup. (Each job gets a fresh runner; nothing carries over unless you pass it explicitly.)
