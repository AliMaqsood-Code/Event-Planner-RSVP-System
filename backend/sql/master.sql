-- run this file to create the database schema and indexes
-- this file will run the other sql files in the correct order (psql -U <db_user> -d <db_name> -f <path_to_schema_file.sql>)
\i 01_updated_at_trigger.sql
\i 02_users_schema.sql
\i 03_events_schema.sql
\i indexes.sql