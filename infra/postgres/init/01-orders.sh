#!/bin/sh
set -e

psql -v ON_ERROR_STOP=1 -v password="$ORDERS_DB_PASSWORD" --username postgres <<'SQL'
CREATE USER orders WITH PASSWORD :'password';
CREATE DATABASE orders OWNER orders;
REVOKE CONNECT ON DATABASE orders FROM PUBLIC;
SQL