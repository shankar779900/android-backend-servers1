Local Docker development

Run backend, worker, Redis, and MySQL locally with Docker Compose:

```sh
   docker compose up --build
```

Notes:
- The backend serves on port 4000. Worker exposes metrics on 9400 when run directly.
- Configure `ALERT_WEBHOOK` and `SENTRY_DSN` in `backend/.env.local` to enable alerting and Sentry.
