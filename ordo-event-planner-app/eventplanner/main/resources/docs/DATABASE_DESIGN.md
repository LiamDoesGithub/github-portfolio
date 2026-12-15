# Database Design Documentation

## Purpose
This document provides detailed information about the Event Planner database schema, including table relationships, data types, and design decisions.

## Table Definitions

### Account Table
Stores user account information for both organizers and attendees.

| Column | Type | Constraints | Purpose |
|--------|------|-------------|---------|
| id | INT | PRIMARY KEY, AUTO_INCREMENT | Unique user identifier |
| name | VARCHAR(100) | NOT NULL | User's full name |
| email | VARCHAR(255) | NOT NULL, UNIQUE | User's email (login credential) |
| password_hash | VARCHAR(255) | NOT NULL | Hashed password for security |

| created_at | DATE | NOT NULL | Account creation date |

### Event Table
Stores event information created by organizers.

| Column | Type | Constraints | Purpose |
|--------|------|-------------|---------|
| id | INT | PRIMARY KEY, AUTO_INCREMENT | Unique event identifier |
| name | VARCHAR(150) | NOT NULL | Event title |
| description | VARCHAR(1500) | NOT NULL | Event details |
| address | VARCHAR(255) | NOT NULL | Event location |
| date | DATE | NOT NULL | Event date |
| rsvp_deadline | DATE | NOT NULL | Last date to RSVP |
| created_at | DATE | NOT NULL | Event creation date |
| organizer_id | INT | NOT NULL, FK | Reference to Account organizing the event |

### Event_Attendee Table
Junction table tracking event attendance and RSVP status.

| Column | Type | Constraints | Purpose |
|--------|------|-------------|---------|
| event_id | INT | FK, PRIMARY KEY (part 1) | Reference to an event |
| account_id | INT | FK, PRIMARY KEY (part 2) | Reference to an attendee |
| rsvp_status | INT | NOT NULL | Status code (0=pending, 1=accepted, 2=declined) |
| registered_at | DATE | NOT NULL | Date attendee registered |

## Relationships

```
Account (1) ──────────── (Many) Event
  ↓ organizer_id

Account (Many) ────────── (Many) Event
        ↓ id         ↓ id
        Event_Attendee
```

## Key Design Decisions

1. **AUTO_INCREMENT Primary Keys**: Using surrogate keys for better performance and flexibility
2. **Email Uniqueness**: Prevents duplicate accounts and enables email-based login
3. **CASCADE DELETE**: Deleting an account or event removes related records automatically
4. **Indexes on Foreign Keys**: Optimizes queries filtering by organizer or attendee
5. **Date Type**: Used for date fields to allow date-specific queries
6. **RSVP Status as INT**: Allows for flexibility (0=pending, 1=accepted, 2=declined)

## Interaction with Backend
- Backend Java services in `backend/src/models/` create objects mapped to these tables
- Database service classes handle all read/write operations
- API endpoints expose data through `backend/src/controllers/`
