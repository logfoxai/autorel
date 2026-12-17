# Using as a library

You can use autorel programmatically in your Node.js projects.

### Installation

```bash
npm i autorel
```

### Example Usage

```typescript
import {autorel, defaultConfig} from 'autorel';

const autorelConfig = {
  ...defaultConfig,
  publish: true,
};

autorel(autorelConfig).then((nextVersion) => {
    console.log(`Next version is ${nextVersion}`); // e.g., "Next version is 1.0.1"
});
```

### Configuration

When used as a library, you pass the configuration directly to the `autorel` function. It will not automatically load any default configuration—you can use the `defaultConfig` object to get the default configuration:

```typescript
import {autorel, defaultConfig} from 'autorel';

autorel(defaultConfig).then((nextVersion) => {
    console.log(`Next version is ${nextVersion}`);
});
```

### Types

TypeScript types are available. You can find the type definitions at [src/index.ts](../../../../src/index.ts) or import them directly:

```typescript
import type {Config, CommitType} from 'autorel';
```

### Deploy before tag (`--run-before-release`)

By default, `--run` executes **after** the git tag, GitHub release, and npm publish. For deploy steps (Docker build, ECS rollout, etc.), you often want the tag to mean "this version is live".

Use `--run-before-release` to run `--run` after the version is calculated (with `NEXT_VERSION` / `NEXT_TAG` set) but **before** any tag or release is created. If the script fails, no tag or GitHub release is created — no rollback needed.

```bash
npx autorel@^2 --run-before-release --run 'deploy-service prod my-service $NEXT_VERSION .'
```

In GitHub Actions (single quotes so autorel sets the variable):

```yaml
- run: npx autorel@^2 --run-before-release --run 'deploy-service "$ENV_NAME" "$SERVICE_NAME" "$NEXT_VERSION" "$PWD"'
```

### Environment Variables in Scripts

The `NEXT_VERSION` and `NEXT_TAG` environment variables are available in:
- ✅ `run` scripts (after release is complete, or before tag/release with `--run-before-release`)
- ❌ `preRun` scripts (version is determined but env vars are not set until after `preRun`)

**Note:** Package.json is restored to the original version before `run` scripts execute. If you need the new version in package.json for your script, use the environment variables or update package.json manually in your script.

Example:
```bash
# Using environment variable (package.json will have old version)
autorel --run 'echo "Published ${NEXT_VERSION}" && docker build -t myapp:${NEXT_VERSION} .'

# If you need package.json to have the new version:
autorel --run 'npm version ${NEXT_VERSION} --no-git-tag-version && docker build -t myapp:${NEXT_VERSION} .'
```
