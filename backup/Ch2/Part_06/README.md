# Part 6: Break the deployment and recover

1. **Predict first.** In the `Dockerfile` change the last line to `CMD ["node", "src/serv.js"]` (a typo). Before pushing, write down which of the three jobs will go red.
2. Push it to `main` (through a small PR so you keep the habit). Watch the run.
3. Read the results. `test` stays green because the tests never touch Docker. `build-and-push` stays green because the image builds fine. `deploy` fails at the smoke test. Open the `Show container logs on failure` step and find the `Cannot find module` message.
4. **Think:** the broken image is now on Docker Hub as `latest`. Is that a problem? How would you restructure the pipeline so a broken image never becomes `latest`? (One answer: push only the SHA tag, and add a final job that moves `latest` after `deploy` succeeds.)
5. Revert the typo, push, and confirm the pipeline is green again.
6. Practice a manual rollback: on Docker Hub find an older SHA tag and run it locally with `docker run --rm -p 3000:3000 <username>/ci-lab:<old-sha>`.

**Checkpoint:** you can state which stage catches which kind of mistake: lint (syntax), test (logic), smoke test (does the packaged app actually start and answer).
