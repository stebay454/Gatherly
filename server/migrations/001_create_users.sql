--Creating a users table
CREATE SCHEMA IF NOT EXISTS app;
CREATE TABLE app.users (
id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
username text NOT NULL CHECK (char_length(username) >=3 AND char_length(username) <= 30),
email text NOT NULL CHECK (email ~ '^[^[:space:]]+@[^[:space:]]+\.[^[:space:]]+$'),
country text NOT NULL CHECK (char_length(btrim(country)) >=1),
created_at timestamptz NOT NULL DEFAULT current_timestamp
);

--giving unique check for username and email
CREATE UNIQUE INDEX idx_users_lower_username_key
ON app.users (lower(username));

CREATE UNIQUE INDEX idx_users_lower_email_key
ON app.users (lower(email));