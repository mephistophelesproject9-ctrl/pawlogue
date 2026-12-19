# SW302 Test Cases

| ID | Area | Steps | Expected result |
|---|---|---|---|
| TC-01 | Registration | Submit valid name, unique email and matching password | Adopter account is created and dashboard opens |
| TC-02 | Registration validation | Submit an email already in use | Registration is rejected with a useful message |
| TC-03 | Password validation | Submit passwords shorter than 8 characters or mismatched values | Form is rejected |
| TC-04 | Authentication | Sign in with a valid demo account | User is authenticated and redirected to dashboard |
| TC-05 | Authentication | Sign in with an incorrect password | Access is not granted |
| TC-06 | Authorization | Sign in as adopter and open `/dashboard/pets` | Access is denied and user is redirected |
| TC-07 | Role ownership | Shelter A attempts to edit a pet created by Shelter B | The pet is not exposed for editing |
| TC-08 | Pet create | Shelter creates a pet with required fields | New pet is stored and listed |
| TC-09 | Pet read | Open `/pets` and a pet detail page | Pet information is displayed |
| TC-10 | Pet update | Edit a pet's name and description | Updated values are saved and displayed |
| TC-11 | Pet delete | Delete a disposable pet profile | Pet is removed; dependent adoption requests cascade |
| TC-12 | File upload | Upload a valid JPG/PNG/WEBP/GIF under 5 MB | File is saved and used as pet image |
| TC-13 | File upload validation | Upload unsupported file type or file above 5 MB | Upload is rejected |
| TC-14 | AJAX search | Enter a pet name in the search field | Results update without full page reload |
| TC-15 | AJAX filters | Change species and size filters | Matching results update without full page reload |
| TC-16 | Adoption request | Submit a message of at least 15 characters as adopter | Request is stored and success feedback appears without reload |
| TC-17 | Duplicate request | Submit another request for same pet from same adopter | Duplicate is rejected |
| TC-18 | Request authorization | Shelter tries to review another shelter's request | API returns 403 |
| TC-19 | AJAX review | Shelter approves a pending request | Status changes without reload; pet is marked adopted |
| TC-20 | Responsive UI | Open site at mobile width and use menu/forms/cards | Content remains readable and operable |

Record actual results and screenshots during the live run. Do not mark a test as passed until it has been executed.
