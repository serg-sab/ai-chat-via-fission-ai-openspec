## ADDED Requirements

### Requirement: Per-user rate limiting
The system SHALL enforce per-user rate limits to prevent abuse.

#### Scenario: User within rate limit
- **WHEN** authenticated user sends messages within allowed rate
- **THEN** messages are processed normally

#### Scenario: User exceeds rate limit
- **WHEN** authenticated user exceeds message rate limit (e.g., 20 messages/minute)
- **THEN** request is rejected with 429 status
- **THEN** user is informed of limit and retry time
- **THEN** previous messages are not affected

#### Scenario: Rate limit reset
- **WHEN** rate limit window expires
- **THEN** user can send messages again
- **THEN** no manual intervention required

### Requirement: Per-IP rate limiting
The system SHALL enforce per-IP rate limits to prevent abuse from single sources.

#### Scenario: IP within rate limit
- **WHEN** requests from an IP are within allowed rate
- **THEN** requests are processed normally

#### Scenario: IP exceeds rate limit
- **WHEN** IP exceeds request rate limit
- **THEN** requests from that IP are rejected
- **THEN** legitimate users on shared IPs see appropriate error

### Requirement: Stricter limits for anonymous users
The system SHALL apply stricter rate limits to anonymous (unauthenticated) users.

#### Scenario: Anonymous user rate limits
- **WHEN** anonymous user uses the chat
- **THEN** lower message limit applies (e.g., 5 messages/hour)
- **THEN** user is prompted to sign up for higher limits

#### Scenario: Anonymous user exceeds limit
- **WHEN** anonymous user exceeds their rate limit
- **THEN** request is rejected
- **THEN** sign-up prompt is displayed

### Requirement: Daily usage quotas
The system SHALL enforce daily usage quotas per user.

#### Scenario: User within daily quota
- **WHEN** user's daily usage is within quota
- **THEN** requests are processed normally

#### Scenario: User exceeds daily quota
- **WHEN** user exceeds daily message or token quota
- **THEN** further requests are rejected
- **THEN** user is informed of quota reset time (midnight UTC or similar)

#### Scenario: Quota reset
- **WHEN** new day begins
- **THEN** user quotas are reset
- **THEN** user can resume usage

### Requirement: Graceful degradation under load
The system SHALL maintain service quality for normal users during abuse attempts.

#### Scenario: Abuse does not affect normal users
- **WHEN** rate limiting blocks abusive traffic
- **THEN** normal users experience no degradation
- **THEN** system remains responsive

#### Scenario: Rate limit feedback
- **WHEN** user is rate limited
- **THEN** clear error message explains the limit
- **THEN** retry-after time is provided
