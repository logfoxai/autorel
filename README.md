<div align="center">
  <picture>
    <source srcset="assets/autorel-lockup-dark.svg" media="(prefers-color-scheme: dark)" />
    <source srcset="assets/autorel-lockup-light.svg" media="(prefers-color-scheme: light)" />
    <img src="assets/autorel-lockup-light.svg" height="56" alt="autorel" />
  </picture>
  <h3 align="center">Automated versioning and publishing.</h3>
  <p align="center">
    <a href="https://autorel.logfox.ai">autorel.logfox.ai</a>
  </p>
</div>

[![CI](https://github.com/logfoxai/autorel/actions/workflows/ci.yml/badge.svg)](https://github.com/logfoxai/autorel/actions/workflows/ci.yml)
[![AutoRel](https://img.shields.io/badge/%F0%9F%9A%80%20AutoRel-2D4DDE)](https://github.com/logfoxai/autorel)

Autorel is a fast, simple, and reliable tool for automating releases based on commit messages. Similar to `semantic-release` or `release-please`, but faster, more reliable, and easier to use. Use autorel to save time, prevent broken releases, and ship with confidence.

```bash
npx autorel@^2 --pre-release alpha --publish --run 'echo "Next version is ${NEXT_VERSION}"'
```

It follows [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) and [Semantic Versioning](https://semver.org/) to automatically:

- Run pre-release tasks (tests, builds, etc.)
- Bump the version and tag based on commit messages
- Create tagged releases with changelog notes
- Publish to package manager registry
- Run custom scripts or commands with the new version number available as an environment variable

Designed for GitHub Actions and npm, but you can use custom commands for other platforms (or contribute built-in support).

## Features

### **✅ Conventional Commit & SemVer Compliant**

- 100% compliant with Conventional Commits and SemVer out of the box, including "!" for breaking changes

### **🔒 Safe & Reliable**

- Automatic rollback on failure
- No confusing configuration files or complex setup
- Configuration validation and error handling
- Excellent test coverage

### **🚀 Fast & Lightweight**

- Minimal dependencies and fast, concurrent execution
- Written in TypeScript with comprehensive test coverage
- No need to install or configure a separate CI/CD system
- Less broken builds and more time to focus on your code!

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
