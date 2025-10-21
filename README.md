# TakaJhaki App
TakaJhaki is a modern social dating application designed to connect users through a seamless
and engaging experience. Built with a robust tech stack, it offers real-time chat, 
profile matching, and secure authentication for both mobile and desktop users. 
The app emphasizes user safety, intuitive design, and efficient matchmaking based
on user preferences and qualities.

![screenshots]()

## Table of Contents

### Features
- Tech Stack
- Getting Started
- Prerequisites
- Installation
- Environment Variables
- Directory Structure
- API Endpoints
- WebSocket
- Future Improvements
- Contributing
- License

## Features
🔐 Authentication

- Google OAuth2: Secure login using Google accounts.
- JWT-based Authentication: Email/password registration and login with JWT tokens.
- Forgot/Reset Password: Email-based OTP for password recovery using Google SMTP.
- Age Restriction: Users must be 18+ to register (enforced via date of birth validation).

👤 User Profile

- Editable fields: full name, email, password, date of birth, profile image, extra images (max 3, 1:1 ratio), description (100 words), current city/country, hometown/country, communication languages, job title, education, college/university, gender (male, female, others), gender preference (straight, lesbian, gay), qualities possessed (max 5), qualities looking for (max 5).
- Online Status: Displays a green dot for logged-in users.
- Image Upload: Profile and extra images hosted on Cloudinary with signed uploads.

❤️ Matching Algorithm

- Potential Matches: Paginated (5 profiles/page) based on matching at least 3 qualities between qualitiesLookingFor and qualitiesPossessed.
- Swipe System: Left (pass), right (like), with mutual likes enabling chat.
- Swipe History: View liked/passed profiles with an undo option for the last swipe.
- Filters: Search by age range, gender preference, languages, education, job, college, and online status.

💬 Chat System

- Real-time 1-on-1 WebSocket-based chat for mutually liked users.
- Persistent chat history stored in PostgreSQL with pagination support.
- Optional typing indicator for enhanced user experience.

🔔 Notifications

- Push/email notifications for new likes and chats.
- Profile-based push notifications for real-time updates.

🚫 Blocking

- Users can block others, preventing their profiles from appearing in swipes.

🗑️ Account Deletion

- Users can permanently delete their accounts.

## Tech Stack

- Frontend: React + TypeScript, Vite, Tailwind CSS
- Backend: Spring Boot (Java 21), Spring Security
- Database: PostgreSQL (NeonDB)
- Authentication: JWT, Google OAuth2
- Image Storage: Cloudinary
- Real-time Chat: WebSocket
0 Deployment: Vercel (Frontend), Render (Backend)

## Getting Started
### Prerequisites

- Node.js (v18+)
- Java 21
- Maven
- PostgreSQL (NeonDB account)
- Cloudinary account
- Google OAuth2 credentials
- SMTP credentials (Google App Password)

### Installation

- Clone the Repository:
```
git clone https://github.com/yourusername/takajhaki.git
cd takajhaki
```

### Frontend Setup:
```
cd takajhaki
npm install
npm run dev
```

### Backend Setup:
```
cd takajhaki-backend
mvn clean install
mvn spring-boot:run
```


### Environment Variables
```
Frontend (.env in takajhaki/):

VITE_API_URL=https://your-backend-url.com/api
VITE_CLOUDINARY_UPLOAD_PRESET=your_upload_preset
VITE_CLOUDINARY_CLOUD_NAME=your_cloud_name

Backend (.env in takajhaki-backend/):

DB_URL=jdbc:postgresql://your-neon-db-url
DB_USERNAME=your_db_username
DB_PASSWORD=your_db_password
JWT_SECRET=your_jwt_secret
JWT_EXPIRATION_MS=3600000
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GOOGLE_REDIRECT_URI=http://localhost:3000/auth/google/callback
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USERNAME=your-email@gmail.com
EMAIL_PASSWORD=your_app_password
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

## Directory Structure

### Frontend (takajhaki/):
```
src/
  components/       # Reusable UI components
  pages/            # Page components (e.g., Profile, Matches)
  api/              # API calls (React Query/SWR)
  hooks/            # Custom React hooks
  types/            # TypeScript interfaces
.env                # Environment variables
```

### Backend (takajhaki-backend/):
```
src/
  main/
    java/
      org/aadi/takajhaki/
        controller/  # REST and WebSocket endpoints
        service/     # Business logic
        model/       # Entity classes
        dto/         # Data transfer objects
        config/      # Spring configurations
        repository/  # JPA repositories
  resources/
    application.properties  # Spring Boot config
.env                          # Environment variables
```

## API Endpoints
```
Auth:

POST /auth/google: Google OAuth login
POST /auth/register: Register with email/password
POST /auth/login: Login with email/password
POST /auth/forgot-password: Send password reset OTP
POST /auth/reset-password: Reset password with OTP


User:

GET /users/me: Get current user profile
PUT /users/me: Update user profile
POST /users/images: Upload profile/extra images to Cloudinary
DELETE /users/me: Delete user account


Matches:

GET /matches: Get paginated potential matches
POST /likes: Like/pass a profile
POST /block: Block a user


Chat:

GET /chats/{matchId}: Get chat history
POST /chats/{matchId}: Send message (WebSocket)
```


### WebSocket

- Endpoint: /ws/chat
```
Message Format:{
  "senderId": "user-id",
  "receiverId": "user-id",
  "message": "Hello!",
  "timestamp": "2025-10-21T05:33:00Z"
}
```


## Future Improvements

- Geolocation: Proximity-based matching using Haversine formula.
- Profile Verification: Add verified badges to reduce catfishing.
- Reporting System: Allow users to report inappropriate behavior.
- Admin Dashboard: Moderation tools for user management and analytics.
- Monetization: Premium features like super likes, unlimited swipes, and profile boosts.
- Ghost Mode: Anonymous browsing for privacy-conscious users.
- Analytics: Track user engagement and match conversion rates.

## Contributing
Contributions are welcome! Please follow these steps:

## Fork the repository.
```
Create a feature branch (git checkout -b feature/your-feature).
Commit changes (git commit -m 'Add your feature').
Push to the branch (git push origin feature/your-feature).
Open a pull request.
```

## License
This project is licensed under the MIT License. See the LICENSE file for details.

## In case deployed, Find URL live at:
https://takajhaki.vercel.app