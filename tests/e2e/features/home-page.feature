Feature: Home Page

  As a new user
  I want to see the todo app
  So that I can manage my tasks

  Scenario: Displays the todo app title
    Given I am on the home page
    Then I should see the navbar with title "Todo App"

  Scenario: Displays the todo form
    Given I am on the home page
    Then I should see the todo input field
    And I should see the add button
