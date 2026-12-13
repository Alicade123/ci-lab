# Part 5: Deploy and smoke-test the exact image (CD)

A real deployment sends the image to a server. To keep this exercise free, your "server" is a fresh runner that pulls the image from your private registry and runs it. The logic is the same as a real deploy: pull the new image, start it, check that it is healthy.

1. Add a job `deploy` that needs `build-and-push`.
2. Add a Docker Hub login step again. Each job gets a brand-new runner, so the login from the previous job does not exist here. Without it the pull of a private image fails.
3. Add a step that runs the image you just pushed: `docker run -d --name app -p 3000:3000 "$IMAGE:${{ github.sha }}"`
4. Add a smoke test step:

```yaml
- name: Smoke test
  run: |
    for i in $(seq 1 10); do
      curl -fs http://localhost:3000/health && break
      sleep 2
    done
    curl -fs http://localhost:3000/ | tee response.json
    grep -q "${{ github.sha }}" response.json
```

1. Add a final step that prints the container logs only when something failed: `if: failure()` and `run: docker logs app`.

**Checkpoint:** a fully green run where the smoke test output shows `"version":"<your commit SHA>"`. That proves the running container is the image built from this commit, not a stale one.
