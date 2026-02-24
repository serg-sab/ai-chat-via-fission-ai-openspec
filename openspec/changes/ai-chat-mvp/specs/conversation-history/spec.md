## ADDED Requirements

### Requirement: Persist conversations for logged-in users
The system SHALL persist all conversations for logged-in users across sessions.

#### Scenario: Conversation persistence after reload
- **WHEN** logged-in user reloads the page
- **THEN** all prior conversations are available in the sidebar
- **THEN** current conversation state is restored

#### Scenario: Anonymous user conversation handling
- **WHEN** anonymous user creates a conversation
- **THEN** conversation is stored in session/local storage
- **THEN** conversation is lost when session ends

### Requirement: Display conversation list in sidebar
The system SHALL display a list of conversations in the sidebar with title and last updated time.

#### Scenario: Sidebar conversation list
- **WHEN** user views the sidebar
- **THEN** conversations are listed in reverse chronological order (most recent first)
- **THEN** each item shows title and relative timestamp (e.g., "2 hours ago")

#### Scenario: Active conversation highlight
- **WHEN** user is viewing a conversation
- **THEN** that conversation is visually highlighted in the sidebar

### Requirement: Auto-title conversations
The system SHALL automatically generate a title for new conversations after the first assistant response.

#### Scenario: Auto-title generation
- **WHEN** first assistant response completes in a new conversation
- **THEN** system generates a concise title based on the conversation content
- **THEN** title appears in the sidebar

#### Scenario: Untitled conversation display
- **WHEN** conversation has no messages yet
- **THEN** conversation shows as "New chat" or similar placeholder

### Requirement: Rename conversations
The system SHALL allow users to rename conversations.

#### Scenario: User renames conversation
- **WHEN** user clicks rename option on a conversation
- **THEN** title becomes editable
- **WHEN** user submits new title
- **THEN** title is updated in sidebar and header

#### Scenario: Empty title rejected
- **WHEN** user submits empty title
- **THEN** previous title is restored
- **THEN** error feedback is shown

### Requirement: Delete conversations
The system SHALL allow users to delete conversations with soft delete.

#### Scenario: User deletes conversation
- **WHEN** user clicks delete on a conversation
- **THEN** confirmation dialog appears
- **WHEN** user confirms deletion
- **THEN** conversation is removed from sidebar
- **THEN** conversation is soft-deleted in database (retained per retention policy)

#### Scenario: Delete current conversation
- **WHEN** user deletes the currently active conversation
- **THEN** user is redirected to new chat view

### Requirement: Search conversations
The system SHALL allow users to search conversation titles and message content.

#### Scenario: Search by title
- **WHEN** user enters search query in sidebar search
- **THEN** conversations with matching titles are displayed
- **THEN** results appear within 1 second

#### Scenario: Search by message content
- **WHEN** user searches for text that appears in message content
- **THEN** conversations containing that text are returned
- **THEN** matching context is highlighted or indicated

#### Scenario: No results found
- **WHEN** search query matches no conversations
- **THEN** empty state message is displayed

#### Scenario: Clear search
- **WHEN** user clears search input
- **THEN** full conversation list is restored

### Requirement: Navigate between conversations
The system SHALL allow users to switch between conversations from the sidebar.

#### Scenario: Open conversation from sidebar
- **WHEN** user clicks on a conversation in the sidebar
- **THEN** that conversation loads in the main panel
- **THEN** all messages are displayed
- **THEN** URL updates to reflect the conversation

#### Scenario: Deep link to conversation
- **WHEN** user navigates directly to a conversation URL
- **THEN** that conversation loads if user has access
- **THEN** 404 or redirect if conversation doesn't exist or user lacks access
