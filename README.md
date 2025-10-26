# FridgeMan - Food Inventory Management

A modern food inventory management application built with React.js, Node.js, Express.js, and MongoDB. Track your food items, monitor expiration dates, and manage storage locations.

## Features

- **User Authentication**: Secure signup and login system
- **Stock Management**: Add, edit, and delete food items with quantities and expiration dates
- **Location Management**: Organize items by storage locations (refrigerator, freezer, pantry, etc.)
- **Expiration Tracking**: Visual indicators for items expiring soon or already expired
- **Dashboard**: Overview of your inventory with key statistics
- **Responsive Design**: Works on desktop and mobile devices

## Technology Stack

### Backend

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database with Mongoose ODM
- **bcryptjs** - Password hashing
- **express-session** - Session management
- **connect-mongo** - MongoDB session store

### Frontend

- **React.js** - UI framework
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **date-fns** - Date manipulation
- **CSS3** - Styling with modern design

## Installation & Setup

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn

### 1. Clone the Repository

```bash
git clone https://github.com/JackRKelly/FridgeMan.git
cd FridgeMan
```

### 2. Install Dependencies

```bash
# Install server dependencies
npm install

# Install client dependencies
cd client
npm install
cd ..
```

### 3. Environment Configuration

Create a `.env` file in the root directory:

```bash
# Copy the example file
cp env.example .env
```

Edit the `.env` file with your configuration:

```env
# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/fridgeman

# Server Configuration
PORT=5000
NODE_ENV=development

# Client URL (for CORS)
CLIENT_URL=http://localhost:3000

# Session Secret
SECRET=your-super-secret-key-here

# Salt Length for Password Hashing
SALT_LENGTH=10
```

### 4. Database Setup

Make sure MongoDB is running on your system:

```bash
# Start MongoDB (if not already running)
mongod
```

The application will automatically create the database and collections when you first run it.

### 5. Run the Application

#### Development Mode (Recommended)

```bash
# Run both server and client concurrently
npm run dev
```

This will start:

- Backend server on http://localhost:5000
- Frontend React app on http://localhost:3000

#### Production Mode

```bash
# Build the React app
npm run build

# Start the server
npm start
```

## Usage

### 1. Create an Account

- Navigate to http://localhost:3000
- Click "Register here" to create a new account
- Enter your email and password

### 2. Add Storage Locations

- Go to the "Locations" page
- Add storage locations like "Refrigerator", "Freezer", "Pantry", etc.

### 3. Manage Your Inventory

- Go to the "Stock" page
- Add food items with:
  - Item name
  - Quantity
  - Storage location
  - Expiration date

### 4. Monitor Expiration Dates

- The dashboard shows items expiring soon (within 7 days)
- Items are color-coded:
  - 🟢 Green: Fresh items
  - 🟡 Yellow: Expiring soon
  - 🔴 Red: Expired items

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/me` - Get current user

### Stock Management

- `GET /api/stock` - Get all stock items
- `POST /api/stock` - Create new stock item
- `PUT /api/stock/:id` - Update stock item
- `DELETE /api/stock/:id` - Delete stock item
- `GET /api/stock/expiring/soon` - Get items expiring soon

### Location Management

- `GET /api/location` - Get all locations
- `POST /api/location` - Create new location
- `PUT /api/location/:id` - Update location
- `DELETE /api/location/:id` - Delete location

## Project Structure

```
FridgeMan/
├── server/
│   ├── models/
│   │   ├── User.js
│   │   ├── Stock.js
│   │   └── Location.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── stock.js
│   │   └── location.js
│   ├── middleware/
│   │   └── auth.js
│   └── index.js
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── Dashboard.js
│   │   │   ├── Stock.js
│   │   │   └── Locations.js
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
├── package.json
├── env.example
└── README.md
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Based on the original FridgeMan project by [JackRKelly](https://github.com/JackRKelly/FridgeMan)
- Built with modern web technologies for better performance and user experience
- MongoDB integration for improved scalability and flexibility
