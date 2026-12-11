# Part 1: Containerise the app locally

Skip the local commands if you do not have Docker installed; the pipeline will do the same work in Part 3.

1. Create `Dockerfile` in the repository root
2. Create `.dockerignore`
3. Build and run it:

```bash
docker build --build-arg APP_VERSION=local-1 -t ci-lab:local .
docker run --rm -p 3000:3000 ci-lab:local
# in a second terminal:
curl localhost:3000/health
curl localhost:3000/
```

**Checkpoint:** `/health` returns `{"status":"ok"}` and `/` shows `"version":"local-1"`. The `ARG` and `ENV` lines are how the pipeline will later stamp the image with the commit SHA.
