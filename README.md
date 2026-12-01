# DOCA

## Group Members & GitHub Accounts

| Member | Name with Initials | Student ID | GitHub Username |
| :--- | :--- | :--- | :--- |
| Member 1 | Kodithuwakku K K T V N | 36682 | [@Thaveesha-Nirman](https://github.com/Thaveesha-Nirman) |
| Member 2 | K W T N Pothuwila | 26672 | [@kwtnpothuwila](https://github.com/kwtnpothuwila) |
| Member 3 | I T Rathnayake | 36937 | [@isk3002](https://github.com/isk3002) |
| Member 4 | S H D W Nandasiri | 37352 | [@Dewmi-16](https://github.com/Dewmi-16) |
| Member 5 | M A N Chathuranga | 36681 | [@NilakshaChathuranga](https://github.com/NilakshaChathuranga) |
| Member 6 | M A S Nalawansha | 37130 | [@SahanMiraj](https://github.com/SahanMiraj) |
| Member 7 | Dilshan Warshakoon | 36567 | [@Dilshan-Warshakoon](https://github.com/Dilshan-Warshakoon) |
| Member 8 | P K D Nethmika | [Add Student ID] | [@dinethnethmika](https://github.com/dinethnethmika) |




# DOCA Backend

Express and MongoDB API for the privacy-first DOCA skin condition support app.

## Local setup

1. Install packages: `npm.cmd install`
2. Copy `.env.example` to `.env` and keep local secrets out of Git.
3. Start Docker Desktop, then start MongoDB: `docker compose up -d`
4. Seed the condition catalog: `npm.cmd run seed:conditions`
5. Start development mode: `npm.cmd run dev`
6. Open `http://localhost:5000/api/v1/health`.

## API endpoints

- `GET /api/v1` - API information and available routes
- `GET /api/v1/health` - API and database status
- `GET /api/v1/conditions?page=1&limit=20` - condition catalog
- `GET /api/v1/conditions/:slug` - one condition
- `GET /api/v1/conditions/search?q=itchy+red+rash&limit=20` - symptom text search

Catalog content is educational and must not be presented as a diagnosis.

Pagination values must be positive integers. The maximum `limit` is 50. Search text must contain
at least two characters and is limited to 100 characters.

## Response behavior

- The health endpoint returns `200` when MongoDB is connected and `503` while it is unavailable.
- Catalog routes return `503` when MongoDB is unavailable instead of waiting for a query timeout.
- Invalid query values and malformed JSON return `400` with a JSON error message.
- Unknown routes return `404` in the same JSON error format.

## Manual verification

After starting MongoDB, seeding the catalog, and running the API, check:

```powershell
Invoke-RestMethod http://localhost:5000/api/v1/health
Invoke-RestMethod http://localhost:5000/api/v1
Invoke-RestMethod "http://localhost:5000/api/v1/conditions?page=1&limit=20"
Invoke-RestMethod http://localhost:5000/api/v1/conditions/acne
Invoke-RestMethod "http://localhost:5000/api/v1/conditions/search?q=itchy+rash"
```

## Commands

- `npm.cmd run dev` - run with Node watch mode
- `npm.cmd start` - run normally
- `npm.cmd test` - run the test suite
- `npm.cmd run seed:conditions` - safely insert or update the starter catalog
- `docker compose up -d` - start the local MongoDB container
- `docker compose down` - stop the local MongoDB container without deleting its data

Firebase authentication, notifications, community features, and peer chat are intentionally outside this foundation.
