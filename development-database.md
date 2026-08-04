No database/persistence layer is in scope for this project (`hasDatabase: false`). There are no entities, storage decisions, access patterns, or backend slice to implement, so producing migrations/seeds/repositories/tests would be speculative and would violate the “implement (don’t design) the data model” constraint.

If you later add persistence (e.g., store profile/skills/projects in SQLite/Postgres or even a local JSON-backed API), share:
- `data-model.md` (entities/fields/relationships/constraints)
- `storage-decisions.md` (chosen datastore + migration tool)
- expected access patterns/endpoints (e.g., `GET /api/profile`, `GET /api/projects`)

…and I’ll deliver schema+migrations, seeds (demo accounts/data), repositories, and data-layer tests.

No file deliverables are emitted because none are required for the current scope.