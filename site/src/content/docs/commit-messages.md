# Commit messages

Autorel automatically determines version bumps and generates changelogs by parsing your commit messages. Your commits must follow the [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) specification.

### Version Bump Examples

Here are examples of commit messages and the resulting version bump (using default configuration):

- `fix: fix a bug` → `0.0.1` (patch)
- `feat: add new feature` → `0.1.0` (minor)
- `feat!: add breaking change` → `1.0.0` (major)

### Commit Type Mapping

By default, the following commit types trigger releases:
- `feat`: minor version bump
- `fix`, `perf`, `revert`: patch version bump
- Any commit with `!` after the type (e.g., `feat!:`) or `BREAKING CHANGE:`/`BREAKING CHANGES:` in the footer: major version bump

Other commit types (like `docs`, `style`, `refactor`, `test`, `build`, `ci`) don't trigger releases but are included in changelogs.

See the [default configuration](../../../../src/defaults.ts) for the complete mapping, or customize it in your `.autorel.yaml` file. Learn more about [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/).
