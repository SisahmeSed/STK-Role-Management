# Role CRUD — Integration Guide for Senior Developer

## Overview
This feature adds **Role/Position Management** to the Sparkle app.
- **Admin** can Create, Read, Update, Delete roles
- **Employees** can select their position from admin-created roles in the Edit Schedule modal

---

## Project Structure
```
sparkle-app/
├── server/                         ← Express + MongoDB backend
│   ├── models/
│   │   └── Role.js                 ← Role schema
│   ├── controllers/
│   │   └── roleController.js       ← CRUD logic
│   ├── routes/
│   │   └── roleRoutes.js           ← API endpoints
│   ├── server.js                   ← Entry point
│   └── package.json
└── client/                         ← React + Vite frontend
    └── src/
        ├── services/
        │   └── roleService.js      ← API calls (axios)
        ├── pages/
        │   ├── AdminRoles.jsx      ← Admin CRUD UI
        │   └── EmployeeSchedule.jsx ← Employee schedule form
        └── components/
            └── EmployeePositionSelect.jsx ← Position dropdown
```

---

## Backend Setup

### Requirements
- Node.js (v14 or higher)
- MongoDB (local) or MongoDB Atlas

### Installation
```bash
cd server
npm install
```

### Environment
The MONGO_URI is currently hardcoded in `server.js`. To use environment variables instead, create a `.env` file:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/sparkle_db
```

And update `server.js` top to:
```javascript
require('dotenv').config();
const MONGO_URI = process.env.MONGO_URI;
```

### Run
```bash
npm run dev       # development (nodemon)
npm start         # production
```

### API Endpoints
| Method | Endpoint          | Description                          | Access |
|--------|-------------------|--------------------------------------|--------|
| GET    | /api/roles        | Get all roles                        | Public |
| GET    | /api/roles?activeOnly=true | Get active roles only     | Public |
| GET    | /api/roles/:id    | Get single role                      | Public |
| POST   | /api/roles        | Create new role                      | Admin  |
| PUT    | /api/roles/:id    | Update role                          | Admin  |
| DELETE | /api/roles/:id    | Delete role                          | Admin  |

### Example API Requests
```bash
# Get all roles
GET http://localhost:5000/api/roles

# Create a role
POST http://localhost:5000/api/roles
Content-Type: application/json
{
  "name": "Store Manager",
  "description": "Manages daily operations",
  "isActive": true
}

# Update a role
PUT http://localhost:5000/api/roles/<id>
Content-Type: application/json
{
  "name": "Cashier",
  "isActive": false
}

# Delete a role
DELETE http://localhost:5000/api/roles/<id>
```

---

## Frontend Setup

### Requirements
- Node.js
- React + Vite

### Installation
```bash
cd client
npm install
npm install axios   # if not already installed
```

### Run
```bash
npm run dev
```
Opens at: `http://localhost:5173`

---

## How to Integrate Into Existing Sparkle System

### Step 1 — Add Role routes to your existing Express server
If you already have a `server.js`, just add:
```javascript
const roleRoutes = require('./routes/roleRoutes');
app.use('/api/roles', roleRoutes);
```

### Step 2 — Add the Role model
Copy `models/Role.js` into your existing `models/` folder.

### Step 3 — Add the controller and routes
Copy:
- `controllers/roleController.js`
- `routes/roleRoutes.js`

Into your existing `controllers/` and `routes/` folders.

### Step 4 — Add Admin UI to your existing React app
Copy `src/pages/AdminRoles.jsx` and add it to your admin routes:
```jsx
// In your router
import AdminRoles from './pages/AdminRoles';

<Route path="/admin/roles" element={<AdminRoles />} />
```

### Step 5 — Add Position dropdown to Edit Schedule modal
Copy `src/components/EmployeePositionSelect.jsx` and use it inside your existing Edit Schedule modal:
```jsx
import EmployeePositionSelect from '../components/EmployeePositionSelect';

// Inside your modal form:
<EmployeePositionSelect
  value={selectedPosition}
  onChange={(role) => setSelectedPosition(role.name)}
/>
```

### Step 6 — Add Auth Middleware (Recommended)
Currently the POST, PUT, DELETE routes have no authentication.
Add your existing auth middleware to protect admin routes in `routes/roleRoutes.js`:
```javascript
// Replace these:
router.post('/', createRole);
router.put('/:id', updateRole);
router.delete('/:id', deleteRole);

// With:
router.post('/', yourAuthMiddleware, createRole);
router.put('/:id', yourAuthMiddleware, updateRole);
router.delete('/:id', yourAuthMiddleware, deleteRole);
```

---

## MongoDB Schema
```json
{
  "_id": "ObjectId",
  "name": "String (required, unique)",
  "description": "String (optional)",
  "isActive": "Boolean (default: true)",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

---

## Notes
- `isActive: false` roles are hidden from the employee position dropdown
- The employee dropdown fetches only active roles using `GET /api/roles?activeOnly=true`
- All API responses follow this format:
```json
{
  "success": true,
  "data": {},
  "message": "Role created successfully"
}
```
