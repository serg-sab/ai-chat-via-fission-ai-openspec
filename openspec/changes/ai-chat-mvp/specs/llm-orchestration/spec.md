## ADDED Requirements

### Requirement: LLM provider integration
The system SHALL integrate with at least one LLM provider and route requests reliably with retry and backoff.

#### Scenario: Successful LLM request
- **WHEN** user sends a message
- **THEN** request is sent to configured LLM provider
- **THEN** response is streamed back to user

#### Scenario: LLM provider temporary failure
- **WHEN** LLM provider returns a transient error (5xx, timeout)
- **THEN** system retries with exponential backoff
- **THEN** retry attempts are limited (e.g., 3 attempts)

#### Scenario: LLM provider persistent failure
- **WHEN** all retry attempts fail
- **THEN** user receives friendly error message
- **THEN** error is logged for monitoring

#### Scenario: LLM provider rate limit
- **WHEN** LLM provider returns rate limit error
- **THEN** system waits and retries after appropriate delay
- **THEN** user sees "processing" state, not error

### Requirement: Conversation context management
The system SHALL maintain conversation state and apply context window strategy for multi-turn coherence.

#### Scenario: Multi-turn conversation
- **WHEN** user continues a conversation
- **THEN** previous messages are included in context
- **THEN** assistant response is coherent with conversation history

#### Scenario: Context window exceeded
- **WHEN** conversation exceeds model's context window
- **THEN** system truncates older messages (keeping system prompt and recent turns)
- **THEN** conversation continues without error

#### Scenario: Long conversation coherence
- **WHEN** conversation reaches 20-50 turns
- **THEN** assistant maintains reasonable coherence with recent context
- **THEN** very old context may be truncated but recent turns are preserved

### Requirement: System prompt application
The system SHALL apply a system prompt and app policy to every conversation.

#### Scenario: System prompt included
- **WHEN** any conversation request is made
- **THEN** system prompt is prepended to the context
- **THEN** system prompt is not visible to users

#### Scenario: System prompt non-editable
- **WHEN** user attempts to modify system behavior
- **THEN** system prompt cannot be overridden by user messages
- **THEN** policy constraints remain enforced

#### Scenario: System prompt versioning
- **WHEN** system prompt is updated
- **THEN** new conversations use updated prompt
- **THEN** changes are versioned/logged for audit

### Requirement: Token counting and budgeting
The system SHALL track token usage and apply budgets to prevent excessive costs.

#### Scenario: Token usage tracking
- **WHEN** LLM request completes
- **THEN** input and output tokens are recorded
- **THEN** token counts are stored in message metadata

#### Scenario: Context truncation for budget
- **WHEN** conversation context would exceed token budget
- **THEN** older messages are truncated
- **THEN** system prompt and recent messages are preserved

#### Scenario: User token budget exceeded
- **WHEN** user exceeds their daily token budget
- **THEN** further requests are rejected
- **THEN** user is informed of limit and reset time

### Requirement: Model selection per conversation
The system SHALL allow model selection for conversations (within allowed models).

#### Scenario: Select model for new conversation
- **WHEN** user selects a model before starting conversation
- **THEN** that model is used for the conversation

#### Scenario: Model consistency within conversation
- **WHEN** conversation is in progress
- **THEN** same model is used for all turns in that conversation
- **THEN** model can be changed for new conversations

#### Scenario: Unavailable model fallback
- **WHEN** selected model becomes unavailable mid-conversation
- **THEN** system falls back to default model
- **THEN** user is notified of the change
