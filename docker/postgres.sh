#!/bin/sh
set -eu
# The API receives only the password for the non-superuser application role.
secret=/run/academy/db-password
if [ ! -s "$secret" ]; then
  if [ -s "$PGDATA/PG_VERSION" ]; then
    echo 'Restore the database credentials volume before starting this database.' >&2
    exit 1
  fi
  od -An -N32 -tx1 /dev/urandom | tr -d ' \n' > "$secret"
  chmod 0444 "$secret"
fi
# Local maintenance uses the socket inside the database container.
export POSTGRES_PASSWORD="$(od -An -N32 -tx1 /dev/urandom | tr -d ' \n')"
exec docker-entrypoint.sh postgres
