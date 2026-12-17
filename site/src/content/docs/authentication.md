# Authentication

### GitHub Token
To create releases on GitHub, autorel needs a GitHub token:

- **GitHub Actions:** The `GITHUB_TOKEN` is automatically provided (no setup needed)
- **Local/Other CI:** Set the `GITHUB_TOKEN` environment variable or use `--github-token` flag
- **Required scope:** `repo` (to create releases)

### npm Token

To publish packages to npm, you need authentication:

- **Local usage:** Run `npm login`
- **CI/CD:** Set the `NODE_AUTH_TOKEN` environment variable to your npm token
- **GitHub Actions:** See the [npm publishing guide](https://docs.github.com/en/actions/guides/publishing-nodejs-packages#publishing-packages-to-the-npm-registry)
- **Required scope:** `publish` (at minimum)

### About package.json Versions

When using npm publishing, autorel:
1. Updates `package.json` version locally (not commited)
2. Publishes to npm with that version
3. **Immediately restores** `package.json` to the original version (even if publish fails)
4. Then runs post-release scripts (`--run`)

**Important:** Package.json is restored **before** post-release scripts run. If your post-release script needs the new version in package.json (e.g., for Docker builds), you have two options:

**Option 1: Use environment variables** (recommended)
```bash
autorel --publish --run 'docker build -t myapp:${NEXT_VERSION} .'
```

**Option 2: Update package.json in your script**
```bash
autorel --publish --run 'npm version ${NEXT_VERSION} --no-git-tag-version && docker build -t myapp:${NEXT_VERSION} .'
```

**Why this approach?**
- The version in `package.json` is only needed for npm publishing
- Committing version changes can cause merge conflicts and create unnecessary noise in your repository
- The git tag is the source of truth for your version
- Package.json is automatically restored, so there's nothing to rollback

The `NEXT_VERSION` and `NEXT_TAG` environment variables are always available in your `--run` scripts.
