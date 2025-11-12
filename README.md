# 📅 Subscription Tracker API

A production-ready **Subscription Management System API** built with Node.js and Express. This API helps users track their subscriptions, manage renewal dates, and receive automated email reminders before subscriptions renew.

![Node.js](https://img.shields.io/badge/Node.js-20.9.0-green)
![Express](https://img.shields.io/badge/Express-4.21.2-blue)
![MongoDB](https://img.shields.io/badge/MongoDB-7.0.0-green)
![License](https://img.shields.io/badge/License-MIT-yellow)

## ✨ Features

- 🔐 **JWT Authentication** - Secure user authentication and authorization
- 📊 **Subscription Management** - Create, read, update, and manage subscriptions
- 📧 **Automated Email Reminders** - Smart email reminders using Upstash Workflows
  - Reminders sent at 7, 5, 2, and 1 days before renewal
- 🛡️ **Security** - Advanced rate limiting and bot protection with Arcjet
- 🗄️ **Database** - MongoDB with Mongoose ODM for data persistence
- ⚡ **RESTful API** - Clean and well-structured REST endpoints
- 🔄 **Workflow Automation** - Automated workflows using Upstash QStash
- 📝 **Error Handling** - Comprehensive error handling middleware
- 🎨 **Email Templates** - Beautiful HTML email templates for reminders

## 🚀 Tech Stack

- **Runtime**: Node.js 20.9.0
- **Framework**: Express.js 4.21.2
- **Database**: MongoDB 7.0.0 with Mongoose 8.19.3
- **Authentication**: JWT (jsonwebtoken)
- **Security**: Arcjet (rate limiting & bot protection)
- **Workflows**: Upstash Workflow & QStash
- **Email**: Nodemailer
- **Date Handling**: Day.js

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher)
- **npm** (Node Package Manager)
- **MongoDB** (local or MongoDB Atlas account)
- **Git**

## 🔧 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/PaagiotisKoulisoglou/SubscriptionTracker.git
   cd SubscriptionTracker
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env.development.local` file in the root directory:
   ```env
   # Server Configuration
   PORT=3000
   SERVER_URL=http://localhost:3000
   NODE_ENV=development

   # Database
   DB_URI=your_mongodb_connection_string

   # JWT Authentication
   JWT_SECRET=your_jwt_secret_key
   JWT_EXPIRES_IN=1d

   # Arcjet Security
   ARCJET_KEY=your_arcjet_key
   ARCJET_ENV=development

   # Upstash QStash
   QSTASH_URL=http://127.0.0.1:8080
   QSTASH_TOKEN=your_qstash_token

   # Nodemailer (Gmail)
   EMAIL_PASSWORD=your_gmail_app_password
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

   The API will be running on `http://localhost:3000`

## 📚 API Endpoints

### Authentication

- `POST /api/v1/auth/sign-up` - Register a new user
- `POST /api/v1/auth/sign-in` - Sign in existing user
- `POST /api/v1/auth/sign-out` - Sign out user

### Subscriptions

- `POST /api/v1/subscriptions` - Create a new subscription (Protected)
- `GET /api/v1/subscriptions/user/:id` - Get user's subscriptions (Protected)
- `GET /api/v1/subscriptions/:id` - Get subscription details
- `PUT /api/v1/subscriptions/:id` - Update subscription
- `DELETE /api/v1/subscriptions/:id` - Delete subscription

### Workflows

- `POST /api/v1/workflows/subscriptions/reminder` - Trigger reminder workflow

## 📝 Example Usage

### Create a Subscription

```bash
POST /api/v1/subscriptions
Authorization: Bearer <your_jwt_token>
Content-Type: application/json

{
  "name": "Netflix Premium",
  "price": 15.99,
  "currency": "USD",
  "frequency": "monthly",
  "category": "entertainments",
  "startDate": "2024-01-01T00:00:00.000Z",
  "paymentMethod": "Credit Card"
}
```

### Sign Up

```bash
POST /api/v1/auth/sign-up
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securepassword123"
}
```

## 🏗️ Project Structure

```
SubscriptionTracker/
├── config/              # Configuration files
│   ├── arcjet.js       # Arcjet security configuration
│   ├── env.js          # Environment variables
│   ├── nodemailer.js   # Email configuration
│   └── upstash.js      # Upstash workflow configuration
├── controllers/        # Route controllers
│   ├── auth.controllers.js
│   ├── subscription.controller.js
│   ├── user.controller.js
│   └── workflow.controller.js
├── database/           # Database configuration
│   └── mongodb.js
├── middlewares/        # Express middlewares
│   ├── arcjet.middleware.js
│   ├── auth.middleware.js
│   └── error.middleware.js
├── models/             # Mongoose models
│   ├── subscription.model.js
│   └── user.model.js
├── routes/             # API routes
│   ├── auth.routes.js
│   ├── subscription.routes.js
│   ├── user.routes.js
│   └── workflow.routes.js
├── utils/              # Utility functions
│   ├── email-template.js
│   └── send-email.js
├── app.js              # Express app entry point
└── package.json        # Dependencies
```

## 🔐 Security Features

- **JWT Authentication** - Secure token-based authentication
- **Password Hashing** - Bcrypt for password encryption
- **Rate Limiting** - Arcjet token bucket rate limiting
- **Bot Protection** - Arcjet bot detection
- **Input Validation** - Mongoose schema validation
- **Error Handling** - Centralized error handling middleware

## 📧 Email Reminders

The system automatically sends email reminders before subscription renewals:

- **7 days before** renewal
- **5 days before** renewal
- **2 days before** renewal
- **1 day before** renewal

Emails are sent using Upstash Workflows, which ensures reliable delivery even if the server is temporarily unavailable.

## 🧪 Testing

To test the API, you can use tools like:

- **Postman**
- **Thunder Client** (VS Code extension)
- **curl**
- **HTTPie**

Example with curl:

```bash
# Sign up
curl -X POST http://localhost:3000/api/v1/auth/sign-up \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"test123456"}'

# Create subscription
curl -X POST http://localhost:3000/api/v1/subscriptions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"name":"Netflix","price":15.99,"currency":"USD","frequency":"monthly","category":"entertainments","startDate":"2024-01-01T00:00:00.000Z","paymentMethod":"Credit Card"}'
```

## 🚀 Deployment

### Environment Variables for Production

Make sure to update your `.env.production.local` with production values:

- Use a strong `JWT_SECRET`
- Set `NODE_ENV=production`
- Use production MongoDB URI
- Configure production Upstash QStash URL
- Set up production email service

### Recommended Hosting Platforms

- **Vercel** - Serverless deployment
- **Railway** - Easy Node.js deployment
- **Render** - Free tier available
- **Heroku** - Traditional hosting
- **AWS EC2** - Full control

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👤 Author

**Panagiotis Koulisoglou**

- GitHub: [@PaagiotisKoulisoglou](https://github.com/PaagiotisKoulisoglou)
- Email: panagiotiskouli@gmail.com

## 🙏 Acknowledgments

- Inspired by the [JavaScript Mastery](https://github.com/adrianhajdin) subscription tracker tutorial
- Built with modern Node.js best practices
- Uses industry-standard security and authentication patterns

## 📞 Support

If you have any questions or need help, please open an issue on GitHub or contact me at panagiotiskouli@gmail.com

---

⭐ If you find this project helpful, please give it a star on GitHub!

