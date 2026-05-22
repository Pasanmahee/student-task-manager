# Login/Register Validation Fix

Added stronger client-side validation to the login and register forms.

## Added

- Field-level login validation for email and password.
- Field-level register validation for name, email, password, and confirm password.
- Show/hide password buttons for login, register password, and confirm password.
- Password strength helper for register page.
- Matching password confirmation before register request.
- Clear inline error messages using accessible `aria-invalid` and `aria-describedby`.
- Safer submit handling with `noValidate` so custom validation messages are consistent.
- Extra validator tests for login payloads.

## Notes

Server-side register validation is still handled in `app/api/register/route.ts` using the shared Zod schema, so invalid data cannot bypass the UI by calling the API directly.
