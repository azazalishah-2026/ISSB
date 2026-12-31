/**
 * Request-scoped PostgreSQL transaction helper.
 *
 * The supplied client is checked out once and used for BEGIN, transaction-local
 * identity, every callback query, COMMIT/ROLLBACK and release. Never substitute
 * pool.query() inside the callback: doing so would escape the transaction.
 */
export interface TransactionQueryResult<Row = Record<string, unknown>> {
  rows: Row[];
}

export interface TransactionClient {
  query<Row = Record<string, unknown>>(
    text: string,
    params?: unknown[],
  ): Promise<TransactionQueryResult<Row>>;
  release(): void;
}

export interface TransactionPool {
  connect(): Promise<TransactionClient>;
}

export interface TransactionSql {
  <Row = Record<string, unknown>>(
    strings: TemplateStringsArray,
    ...values: unknown[]
  ): Promise<Row[]>;
  query<Row = Record<string, unknown>>(
    text: string,
    params?: unknown[],
  ): Promise<Row[]>;
}

function createTransactionSql(client: TransactionClient): TransactionSql {
  const sql = (async <Row = Record<string, unknown>>(
    strings: TemplateStringsArray,
    ...values: unknown[]
  ): Promise<Row[]> => {
    let text = strings[0];
    for (let index = 0; index < values.length; index += 1) {
      text += `$${index + 1}${strings[index + 1]}`;
    }
    const result = await client.query<Row>(text, values);
    return result.rows;
  }) as TransactionSql;

  sql.query = async <Row = Record<string, unknown>>(
    text: string,
    params: unknown[] = [],
  ): Promise<Row[]> => {
    const result = await client.query<Row>(text, params);
    return result.rows;
  };
  return sql;
}

/**
 * Run a multi-query database operation atomically without assigning a learner
 * identity. Use for admin/owner mutations until their dedicated DB roles and
 * policies are provisioned; this transaction is atomicity, not authorization.
 */
export async function runDatabaseTransaction<Result>(
  pool: TransactionPool,
  work: (sql: TransactionSql) => Promise<Result>,
): Promise<Result> {
  const client = await pool.connect();
  let transactionStarted = false;
  try {
    await client.query("BEGIN");
    transactionStarted = true;
    const result = await work(createTransactionSql(client));
    await client.query("COMMIT");
    transactionStarted = false;
    return result;
  } catch (error) {
    if (transactionStarted) {
      try {
        await client.query("ROLLBACK");
      } catch {
        // Preserve the original failure; release still runs in finally.
      }
    }
    throw error;
  } finally {
    client.release();
  }
}

/**
 * Run learner-scoped work under a verified identity.
 * userId must come from server-side auth middleware, never request input.
 */
export async function runUserTransaction<Result>(
  pool: TransactionPool,
  userId: string,
  work: (sql: TransactionSql) => Promise<Result>,
): Promise<Result> {
  if (typeof userId !== "string" || userId.length === 0 || userId.trim().length === 0) {
    throw new Error("A verified user identity is required for this database transaction.");
  }

  const client = await pool.connect();
  let transactionStarted = false;
  try {
    await client.query("BEGIN");
    transactionStarted = true;
    await client.query("SELECT set_config('app.user_id', $1, true)", [userId]);

    const result = await work(createTransactionSql(client));
    await client.query("COMMIT");
    transactionStarted = false;
    return result;
  } catch (error) {
    if (transactionStarted) {
      try {
        await client.query("ROLLBACK");
      } catch {
        // Preserve the original failure; release still runs in finally.
      }
    }
    throw error;
  } finally {
    client.release();
  }
}

/**
 * Embedded PostgreSQL transaction host (PGlite).
 *
 * PGlite owns BEGIN/COMMIT/ROLLBACK; this adapter still binds identity and
 * every callback query to the same transaction object. It is intentionally
 * separate from the node-postgres PoolClient path.
 */
export interface EmbeddedTransactionHost {
  transaction<Result>(
    work: (transaction: TransactionClient) => Promise<Result>,
  ): Promise<Result>;
}

function assertVerifiedIdentity(userId: string): void {
  if (typeof userId !== "string" || userId.length === 0 || userId.trim().length === 0) {
    throw new Error("A verified user identity is required for this database transaction.");
  }
}

/**
 * PGlite counterpart for atomic multi-query operations without learner identity.
 */
export async function runEmbeddedDatabaseTransaction<Result>(
  database: EmbeddedTransactionHost,
  work: (sql: TransactionSql) => Promise<Result>,
): Promise<Result> {
  return database.transaction((transaction) => work(createTransactionSql(transaction)));
}

export async function runEmbeddedUserTransaction<Result>(
  database: EmbeddedTransactionHost,
  userId: string,
  work: (sql: TransactionSql) => Promise<Result>,
): Promise<Result> {
  assertVerifiedIdentity(userId);
  return database.transaction(async (transaction) => {
    await transaction.query("SELECT set_config('app.user_id', $1, true)", [userId]);
    return work(createTransactionSql(transaction));
  });
}
