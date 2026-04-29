Feature: Remove a Todo Item

  As a user
  I want to remove a todo item from my task list
  So that I can delete tasks I no longer need to track

  Background:
    Given I am on the home page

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
