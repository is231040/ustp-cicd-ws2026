# USTP CI/CD Tetris

[![Build](https://github.com/is231040/ustp-cicd-ws2026/actions/workflows/build.yml/badge.svg?branch=main&event=push)](https://github.com/is231040/ustp-cicd-ws2026/actions/workflows/build.yml)
[![Publish](https://github.com/is231040/ustp-cicd-ws2026/actions/workflows/publish.yml/badge.svg)](https://github.com/is231040/ustp-cicd-ws2026/actions/workflows/publish.yml)
[![Release](https://github.com/is231040/ustp-cicd-ws2026/actions/workflows/release.yml/badge.svg)](https://github.com/is231040/ustp-cicd-ws2026/actions/workflows/release.yml)
[![Spellcheck](https://github.com/is231040/ustp-cicd-ws2026/actions/workflows/spellcheck.yml/badge.svg)](https://github.com/is231040/ustp-cicd-ws2026/actions/workflows/spellcheck.yml)
[![Daily Tetris Remix](https://github.com/is231040/ustp-cicd-ws2026/actions/workflows/daily-tetris-remix.lock.yml/badge.svg)](https://github.com/is231040/ustp-cicd-ws2026/actions/workflows/daily-tetris-remix.lock.yml)

A browser-based Tetris game built with TypeScript and Vite.

This repository was created for the USTP CI/CD practical assignment.

## Play online

[Play Tetris on GitHub Pages](https://is231040.github.io/ustp-cicd-ws2026/)

## Prerequisites

- Git
- Node.js 22
- npm

## Installation

Clone the repository and install the dependencies:

```bash
git clone https://github.com/is231040/ustp-cicd-ws2026.git
cd ustp-cicd-ws2026
npm ci
```

## Local development

Start the development server:

```bash
npm run dev
```

Open the local address displayed in the terminal.

## Build

Create a production build:

```bash
npm run build
```

The production files are generated in the `dist` directory.

Preview the production build:

```bash
npm run preview
```

## Testing

Run the unit tests:

```bash
npm test
```

The project includes nine AI-generated unit tests created using ChatGPT.

Test results are written to `test-results.xml`.

GitHub Actions runs the tests on both Windows and Ubuntu.

## CI/CD workflows

| Workflow | Description |
| --- | --- |
| Build | Builds and tests the application. |
| Publish | Deploys the application to GitHub Pages. |
| Release | Creates a release when a version tag is pushed. |
| Spellcheck | Checks Markdown files for spelling errors. |

## Dependency management

Dependabot checks npm dependencies weekly and groups available version updates into a single pull request.

## Repository protection

Changes to the main branch require a pull request and successful required status checks.

Only squash merging is allowed. Force pushes and branch deletion are blocked.

Workflow files are protected by a CODEOWNERS configuration.