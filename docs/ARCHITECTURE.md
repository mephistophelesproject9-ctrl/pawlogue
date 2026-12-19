# System Architecture

## MVC request flow

```mermaid
flowchart TD
  A[Browser] --> B[Express Route]
  B --> C[Middleware: session + role checks]
  C --> D[Controller]
  D --> E[Model]
  E --> F[(SQLite Database)]
  F --> E --> D
  D --> G[EJS View or JSON response]
  G --> A
```

## Main entities

- **User**: name, email, password hash, role.
- **Pet**: profile, species, age, gender, size, location, image and availability status.
- **AdoptionRequest**: pet, adopter, message, review status and timestamps.

## Relationships

- One shelter user can create many pet profiles.
- One pet can receive many adoption requests.
- One adopter can submit adoption requests for many pets.
- A unique `(pet_id, adopter_id)` pair prevents duplicate requests for the same pet.

## Singleton

`Database.getInstance()` returns the same `Database` object. All models call this method to obtain the shared SQLite connection. The database class also owns schema initialization and demo seeding.

## AJAX flows

- `GET /api/pets`: returns filtered available pets as JSON.
- `POST /api/pets/:id/adopt`: validates and stores an adopter request.
- `PATCH /api/adoption-requests/:id/status`: authorizes the shelter/admin and updates the request status.
