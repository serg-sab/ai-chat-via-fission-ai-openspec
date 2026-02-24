## ADDED Requirements

### Requirement: Create new conversation
The system SHALL allow users to create a new conversation that clears the current thread and generates a new conversation ID.

#### Scenario: User starts new chat
- **WHEN** user clicks "New chat" button
- **THEN** system creates a new conversation with unique ID
- **THEN** chat thread is cleared
- **THEN** composer is focused and ready for input

### Requirement: Send message and receive response
The system SHALL allow users to send messages and receive assistant responses in real-time.

#### Scenario: User sends a message
- **WHEN** user types a message and presses Enter (or clicks Send)
- **THEN** message appears instantly in the chat thread
- **THEN** assistant response begins streaming within 2 seconds

#### Scenario: Empty message rejected
- **WHEN** user attempts to send an empty or whitespace-only message
- **THEN** system does not send the message
- **THEN** send button remains disabled

### Requirement: Stream responses token-by-token
The system SHALL stream assistant responses token-by-token (or chunk-by-chunk) so users see partial responses as they are generated.

#### Scenario: Streaming response display
- **WHEN** assistant begins responding
- **THEN** partial response is visible within 500ms-1500ms of request start
- **THEN** tokens appear progressively as they are received
- **THEN** typing indicator shows during generation

#### Scenario: Stream completion
- **WHEN** assistant finishes responding
- **THEN** streaming indicator disappears
- **THEN** message actions (copy, regenerate) become available

### Requirement: Stop generation mid-stream
The system SHALL allow users to stop response generation while streaming is in progress.

#### Scenario: User stops generation
- **WHEN** user clicks "Stop" button during streaming
- **THEN** streaming halts within 1 second
- **THEN** partial response is preserved in the thread
- **THEN** message is marked as stopped/incomplete

### Requirement: Regenerate last assistant response
The system SHALL allow users to regenerate the last assistant response.

#### Scenario: User regenerates response
- **WHEN** user clicks "Regenerate" on the last assistant message
- **THEN** system sends the conversation context to the LLM again
- **THEN** new response streams in place of (or alongside) the previous response

#### Scenario: Regenerate during streaming
- **WHEN** user clicks "Regenerate" while a response is streaming
- **THEN** current stream is stopped
- **THEN** new generation begins

### Requirement: Edit and resend user message
The system SHALL allow users to edit a previous user message and re-run the conversation from that point.

#### Scenario: User edits previous message
- **WHEN** user clicks "Edit" on a previous user message
- **THEN** message becomes editable
- **WHEN** user submits the edited message
- **THEN** system creates a new branch from that point
- **THEN** new assistant response is generated
- **THEN** original conversation branch remains accessible

### Requirement: Render Markdown formatting
The system SHALL render Markdown in assistant responses including headings, lists, tables, and links.

#### Scenario: Markdown content display
- **WHEN** assistant response contains Markdown syntax
- **THEN** headings are rendered with appropriate styling
- **THEN** lists (ordered and unordered) are properly formatted
- **THEN** tables are rendered as HTML tables
- **THEN** links are clickable and open in new tab

#### Scenario: XSS prevention
- **WHEN** response contains script tags or event handlers
- **THEN** content is sanitized and scripts do not execute

### Requirement: Render code blocks with syntax highlighting
The system SHALL render code blocks with syntax highlighting and a copy button.

#### Scenario: Code block display
- **WHEN** assistant response contains fenced code block with language
- **THEN** code is displayed with syntax highlighting for that language
- **THEN** copy button is visible on the code block

#### Scenario: Copy code to clipboard
- **WHEN** user clicks copy button on code block
- **THEN** code content is copied to clipboard
- **THEN** visual feedback confirms the copy action

### Requirement: Auto-scroll during generation
The system SHALL auto-scroll to show new content during streaming, with ability to pause auto-scroll.

#### Scenario: Auto-scroll while generating
- **WHEN** assistant response is streaming
- **THEN** chat view auto-scrolls to show latest content

#### Scenario: User scrolls up during generation
- **WHEN** user scrolls up while response is streaming
- **THEN** auto-scroll pauses
- **THEN** "Jump to latest" button appears

#### Scenario: Resume auto-scroll
- **WHEN** user clicks "Jump to latest" or scrolls to bottom
- **THEN** auto-scroll resumes

### Requirement: Keyboard shortcuts for composer
The system SHALL support Enter to send and Shift+Enter for newline in the message composer.

#### Scenario: Send with Enter
- **WHEN** user presses Enter in composer (without Shift)
- **THEN** message is sent

#### Scenario: Newline with Shift+Enter
- **WHEN** user presses Shift+Enter in composer
- **THEN** newline is inserted
- **THEN** message is not sent

### Requirement: Copy message content
The system SHALL allow users to copy entire message content to clipboard.

#### Scenario: Copy assistant message
- **WHEN** user clicks copy button on a message
- **THEN** full message content (as plain text or Markdown) is copied to clipboard
- **THEN** visual feedback confirms the copy action
