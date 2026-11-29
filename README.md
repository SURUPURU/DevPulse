# DevPulse

**AI-powered developer activity analyzer with explainable task prioritization.**

DevPulse turns GitHub activity into an ordered list of actions. It is designed to help developers understand what needs attention and why.

## Product direction

1. Connect a GitHub account securely.
2. Collect repositories, issues, pull requests and workflow runs.
3. Analyze signals such as age, review requests and CI failures.
4. Rank actionable work using a transparent scoring model.
5. Explain every recommendation with its contributing factors.

## Current status

This repository starts with the product foundation:
- React + TypeScript dashboard
- Spring Boot REST API
- Explainable weighted-priority engine
- PostgreSQL development service

The dashboard currently uses clearly labelled sample data. GitHub OAuth and live GitHub synchronization are the next integration milestone. No sample metric should be interpreted as live account data.

## Architecture

```text
React + TypeScript
       |
    REST API
       |
Spring Boot application
  |        |          |
Analysis  GitHub    PostgreSQL
Engine    Adapter   (persistence)
  |
Explainable recommendations
```

## Run locally

### Requirements
- Node.js 20+
- Java 21+
- Maven 3.9+
- Docker (for PostgreSQL)

### Start PostgreSQL

```bash
docker compose up -d db
```

### Start the backend

```bash
cd backend
./mvnw spring-boot:run
```

If the Maven wrapper is not present yet, use `mvn spring-boot:run`.

Backend: http://localhost:8080  
Health: http://localhost:8080/api/health  
Demo recommendations: http://localhost:8080/api/recommendations/demo

### Start the frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend: http://localhost:5173

## Priority scoring (initial baseline)

The first version uses a deterministic weighted score, not a trained ML model. Signals include:
- CI failure
- Requested review waiting time
- Pull request age
- Issue severity
- Repository activity

Every score must be accompanied by its factor contributions. We will calibrate weights with real usage and feedback before considering a learned model or SHAP.

## Security principles

- Never commit GitHub tokens, OAuth secrets or database passwords.
- Use least-privilege GitHub permissions.
- Keep OAuth secrets and database credentials in environment variables.
- Do not collect source code unless a clearly justified feature requires it.

## Roadmap

- [x] Repository and application foundation
- [x] Initial explainable scoring API
- [x] Dashboard shell with demo state clearly marked
- [ ] GitHub OAuth
- [ ] Live repository / issue / PR / workflow synchronization
- [ ] Persistent activity model and scheduled refresh
- [ ] User feedback and score calibration
- [ ] Production deployment and security review

## License

Not yet licensed. All rights reserved unless a license is added.
