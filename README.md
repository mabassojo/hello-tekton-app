# hello-tekton-app

A deliberately tiny Node.js web app used as the sample project in the course
**Getting Started with Tekton: Automate CI/CD Pipelines in Kubernetes** (KubeKloud with Mary).

It has no dependencies, so the focus stays on the pipeline, not the app.

## Architecture

```
index.js        greet() and add(): the "business logic"
index.test.js   unit tests (Node.js built-in test runner)
server.js       HTTP server on port 8080: "Hello, Tekton! (commit <sha>)"
Dockerfile      node:22-alpine, runs as the non-root "node" user
k8s/app.yaml    Kubernetes Deployment + Service (port 8080)
```

The `COMMIT` build argument is baked into the image so the running app reports which Git commit it was built from.
In the course, a Tekton pipeline clones this repository, runs the tests, builds and pushes the image, deploys it
and checks that the deployed app serves the expected commit.

## Prerequisites

- Node.js 22 (for local testing)
- Docker or another OCI image builder (optional, to build the image)
- A Kubernetes cluster with Tekton Pipelines, to follow the course labs

## Test locally

```sh
npm run lint     # syntax check
npm test         # 3 unit tests
npm start        # http://localhost:8080
```

Build and run the container:

```sh
docker build --build-arg COMMIT=$(git rev-parse --short HEAD) -t hello-tekton-app .
docker run --rm -p 8080:8080 hello-tekton-app
```

## Branches

| Branch | Purpose |
|---|---|
| `main` | The working app. Validated by GitHub Actions on every push. |
| `broken-test` | **Intentionally broken teaching example.** `add()` contains a bug that a unit test catches. Used in the troubleshooting lecture. |
| `broken-dockerfile` | **Intentionally broken teaching example.** The Dockerfile copies a file that doesn't exist, so the image build fails. Used in the troubleshooting lecture. |

Please don't open pull requests to "fix" the two broken branches: they're broken on purpose.

## License

[MIT](LICENSE)
