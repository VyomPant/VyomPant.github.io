> Verify the test count and each claim against the repo before using.

Jarvis — local-first AI coding-agent orchestrator | Kotlin, Spring Boot, SQLite, Docker, Claude Code
- Built an orchestrator that lets AI coding agents take on a ticket safely: a persisted state machine and step journal drive Claude Code as separate read-only planner and sandboxed coder agents, with approval bound to the SHA-256 of the plan.
- Designed least-privilege boundaries: scrubbed environment, per-run sandbox with no network or credentials, path guard on a managed clone with task worktrees, tests in Docker with --network none; the agent can't push or merge.
- Verified the safety floor with smoke tests (planted canary file, write-outside-worktree, push-fails, config tamper) alongside 143 automated tests covering live and Docker paths.
- Scoped a full 89-session roadmap down to a 10-session MVP and shipped it, with documented cuts and a plan for UI and chat-triggered runs.
