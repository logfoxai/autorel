# Getting started

The simplest way to get started is using `npx` (no installation required):

**First, test what would happen:**
```bash
npx autorel@^2 --dry-run --verbose
```

This shows you what version would be released and what changes would be made, without actually doing anything.

**When ready, run for real:**
```bash
npx autorel@^2 --publish
```

This will automatically:
1. Analyze commit messages since the last release
2. Bump the version based on Conventional Commits
3. Create a GitHub release with changelog notes
4. Publish to npm (if `--publish` is set)

> **Note:** When using `npx`, append the version number (e.g., `@^2`) to prevent breaking changes in future versions.

> ⚠️ **Before publishing:** Make sure you're authenticated with npm (see [Authentication & Permissions](./authentication.md)). If no commits require a release, autorel will exit successfully without making any changes.
