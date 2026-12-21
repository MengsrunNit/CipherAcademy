\set password `cat /run/academy/db-password`
CREATE ROLE cipheracademy LOGIN PASSWORD :'password';
ALTER DATABASE cipheracademy OWNER TO cipheracademy;
