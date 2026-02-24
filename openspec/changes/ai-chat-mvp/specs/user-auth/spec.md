## ADDED Requirements

### Requirement: Email and password authentication
The system SHALL support user registration and login with email and password.

#### Scenario: User registration
- **WHEN** user submits registration form with valid email and password
- **THEN** account is created
- **THEN** user is logged in
- **THEN** user is redirected to chat

#### Scenario: Registration with existing email
- **WHEN** user attempts to register with an already-used email
- **THEN** registration fails
- **THEN** error message indicates email is taken

#### Scenario: User login
- **WHEN** user submits login form with correct credentials
- **THEN** user is authenticated
- **THEN** session is created
- **THEN** user is redirected to chat

#### Scenario: Login with incorrect credentials
- **WHEN** user submits login form with incorrect email or password
- **THEN** login fails
- **THEN** generic error message is shown (no indication of which field is wrong)

#### Scenario: Password requirements
- **WHEN** user creates a password
- **THEN** password MUST be at least 8 characters
- **THEN** password MUST contain at least one letter and one number

### Requirement: Google OAuth authentication
The system SHALL support authentication via Google OAuth.

#### Scenario: Login with Google
- **WHEN** user clicks "Continue with Google"
- **THEN** user is redirected to Google OAuth flow
- **WHEN** user authorizes the application
- **THEN** user is authenticated
- **THEN** account is created if new, or linked if existing email

#### Scenario: Google OAuth cancellation
- **WHEN** user cancels Google OAuth flow
- **THEN** user is returned to login page
- **THEN** no account changes are made

### Requirement: Session persistence
The system SHALL maintain user sessions across page reloads and browser restarts.

#### Scenario: Session persists after reload
- **WHEN** logged-in user reloads the page
- **THEN** user remains logged in
- **THEN** user data is available

#### Scenario: Session persists after browser restart
- **WHEN** logged-in user closes and reopens browser
- **THEN** user remains logged in (within session expiry)

#### Scenario: Session expiry
- **WHEN** session expires (e.g., after 30 days of inactivity)
- **THEN** user is logged out
- **THEN** user is redirected to login on next visit

### Requirement: User sign out
The system SHALL allow users to sign out reliably.

#### Scenario: User signs out
- **WHEN** user clicks "Sign out"
- **THEN** session is invalidated
- **THEN** user is redirected to login page
- **THEN** protected routes are no longer accessible

#### Scenario: Sign out from all devices
- **WHEN** user signs out
- **THEN** only current session is invalidated (single device sign out for MVP)

### Requirement: Protected routes
The system SHALL protect authenticated routes from unauthenticated access.

#### Scenario: Unauthenticated access to protected route
- **WHEN** unauthenticated user attempts to access chat or settings
- **THEN** user is redirected to login page
- **THEN** original destination is preserved for post-login redirect

#### Scenario: Authenticated access to auth pages
- **WHEN** authenticated user navigates to login or register page
- **THEN** user is redirected to chat

### Requirement: Anonymous user access
The system SHALL allow anonymous users limited access to try the chat.

#### Scenario: Anonymous user tries chat
- **WHEN** unauthenticated user visits the application
- **THEN** user can access a limited chat experience
- **THEN** prompts encourage sign-up for full features

#### Scenario: Anonymous user limitations
- **WHEN** anonymous user uses chat
- **THEN** conversation history is not persisted across sessions
- **THEN** stricter rate limits apply
- **THEN** some features (settings, history) are unavailable
