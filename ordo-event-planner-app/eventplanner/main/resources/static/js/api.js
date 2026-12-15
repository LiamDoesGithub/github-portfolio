/*
============================================================================
API Communication JavaScript (api.js)
============================================================================
PURPOSE: Provides a wrapper around HTTP requests for cleaner API
communication. Handles all fetch requests to the Java backend. Adds
authentication headers and standardizes error handling.

INTERACTS WITH:
- All other JS files: auth.js, events.js, main.js
- Backend: All API endpoints at http://localhost:8080/api/*
- Storage: Retrieves JWT token from localStorage for auth headers
- Error Handling: Manages network errors and invalid responses
============================================================================
*/

const API_BASE_URL = 'http://localhost:8080/api';

// Get JWT token from localStorage
function getAuthToken() {
    return localStorage.getItem('authToken');
}

// Generic HTTP request function
async function makeRequest(endpoint, method = 'GET', body = null) {
    const url = `${API_BASE_URL}${endpoint}`;
    const headers = {
        'Content-Type': 'application/json'
    };

    // Add JWT token if it exists
    const token = getAuthToken();
    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }

    const options = {
        method,
        headers
    };

    if (body) {
        options.body = JSON.stringify(body);
    }

    try {
        console.log('[API] ' + method + ' ' + url);
        const response = await fetch(url, options);

        // Handle auth errors
        if (response.status === 401 || response.status === 403) {
            console.warn('[API] Auth error, clearing token and redirecting');
            localStorage.removeItem('authToken');
            window.location.href = '/html/login.html';
            return null;
        }

        let data;
        try {
            data = await response.json();
        } catch (parseError) {
            console.error('[API] Failed to parse response as JSON');
            console.error('[API] Status: ' + response.status);
            return { error: 'Invalid response from server' };
        }

        console.log('[API] Response (' + response.status + '):', data);

        if (!response.ok) {
            console.error('[API] Error:', data);
            return { error: data.error || data.message || 'Request failed' };
        }

        return data;
    } catch (error) {
        console.error('[API] Network Error:', error);
        return { error: 'Network error: ' + error.message };
    }
}

// Authentication endpoints
async function login(email, password) {
    return makeRequest('/auth/login', 'POST', { email, password });
}

async function register(name, email, password) {
    return makeRequest('/auth/register', 'POST', { name, email, password });
}

async function logout(token) {
    return makeRequest('/auth/logout', 'POST', { token });
}

// Event endpoints
async function getAllEvents() {
    return makeRequest('/events', 'GET');
}

async function getEventById(id) {
    return makeRequest(`/events/${id}`, 'GET');
}

async function createEvent(eventData) {
    return makeRequest('/events', 'POST', eventData);
}

async function updateEvent(id, eventData) {
    return makeRequest(`/events/${id}`, 'PUT', eventData);
}

async function deleteEvent(id) {
    return makeRequest(`/events/${id}`, 'DELETE');
}

async function rsvpEvent(eventId, accountId, rsvpStatus) {
    return makeRequest(`/events/${eventId}/rsvp`, 'POST', { accountId, rsvpStatus });
}

async function getEventAttendees(eventId) {
    return makeRequest(`/events/${eventId}/attendees`, 'GET');
}

// Account endpoints
async function getAccount(id) {
    return makeRequest(`/account/${id}`, 'GET');
}

async function updateAccount(id, accountData) {
    return makeRequest(`/account/${id}`, 'PUT', accountData);
}

async function getUserEvents(id) {
    return makeRequest(`/account/${id}/events`, 'GET');
}

async function getAttendingEvents(id) {
    return makeRequest(`/account/${id}/attending`, 'GET');
}
