# Basil Contact

Expo lead capture app built with Next.js, Tailwind CSS, Shadcn-style UI patterns, and PostgreSQL.

## Local Setup

Install dependencies:

```bash
pnpm install
```

Create `.env.local` from `.env.example` and update the PostgreSQL settings:

```bash
cp .env.example .env.local
```

Required variables:

```bash
POSTGRESQL_HOST=
POSTGRESQL_PORT=
POSTGRESQL_USERNAME=
POSTGRESQL_PASSWORD=
POSTGRESQL_DATABASE=
POSTGRESQL_SCHEMA=basil
```

Create the PostgreSQL table:

```bash
psql -h "$POSTGRESQL_HOST" -p "$POSTGRESQL_PORT" -U "$POSTGRESQL_USERNAME" -d "$POSTGRESQL_DATABASE" -f db/schema.sql
```

In PowerShell:

```powershell
psql -h $env:POSTGRESQL_HOST -p $env:POSTGRESQL_PORT -U $env:POSTGRESQL_USERNAME -d $env:POSTGRESQL_DATABASE -f db/schema.sql
```

Run the app:

```bash
pnpm dev
```

Open `http://localhost:3000`.

## Docker Compose Deployment

Create `.env` from `.env.example`:

```bash
cp .env.example .env
```

For the included PostgreSQL service, keep `POSTGRESQL_HOST=postgres` because the app connects to PostgreSQL through the Docker Compose service name.

Required `.env` values:

```bash
APP_PORT=3000
POSTGRESQL_HOST=your-postgresql-host
POSTGRESQL_PORT=5432
POSTGRESQL_USERNAME=postgres
POSTGRESQL_PASSWORD=change_me
POSTGRESQL_DATABASE=basil_contact
POSTGRESQL_SCHEMA=basil
PGSSL=false
```

Build and start the app:

```bash
docker compose up -d --build
```

Open:

```text
http://<server-ip>:3000
```

Check logs:

```bash
docker compose logs -f app
```

Stop:

```bash
docker compose down
```

If you want Docker Compose to run PostgreSQL too, set `POSTGRESQL_HOST=postgres` in `.env`, then start with the PostgreSQL override file:

```bash
docker compose -f docker-compose.yml -f docker-compose.postgres.yml up -d --build
```

For the included PostgreSQL service, `db/schema.sql` is mounted into the container and runs automatically when the database volume is first created. If the `postgres_data` volume already exists, PostgreSQL will not re-run initialization scripts automatically.

Stop the app and included PostgreSQL:

```bash
docker compose -f docker-compose.yml -f docker-compose.postgres.yml down
```

Stop and remove the included PostgreSQL volume:

```bash
docker compose -f docker-compose.yml -f docker-compose.postgres.yml down -v
```

## Lead Fields

- Email
- Name
- Company
- Country code and mobile number
- WhatsApp or other IM contact

After a successful submission, the app redirects to `/success` and displays the case introduction video.
