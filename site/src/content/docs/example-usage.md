# Example usage

### Basic Example

```bash
autorel --publish --run 'aws s3 sync dist/ s3://my-bucket/${NEXT_VERSION}/'
```

This will:
1. Bump the version based on the commit messages since the last release
2. Create a new release on GitHub with Release Notes
3. Update package.json and publish the release to npm (the version change is not committed to the repository—see [About package.json Versions](./authentication.md#about-packagejson-versions))
4. Copy the dist/ directory to an AWS S3 bucket with the new version number

### Configuration Options

You can configure autorel in two ways, and you can use both together:

**1. CLI Arguments** - Pass options directly via command-line flags

**2. YAML Configuration File** - Create a `.autorel.yaml` file in your project root

**Priority:** CLI arguments override YAML settings. You can set defaults in `.autorel.yaml` and override them with CLI flags when needed.

Create a `.autorel.yaml` file in your project root:

```yaml
# Define the branches and their respective channels
branches:
  - {name: 'main'}
  - {name: 'next', preRelease: 'next'}

# Enable publishing to npm
publish: true

# Run custom script after publish
run: |
  echo "$(date +"%Y-%m-%d") ${NEXT_VERSION}" >> versions.txt
  aws s3 sync dist/ s3://my-bucket/${NEXT_VERSION}/
```

> **Note:** The YAML file must be named `.autorel.yaml` and placed in the root of your project. CLI arguments override YAML settings. See [Configuration Options](./configuration.md) for all available settings.

### More Examples

Release a specific version regardless of commit messages:
```bash
autorel --use-version 2.0.0 --publish
```

Run tests and build before releasing, then deploy to S3 after:
```bash
autorel --pre-run 'npm test && npm run build' --publish --run 'aws s3 sync dist/ s3://my-bucket/${NEXT_VERSION}/'
```

Skip GitHub release but publish to npm and build Docker image:
```bash
autorel --publish --skip-release --run 'docker build -t myapp:${NEXT_VERSION} .'
```

Enable verbose logging to debug release issues:
```bash
autorel --verbose --publish --run 'echo "Published ${NEXT_VERSION}"'
```
