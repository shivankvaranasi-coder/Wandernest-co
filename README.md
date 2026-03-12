# 🪺 WanderNest — Pan India Travel Platform

> A full-stack travel booking website built with **Node.js + Express + MongoDB** backend and **Pure HTML/CSS/Vanilla JS** frontend. No React needed!

---

## 🚀 Why WanderNest over MakeMyTrip?

| Feature | MakeMyTrip | WanderNest |
|---|---|---|
| Show tour options | ✅ | ✅ |
| **AI Price Prediction** | ❌ | ✅ Tells if price rises/falls in 7 days |
| **AI Budget Optimizer** | ❌ | ✅ Auto-picks best package for your budget |
| **True Pan India (all 6 regions)** | Partial | ✅ All 28 states, Northeast included |
| Curated packages | Random agents | ✅ Expert-verified only |
| Group cost calculator | Manual | ✅ Auto-calculated with children half price |

---

## 🏗️ Tech Stack

| Layer | Technology |
|---|---|
| Runtime | Node.js |
| Backend Framework | Express.js |
| Database | MongoDB (Mongoose ODM) |
| Authentication | JWT (JSON Web Tokens) |
| Password Hashing | bcryptjs |
| Frontend | Pure HTML + CSS + Vanilla JS |
| HTTP Calls | Native fetch() API |

---

## 📁 Project Structure

```
wandernest/
│
├── backend/
│   ├── config/
│   │   └── db.js                  # MongoDB connection
│   ├── models/
│   │   ├── User.js                # User schema (bcrypt hashed password)
│   │   ├── Tour.js                # Tour/package schema
│   │   └── Booking.js             # Booking schema (auto booking ref)
│   ├── controllers/
│   │   ├── authController.js      # register, login, getMe, updateProfile
│   │   ├── tourController.js      # getTours, getTourById, aiOptimizer
│   │   └── bookingController.js   # createBooking, getMyBookings, cancelBooking
│   ├── routes/
│   │   ├── auth.js                # POST /api/auth/register|login, GET /me
│   │   ├── tours.js               # GET /api/tours, POST /ai-optimizer
│   │   └── bookings.js            # POST /api/bookings, GET /my, cancel
│   ├── middleware/
│   │   └── auth.js                # JWT protect middleware
│   ├── .env.example               # Environment variable template
│   ├── seed.js                    # Seeds 13 Pan India tours to MongoDB
│   ├── server.js                  # Express app entry point
│   └── package.json
│
├── frontend/
│   └── index.html                 # Entire frontend (HTML + CSS + JS in one file)
│
├── .gitignore
└── README.md
```

---

## ⚙️ Setup Instructions

### Step 1 — Get MongoDB Atlas (Free)

