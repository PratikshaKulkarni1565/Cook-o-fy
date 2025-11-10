# Cook-o-fy - Modern Recipe Website

A full-stack recipe website built with React, Node.js, Express, and MongoDB.

## Features

- 🏠 Homepage with featured recipe categories
- 📱 Responsive design for mobile, tablet, and desktop
- 🔍 Search and filter recipes
- 👤 User authentication and favorites
- 📖 Detailed recipe pages with ingredients, instructions, and nutrition
- 🏷️ Recipe tags and categories

## Tech Stack

**Frontend:**
- React.js
- React Router
- CSS3
- HTML5

**Backend:**
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- bcryptjs for password hashing

## Quick Start

### Prerequisites
- Node.js (v14+)
- MongoDB

### Installation

1. **Clone and setup:**
```bash
cd cook-o-fy
```

2. **Backend setup:**
```bash
cd backend
npm install
npm run dev
```

3. **Frontend setup (new terminal):**
```bash
cd frontend
npm install
npm start
```

4. **Add sample data:**
```bash
cd backend
node sampleData.js
```

## API Endpoints

### Recipes
- `GET /api/recipes` - Get all recipes
- `GET /api/recipes?category=quick` - Get recipes by category
- `GET /api/recipes?search=cake` - Search recipes
- `GET /api/recipes/:id` - Get single recipe
- `POST /api/recipes` - Create recipe

### Users
- `POST /api/users/register` - Register user
- `POST /api/users/login` - Login user
- `POST /api/users/:userId/favorites` - Add to favorites

## Environment Variables

Create `.env` file in backend directory:
```
MONGODB_URI=mongodb://localhost:27017/cookofy
JWT_SECRET=your_secret_key
PORT=5000
```

## Deployment

**AWS Deployment Options:**
- Frontend: S3 + CloudFront or Amplify
- Backend: EC2 or Lambda + API Gateway
- Database: MongoDB Atlas
- Images: S3 bucket
- Authentication: AWS Cognito (optional)

## Project Structure

```
cook-o-fy/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── App.js
│   └── package.json
├── backend/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
└── README.md
```

## License

MIT License