# Database

`schema.sql` is the single source of truth for the full database schema. It always reflects the current code.

When you change code and need new tables, columns or indexes:
1. Update `schema.sql` (full schema).
2. Add a numbered migration file under `migrations/` (for example `003_xxx.sql`) so existing databases can be upgraded without a full rebuild.
3. Note the migration in the root `README.md`.

Fresh installs: run `schema.sql`. Existing databases: run only the new migration files in order.
