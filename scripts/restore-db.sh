#!/usr/bin/env bash
# Restore a .sql.gz (or .sql) backup into the Dockerized MySQL database.
# WARNING: mysqldump output contains DROP TABLE statements; existing data is replaced.
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

if [ $# -lt 1 ]; then
  echo "Usage: $0 <backup.sql.gz|backup.sql> [--yes]" >&2
  exit 1
fi

BACKUP="$1"
ASSUME_YES="${2:-}"

if [ ! -f "$BACKUP" ]; then
  echo "Error: backup file not found: $BACKUP" >&2
  exit 1
fi

if ! docker compose ps db --status running -q | grep -q .; then
  echo "Error: xenotrack-db is not running. Start the stack with: docker compose up -d" >&2
  exit 1
fi

if [ "$ASSUME_YES" != "--yes" ]; then
  echo "WARNING: This will overwrite all data in the Dockerized MySQL database." >&2
  read -r -p "Continue? [y/N] " answer
  case "$answer" in
    y|Y|yes|YES) ;;
    *) echo "Aborted."; exit 0 ;;
  esac
fi

case "$BACKUP" in
  *.gz) READER=(gzip -cd) ;;
  *)    READER=(cat) ;;
esac

"${READER[@]}" "$BACKUP" | docker compose exec -T db sh -lc \
  'MYSQL_PWD="$MYSQL_ROOT_PASSWORD" mysql -u root "$MYSQL_DATABASE"'

echo "Restore completed from $BACKUP"
