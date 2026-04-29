# User Story 002: Remove a Todo Item

**As a** user
**I want to** remove a todo item from my task list
**So that** I can delete tasks I no longer need to track

## Gherkin Scenarios

```gherkin
Feature: Remove a Todo Item

  As a user
  I want to remove a todo item from my task list
  So that I can delete tasks I no longer need to track

  Scenario: Successful deletion with confirmation
    Given I have a todo "Buy groceries" in my task list
    When I click the delete button for "Buy groceries" and confirm the browser dialog
    Then the todo "Buy groceries" should be removed from the list
    And the todo should be removed from localStorage under key "todos-v1"
    And focus should return to the todo input field
    And a custom event "todo:removed" should be dispatched with the todo id

  Scenario: Cancel deletion
    Given I have a todo "Call mom" in my task list
    When I click the delete button for "Call mom" and cancel the browser confirmation dialog
    Then the todo "Call mom" should remain in the list
    And no changes should be made to localStorage

  Scenario: Delete completed todo
    Given I have a completed todo "Finish report" in my task list
    When I click the delete button for "Finish report" and confirm the browser dialog
    Then the todo "Finish report" should be removed from the list

  Scenario: Delete with non-existent ID
    Given I have todos in my list
    When I attempt to delete a todo with a non-existent ID
    Then no error should be thrown
    And the existing todos should remain unchanged
```

---
**Priority:** High
**Estimate:** 2-3 story points
**Dependencies:** US-001 (Add Todo)
**Labels:** `frontend`, `pwa`, `core`

---

## Acceptance Criteria

### Functional Requirements
- [ ] Each todo item displays a delete button with trash icon
- [ ] Delete button has `aria-label="Delete todo: {todo text}"` for screen readers
- [ ] Clicking delete shows native browser confirmation dialog: "Are you sure you want to delete this task?"
- [ ] Confirming deletion removes the item from the list immediately
- [ ] Deletion is reflected in localStorage under key `todos-v1`
- [ ] List re-renders without page refresh
- [ ] Focus returns to todo input after deletion
- [ ] Custom event `todo:removed` dispatched with detail `{ id: string }`

### Edge Cases
- [ ] Deleting a non-existent todo ID does not throw errors
- [ ] Can delete todos regardless of completed/incomplete status
- [ ] Delete works during rapid successive clicks (no race conditions)
- [ ] Delete button disabled during deletion animation (prevent double-click)

---

## Non-Functional Requirements

| Requirement | Criteria |
|-------------|----------|
| **Accessibility** | WCAG 2.1 AA: button has ARIA label, keyboard operable (Space/Enter triggers), focus visible |
| **Performance** | Delete operation <50ms for 1000 existing todos |
| **Mobile** | Delete button size >=44x44px touch target, spaced to prevent accidental taps |
| **Animation** | Fade-out transition 200ms ease-out on removal |

---

## Technical Notes

- **Storage**: Remove from `localStorage.getItem('todos-v1')` array
- **Event**: Dispatch `CustomEvent('todo:removed', { detail: { id } })`
- **Confirmation**: Use `window.confirm()` for simple browser-native dialog
- **Animation**: CSS `opacity` transition 200ms ease-out, remove from DOM after animation completes
- **Icon**: Use heroicons/trash or similar from Konsta UI's icon set
- **Button Position**: Place delete button in TodoItem's `after` slot, secondary to checkbox

---

## Design Considerations

```
Todo Item Layout:
├── [Checkbox] Title text         [Trash Icon]
└── (delete button aligned right, red color on hover)
```

- Delete button: transparent background, red icon on hover
- Hover state: icon color changes to red-500
- Active state: subtle scale-down feedback

---

## Definition of Done

- [ ] All AC met and verified manually
- [ ] Code reviewed and approved
- [ ] Unit tests: delete functionality, localStorage persistence, event dispatch
- [ ] E2E test: add todo -> delete with confirmation -> verify removal from list and localStorage
- [ ] Accessibility audit passed (axe-core): keyboard nav, ARIA labels
- [ ] Mobile responsiveness verified: touch target size, spacing
- [ ] Documentation updated (if applicable)
