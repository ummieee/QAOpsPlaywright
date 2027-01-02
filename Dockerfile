# =============================================================================
# Dockerfile — Playwright + TypeScript Automation Framework
# =============================================================================
# Base image: Keep this Playwright release aligned with @playwright/test in package.json.
FROM mcr.microsoft.com/playwright:v1.65.1-noble

# Set the project working directory inside the container.
WORKDIR /app

# Copy dependency manifests first so Docker can reuse the npm dependency layer.
COPY package*.json ./

# Install dependencies cleanly and exactly as recorded in package-lock.json.
RUN npm ci

# Copy the rest of the project source. docker-entrypoint.sh is also copied here.
COPY . .

# Create directories used by Playwright and report generators.
# They are writable by the container process when bind-mounted by Docker Compose.
RUN mkdir -p /app/reports /app/custom-report /app/allure-results /app/allure-report \
    /app/test-results /app/playwright-report /app/blob-report

# CI mode keeps Playwright runs non-interactive and consistent with Playwright config.
ENV CI=true

# Point to the browsers already installed in the Playwright base image.
ENV PLAYWRIGHT_BROWSERS_PATH=/ms-playwright

# Make the entrypoint executable before Docker launches it.
RUN chmod +x /app/docker-entrypoint.sh

# Select the npm or npx command for each supported suite name.
ENTRYPOINT ["/app/docker-entrypoint.sh"]
        
# Default command: run all tests found by Playwright.
CMD ["all"]