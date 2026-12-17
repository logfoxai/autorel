import {defineConfig} from 'astro/config';
import ossDocs from '@logfox/oss-docs';

export default defineConfig(
    ossDocs({
        name: 'autorel',
        site: 'https://autorel.logfox.ai',
        repo: 'logfoxai/autorel',
        description:
            'Bump semver from Conventional Commits, cut a GitHub release, and publish. Rolls back if a step fails.',
        ogImageAlt: 'autorel — automated versioning and publishing',
        search: {
            lead: 'Search releases, GitHub Actions, configuration, and more.',
            suggestions: ['publish', 'commits', 'github actions', 'rollback', 'config'],
        },
        sidebar: [
            {
                label: 'Introduction',
                items: [
                    {label: 'Getting started', slug: 'getting-started'},
                    {label: 'How it works', slug: 'how-it-works'},
                    {label: 'Example usage', slug: 'example-usage'},
                ],
            },
            {
                label: 'Setup',
                items: [
                    {label: 'GitHub Actions', slug: 'github-actions'},
                    {label: 'Authentication', slug: 'authentication'},
                    {label: 'Configuration', slug: 'configuration'},
                ],
            },
            {
                label: 'Reference',
                items: [
                    {label: 'Commit messages', slug: 'commit-messages'},
                    {label: 'Other platforms', slug: 'other-platforms'},
                    {label: 'Using as a library', slug: 'library'},
                    {label: 'Troubleshooting', slug: 'troubleshooting'},
                    {label: 'FAQ', slug: 'faq'},
                ],
            },
            {
                label: 'Project',
                items: [
                    {label: 'Related projects', slug: 'related'},
                    {label: 'Development', slug: 'development'},
                ],
            },
        ],
    }),
);
