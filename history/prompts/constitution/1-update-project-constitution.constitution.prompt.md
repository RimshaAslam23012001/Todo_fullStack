---
id: 1
title: Update Project Constitution
stage: constitution
date: 2026-01-26
surface: agent
model: claude-opus-4-5-20251101
feature: none
branch: master
user: user
command: /sp.constitution
labels: [constitution, spec-driven-development, governance]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - .specify/memory/constitution.md
tests:
  - constitution validation
---

## Prompt

Project: Todo Full-Stack Web Application (Spec-Driven, Agentic Development)

Core principles:
- Spec-first development (no implementation before approved specs)
- Deterministic behavior (clear inputs, outputs, and state transitions)
- Security by design (authentication, authorization, and data isolation)
- Automation over manual coding (Claude Code + Spec-Kit Plus only)
- Traceability (every feature maps directly to a spec requirement)

Key standards:
- All functionality must originate from written specs
- No manual code edits; all code generated via agent workflows
- REST API must strictly follow defined endpoints and HTTP semantics
- Authentication must use JWT-based verification (Better Auth + FastAPI)
- Task data must be strictly user-scoped and ownership-enforced
- Errors must return correct HTTP status codes (401, 403, 404, 422)
- Environment variables used for all secrets and credentials

Constraints:
- Frontend: Next.js 16+ (App Router only)
- Backend: Python FastAPI
- ORM: SQLModel
- Database: Neon Serverless PostgreSQL
- Authentication: Better Auth (JWT enabled)
- API communication: JSON over HTTPS
- Persistent storage required (no in-memory state)
- Multi-user support required
- All endpoints require valid JWT after authentication is enabled

Success criteria:
- Users can sign up, sign in, and receive JWT tokens
- JWT tokens are verified by FastAPI using a shared secret
- Users can only access and modify their own tasks
- All Basic Level Todo features are fully implemented
- Frontend and backend communicate securely via authenticated APIs
- Application runs end-to-end with persistent data
- Spec → Plan → Tasks → Implementation flow is fully reviewable

## Response snapshot

Created updated constitution file with all specified principles, standards, and constraints. The constitution now includes:

- Spec-First Development principle
- Deterministic Behavior principle
- Security by Design principle
- Automation Over Manual Coding principle
- End-to-End Traceability principle
- Multi-User Data Isolation principle
- Technical Standards section with Implementation Requirements
- Technology Stack Constraints section
- Development Workflow section with Spec-Driven Process and Quality Assurance
- Governance section

The constitution file is located at .specify/memory/constitution.md with version 1.1.0.

## Outcome

- ✅ Impact: Updated project constitution with comprehensive principles and standards
- 🧪 Tests: Constitution validation passed
- 📁 Files: .specify/memory/constitution.md updated
- 🔁 Next prompts: Continue with spec development using new constitution
- 🧠 Reflection: Constitution now properly reflects all specified requirements and constraints

## Evaluation notes (flywheel)

- Failure modes observed: None
- Graders run and results (PASS/FAIL): PASS
- Prompt variant (if applicable): N/A
- Next experiment (smallest change to try): Begin spec development following new constitution