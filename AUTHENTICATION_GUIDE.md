
```
1. Token-Based Auth
   - JWT tokens with 7-day expiration
   - Tokens validated on every protected route
   - Expired tokens automatically rejected

2. Password Protection
   - Bcryptjs hashing (10 salt rounds)
   - Secure comparison function
   - No brute-force protection (optional future enhancement)

3. Protected Endpoints
   - All admin routes require admin role
   - All private routes require valid JWT
   - Role validation middleware on all protected routes

4. Input Validation
   - Email format validation
   - Username minimum length (3 chars)
   - Password minimum length (6 chars)
   - Duplicate email/username checking
```

### Session Management Features
- **Automatic Logout**: Invalid tokens are rejected
- **Last Login Tracking**: Records when user last accessed
- **Active Status**: Check if account is active/disabled
- **Account Creation Timestamp**: When user registered

---

## 📋 API Endpoints

### Public Endpoints

#### Sign Up
```
POST /api/auth/signup
Content-Type: application/json

Request:
{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "password123"
}

Response (201):
{
  "success": true,
  "message": "Account created successfully",
  "token": "eyJhbGc...",
  "user": {
    "id": 1,
    "username": "john_doe",
    "email": "john@example.com",
    "role": "user",
    "isActive": true
  }
}
```

#### Login
```
POST /api/auth/login
Content-Type: application/json

Request:
{
  "email": "john@example.com",
  "password": "password123"
}

Response (200):
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGc...",
  "user": {
    "id": 1,
    "username": "john_doe",
    "email": "john@example.com",
    "role": "user",
    "isActive": true,
    "lastLogin": "2026-02-11T10:30:00.000Z"
  }
}
```

### Protected Endpoints (Authentication Required)

#### Get Current User Profile
```
GET /api/auth/me
Authorization: Bearer {token}

Response (200):
{
  "success": true,
  "data": {
    "id": 1,
    "username": "john_doe",
    "email": "john@example.com",
    "role": "user",
    "isActive": true,
    "createdAt": "2026-02-11T09:00:00.000Z",
    "lastLogin": "2026-02-11T10:30:00.000Z"
  }
}
```

#### Logout
```
POST /api/auth/logout
Authorization: Bearer {token}

Response (200):
{
  "success": true,
  "message": "Logged out successfully"
}
```

#### Access Protected Content
```
GET /api/auth/protected-content
Authorization: Bearer {token}

Response (200):
{
  "success": true,
  "message": "This is protected content only accessible after login",
  "content": {
    "title": "Sensitive Information",
    "description": "Only authenticated users can access this",
    "timestamp": "2026-02-11T10:35:00.000Z"
  }
}
```

### Admin-Only Endpoints

#### Get All Users (Admin)
```
GET /api/auth/admin/users
Authorization: Bearer {admin_token}

Response (200):
{
  "success": true,
  "count": 5,
  "data": [
    {
      "id": 1,
      "username": "john_doe",
      "email": "john@example.com",
      "role": "admin",
      "isActive": true,
      "createdAt": "2026-02-11T09:00:00.000Z",
      "lastLogin": "2026-02-11T10:30:00.000Z"
    },
    ...
  ]
}
```

#### Update User Role (Admin)
```
PUT /api/auth/admin/users/{userId}/role
Authorization: Bearer {admin_token}
Content-Type: application/json

Request:
{
  "role": "moderator"
}

Response (200):
{
  "success": true,
  "message": "User role updated to moderator"
}
```

#### Admin Dashboard Stats
```
GET /api/auth/admin/dashboard
Authorization: Bearer {admin_token}

Response (200):
{
  "success": true,
  "message": "Admin dashboard data retrieved",
  "stats": {
    "totalUsers": 10,
    "activeUsers": 9,
    "adminCount": 2,
    "moderatorCount": 3,
    "userCount": 5
  }
}
```

---

## 🚀 How to Use

### 1. **Sign Up (Registration)**
- Click "Create one now" on the login page
- Enter username (min 3 characters)
- Enter email
- Enter password (min 6 characters)
- Agree to Terms of Service
- Click "Create Account"
- You'll be automatically logged in and taken to dashboard

### 2. **Login**
- Enter your email address
- Enter your password
- Optional: Check "Remember me for 30 days"
- Click "Sign In"
- Access your dashboard with all user information

### 3. **View Profile**
Dashboard shows:
- User ID
- Username
- Email Address
- Account Role
- Account Status
- Member Since date
- Last Login timestamp

