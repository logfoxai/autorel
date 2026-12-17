# Troubleshooting

### "No commits found" or "No release needed"

This means autorel analyzed your commits and determined none of them require a release. This is **not an error**—autorel exits successfully.

**Common causes:**
- Only documentation, style, or refactor commits since last release
- No commits since last release
- All commits are marked as `release: 'none'` in your configuration

**Solution:** Make commits that trigger releases (e.g., `feat:`, `fix:`, or commits with `!` for breaking changes).

### Authentication Failed

**npm authentication:**
```bash
# Test locally
npm whoami
# If not logged in:
npm login
# Or set token:
export NODE_AUTH_TOKEN=your_token_here
```

**GitHub authentication:**
```bash
# Test token
export GITHUB_TOKEN=your_token_here
# Verify it works
curl -H "Authorization: token $GITHUB_TOKEN" https://api.github.com/user
```

**GitHub Actions:** Make sure `GITHUB_TOKEN` and `NODE_AUTH_TOKEN` are set in your workflow's `env` section.

### Tag Already Exists

If you see "tag already exists" error:
- The tag was created but the release failed partway through
- You may have manually created a tag with the same version

**Solution:**
- Delete the tag: `git tag -d v1.0.0 && git push origin :refs/tags/v1.0.0`
- Or use a different version: `autorel --use-version 1.0.1`

### Release Created But npm Publish Failed

If the GitHub release was created but npm publish failed:
- The release cannot be automatically rolled back
- You can manually delete the GitHub release if needed
- Fix the npm issue and re-run (use `--use-version` to avoid creating a new release)

### Pre-run Scripts Not Executing

`preRun` scripts only run if:
- A release is needed (commits require a release)
- Not in dry-run mode

If your `preRun` isn't running, check:
1. Do you have commits that trigger a release?
2. Are you using `--dry-run`? (preRun doesn't run in dry-run)
3. Check the logs with `--verbose`

### Wrong Version Calculated

If autorel calculated the wrong version:
- Check your commit messages follow Conventional Commits
- Verify your `commitTypes` configuration (if customized)
- Use `--dry-run --verbose` to see which commits were analyzed
- Check the [default configuration](../../../../src/defaults.ts) to understand version bump logic

### Testing Locally

Always test before running in CI:

```bash
# See what would happen
npx autorel@^2 --dry-run --verbose

# Test with a specific version
npx autorel@^2 --dry-run --use-version 1.0.0 --verbose

# Test authentication
npm whoami  # for npm
export GITHUB_TOKEN=your_token && npx autorel@^2 --dry-run  # for GitHub
```
