# Practical Demonstration Script

## Before the demo

1. Run `npm install` and `npm start`.
2. Open `http://localhost:3000`.
3. Keep the demo credentials ready (all use `Demo123!`).

## Demo A — Adopter journey

1. Sign in as `adopter@petportal.test`.
2. Open **Find a pet**.
3. Search for a pet name or location and change the species/size filters. Point out that results refresh without a full page reload.
4. Open a pet profile and submit an adoption message of at least 15 characters.
5. Point out the success message and open **Dashboard → Adoption requests**.

## Demo B — Shelter journey

1. Sign out and sign in as `shelter@petportal.test`.
2. Open **Dashboard → Manage pet profiles**.
3. Create a pet profile and upload a JPG/PNG/WEBP/GIF image.
4. Edit the profile, save it, then demonstrate delete using a disposable test record.
5. Open **Adoption requests** and approve the request created in Demo A.
6. Point out that the status changes asynchronously and the pet is marked adopted.

## Demo C — Architecture and security

- Explain the MVC folders and follow one example route.
- Open `src/config/database.js` and explain `Database.getInstance()`.
- Explain bcrypt password hashing, session login, role middleware and shelter ownership checks.
- Explain that public registration always creates an adopter role; users cannot self-register as admin/shelter.
- Show Multer file type and size validation.
- Show the API routes and `fetch()` calls used by the AJAX interactions.

## Important demonstration notes

- Use a disposable pet for the delete demonstration.
- Do not delete the seeded pets before the first demo.
- Use separate browser sessions or sign out between adopter and shelter accounts.
- Demo accounts are for local academic testing only.
