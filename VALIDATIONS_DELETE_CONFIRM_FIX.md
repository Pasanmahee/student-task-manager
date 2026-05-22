# Validation and Delete Confirmation Update

This update adds classroom-friendly validation across the main app flows.

## Added

- Add New Task inline validation with clear field-level errors.
- Task title minimum/maximum length validation.
- Course/module length validation.
- Description length validation.
- Valid due date and due time validation.
- Due time now requires a due date.
- Due date cannot be in the past and must be within the next 2 years.
- Search validation with a maximum query length and valid status checks.
- Login/register client-side validation before submitting.
- Register API request-body validation and safer invalid JSON handling.
- Server-side validation for task status updates.
- Server-side validation for task delete IDs.
- Browser confirmation before deleting a task.

## Notes

The delete confirmation is implemented in the TaskList client component, while final delete permission and ownership checks still happen server-side in the action.
