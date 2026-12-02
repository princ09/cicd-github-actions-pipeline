# CI/CD Pipeline with GitHub Actions

A small Node service plus the workflows that build, test, containerise and release it. The workflows run on this repo (see the Actions tab and badge).

![CI](https://github.com/princ09/cicd-github-actions-pipeline/actions/workflows/ci.yml/badge.svg)

| Workflow | Trigger | Does |
|---|---|---|
| `ci.yml` | push, PR | tests on Node 18/20/22 matrix with cache, builds Docker image, smoke-tests the running container, cancels superseded runs, least-privilege `permissions` |
| `release.yml` | tag `vX.Y.Z` | tests, pushes image to GitHub Container Registry, creates GitHub Release with generated notes |
| `deploy-pages.yml` | manual | staging then production job using environments (add required reviewers for an approval gate) |
| `dependabot.yml` | weekly | keeps actions and base image updated |

Page: https://princ09.github.io/cicd-github-actions-pipeline/

## Honest limits
The "production" deploy step is a placeholder echo: there is no real deployment target (that would need a paid or credentialed host). The release workflow has not been exercised until a tag is pushed.
