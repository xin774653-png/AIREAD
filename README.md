# AI Study

A small Next.js + Prisma task app backed by a local PostgreSQL database.

## Stack

- Next.js App Router
- TypeScript
- Prisma
- PostgreSQL

## App Commands

Start the Next.js dev server:

```powershell
cd D:\AIStudy\ai-study
pnpm dev
```

Open the app:

- Home: `http://localhost:3000`
- Tasks: `http://localhost:3000/tasks`

## Database Connection

The project uses this local PostgreSQL database:

```text
Host: 127.0.0.1
Port: 5433
Database: ai_study_tasks
User: ai_study_user
Password: ai_study_pass
```

The Prisma connection string lives in [.env](/D:/AIStudy/ai-study/.env).

## PostgreSQL Start / Stop

This machine uses the PostgreSQL binaries unpacked under `D:\local-postgres`.

Start PostgreSQL:

```powershell
& 'D:\local-postgres\pgsql17-tar\pgsql\bin\pg_ctl.exe' `
  -D 'D:\local-postgres\data' `
  -l 'D:\local-postgres\logs\postgresql.log' `
  -o ' -p 5433 -h 127.0.0.1' `
  start
```

Stop PostgreSQL:

```powershell
& 'D:\local-postgres\pgsql17-tar\pgsql\bin\pg_ctl.exe' `
  -D 'D:\local-postgres\data' `
  stop
```

Restart PostgreSQL:

```powershell
& 'D:\local-postgres\pgsql17-tar\pgsql\bin\pg_ctl.exe' `
  -D 'D:\local-postgres\data' `
  restart `
  -l 'D:\local-postgres\logs\postgresql.log' `
  -o ' -p 5433 -h 127.0.0.1'
```

Read the PostgreSQL log:

```powershell
Get-Content 'D:\local-postgres\logs\postgresql.log' -Tail 100
```

Connect with `psql`:

```powershell
$env:PGPASSWORD = 'ai_study_pass'
& 'D:\local-postgres\pgsql17-tar\pgsql\bin\psql.exe' `
  -h 127.0.0.1 `
  -p 5433 `
  -U ai_study_user `
  -d ai_study_tasks
```

## Prisma Commands

Generate Prisma Client:

```powershell
cd D:\AIStudy\ai-study
pnpm prisma generate
```

Run a new migration:

```powershell
cd D:\AIStudy\ai-study
pnpm prisma migrate dev --name your_migration_name
```

Open Prisma Studio:

```powershell
cd D:\AIStudy\ai-study
pnpm prisma studio
```

## Current Task Features

- Create a task with priority and an optional due date
- List tasks
- Search tasks by title
- Sort tasks by created time, priority, or due date
- Filter tasks by priority
- Toggle a view that only shows incomplete tasks
- Highlight overdue incomplete tasks
- Edit task title, priority, and due date
- Toggle completed status
- Delete a task
