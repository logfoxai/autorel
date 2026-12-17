# How it works

### Order of Operations

When autorel runs, it follows this sequence:

1. **Analyze commits** - Scans git history since the last release tag
2. **Determine version** - Calculates the next version based on Conventional Commits
3. **Check if release needed** - If no commits require a release, exits successfully (no changes made)
4. **Run pre-release tasks** - Executes `preRun` scripts (tests, builds, etc.) if configured
5. **Run deploy scripts (optional)** - With `--run-before-release`, executes `run` scripts **before** tagging (with `NEXT_VERSION` / `NEXT_TAG` set). Use for deploy steps that must succeed before a version is published.
6. **Create git tag** - Tags the current commit with the new version
7. **Create GitHub release** - Creates a release on GitHub with changelog (unless `--skip-release`)
8. **Update package.json** - Updates package.json "version" field locally (not an additional commit)
9. **Publish to npm** - Publishes package if `--publish` is set
10. **Restore package.json** - Immediately restores package.json to original version (always happens, even if publish fails)
11. **Run post-release scripts** - Executes `run` scripts after tag/release/publish (default; skipped when `--run-before-release` is set)

### When No Release is Needed

If your commits don't include any that trigger a release (e.g., only `docs:` or `style:` commits), autorel will:
- Exit successfully with code 0
- Print a message indicating no release is needed
- Make no changes to your repository, tags, or npm

This is expected behavior and not an error.

### First Release

If this is your first release (no previous tags exist), autorel will:
- Start from the beginning of your git history
- Use `0.0.0` as the base version
- **Increment based on your commit type:**
  - `fix:` → `0.0.1` (patch)
  - `feat:` → `0.1.0` (minor)
  - `feat!:` or breaking change → `1.0.0` (major)
- Create the first release tag

**Note:** The version in your `package.json` is not used for version calculation—only git tags are considered.

### Error Handling & Rollback

If any step fails, autorel will:
- Stop execution immediately
- **Rollback:** 
  - Remove any git tags that were created in this run
  - Delete any GitHub releases that were created
  - Attempt to unpublish from npm (if publish succeeded but later steps failed)
- **Package.json:** Always restored to original version immediately after npm publish (whether publish succeeds or fails)
- Exit with a non-zero code and display error details

Use `--dry-run` to test before running for real.
