const { Pool } = require("pg");

const pool = new Pool({
  host: "aws-1-ap-northeast-1.pooler.supabase.com",
  port: 6543,
  database: "postgres",
  user: "postgres.fqdehvocjfsjfxdutcyo",
  password: "36OZpP91DIBBPHYd",
  ssl: {
    rejectUnauthorized: false,
  },
});

module.exports = pool;