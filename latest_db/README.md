# Fabneon Portfolio — Latest Database Backup (`fabneon_db`)

- **Database Name:** `fabneon_db`
- **Backup File:** `fabneon_db.sql` (exported from XAMPP MySQL on 2026-12-04 with `--routines --triggers --events --single-transaction --databases`)
- **Required `.env` Database Settings:**
  ```env
  DB_HOST=127.0.0.1
  DB_PORT=3306
  DB_USER=root
  DB_PASSWORD=
  DB_NAME=fabneon_db
  ```

## Restore Instructions (After PC Reset / Fresh XAMPP)

### Option 1: MySQL CLI (Recommended)
1. Start **Apache** and **MySQL** in the **XAMPP Control Panel**.
2. Open PowerShell in the project root and run:
   ```powershell
   C:\xampp\mysql\bin\mysql.exe -u root < latest_db\fabneon_db.sql
   ```
   *(The dump includes `CREATE DATABASE IF NOT EXISTS fabneon_db` and `USE fabneon_db`, so it creates and populates the database automatically.)*

### Option 2: phpMyAdmin
1. Open `http://localhost/phpmyadmin`.
2. Click **Import** from the top menu (server home level).
3. Select `latest_db/fabneon_db.sql` and click **Import**.

### Post-Restore Project Setup
1. Copy `.env.example` to `.env` (or restore `.env` from your private backup repo `pc-reset-backup-of-db-and-env`).
2. Run `npm install` and `npm run dev`.