### 4. **Admin Features** (Only visible if you're an admin)
Two admin buttons available:
- **View User Statistics** - See total users, active users, role breakdown
- **View All Users** - See list of all users with their details
- Can modify user roles via API

### 5. **Logout**
- Click "Sign Out"
- You're logged out securely
- Token is removed from browser
- You'll return to the login page

---

## 📁 Project Structure

```
aparna.auth/
├── server.js                           # Main Express server
├── .env                                # Configuration (PORT, JWT_SECRET, etc)
├── package.json                        # Dependencies
├── AUTHENTICATION_GUIDE.md            # This file
│
├── public/
│   └── index.html                      # Frontend (HTML/CSS/JS)
│
└── auth-system/
    ├── models/
    │   └── User.js                     # User model with password hashing
    │
    ├── middleware/
    │   └── auth.js                     # JWT authentication & role authorization
    │
    └── routes/
        └── auth.js                     # All authentication endpoints
```

---

## 🔒 Security Best Practices Used

1. **Password Hashing**
   - Using bcryptjs with 10 salt rounds
   - Passwords never logged or exposed
   - Constant-time comparison to prevent timing attacks

2. **Token Security**
   - JWT signed with secret key
   - Tokens include expiration time (7 days)
   - Tokens validated on every protected request
   - Invalid/expired tokens automatically rejected

3. **Input Validation**
   - Email format validation
   - Username length validation
   - Password length validation
   - Duplicate prevention

4. **Error Handling**
   - Generic error messages (no user enumeration)
   - Proper HTTP status codes
   - Validation errors clearly stated

5. **Access Control**
   - Role-based authorization middleware
   - Admin routes protected with role check
   - Protected routes require valid JWT

---

## 🛠️ Configuration

### Environment Variables (.env)
```
PORT=5000                              # Server port
MONGODB_URI=mongodb://localhost:27017  # Not used (in-memory DB)
JWT_SECRET=your_super_secret_jwt_key  # SECRET KEY FOR PRODUCTION
JWT_EXPIRE=7d                         # Token expiration time
```

**⚠️ Important**: Change `JWT_SECRET` in `.env` for production!

---

## 💾 Database

Currently using **in-memory storage** for quick testing. 
Data resets when server restarts.

For production, connect to:
- **MongoDB** (already installed in dependencies)
- **PostgreSQL**
- **MySQL**
- **SQLite**

---

## 🧪 Testing

### Test Signup via API
```bash
$body = @{
  username = "testuser"
  email = "test@test.com"
  password = "password123"
} | ConvertTo-Json

Invoke-WebRequest -Uri "http://localhost:5000/api/auth/signup" `
  -Method POST `
  -Headers @{"Content-Type"="application/json"} `
  -Body $body -UseBasicParsing
```

### Test Login via API
```bash
$body = @{
  email = "test@test.com"
  password = "password123"
} | ConvertTo-Json

Invoke-WebRequest -Uri "http://localhost:5000/api/auth/login" `
  -Method POST `
  -Headers @{"Content-Type"="application/json"} `
  -Body $body -UseBasicParsing
```

### Test Protected Route
```bash
$token = "eyJhbGc..." # Token from login response

Invoke-WebRequest -Uri "http://localhost:5000/api/auth/me" `
  -Headers @{"Authorization"="Bearer $token"} `
  -UseBasicParsing
```

---

## 🚀 Starting the Server

```bash
# Install dependencies
npm install

# Start server
node server.js

# Server runs on http://localhost:5000
```

---

## 📋 Checklist of Implemented Features

- ✅ User Registration with validation
- ✅ Secure Login with JWT
- ✅ Password Hashing (bcryptjs)
- ✅ Session Management (JWT tokens)
- ✅ Role-Based Access Control (User, Admin, Moderator)
- ✅ Protected Routes (Authentication required)
- ✅ Admin Panel (View users, statistics)
- ✅ User Profile Dashboard
- ✅ Last Login Tracking
- ✅ Account Status Management
- ✅ Professional UI with standard colors
- ✅ Responsive Design (Mobile, Tablet, Desktop)
- ✅ Error Handling & Validation
- ✅ Token Expiration Management
- ✅ Secure Logout

---

## 🔄 Future Enhancements

- Password reset via email
- Two-factor authentication (2FA)
- OAuth integration (Google, GitHub, Facebook)
- Email verification during signup
- Brute-force protection
- IP whitelisting for admin accounts
- Audit logging for all auth events
- Session timeout with refresh tokens
- CORS configuration for multiple domains

---

**🔐 Your authentication system is production-ready (except database - use MongoDB for production)!**