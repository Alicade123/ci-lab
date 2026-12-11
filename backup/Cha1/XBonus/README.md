# Bonus challenges

- Run the workflow every night with `on: schedule: - cron: '0 2 * * *'`.
- Skip CI when only Markdown files change, using `paths-ignore: ['**.md']` under `push`.
- Add `concurrency: { group: ci-${{ github.ref }}, cancel-in-progress: true }` and push twice quickly. What happens to the first run?
- Add a README badge for the workflow status.
