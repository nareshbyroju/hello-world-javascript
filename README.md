# Hello World - JavaScript

A simple Express.js application with intentional vulnerabilities for Snyk integration testing.

## Vulnerabilities

- **eval() execution** - `/eval` endpoint executes arbitrary user code
- **Insecure deserialization** - `/deserialize` endpoint enables Remote Code Execution
- **Command injection** - `/cmd` endpoint allows shell command injection
- **Hardcoded secrets** - API keys and database passwords exposed in code
- **Vulnerable dependencies** - express 4.16.2, node-serialize 0.0.5, lodash 4.17.4 with known CVEs

## Run

```bash
npm install
npm start
```

## Purpose

This repository is designed for security testing with Snyk to validate vulnerability detection capabilities.
