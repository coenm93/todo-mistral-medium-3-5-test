Feature: Todo Management

  As a user
  I want to add, view, and manage my todo items
  So that I can track my personal tasks

  Background:
    Given I am on the home page

  Scenario: Add a new todo
    When I enter "Buy milk" in the todo input
    And I click the Add button
    Then I should see "Buy milk" in the todo list
    And the todo input should be cleared
    And the focus should return to the todo input
    And "Buy milk" should be stored in localStorage

  Scenario: Add todo with Enter key
    When I enter "Buy bread" in the todo input
    And I press Enter key
    Then I should see "Buy bread" in the todo list
    And the todo input should be cleared

  Scenario: Cannot add empty todo
    When I click the Add button with empty input
    Then I should see the error message "Task cannot be empty"
    And no new todo should be added

  Scenario: Cannot add whitespace-only todo
    When I enter "   " in the todo input
    And I click the Add button
    Then I should see the error message "Task cannot be empty"
    And no new todo should be added

  Scenario: Error disappears when user types
    When I click the Add button with empty input
    And I enter "New task" in the todo input
    Then I should not see any error message

  Scenario: Todo appears at top of list
    When I add todo "First task"
    And I add todo "Second task"
    Then "Second task" should appear before "First task"

  Scenario: Todo text is truncated at 200 characters
    When I enter a 250 character text in the todo input
    And I click the Add button
    Then the first todo text length should be 200

  Scenario: Add button disabled when input is empty
    Then the Add button should be disabled

  Scenario: Add button enabled when input has text
    When I enter "Valid task" in the todo input
    Then the Add button should be enabled

  Scenario: Character counter appears for long input
    When I enter "This is a very long text that exceeds 180 characters and should show the character counter" in the todo input
    Then I should see the character counter

  Scenario: Special characters are escaped
    When I enter "<script>alert('xss')</script>" in the todo input
    And I click the Add button
    Then I should see "&lt;script&gt;alert(&#x27;xss&#x27;)&lt;/script&gt;" in the todo list

  Scenario: Page refresh preserves todos
    When I add todo "Persistent task"
    And I reload the page
    Then I should see "Persistent task" in the todo list
