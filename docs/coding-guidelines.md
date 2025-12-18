# Coding Guidelines

## Overview
This document outlines the coding style and quality principles for this project. Adhering to these guidelines ensures consistency, maintainability, and high-quality code across the codebase.

## General Formatting Rules

### Indentation and Spacing
- Use 2 spaces for indentation (not tabs)
- Add a blank line between logical sections of code
- Use consistent spacing around operators and keywords
- Maintain consistent line length; aim for 80-100 characters per line

### Naming Conventions
- Use camelCase for variables and functions
- Use PascalCase for class and component names
- Use UPPER_SNAKE_CASE for constants
- Choose descriptive names that clearly indicate purpose and use
- Avoid single-letter variable names except for loop counters

### Code Organization
- Keep functions and methods small and focused (single responsibility)
- Group related functionality together
- Separate concerns into different files when appropriate
- Maintain a logical file structure that mirrors the application's architecture

## Import Organization

### Import Order
Organize imports in the following order, with blank lines separating each group:

1. Standard library imports (Node.js built-ins like `fs`, `path`)
2. Third-party library imports (npm packages)
3. Local application imports (relative paths)

### Import Guidelines
- Use absolute imports for local modules when possible
- Use relative imports only when necessary
- Avoid circular dependencies
- Group related imports together
- Remove unused imports

## Linter Usage

### ESLint Configuration
- Use ESLint for JavaScript code quality
- Follow the project's ESLint configuration
- Fix linting errors before committing code
- Use `npm run lint` to check for issues
- Use `npm run lint:fix` to automatically fix fixable issues

### Running Linters
- Run linters as part of your development workflow
- Address linting warnings and errors promptly
- Update linter rules when needed, with team consensus
- Configure your editor to show linting errors in real-time

## Best Practices

### DRY Principle (Don't Repeat Yourself)
- Extract duplicated code into reusable functions or components
- Create utility modules for common operations
- Use helper functions to reduce code repetition
- Avoid copying and pasting code; refactor instead

### SOLID Principles
- **Single Responsibility:** Each module should have a single reason to change
- **Open/Closed:** Code should be open for extension but closed for modification
- **Liskov Substitution:** Subtypes should be substitutable for their base types
- **Interface Segregation:** Clients should not depend on interfaces they don't use
- **Dependency Inversion:** Depend on abstractions, not concrete implementations

### Code Comments
- Write comments that explain the "why," not the "what"
- Keep comments up-to-date with code changes
- Avoid obvious comments that just restate the code
- Use comments to document non-obvious behavior or important decisions

### Error Handling
- Always handle errors appropriately
- Avoid silent failures
- Use meaningful error messages
- Log errors for debugging purposes
- Validate input data before processing

### Performance Considerations
- Avoid unnecessary computations in loops
- Cache expensive operations when appropriate
- Use efficient algorithms and data structures
- Profile code to identify performance bottlenecks
- Document performance-critical code

## Code Review

All code changes should be reviewed before merging:
- Request reviews from team members
- Address review feedback thoughtfully
- Approve reviews only when the code meets quality standards
- Use code review as a learning opportunity
- Keep review discussions constructive and professional

## Refactoring

- Refactor regularly to improve code quality
- Make small, incremental changes during refactoring
- Run tests after refactoring to ensure nothing broke
- Avoid mixing refactoring with feature development
- Document refactoring decisions when necessary
