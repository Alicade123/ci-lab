# Part 2: Create the private registry and secrets

1. On hub.docker.com, create a repository named `ci-lab` and set its visibility to **Private**.
2. In Docker Hub, open **Account settings > Personal access tokens**, create a token named `github-actions` with **Read & Write** permission, and copy it. You see it only once.
3. In your GitHub repository open **Settings > Secrets and variables > Actions > New repository secret** and add two secrets:
   - `DOCKER_USERNAME`: your Docker Hub username
   - `DOCKER_TOKEN`: the token you just copied
4. Prove that secrets are masked. Add a throwaway step to any workflow: `run: echo "token is ${{ secrets.DOCKER_TOKEN }}"`. Push, open the log, and see `**`. **Delete this step straight away.** Masking is a safety net, not permission to print secrets.

**Checkpoint questions:**

- Why use an access token instead of your Docker Hub password?
- Why would a pull request from someone else's fork not see these secrets?

## Answers

Why use an access token instead of your Docker Hub password?

> A personal access token (github-actions) can be scoped to specific permissions (such as Read & Write), has no access to account-level settings, and can be revoked individually without changing your main Docker Hub password or breaking other logins.

Why would a pull request from someone else's fork not see these secrets?

> GitHub Actions withholds repository secrets from workflows triggered by pull requests originating from forks so untrusted code in a fork cannot exfiltrate sensitive credentials (like your Docker Hub write token).
