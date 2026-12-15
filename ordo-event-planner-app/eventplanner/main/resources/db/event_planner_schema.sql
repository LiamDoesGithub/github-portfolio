-- ============================================================================
-- Event Planner Database Schema
-- ============================================================================
-- PURPOSE: Defines the complete MySQL database structure for the Event 
-- Planner application. Three main tables: Account (users), Event (events),
-- and Event_Attendee (attendance tracking).
--
-- INTERACTS WITH: Backend Java services read/write to these tables
-- ============================================================================

-- Create Account table
CREATE TABLE Account (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    created_at DATE NOT NULL,
    INDEX idx_email (email)
);

-- Create Event table
CREATE TABLE Event (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    description VARCHAR(1500) NOT NULL,
    address VARCHAR(255) NOT NULL,
    date DATE NOT NULL,
    rsvp_deadline DATE NOT NULL,
    created_at DATE NOT NULL,
    organizer_id INT NOT NULL,
    FOREIGN KEY (organizer_id) REFERENCES Account(id) ON DELETE CASCADE,
    INDEX idx_organizer (organizer_id),
    INDEX idx_date (date)
);

-- Create Event_Attendee junction table
CREATE TABLE Event_Attendee (
    event_id INT NOT NULL,
    account_id INT NOT NULL,
    rsvp_status INT NOT NULL,
    registered_at DATE NOT NULL,
    PRIMARY KEY (event_id, account_id),
    FOREIGN KEY (event_id) REFERENCES Event(id) ON DELETE CASCADE,
    FOREIGN KEY (account_id) REFERENCES Account(id) ON DELETE CASCADE,
    INDEX idx_account (account_id),
    INDEX idx_rsvp_status (rsvp_status)
);
