Feature: Home Page

  As a new user
  I want to see the welcome page
  So that I know the app loaded correctly

  Scenario: Displays the welcome message
    Given I am on the home page
    Then I should see the navbar with title "PWA Template"
    And I should see the "Welcome" heading
    And I should see instructions to get started

  Scenario: Page has the correct title
    Given I am on the home page
    Then the page title should contain "PWA Template"
