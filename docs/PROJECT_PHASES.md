# Website Development Phases

## Phase 1 — Requirements analysis

**Goal:** Define the problem, users and expected functions.

- Problem: people need a clear way to discover adoptable animals, while shelters need a way to manage animal profiles and review adoption applications.
- Primary users: adopters, shelter staff and portal administrators.
- Functional requirements: sign up/sign in, role permissions, browse/search pets, manage pet profiles, upload images, submit adoption requests and review requests.
- Non-functional requirements: responsive UI, accessible forms, input validation, secure password storage, clear feedback and maintainable code.
- Success criteria: all eight SW302 rubric items can be demonstrated in the running application.

## Phase 2 — Planning and system design

**Architecture:** MVC.

- Model: `User`, `Pet`, `AdoptionRequest` — database operations and data rules.
- View: EJS templates in `views/` — pages rendered for the browser.
- Controller: authentication, pet and adoption controllers — validates input and coordinates models and views/API responses.
- Routes: map URLs to controller actions.
- Singleton: `Database.getInstance()` creates one SQLite connection for the entire application.

**Roles:**

- Adopter: browse pets, send an adoption request and view their own requests.
- Shelter: create/read/update/delete its own pet listings and review requests for its own listings.
- Admin: manage all pet listings and all adoption requests.

## Phase 3 — UI/UX design

- Visual direction: warm, calm, trustworthy and animal-friendly.
- Palette: forest green, soft sage, warm cream and muted terracotta.
- Typography: Manrope for headings and DM Sans for interface/body text.
- Main journeys: home → browse → pet details → sign in/register → adoption request → request status.
- Shelter journey: sign in → dashboard → create/edit pet → upload image → review adoption requests.
- Responsive behavior: collapsible mobile navigation, adaptive card grids, stacked forms and scrollable data tables.
- Usability: clear labels, visible statuses, confirmation before destructive actions, empty states and success/error feedback.

## Phase 4 — Development and implementation

1. Create the Express server and middleware.
2. Configure SQLite and implement the Singleton database class.
3. Create the schema and seed demo users/pets.
4. Implement user registration, login, logout and session handling.
5. Add role-based authorization middleware.
6. Implement pet models, controllers, routes and EJS views.
7. Add validated pet image uploads.
8. Implement adoption request creation and status management.
9. Add AJAX endpoints and frontend fetch interactions.
10. Build responsive styles and client-side behavior.

## Phase 5 — Testing and quality assurance

| Test | Expected result |
|---|---|
| Register with valid details | Adopter account is created and user is signed in |
| Register with an existing email | Duplicate account is rejected |
| Login with incorrect password | Login is rejected with a clear message |
| Adopter opens shelter management URL | Access is denied/redirected |
| Shelter creates a pet | New pet appears in listing and dashboard |
| Shelter edits a pet | Updated details appear without data loss |
| Shelter deletes a pet | Pet and related requests are removed |
| Upload a valid image | Image is stored and displayed |
| Upload an unsupported/oversized file | Upload is rejected |
| Search/filter pets | Results update asynchronously without a full page reload |
| Adopter sends an adoption request | Request is stored and feedback appears without a reload |
| Shelter approves a request | Status changes to approved and pet becomes adopted |
| Shelter attempts to manage another shelter's request | Request is denied |
| Use the site on a narrow mobile viewport | Navigation and content remain usable |

## Phase 6 — Deployment and maintenance

- Set production environment variables and a strong session secret.
- Use HTTPS and secure cookies.
- Use persistent storage for SQLite and uploaded images.
- Add CSRF protection, backups, monitoring and a production database strategy before public use.
- Remove demo credentials and test records before launch.

## Suggested presentation sequence

1. Introduce the problem and project goal.
2. Explain the three user roles.
3. Show the home page and live pet search.
4. Sign in as an adopter and submit an adoption request.
5. Sign in as a shelter and review/approve the request.
6. Demonstrate pet Create, Read, Update and Delete.
7. Show image upload.
8. Explain the MVC folders and Singleton database class.
9. Demonstrate AJAX by filtering pets and changing a request status without reloading.
10. Finish with the rubric mapping and test evidence.