1. Go to [https://mongodb.com/atlas](https://mongodb.com/atlas)
2. Sign up for free → Click **"Build a Database"** → Choose **M0 Free**
3. Create a **Database User** (username + password — save these!)
4. Go to **Network Access** → Add IP Address → `0.0.0.0/0` (allow all)
5. Go to **Database** → Click **Connect** → **Drivers** → Copy the connection string
6. It looks like: `mongodb+srv://youruser:<password>@cluster0.abc123.mongodb.net/`

---

### Step 2 — Setup Backend

```bash
# 1. Go to backend folder
cd backend

# 2. Install dependencies
npm install

# 3. Create your .env file
cp .env.example .env
```

Now open `.env` and fill it in:
```env
PORT=5000
MONGO_URI=mongodb+srv://youruser:yourpassword@cluster0.abc123.mongodb.net/wandernest?retryWrites=true&w=majority
JWT_SECRET=wandernest_any_long_random_secret_here
JWT_EXPIRE=7d
```

```bash
# 4. Seed the database with 13 Pan India tours
node seed.js

# 5. Start the backend server
npm run dev
```

You should see:
```
✅ MongoDB Connected: cluster0.abc123.mongodb.net
🚀 WanderNest server running → http://localhost:5000
🌐 Open frontend  → http://localhost:5000/index.html
```

---

### Step 3 — Open Frontend

**Option A — Simplest (open file directly):**
```
Just double-click: frontend/index.html
```

**Option B — Via backend server (recommended):**
```
Open browser → http://localhost:5000
```
The backend already serves the frontend folder as static files.

---

### Step 4 — Try It Out!

1. Open [http://localhost:5000](http://localhost:5000)
2. Click **Register** — create your account
3. Browse **Pan India Tours** — 13 curated packages
4. Use **AI Budget Optimizer** — enter budget & destination
5. Click **Book Now** on any tour
6. Check **My Trips** dashboard

**Demo login (after seeding):** Register any new account — it saves to your MongoDB!

---

## 🔌 How Frontend Connects to Backend

The entire connection is handled by one `api()` function in `frontend/index.html`:

```javascript
const API_BASE = 'http://localhost:5000/api';

async function api(path, method = 'GET', body = null) {
  const headers = { 'Content-Type': 'application/json' };
  
  // 🔑 Auto-attach JWT token to every request
  const token = localStorage.getItem('wn_token');
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(API_BASE + path, {
    method,
    headers,
    body: body ? JSON.stringify(body) : null,
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data;
}
```

### Every feature uses this:

```javascript
// Register (no token needed)
await api('/auth/register', 'POST', { name, email, password });

// Login (saves returned JWT to localStorage)
const data = await api('/auth/login', 'POST', { email, password });
localStorage.setItem('wn_token', data.token);

// Load tours (public)
const data = await api('/tours?region=North+India&sort=rating');

// AI Optimizer (JWT auto-attached)
const data = await api('/tours/ai-optimizer', 'POST', { destination, budget, travelers, month });

// Book a tour (JWT auto-attached)
await api('/bookings', 'POST', { tourId, travelDate, adults, children, budgetType });

// Get my bookings (JWT auto-attached)
const data = await api('/bookings/my');

// Cancel booking (JWT auto-attached)
await api(`/bookings/${ref}/cancel`, 'PUT');
```

---

## 🔐 JWT Authentication Flow

```
REGISTER / LOGIN:
─────────────────
1. Frontend sends POST /api/auth/login { email, password }
2. Backend finds user in MongoDB by email
3. bcrypt.compare(enteredPassword, hashedPassword)
4. If match → jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: '7d' })
5. Token returned to frontend
6. Frontend stores: localStorage.setItem('wn_token', token)

PROTECTED REQUESTS:
────────────────────
7. Frontend api() adds header: Authorization: Bearer <token>
8. middleware/auth.js intercepts request
9. jwt.verify(token, JWT_SECRET) → decodes { id }
10. User.findById(decoded.id) → sets req.user
11. Controller runs with req.user available
```

---

## 🌐 All API Endpoints

### Auth Routes
| Method | Endpoint | Auth Required | Description |
|--------|----------|---------------|-------------|
| POST | `/api/auth/register` | ❌ | Register new user |
| POST | `/api/auth/login` | ❌ | Login, returns JWT |
| GET | `/api/auth/me` | ✅ JWT | Get current user |
| PUT | `/api/auth/profile` | ✅ JWT | Update profile |

### Tour Routes
| Method | Endpoint | Auth Required | Description |
|--------|----------|---------------|-------------|
| GET | `/api/tours` | ❌ | Get all tours (supports ?region=&category=&sort=&search=) |
| GET | `/api/tours/:id` | ❌ | Get single tour by tourId |
| POST | `/api/tours/ai-optimizer` | ✅ JWT | 🤖 AI Budget Optimizer |

### Booking Routes
| Method | Endpoint | Auth Required | Description |
|--------|----------|---------------|-------------|
| POST | `/api/bookings` | ✅ JWT | Create new booking |
| GET | `/api/bookings/my` | ✅ JWT | Get my bookings |
| PUT | `/api/bookings/:ref/cancel` | ✅ JWT | Cancel a booking |

---

## 🗺️ Pan India Tours Included (13 Packages)

| Region | Tours |
|--------|-------|
| 🏔️ North India | Golden Triangle, Kashmir, Manali & Spiti |
| 🌴 South India | Kerala Backwaters, Coorg & Wayanad, Tamil Nadu Temples |
| 🏜️ West India | Goa, Rajasthan Desert Safari |
| 🐯 East India | Darjeeling & Sikkim, Sundarbans |
| 🌿 Northeast India | Meghalaya, Assam & Kaziranga |
| 🦁 Central India | Madhya Pradesh Tiger Land |

---

## 🤖 Special Feature: AI Budget Optimizer

**What it does:**
1. You enter: destination + total budget + no. of travelers + travel month
2. Backend scores every matching tour based on:
   - Budget fit (how close is the tour price to your budget per person)
   - Rating score
   - Featured bonus
   - Season match (is it the right time of year to visit?)
3. Returns top 5 recommendations with:
   - AI Score (0–100)
   - Price trend: Rising ⚠️ / Falling ✅ / Stable 📊
   - Best package type (Budget / Mid-Range / Luxury) for your spend
   - Booking recommendation ("Book now!" vs "Wait 3 days")

**No other Indian travel platform does this.**

---

## ⚡ Offline Mode

If the backend isn't running, the frontend automatically falls back to 13 hardcoded tours. All UI — browsing, filtering, AI optimizer UI — works. Only booking/auth requires the live backend.

---

## 🛠️ VS Code Tips

Install these extensions for best experience:
- **REST Client** — test API endpoints directly in VS Code
- **MongoDB for VS Code** — view your database
- **Prettier** — code formatting
- **ESLint** — JavaScript linting

---

Made with ❤️ for Incredible India 🇮🇳
