import { Pool } from "pg";

export type LeadRecord = {
  email: string;
  name: string;
  company: string;
  phoneCountry: string;
  phoneNumber: string;
  imType: string;
  imContact: string;
};

declare global {
  var basilContactPool: Pool | undefined;
}

const IDENTIFIER_PATTERN = /^[A-Za-z_][A-Za-z0-9_]*$/;

function getPool() {
  const host = process.env.POSTGRESQL_HOST;
  const username = process.env.POSTGRESQL_USERNAME;
  const database = process.env.POSTGRESQL_DATABASE;
  const port = Number(process.env.POSTGRESQL_PORT ?? 5432);

  if (!host || !username || !database || !Number.isInteger(port) || port <= 0) {
    throw new Error(
      "PostgreSQL environment variables are not configured correctly.",
    );
  }

  if (!globalThis.basilContactPool) {
    globalThis.basilContactPool = new Pool({
      host,
      port,
      user: username,
      password: process.env.POSTGRESQL_PASSWORD,
      database,
      ssl:
        process.env.PGSSL === "true" ? { rejectUnauthorized: false } : undefined,
    });
  }

  return globalThis.basilContactPool;
}

export async function insertLead(lead: LeadRecord) {
  const pool = getPool();
  const schema = getSchemaName();

  await pool.query(
    `
      insert into ${quoteIdentifier(schema)}.leads (
        email,
        name,
        company,
        phone_country,
        phone_number,
        im_type,
        im_contact
      )
      values ($1, $2, $3, $4, $5, $6, $7)
    `,
    [
      lead.email,
      lead.name,
      lead.company,
      lead.phoneCountry,
      lead.phoneNumber,
      lead.imType,
      lead.imContact,
    ],
  );
}

function getSchemaName() {
  const schema = process.env.POSTGRESQL_SCHEMA ?? "basil";

  if (!IDENTIFIER_PATTERN.test(schema)) {
    throw new Error("POSTGRESQL_SCHEMA must be a valid PostgreSQL identifier.");
  }

  return schema;
}

function quoteIdentifier(identifier: string) {
  return `"${identifier.replaceAll('"', '""')}"`;
}
