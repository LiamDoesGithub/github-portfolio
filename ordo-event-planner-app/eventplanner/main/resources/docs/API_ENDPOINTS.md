# API Endpoints Documentation

## Purpose
This document outlines the backend API endpoints that the frontend will communicate with. All endpoints are handled by Java controllers in `backend/src/controllers/`.

## Authentication Endpoints

| Method | Endpoint | Purpose | Params |
|--------|----------|---------|--------|
| POST | /api/auth/register | Register new user | name, email, password |
| POST | /api/auth/login | Login user | email, password |
| POST | /api/auth/logout | Logout user | session_id |

## Account Endpoints

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | /api/account/{id} | Get account details |
| PUT | /api/account/{id} | Update account information |
| GET | /api/account/{id}/events | Get user's events |

## Event Endpoints (Organizers)

| Method | Endpoint | Purpose | Params |
|--------|----------|---------|--------|
| POST | /api/events | Create new event | name, description, address, date, rsvp_deadline |
| PUT | /api/events/{id} | Update event details | name, description, address, date, rsvp_deadline |
| DELETE | /api/events/{id} | Delete event | event_id |
| GET | /api/events/{id}/attendees | Get event attendees | event_id |

## Event Endpoints (Attendees)

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | /api/events | List all events |
| GET | /api/events/{id} | Get event details |
| POST | /api/events/{id}/rsvp | RSVP to event |
| GET | /api/account/{id}/attending | Get attended events |

## Error Handling
All endpoints return:
- **200**: Success
- **400**: Bad request
- **401**: Unauthorized
- **404**: Not found
- **500**: Server error

## Frontend Integration
Frontend JavaScript files (`frontend/js/api.js`) handle all HTTP requests to these endpoints.
