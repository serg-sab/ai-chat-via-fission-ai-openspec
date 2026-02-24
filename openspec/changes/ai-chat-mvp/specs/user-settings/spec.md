## ADDED Requirements

### Requirement: Theme preference
The system SHALL allow users to select their preferred theme (light, dark, or system).

#### Scenario: Set theme to dark
- **WHEN** user selects "Dark" theme in settings
- **THEN** application switches to dark color scheme
- **THEN** preference is saved

#### Scenario: Set theme to light
- **WHEN** user selects "Light" theme in settings
- **THEN** application switches to light color scheme
- **THEN** preference is saved

#### Scenario: Set theme to system
- **WHEN** user selects "System" theme in settings
- **THEN** application follows OS color scheme preference
- **THEN** theme updates automatically when OS preference changes

### Requirement: Default model selection
The system SHALL allow users to select their default model (if multiple models are available).

#### Scenario: Set default model
- **WHEN** user selects a model from available options
- **THEN** new conversations use that model by default
- **THEN** preference is saved

#### Scenario: Model not available
- **WHEN** user's default model becomes unavailable
- **THEN** system falls back to a default available model
- **THEN** user is notified of the fallback

### Requirement: Settings persistence across devices
The system SHALL persist user settings across devices for logged-in users.

#### Scenario: Settings sync across devices
- **WHEN** user changes settings on one device
- **THEN** settings are saved to their account
- **WHEN** user logs in on another device
- **THEN** same settings are applied

#### Scenario: Settings load on login
- **WHEN** user logs in
- **THEN** their saved settings are applied immediately

### Requirement: Privacy opt-out control
The system SHALL provide an opt-out for model improvement data usage (if applicable).

#### Scenario: Opt out of model training
- **WHEN** user disables "Improve the model" setting
- **THEN** their conversations are not used for model training
- **THEN** preference is saved and respected

#### Scenario: Opt in to model training
- **WHEN** user enables "Improve the model" setting
- **THEN** their conversations may be used for model improvement
- **THEN** preference is saved

### Requirement: Delete account
The system SHALL allow users to delete their account and associated data.

#### Scenario: User requests account deletion
- **WHEN** user clicks "Delete account" in settings
- **THEN** confirmation dialog appears with warning about data loss

#### Scenario: User confirms account deletion
- **WHEN** user confirms account deletion
- **THEN** user is logged out
- **THEN** account is marked for deletion
- **THEN** all user data is deleted within retention policy timeframe

#### Scenario: User cancels account deletion
- **WHEN** user cancels deletion confirmation
- **THEN** no changes are made
- **THEN** user remains on settings page
