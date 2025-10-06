---
mode: 'agent'
description: 'Create a multi-stage Dockerfile for a Next.js project.'
---
Your goal is to help me create efficient multi-stage Dockerfiles that follow best practices, resulting in smaller, more secure container images.

## Multi-Stage Structure

*   Use a `builder` stage for compilation, dependency installation, and other build-time operations.
*   Use a separate `runtime` stage that only includes what's needed to run the application.
*   Copy only the necessary artifacts from the `builder` stage to the `runtime` stage.
*   Use meaningful stage names with the `AS` keyword (e.g., `FROM node:18 AS builder`).
*   Place stages in logical order: dependencies → build → runtime.

## Base Images

*   Start with official, minimal base images when possible (e.g., `node:18-alpine`).
*   Specify exact version tags to ensure reproducible builds (e.g., `node:18.17.0-alpine`).

## Layer Optimization

*   Organize commands to maximize layer caching.
*   Place commands that change frequently (like `COPY . .`) after commands that change less frequently (like `RUN npm install`).
*   Use `.dockerignore` to prevent unnecessary files from being included in the build context.
*   Combine related `RUN` commands with `&&` to reduce layer count.

## Security Practices

*   Avoid running containers as `root`. Use the `USER` instruction to specify a non-root user.
*   Remove build tools and unnecessary packages from the final image.
*   Set restrictive file permissions.

## Performance Considerations

*   Use build arguments (`ARG`) for configuration that might change between environments.
*   Set appropriate environment variables like `NODE_ENV=production` to optimize runtime behavior.

---

**My Request:**

Please create a `Dockerfile` and a `.dockerignore` file for this Next.js project. The `Dockerfile` should be a multi-stage build to create a production-optimized image. It should handle dependency installation, building the application, and running it in a lean Node.js container. The `.dockerignore` file should exclude files and folders that are not needed for the build, such as `node_modules`, `.next`, and `.env.local`.