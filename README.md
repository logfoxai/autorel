<div align="center">
  <picture>
    <source srcset="assets/autorel-lockup-dark.svg" media="(prefers-color-scheme: dark)" />
    <source srcset="assets/autorel-lockup-light.svg" media="(prefers-color-scheme: light)" />
    <img src="assets/autorel-lockup-light.svg" height="56" alt="autorel" />
  </picture>
  <h3 align="center">Releases from conventional commits.</h3>
  <p align="center">
    <a href="https://autorel.logfox.ai">autorel.logfox.ai</a>
  </p>
</div>

[![CI](https://github.com/logfoxai/autorel/actions/workflows/ci.yml/badge.svg)](https://github.com/logfoxai/autorel/actions/workflows/ci.yml)
[![AutoRel](https://img.shields.io/badge/%F0%9F%9A%80%20AutoRel-2D4DDE)](https://github.com/logfoxai/autorel)

Autorel reads [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/), bumps [semver](https://semver.org/), tags a GitHub release, and can publish to npm. If a step fails, it rolls back.

```bash
npx autorel@^2 --publish
```

## Quick start

```bash
npx autorel@^2 --dry-run --verbose
```

[Getting started](site/src/content/docs/getting-started.md) is the dry run, then a real publish.

## Contents

Same guides as [autorel.logfox.ai](https://autorel.logfox.ai). Links are repo-relative, so they work in a checkout and on GitHub.

### Introduction

- [Getting started](site/src/content/docs/getting-started.md)
- [How it works](site/src/content/docs/how-it-works.md)
- [Example usage](site/src/content/docs/example-usage.md)

### Setup

- [GitHub Actions](site/src/content/docs/github-actions.md)
- [Authentication](site/src/content/docs/authentication.md)
- [Configuration](site/src/content/docs/configuration.md)

### Reference

- [Commit messages](site/src/content/docs/commit-messages.md)
- [Other platforms](site/src/content/docs/other-platforms.md)
- [Using as a library](site/src/content/docs/library.md)
- [Troubleshooting](site/src/content/docs/troubleshooting.md)
- [FAQ](site/src/content/docs/faq.md)

### Project

- [Related projects](site/src/content/docs/related.md)
- [Development](site/src/content/docs/development.md)

## Releases

Merges to `main` release through [AutoRel](https://github.com/logfoxai/autorel). The `next` branch publishes a prerelease. The squash-merge title's conventional commit type sets the semver bump (`feat!:` → major). Do not hand-edit `package.json` version — it stays `0.0.0-autorel` in git; npm gets the real version at publish time.

## License

MIT
