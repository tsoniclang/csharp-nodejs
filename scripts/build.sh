#!/usr/bin/env bash
set -euo pipefail

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$REPO_ROOT"
node -e "require('node:fs').rmSync('dist', { recursive: true, force: true })"
node node_modules/@typescript/native-preview/bin/tsgo.js --project tsconfig.json --pretty false
dotnet build csharp/src/Tsonic.CSharp.Node/Tsonic.CSharp.Node.csproj --verbosity minimal
