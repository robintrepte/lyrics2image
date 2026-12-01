# Security Policy

## Reporting a vulnerability

Please don't open a public issue for security problems. Use GitHub's
[private vulnerability reporting](../../security/advisories/new) instead, and include
steps to reproduce.

## API keys

This app needs Replicate, OpenAI and Genius credentials. Keep them in a local `.env`
file (ignored by git). Never commit them; copy `.env.example` as a starting point.
