#!/bin/bash
# =============================================================================
# docker-entrypoint.sh — Playwright test suite selector
# =============================================================================
# Maps a suite name to the scripts that actually exist in this project's
# package.json. Any additional arguments are forwarded to Playwright/npm.
#
# Usage:  docker-entrypoint.sh [suite] [playwright-args...]
#
# Examples:
#   docker-entrypoint.sh                  → run all tests
#   docker-entrypoint.sh all              → run all tests
#   docker-entrypoint.sh regression       → npm run regression
#   docker-entrypoint.sh web --headed     → npm run webTest -- --headed
#   docker-entrypoint.sh api --workers 2  → npm run APITest -- --workers 2
#   docker-entrypoint.sh allure            → npm run allure
#   docker-entrypoint.sh firefox           → npm run fireFoxNewConfig
# =============================================================================

set -e

SUITE="${1:-all}"

case "$SUITE" in
  all)
    shift 2>/dev/null || true
    echo "==> Running ALL tests (args: $@)"
    exec npx playwright test "$@"
    ;;
  regression)
    shift
    echo "==> Running regression suite (args: $@)"
    exec npm run regression -- "$@"
    ;;
  web)
    shift
    echo "==> Running @Web tests (args: $@)"
    exec npm run webTest -- "$@"
    ;;
  api)
    shift
    echo "==> Running @API tests (args: $@)"
    exec npm run APITest -- "$@"
    ;;
  allure)
    shift
    echo "==> Running Allure @Web tests (args: $@)"
    exec npm run allure -- "$@"
    ;;
  firefox)
    shift
    echo "==> Running Firefox project (args: $@)"
    exec npm run fireFoxNewConfig -- "$@"
    ;;
  test)
    shift
    echo "==> Running npm test script (args: $@)"
    exec npm test -- "$@"
    ;;
  *)
    echo "Error: Unknown test suite '$SUITE'"
    echo ""
    echo "Usage: $0 {all|regression|web|api|allure|firefox|test} [playwright-args...]"
    echo ""
    echo "Available test suites:"
    echo "  all         Run all tests (default)"
    echo "  regression  Run npm run regression"
    echo "  web         Run @Web tests"
    echo "  api         Run @API tests"
    echo "  allure      Run @Web tests with Allure reporter"
    echo "  firefox     Run playwright.config1.js with Firefox"
    echo "  test        Run the project's npm test script"
    exit 1
    ;;
esac