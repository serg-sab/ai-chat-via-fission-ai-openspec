## ADDED Requirements

### Requirement: Request volume metrics
The system SHALL display request volume metrics in the admin dashboard.

#### Scenario: View request volume
- **WHEN** admin views the dashboard
- **THEN** total requests per time period are displayed
- **THEN** data is updated near-real-time (within minutes)

#### Scenario: Request volume over time
- **WHEN** admin views request metrics
- **THEN** chart shows requests over time (hourly, daily)
- **THEN** admin can select different time ranges

### Requirement: Latency metrics
The system SHALL display latency metrics including time-to-first-token and end-to-end latency.

#### Scenario: View latency metrics
- **WHEN** admin views the dashboard
- **THEN** P50, P95, P99 latencies are displayed
- **THEN** time-to-first-token metrics are shown

#### Scenario: Latency trends
- **WHEN** admin views latency over time
- **THEN** chart shows latency trends
- **THEN** anomalies are visually identifiable

### Requirement: Error rate metrics
The system SHALL display error rates and error breakdowns.

#### Scenario: View error rate
- **WHEN** admin views the dashboard
- **THEN** overall error rate percentage is displayed
- **THEN** errors are broken down by type (LLM errors, rate limits, moderation blocks)

#### Scenario: Error spike detection
- **WHEN** error rate increases significantly
- **THEN** dashboard highlights the anomaly
- **THEN** admin can drill down to see error details

### Requirement: Token usage and cost metrics
The system SHALL display token usage and estimated cost by day.

#### Scenario: View token usage
- **WHEN** admin views the dashboard
- **THEN** total tokens (input + output) per day are displayed
- **THEN** estimated cost based on token pricing is shown

#### Scenario: Usage trends
- **WHEN** admin views usage over time
- **THEN** chart shows daily token consumption
- **THEN** cost projections are visible

### Requirement: Top users by usage
The system SHALL display top users by usage in a privacy-aware manner.

#### Scenario: View top users
- **WHEN** admin views top users
- **THEN** list shows users ranked by token usage or message count
- **THEN** user identifiers are shown (email or anonymized ID)

#### Scenario: Privacy-aware display
- **WHEN** displaying user information
- **THEN** sensitive details are appropriately masked
- **THEN** access is logged for audit

### Requirement: Request and error logging
The system SHALL log requests with correlation IDs for tracing.

#### Scenario: Request tracing
- **WHEN** admin investigates an issue
- **THEN** can search logs by correlation ID
- **THEN** can trace UI request → backend → LLM provider

#### Scenario: Sensitive content redaction
- **WHEN** logs are displayed
- **THEN** message content is redacted by default
- **THEN** full content access requires elevated permissions

### Requirement: Incident controls
The system SHALL provide kill switches and feature flags for incident response.

#### Scenario: Model kill switch
- **WHEN** admin activates kill switch for a model
- **THEN** requests to that model are blocked
- **THEN** fallback model is used or friendly error shown

#### Scenario: Feature flag toggle
- **WHEN** admin disables a feature (e.g., streaming)
- **THEN** feature is disabled for all users
- **THEN** graceful fallback behavior activates

#### Scenario: Kill switch deactivation
- **WHEN** admin deactivates kill switch
- **THEN** normal operation resumes
- **THEN** change is logged

### Requirement: Admin authentication
The system SHALL restrict admin dashboard access to authorized users.

#### Scenario: Admin access granted
- **WHEN** user with admin role accesses dashboard
- **THEN** dashboard is displayed

#### Scenario: Non-admin access denied
- **WHEN** regular user attempts to access admin dashboard
- **THEN** access is denied
- **THEN** user is redirected or shown 403 error

#### Scenario: Admin actions logged
- **WHEN** admin performs any action (kill switch, viewing sensitive data)
- **THEN** action is logged with admin ID and timestamp
