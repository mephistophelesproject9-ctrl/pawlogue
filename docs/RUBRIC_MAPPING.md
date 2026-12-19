# SW302 Rubric Mapping — 20 Marks

| Rubric item | Marks | Implementation evidence | Demo action |
|---|---:|---|---|
| Authentication | 2 | `authController.js`, `User.js`, session middleware; bcrypt password hashing | Register an adopter, sign out, sign in with correct and incorrect credentials |
| Authorization & Role Management | 2 | `middleware/auth.js`; `requireAuth` and `requireRole`; ownership checks in pet/adoption controllers | Compare adopter and shelter dashboards; try opening shelter management as an adopter |
| MVC Design Pattern | 2 | `models/`, `views/`, `controllers/`, `routes/` | Explain a request moving from route → controller → model → view/JSON |
| Singleton Design Pattern | 2 | `src/config/database.js`; `Database.getInstance()` | Explain that every model gets the same database connection instance |
| CRUD Operations | 4 | `Pet.create`, `Pet.findById/all`, `Pet.update`, `Pet.delete`; shelter/admin routes and forms | Create, view, edit and delete a pet profile |
| Upload Files | 1 | `src/utils/upload.js`; Multer MIME validation and 5 MB size limit | Add a pet with a local photo; try an unsupported file |
| AJAX Request | 4 | `/api/pets`, `/api/pets/:id/adopt`, `/api/adoption-requests/:id/status`; `public/js/pets.js`, `adoption.js`, `requests.js` | Filter without reload, submit an adoption request without reload, approve/decline without reload |
| User Interface (Usability) | 3 | Responsive stylesheet, reusable navigation/cards, form labels, statuses, feedback and empty states | Resize to mobile and demonstrate the main adopter/shelter journeys |

**Total: 20 marks.** The implementation is designed to cover the full-mark behavior described in the supplied rubric. Actual marks remain the instructor's decision and should be supported with a live demonstration and test evidence.
