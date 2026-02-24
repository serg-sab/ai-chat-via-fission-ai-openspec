## ADDED Requirements

### Requirement: Input moderation
The system SHALL moderate user input to block disallowed content before sending to LLM.

#### Scenario: Safe input allowed
- **WHEN** user sends a message that passes moderation
- **THEN** message is sent to LLM normally

#### Scenario: Harmful input blocked
- **WHEN** user sends a message containing disallowed content (hate, violence, etc.)
- **THEN** message is blocked
- **THEN** user receives explanation that content violates policy
- **THEN** message is not sent to LLM

#### Scenario: Borderline content flagged
- **WHEN** user sends content that is borderline/ambiguous
- **THEN** content may be allowed with logging
- **THEN** flagged for potential review

### Requirement: Output moderation
The system SHALL moderate LLM output to prevent displaying harmful content.

#### Scenario: Safe output displayed
- **WHEN** LLM response passes moderation
- **THEN** response is displayed to user normally

#### Scenario: Harmful output blocked
- **WHEN** LLM response contains disallowed content
- **THEN** response is blocked or filtered
- **THEN** user sees safe alternative message
- **THEN** incident is logged

#### Scenario: Partial output filtering
- **WHEN** LLM response contains some problematic content
- **THEN** problematic portions may be redacted
- **THEN** safe portions are displayed

### Requirement: Consistent policy enforcement
The system SHALL refuse disallowed content categories consistently.

#### Scenario: Policy categories enforced
- **WHEN** content falls into disallowed categories (defined by policy)
- **THEN** content is consistently blocked
- **THEN** same category violations receive same treatment

#### Scenario: Policy updates
- **WHEN** moderation policy is updated
- **THEN** new policy applies to subsequent requests
- **THEN** policy version is logged

### Requirement: User reporting
The system SHALL allow users to report problematic assistant responses.

#### Scenario: User reports response
- **WHEN** user clicks "Report" on an assistant message
- **THEN** report dialog appears
- **WHEN** user submits report with optional feedback
- **THEN** report is recorded with conversation context and metadata

#### Scenario: Report confirmation
- **WHEN** user submits a report
- **THEN** confirmation is shown
- **THEN** user can continue using the chat

#### Scenario: Report metadata capture
- **WHEN** report is submitted
- **THEN** system captures: message ID, conversation ID, user ID, timestamp, user feedback
- **THEN** report appears in admin console

### Requirement: Safe completion alternatives
The system SHALL provide safe alternative responses when content is blocked.

#### Scenario: Alternative response provided
- **WHEN** LLM output is blocked
- **THEN** user sees a polite refusal message
- **THEN** message explains content cannot be provided
- **THEN** user can continue conversation with different topic

#### Scenario: Input rejection message
- **WHEN** user input is blocked
- **THEN** user sees explanation of policy violation
- **THEN** user can rephrase their request
