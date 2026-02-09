<!-- SYNC IMPACT REPORT
Version change: 1.0.0 → 1.1.0
Modified principles: None (new constitution created from scratch)
Added sections: All sections (new constitution)
Removed sections: None
Templates requiring updates:
  - .specify/templates/plan-template.md: ⚠ pending
  - .specify/templates/spec-template.md: ⚠ pending
  - .specify/templates/tasks-template.md: ⚠ pending
  - .specify/templates/commands/*.md: ⚠ pending
Follow-up TODOs: None
-->

# Todo Full-Stack Web Application Constitution

## Core Principles

### Spec-First Development
All implementation must originate from written specifications. No code may be written without a corresponding spec requirement. Features must map directly to spec requirements before implementation begins.

### Deterministic Behavior
Systems must exhibit predictable, reproducible behavior with clear inputs, outputs, and state transitions. All functions and processes must have well-defined entry and exit states with consistent behavior under identical conditions.

### Security by Design
Authentication, authorization, and data isolation must be implemented at all system layers. All user data must be properly isolated, with strict access controls preventing unauthorized access or data leakage between users.

### Automation Over Manual Coding
Only Claude Code and Spec-Kit Plus workflows may be used for development. No manual code editing is permitted. All development must follow the spec-driven development process with automated tooling.

### End-to-End Traceability
Every feature and functionality must be traceable from initial spec requirement through implementation to final delivery. Each component must map directly to a spec requirement with clear audit trail.

### Multi-User Data Isolation
All task data must be strictly user-scoped with ownership enforcement. Users can only access and modify their own data. Cross-user data access must be explicitly prohibited and enforced at the application layer.

## Technical Standards

### Implementation Requirements
- All functionality must originate from written specs
- No manual code edits; all code generated via agent workflows
- REST API must strictly follow defined endpoints and HTTP semantics
- Authentication must use JWT-based verification (Better Auth + FastAPI)
- Task data must be strictly user-scoped and ownership-enforced
- Errors must return correct HTTP status codes (401, 403, 404, 422)
- Environment variables used for all secrets and credentials

### Technology Stack Constraints
- Frontend: Next.js 16+ (App Router only)
- Backend: Python FastAPI
- ORM: SQLModel
- Database: Neon Serverless PostgreSQL
- Authentication: Better Auth (JWT enabled)
- API communication: JSON over HTTPS
- Persistent storage required (no in-memory state)
- Multi-user support required
- All endpoints require valid JWT after authentication is enabled

## Development Workflow

### Spec-Driven Process
Development follows the strict sequence: Spec → Plan → Tasks → Implementation. Each phase must be completed and approved before proceeding to the next. All implementation work must reference specific spec requirements.

### Quality Assurance
All code must pass through agent-based validation processes. Automated testing must cover functional requirements from the spec. Code reviews must verify compliance with constitutional principles.

## Governance

All development activities must comply with this constitution. Deviations require formal amendment procedures. Code reviews and pull requests must verify constitutional compliance. This document supersedes all other development practices and guidelines.

**Version**: 1.1.0 | **Ratified**: 2026-01-26 | **Last Amended**: 2026-01-26
