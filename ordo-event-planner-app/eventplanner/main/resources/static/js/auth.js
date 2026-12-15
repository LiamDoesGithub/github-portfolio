/*
============================================================================
Authentication JavaScript (auth.js)
============================================================================
PURPOSE: Handles all user authentication operations including login,
registration, logout, and session management. Manages JWT tokens and
user state. Coordinates with authentication backend API.

INTERACTS WITH:
- HTML: login.html, signup.html (form handles)
- API: api.js (HTTP request wrapper)
- Backend: /api/auth/login, /api/auth/register, /api/auth/logout endpoints
- Storage: localStorage (stores JWT token and user info)
- Pages: Manages redirects after auth operations
============================================================================
*/

// Login function
async function handleLogin(event) {
    event.preventDefault();

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    console.log('[AUTH] Login attempt with email:', email);

    try {
        const response = await login(email, password);
        
        console.log('[AUTH] Login response:', response);

        if (response.error) {
            console.error('[AUTH] Login error:', response.error);
            showError(response.error);
            return;
        }

        if (!response.token) {
            console.error('[AUTH] No token in response!');
            showError('Login failed: No token received');
            return;
        }

        // Store token and user info
        localStorage.setItem('authToken', response.token);
        localStorage.setItem('userEmail', email);
        
        console.log('[AUTH] Token stored, redirecting to dashboard');

        // Clear any error messages
        clearError();

        // Show success message and redirect
        showSuccess('Login successful! Redirecting...');
        setTimeout(() => {
            window.location.href = '/html/dashboard.html';
        }, 1000);

    } catch (error) {
        console.error('[AUTH] Login exception:', error);
        showError('Login failed: ' + error.message);
    }
}

// Register function
async function handleRegister(event) {
    event.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    // Validate passwords match
    if (password !== confirmPassword) {
        showError('Passwords do not match');
        return;
    }

    try {
        const response = await register(name, email, password);

        if (response.error) {
            showError(response.error);
            return;
        }

        clearError();
        showSuccess('Registration successful! Redirecting to login...');
        setTimeout(() => {
            window.location.href = '/html/login.html';
        }, 2000);

    } catch (error) {
        showError('Registration failed: ' + error.message);
    }
}

// Logout function
async function handleLogout() {
    const token = localStorage.getItem('authToken');
    
    try {
        await logout(token);
    } catch (error) {
        console.error('Logout error:', error);
    }

    // Clear local storage
    localStorage.removeItem('authToken');
    localStorage.removeItem('userEmail');

    // Redirect to home
    window.location.href = '/index.html';
}

// Check if user is authenticated
function isAuthenticated() {
    return localStorage.getItem('authToken') !== null;
}

// Get current user email
function getCurrentUserEmail() {
    return localStorage.getItem('userEmail');
}

// Validate token (basic check)
function isTokenValid() {
    const token = getAuthToken();
    return token !== null && token.length > 0;
}

// Redirect to login if not authenticated
function requireLogin() {
    if (!isAuthenticated()) {
        window.location.href = '/html/login.html';
    }
}

// Show error message
function showError(message) {
    let errorDiv = document.getElementById('errorMessage');
    if (!errorDiv) {
        errorDiv = document.createElement('div');
        errorDiv.id = 'errorMessage';
        errorDiv.style.cssText = 'color: red; padding: 10px; margin: 10px 0; border: 1px solid red; border-radius: 4px; background-color: #ffe0e0;';
        const form = document.querySelector('form');
        if (form) {
            form.insertBefore(errorDiv, form.firstChild);
        }
    }
    errorDiv.textContent = message;
    errorDiv.style.display = 'block';
}

// Clear error message
function clearError() {
    const errorDiv = document.getElementById('errorMessage');
    if (errorDiv) {
        errorDiv.style.display = 'none';
    }
}

// Show success message
function showSuccess(message) {
    let successDiv = document.getElementById('successMessage');
    if (!successDiv) {
        successDiv = document.createElement('div');
        successDiv.id = 'successMessage';
        successDiv.style.cssText = 'color: green; padding: 10px; margin: 10px 0; border: 1px solid green; border-radius: 4px; background-color: #e0ffe0;';
        const form = document.querySelector('form');
        if (form) {
            form.insertBefore(successDiv, form.firstChild);
        }
    }
    successDiv.textContent = message;
    successDiv.style.display = 'block';
}

// Update navbar on page load
function updateNavbar() {
    if (isAuthenticated()) {
        const email = getCurrentUserEmail();
        const loginLink = document.querySelector('a[href="/html/login.html"]');
        if (loginLink) {
            loginLink.textContent = `Logout (${email})`;
            loginLink.href = '#';
            loginLink.onclick = (e) => {
                e.preventDefault();
                handleLogout();
            };
        }
    }
}
