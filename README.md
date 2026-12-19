# Pet Adoption & Animal Welfare Portal

**Course:** SW302 — Web Software Engineering Mini Project  
**Project group:** Mahmoud Teaima (235304), Abdallah Ali (235416), Youssef Bhery (235330), Kady Ahmed (235145), Dana Hisham (235147)

A responsive web application that connects adopters with shelters and promotes responsible animal welfare. It is built with Node.js, Express, EJS, SQLite and vanilla JavaScript using an MVC structure.

## Features

- Registration and login with bcrypt password hashing and server-side sessions.
- Three roles: adopter, shelter and admin. New public registrations are always adopters; shelter/admin accounts are provisioned by an administrator.
- Role-protected dashboards and actions.
- Pet listing, detail pages, live search and filters.
- Full pet CRUD for shelter/admin users.
- Pet image upload with MIME type and 5 MB size validation.
- Adoption request creation and review.
- AJAX pet filtering, AJAX adoption submission and AJAX request approval/rejection without full page reloads.
- Singleton database connection shared by all models.
- Responsive layouts for desktop, tablet and mobile.

## Requirements

- Node.js 18 or newer
- npm

## Run locally

1. Extract the project folder and open it in Terminal / VS Code.
2. Install packages:

   ```bash
   npm install
   ```

3. Copy `.env.example` to `.env` and set a private `SESSION_SECRET`.
4. Start the app:

   ```bash
   npm start
   ```

5. Open `http://localhost:3000`.

The SQLite database and session database are created automatically in the `data/` folder on first run. Demo data is seeded only when the users table is empty.

## Demo accounts

All three demo accounts use the password `Demo123!`.

| Role | Email | Password |
|---|---|---|
| Adopter | adopter@petportal.test | Demo123! |
| Shelter | shelter@petportal.test | Demo123! |
| Admin | admin@petportal.test | Demo123! |

For the project demonstration, use the adopter account to send a request, then sign in as the shelter to approve or decline it. Use the shelter account to create, edit and delete pet profiles.

## Project structure

```text
pet-adoption-portal/
├── server.js
├── package.json
├── .env.example
├── data/                         # generated SQLite databases
├── uploads/                      # uploaded pet photos
├── src/
│   ├── config/database.js        # Singleton database connection + schema + seed
│   ├── controllers/              # request handling / business logic
│   ├── middleware/auth.js        # authentication + role authorization
│   ├── models/                   # database access
│   ├── routes/                   # web and AJAX endpoints
│   └── utils/upload.js           # secure image upload configuration
├── views/                        # EJS pages and reusable partials
├── public/css/style.css          # responsive UI system
├── public/js/                    # AJAX and navigation interactions
└── docs/                         # phases, rubric mapping and demo guide
```

## Important deployment note

This is a local-ready academic project. Before deploying it publicly, set a strong `SESSION_SECRET`, use HTTPS, configure a persistent disk for SQLite and uploads, add CSRF protection, and replace demo accounts and sample content. Do not use the demo credentials in a public deployment.
