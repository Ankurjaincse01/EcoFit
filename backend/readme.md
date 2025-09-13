# User Authentication Backend API

A complete authentication system with MongoDB, Express, and OTP verification.

## Features

- User registration with email verification
- OTP-based email verification
- Password setup after verification
- User login with JWT tokens
- Resend OTP functionality
- Secure password hashing with bcrypt

## API Endpoints

### Authentication Routes

All routes are prefixed with `/api/auth`

#### 1. Register User
- **POST** `/api/auth/register`
- **Body:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "phone": "+1234567890",
  "agreeToTerms": true
}
```

#### 2. Verify OTP
- **POST** `/api/auth/verify-otp`
- **Body:**
```json
{
  "email": "john@example.com",
  "otp": "123456"
}
```

#### 3. Set Password
- **POST** `/api/auth/set-password`
- **Body:**
```json
{
  "email": "john@example.com",
  "password": "securepassword123"
}
```

#### 4. Login
- **POST** `/api/auth/login`
- **Body:**
```json
{
  "email": "john@example.com",
  "password": "securepassword123"
}
```

#### 5. Resend OTP
- **POST** `/api/auth/resend-otp`
- **Body:**
```json
{
  "email": "john@example.com"
}
```

## Setup Instructions

1. **Install Dependencies:**
```bash
cd backend
npm install
```

2. **Environment Variables:**
Create a `.env` file with:
```
MONGODB_URI=mongodb://localhost:27017/userauth
JWT_SECRET=your-super-secret-jwt-key-here
EMAIL_USER=anshxsingh2005@gmail.com
EMAIL_PASS=Ansh@123
PORT=5000
```

3. **Start MongoDB:**
Make sure MongoDB is running on your local machine.

4. **Run the Server:**
```bash
npm run dev
```

The server will start on `http://localhost:5000`

## Testing the API

You can test the API using tools like Postman or curl:

```bash
# Health check
curl http://localhost:5000/api/health

# Register a user
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "phone": "+1234567890",
    "agreeToTerms": true
  }'
```

## Security Features

- Passwords are hashed using bcrypt with 12 salt rounds
- JWT tokens for secure authentication
- OTP expires after 10 minutes
- Email validation and sanitization
- Protected routes with middleware

## Database Schema

The user schema includes:
- firstName, lastName (required)
- email (unique, required)
- phone (required)
- password (hashed, minimum 6 characters)
- otp (temporary, for verification)
- isVerified (boolean, default false)
- agreeToTerms (required)
- timestamps (createdAt, updatedAt)