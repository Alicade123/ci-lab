# Part 3: Build and push the image (CI to registry)

1. Create `.github/workflows/cicd.yml`. Start with the `test` job, which repeats what you built in Challenge 1 (checkout, setup-node with `cache: npm`, `npm ci`, `npm run lint`, `npm test`).
2. Add a workflow-level environment variable so the image name is written once:

```yaml
env:
  IMAGE: ${{ secrets.DOCKER_USERNAME }}/ci-lab
```

1. Add a job `build-and-push` that:
   - needs `test`
   - only runs on pushes to `main`: `if: github.event_name == 'push' && github.ref == 'refs/heads/main'`
   - checks out the code
   - logs in with `docker/login-action@v3`, passing `username` and `password` from your two secrets
   - builds and pushes with `docker/build-push-action@v6`, with `context: .`, `push: true`, `build-args: APP_VERSION=${{ github.sha }}`, and two tags: `${{ env.IMAGE }}:${{ github.sha }}` and `${{ env.IMAGE }}:latest`
2. Push to `main` and watch the three phases: test, then login, then build and push.
3. Open your private repository on Docker Hub.

**Checkpoint:** two tags on Docker Hub (`latest` and a 40-character SHA) that point to the same image. Check that the SHA matches the commit shown in GitHub.

**Why tag with the SHA?** `latest` moves every time you push, so you cannot tell which code it holds. A SHA tag is immutable and traces an image back to one commit, which makes rollbacks and debugging possible.
