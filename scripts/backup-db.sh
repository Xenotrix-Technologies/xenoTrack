#!/usr/bin/env bash
# Create a consistent compressed backup of the Dockerized MySQL database.
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

if ! docker compose ps db --status running -q | grep -q .; then
  echo "Error: xenotrack-db is not running. Start the stack with: docker compose up -d" >&2
  exit 1
fi

mkdir -p backups
STAMP="$(date +%Y%m%d-%H%M%S)"
OUT="backups/xenotrack-${STAMP}.sql.gz"

# MYSQL_PWD avoids putting the password in the process argument list.
docker compose exec -T db sh -lc \
  'MYSQL_PWD="$MYSQL_ROOT_PASSWORD" mysqldump -u root --single-transaction --routines --triggers --set-gtid-purged=OFF "$MYSQL_DATABASE"' \
  | gzip -c > "$OUT"

echo "Backup written to $OUT ($(du -h "$OUT" | cut -f1))"
