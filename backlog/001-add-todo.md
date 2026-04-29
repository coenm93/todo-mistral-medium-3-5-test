# User Story 001: Add a Todo Item

**As a** user
**I want to** add a todo item to my task list
**So that** I can track my personal tasks in a persistent, accessible way

---
**Priority:** High
**Estimate:** 3-5 story points
**Dependencies:** None
**_labels:** `frontend`, `pwa`, `core`

---

## Data Model
```typescript
interface Todo {
  id: string;        // UUID v4
  text: string;      // 1-200 characters, trimmed
  completed: boolean; // Default: false
  createdAt: number; // Unix timestamp
  updatedAt: number; // Unix timestamp
}
```

---

## Acceptance Criteria

### Functional Requirements
- [ ] Text input field labeled "Add a new task" with placeholder "What needs to be done?"
- [ ] Submit button labeled "Add" (or "+" icon on mobile)
- [ ] `Enter` key submits the form
- [ ] Input clears after successful submission
- [ ] Focus returns to input field after submission
- [ ] New todo appears at **top** of list with fade-in animation
- [ ] Todo data persisted to `localStorage` under key `todos-v1`
- [ ] List updates in real-time without page refresh

### Validation
- [ ] Empty input shows inline error: "Task cannot be empty"
- [ ] Whitespace-only input shows inline error: "Task cannot be empty"
- [ ] Input >200 chars is truncated at 200 chars with visual indicator
- [ ] Error message disappears when user starts typing
- [ ] Submit button disabled when input is invalid

### Edge Cases
- [ ] Special characters (`<>&"`) are escaped to prevent XSS
- [ ] Duplicate text allowed (user can have multiple identical todos)
- [ ] Offline: todos queue and sync when connection restored (future)
- [ ] Concurrent adds: no race conditions in list ordering

---

## Non-Functional Requirements

| Requirement | Criteria |
|-------------|----------|
| **Accessibility** | WCAG 2.1 AA: keyboard nav, ARIA labels, screen reader support |
| **Performance** | Add operation <100ms for 1000 existing todos |
| **Mobile** | Input field full-width on mobile, button size >=48x48px |
| **Persistence** | Data survives page refresh, browser restart |

---

## Technical Notes

- Storage: `localStorage.setItem('todos-v1', JSON.stringify(todos))`
- ID Generation: `crypto.randomUUID()` or `uuidv4()`
- Event: Dispatch custom event `todo:added` for future extensibility
- Animation: CSS `opacity` transition 200ms ease-in

---

## Definition of Done

- [ ] All AC met and verified
- [ ] Code reviewed and approved
- [ ] Unit tests: input validation, persistence, rendering
- [ ] E2E test: add todo -> verify in list -> verify in localStorage
- [ ] Accessibility audit passed (axe-core)
- [ ] Mobile responsiveness verified
- [ ] Documentation updated
