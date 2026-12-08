<div align="center">

  <p>
    <img src="https://img.shields.io/badge/FEST_2027-OFFICIAL_ARENA_PORTAL-D6F23A?style=for-the-badge&labelColor=0A0F2C" alt="Fest 2027 Official Portal" />
    <img src="https://img.shields.io/badge/STYLE-NEO--BRUTALIST_POP--ART-FF2E9A?style=for-the-badge&labelColor=0A0F2C" alt="Neo-Brutalist Pop-Art" />
    <img src="https://img.shields.io/badge/DEPLOY-DOCKER_MONOREPO-2447FF?style=for-the-badge&labelColor=0A0F2C" alt="Docker Monorepo" />
  </p>

  <h1> FEST 2027 — Campus Technical & Cultural Arena</h1>

  <p>
    <strong>ENERGY • HYPE • IMPACT</strong><br />
    A Neo-Brutalist full-stack college fest platform featuring one-click Google Identity check-in, free pro-night pass claims, live MongoDB seat telemetry, participant-scaled prize pools, and Razorpay UPI checkout.
  </p>

  <p>
    <a href="https://fest2027.onrender.com">
      <img src="https://img.shields.io/badge/_LAUNCH_LIVE_PORTAL-fest2027.onrender.com-D6F23A?style=for-the-badge&logo=render&logoColor=0A0F2C" alt="Live Portal" />
    </a>
    <a href="https://fest2027-backend.onrender.com/health">
      <img src="https://img.shields.io/badge/_API_HEALTH_CHECK-ONLINE-FFC400?style=for-the-badge&logo=node.js&logoColor=0A0F2C" alt="API Health" />
    </a>
  </p>

  <p>
    <img src="https://img.shields.io/badge/React_18_+_Vite-0A0F2C?style=flat-square&logo=react&logoColor=D6F23A" alt="React" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-0A0F2C?style=flat-square&logo=tailwindcss&logoColor=FF2E9A" alt="Tailwind CSS" />
    <img src="https://img.shields.io/badge/Node.js_20_+_Express-0A0F2C?style=flat-square&logo=express&logoColor=FFC400" alt="Node & Express" />
    <img src="https://img.shields.io/badge/MongoDB_Atlas-0A0F2C?style=flat-square&logo=mongodb&logoColor=D6F23A" alt="MongoDB" />
    <img src="https://img.shields.io/badge/Razorpay_HMAC--SHA256-0A0F2C?style=flat-square&logo=razorpay&logoColor=2447FF" alt="Razorpay" />
    <img src="https://img.shields.io/badge/Google_OAuth_2.0-0A0F2C?style=flat-square&logo=google&logoColor=FF2E9A" alt="Google OAuth" />
    <img src="https://img.shields.io/badge/Docker_+_Nginx_Alpine-0A0F2C?style=flat-square&logo=docker&logoColor=D6F23A" alt="Docker" />
  </p>

  <p>
    <a href="#-core-feature-cards">Feature Cards</a> •
    <a href="#-arena-pass-tiers--lineup-cards">Pass Tiers</a> •
    <a href="#-neo-brutalist-design-system">Design System</a> •
    <a href="#-architecture--payment-flow">Architecture</a> •
    <a href="#-rest-api--database-schemas">API & Schemas</a> •
    <a href="#-docker--render-deployment">Deployment</a>
  </p>

</div>

---

##  Core Feature Cards

<table>
  <tr>
    <td width="50%" valign="top">
      <p>
        <img src="https://img.shields.io/badge/01-EXCLUSIVE_TWO--NIGHT_SHOWS-FF2E9A?style=for-the-badge&labelColor=0A0F2C" alt="01 Exclusive Shows" />
        <img src="https://img.shields.io/badge/FREE_ENTRY-D6F23A?style=for-the-badge&labelColor=0A0F2C" alt="Free Entry" />
      </p>
      <h3>🎤 Campus Pro-Nights & Headliners</h3>
      <p>Students claim zero-cost digital passes with a single click—backed by server-side duplicate booking guards.</p>
      <ul>
        <li><strong>Night 1 Showcase:</strong> Campus Dance, Live Singing & Stage Nataks.</li>
        <li><strong>Night 2 Concert:</strong> <em>Karan Aujla × Diljit Dosanjh</em> Headline Night.</li>
        <li><strong>Instant Issuance:</strong> Generates stamped <code>FREE_PASS_*</code> receipts directly in <strong>My Passes</strong>.</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <p>
        <img src="https://img.shields.io/badge/02-DYNAMIC_PRIZE_POOLS-FFC400?style=for-the-badge&labelColor=0A0F2C" alt="02 Dynamic Prize Pools" />
        <img src="https://img.shields.io/badge/LIVE_SEATS-2447FF?style=for-the-badge&labelColor=0A0F2C" alt="Live Seats" />
      </p>
      <h3> Real-Time Arena Telemetry</h3>
      <p>Every competitive card tracks live MongoDB seat counts and scales prize money transparently as seats fill.</p>
      <ul>
        <li><strong>Live Fill Bar:</strong> Visualizes <code>liveBooked / maxSeats</code> (200–500 seats per arena).</li>
        <li><strong>Scaled Rewards:</strong> Displays both the <em>Current Prize Pool</em> and <em>Full-House Max Pool</em>.</li>
        <li><strong>Rules & Jury Modals:</strong> Full round brackets, team sizes, venue rooms & faculty panels.</li>
      </ul>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <p>
        <img src="https://img.shields.io/badge/03-RAZORPAY_UPI_CHECKOUT-2447FF?style=for-the-badge&labelColor=0A0F2C" alt="03 Razorpay Checkout" />
        <img src="https://img.shields.io/badge/HMAC--SHA256-D6F23A?style=for-the-badge&labelColor=0A0F2C" alt="HMAC Verified" />
      </p>
      <h3>💳 Multi-Event Cart & Signature Verification</h3>
      <p>Bundle multiple competitions into one checkout session with cryptographic payment validation.</p>
      <ul>
        <li><strong>Floating Checkout Dock:</strong> Sticky bottom bar calculates total INR across selected arenas.</li>
        <li><strong>Tamper-Proof Verification:</strong> Server validates <code>razorpay_order_id | razorpay_payment_id</code> via <code>crypto.createHmac</code>.</li>
        <li><strong>Conflict Guard:</strong> Prevents double-purchasing already owned event passes (<code>409 Conflict</code>).</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <p>
        <img src="https://img.shields.io/badge/04-PERFORATED_PASS_WALLET-D6F23A?style=for-the-badge&labelColor=0A0F2C" alt="04 Pass Wallet" />
        <img src="https://img.shields.io/badge/GOOGLE_OAUTH_2.0-FF2E9A?style=for-the-badge&labelColor=0A0F2C" alt="Google OAuth" />
      </p>
      <h3> Zine-Style Digital Ticket Stubs</h3>
      <p>Every confirmed booking renders an authentic cream-and-lime perforated ticket stub synced to the student's Google profile.</p>
      <ul>
        <li><strong>Venue Gate Ready:</strong> Displays attendee name, event venues, timings, and monospace Receipt ID.</li>
        <li><strong>Zero Password Friction:</strong> One-tap Google Identity sign-in with automatic avatar & session persistence.</li>
        <li><strong>Instant Filtering:</strong> Filter arenas by category, entry price tier, or keyword search.</li>
      </ul>
    </td>
  </tr>
</table>

---

##  Arena Pass Tiers & Lineup Cards

<table>
  <tr>
    <td width="33.3%" align="center" valign="top">
      <img src="https://img.shields.io/badge/PRO--NIGHTS-₹0_FREE-FF2E9A?style=for-the-badge&labelColor=0A0F2C" alt="Free Pro Nights" />
      <h4> Exclusive Night Shows</h4>
      <p><strong>Night 1:</strong> Campus Cultural & Natak Fest<br/><strong>Night 2:</strong> Karan Aujla × Diljit Dosanjh</p>
      <hr/>
      <sub>1-Click Claim • Instant Digital Pass • Synced to Google Account</sub>
    </td>
    <td width="33.3%" align="center" valign="top">
      <img src="https://img.shields.io/badge/ARENA_PASSES-₹15_to_₹50-FFC400?style=for-the-badge&labelColor=0A0F2C" alt="Budget & Mid Arenas" />
      <h4> Sprint & Indoor Battles</h4>
      <p><strong>Budget (₹15–₹20):</strong> Quick-fire quizzes & solo sprints<br/><strong>Mid Tier (₹30–₹50):</strong> Team duels & strategy battles</p>
      <hr/>
      <sub>200–500 Seats • Live Seat Bar • Scaled Cash Pool</sub>
    </td>
    <td width="33.3%" align="center" valign="top">
      <img src="https://img.shields.io/badge/FLAGSHIP-₹75_to_₹100-D6F23A?style=for-the-badge&labelColor=0A0F2C" alt="Flagship Tournaments" />
      <h4> Flagship Championships</h4>
      <p><strong>High-Stakes (₹75–₹100):</strong> Marquee coding, gaming & campus showdowns</p>
      <hr/>
      <sub>Highest Payout Ratio • Multi-Round Brackets • Jury Scored</sub>
    </td>
  </tr>
</table>

###  Digital Pass Stub Preview (`PassesWallet.jsx`)

```text
+-----------------------------------------------------------------------+
|  FEST 2027 · OFFICIAL PASS                                  [ PAID ]  |
+-----------------------------------------------------------------------+
|  Attendee                                                       Paid  |
|  Shivang Pal                                                    ₹100  |
|                                                                       |
|  ) - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - (  |
|                                                                       |
|  [ IMG ]  Flagship Arena Showdown                                ₹75  |
|           Main Auditorium · Day 1, 02:00 PM                           |
|                                                                       |
|  [ IMG ]  Speed Coding Sprint                                    ₹25  |
|           CS Lab Block A · Day 2, 11:00 AM                            |
|                                                                       |
|  Receipt: pay_Q8x9 Fest27Verified2027                        09 Dec   |
+-----------------------------------------------------------------------+
|  ▀▄▀▄▀▄▀▄▀▄▀▄▀▄▀▄▀▄▀▄▀▄▀▄▀▄▀▄▀▄▀▄▀▄▀▄▀▄▀▄▀▄▀▄▀▄▀▄▀▄▀▄▀▄▀▄▀▄▀▄▀▄▀▄▀▄▀  |
+-----------------------------------------------------------------------+
```

---

##  Neo-Brutalist Design System

Built around a **Pop-Art Poster & Underground Zine** visual language—combining deep midnight indigo surfaces, high-contrast black borders (`border-2 border-black`), hard offset shadows, `grain` + `halftone` print overlays, and rotated sticker tags.

| Role | Color Swatch | Hex | Component Usage |
| :--- | :--- | :--- | :--- |
| **Canvas Abyss** | ![#0A0F2C](https://img.shields.io/badge/-%230A0F2C-0A0F2C?style=flat-square) | `#0A0F2C` | Main viewport background, punched ticket notches, sticky navbar |
| **Card Indigo** | ![#101A4D](https://img.shields.io/badge/-%23101A4D-101A4D?style=flat-square) | `#101A4D` | Event cards, search bar, category pills, floating checkout dock |
| **Acid Lime** | ![#D6F23A](https://img.shields.io/badge/-%23D6F23A-D6F23A?style=flat-square) | `#D6F23A` | Active navigation tabs, fee stickers, selected rings, pass banners |
| **Hot Pink** | ![#FF2E9A](https://img.shields.io/badge/-%23FF2E9A-FF2E9A?style=flat-square) | `#FF2E9A` | Primary action buttons, pro-night badges, hover hard shadows |
| **Cyber Gold** | ![#FFC400](https://img.shields.io/badge/-%23FFC400-FFC400?style=flat-square) | `#FFC400` | Live prize pool figures, category tags, step badges, avatars |
| **Electric Cobalt** | ![#2447FF](https://img.shields.io/badge/-%232447FF-2447FF?style=flat-square) | `#2447FF` | Ambient spotlight blurs, active hover states |
| **Ticket Cream** | ![#F6F3E8](https://img.shields.io/badge/-%23F6F3E8-F6F3E8?style=flat-square) | `#F6F3E8` | Perforated pass cards in **My Passes** & Student Check-In ticket |
| **Alert Crimson** | ![#E8263D](https://img.shields.io/badge/-%23E8263D-E8263D?style=flat-square) | `#E8263D` | Paid amount stamps, validation error banners, logout button |

---

##  Architecture & Payment Flow

### 1. Containerized Monorepo Topology

```mermaid
flowchart LR
    subgraph Client[" Frontend Container (client/Dockerfile)"]
        UI["React + Vite SPA\n(Neo-Brutalist UI)"]
        NGX["Nginx Alpine\n(Port 80 + SPA Routing)"]
        UI --> NGX
    end

    subgraph External[" Identity & Payments"]
        GGL["Google OAuth 2.0\n(@react-oauth/google)"]
        RZP["Razorpay Orders &\nUPI Checkout SDK"]
    end

    subgraph Server[" Backend Container (backend/Dockerfile)"]
        API["Node.js 20 + Express\n(0.0.0.0:3000)"]
        HMAC["Crypto HMAC-SHA256\nSignature Verifier"]
        API --> HMAC
    end

    DB[(" MongoDB Atlas\nUsers & Registrations")]

    UI <-->|"ID Token"| GGL
    UI <-->|"Checkout Modal"| RZP
    NGX <-->|"HTTPS / JSON + CORS"| API
    API <-->|"Verify Token / Create Order"| External
    API <-->|"Mongoose ODM & Seat Aggregation"| DB
```

### 2. Razorpay Order & Verification Lifecycle

```mermaid
sequenceDiagram
    autonumber
    actor Student
    participant React as Frontend (React)
    participant Express as Backend (Express API)
    participant Razorpay as Razorpay Gateway
    participant Mongo as MongoDB Atlas

    Student->>React: Selects events (₹15–₹100) & clicks "Pay & Book"
    React->>Express: POST /api/v1/events/create-order { totalAmount }
    Express->>Razorpay: orders.create({ amount: totalAmount * 100, currency: "INR" })
    Razorpay-->>Express: Returns { order.id }
    Express-->>React: Sends Razorpay Order ID
    React->>Razorpay: Opens Razorpay UPI / Card Modal
    Student->>Razorpay: Completes UPI payment
    Razorpay-->>React: Returns { razorpay_order_id, razorpay_payment_id, razorpay_signature }
    React->>Express: POST /api/v1/events/verify (payload + userId + events)
    Express->>Express: Verifies HMAC-SHA256(order_id + "|" + payment_id, SECRET)
    Express->>Mongo: Checks duplicate passes & inserts PAID Registration
    Mongo-->>Express: Returns saved pass document
    Express-->>React: 201 Created { registration }
    React->>Student: Renders perforated ticket in "My Passes" & updates live seat bar
```

---

## 🔌 REST API & Database Schemas

### API Endpoints

| Method | Endpoint | Auth / Payload | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/health` | Public | Container liveness probe for Render (`200 { status: "ok" }`) |
| `POST` | `/api/v1/auth/google` | `{ credential }` | Verifies Google ID token, upserts student user, returns session |
| `GET` | `/api/v1/events/seat-counts` | Public | MongoDB `$unwind` + `$group` aggregation of `PAID` seats per event |
| `GET` | `/api/v1/events/user/:userId` | `userId` param | Lists all paid and free registrations sorted newest-first |
| `POST` | `/api/v1/events/create-order` | `{ totalAmount }` | Generates Razorpay order receipt (`fest27_<timestamp>`) in paise |
| `POST` | `/api/v1/events/verify` | Razorpay signature fields | Validates `HMAC-SHA256`, blocks duplicates (`409`), issues pass (`201`) |
| `POST` | `/api/v1/events/claim-free` | `{ userId, event }` | Claims `₹0` Night 1 / Night 2 pass with duplicate check (`400`) |

<details>
  <summary><strong> Click to Expand: MongoDB Schemas & Dynamic Prize Pool Formula</strong></summary>

#### Registration Schema (`backend/models/registration.model.js`)

  ```js
  {
    user: ObjectId,               // Reference to Google-authenticated Student
    events: [
      {
        eventId: String,          // Unique arena or pro-night slug
        title: String,
        category: String,
        fee: Number               // 0 for Pro-Nights, 15–100 for Arenas
      }
    ],
    totalAmount: Number,          // Total INR paid
    razorpayOrderId: String,      // Razorpay order_id or FREE_ORD_<timestamp>
    paymentId: String,            // Razorpay pay_id or FREE_PASS_<timestamp>
    paymentStatus: "PAID"         // Verified status used for seat aggregation
  }
  ```

#### Dynamic Prize Pool Calculation (`client/src/data/eventsData.js`)

  ```js
  // Scales prize money proportionally as students fill the arena
  const currentPool = Math.round(fee * liveBooked * payoutRatio);
  const maxPool = Math.round(fee * maxSeats * payoutRatio);
  ```

</details>

---

##  Monorepo Directory Structure

```text
Fest2027/
├── backend/                             # Node.js 20 + Express API Service
│   ├── controllers/
│   │   └── registration.controllers.js  # Razorpay orders, HMAC verify, free claims & seat aggregation
│   ├── db/
│   │   └── connection.db.js             # MongoDB Atlas connector
│   ├── models/
│   │   ├── registration.model.js        # Booking & payment receipt schema
│   │   └── user.models.js               # Google OAuth user schema
│   ├── routes/
│   │   ├── googleAuth.routes.js         # /api/v1/auth/*
│   │   └── registration.routes.js       # /api/v1/events/*
│   ├── app.js                           # Express middleware, CORS, /, /health & API routers
│   ├── server.js                        # 0.0.0.0 listener & DB bootstrap
│   ├── Dockerfile                       # Production Node 20 Alpine image
│   └── package.json
│
├── client/                              # React + Vite + Nginx Frontend Service
│   ├── src/
│   │   ├── api/
│   │   │   └── apiClient.js             # Normalized fetch client using VITE_API_URL
│   │   ├── components/
│   │   │   ├── CustomCursor.jsx         # Interactive arena cursor
│   │   │   ├── EventCard.jsx            # Live seat bar & prize pool card
│   │   │   ├── EventDetailsModal.jsx    # Rules, brackets & jury drawer
│   │   │   ├── HeroBanner.jsx           # Hero poster & quick stats
│   │   │   ├── Navbar.jsx               # Sticky header, pass badge & profile dropdown
│   │   │   ├── NightShowCard.jsx        # Free Night 1 & Night 2 showcase card
│   │   │   ├── NightShowDetailsModal.jsx
│   │   │   ├── PassesWallet.jsx         # Cream & lime perforated ticket stubs
│   │   │   └── PaymentModal.jsx         # Razorpay checkout modal
│   │   ├── data/
│   │   │   ├── eventsData.js            # Competitive events & payout ratios
│   │   │   └── nightShowsData.js        # Pro-night lineup metadata
│   │   └── pages/
│   │       └── Login.jsx                # Neo-Brutalist poster check-in page
│   ├── Dockerfile                       # Multi-stage Vite build -> Nginx Alpine
│   ├── nginx.conf                       # Client-side routing fallback
│   └── package.json
│
└── README.md
```

---

## ⚙️ Environment Variables & Local Setup

### 1. Clone & Install

```bash
git clone [https://github.com/shivangpal039/Fest2027.git](https://github.com/shivangpal039/Fest2027.git)
cd Fest2027
```

### 2. Configure Environment Files

<table>
  <tr>
    <td width="50%" valign="top">
      <strong><code>backend/.env</code></strong>
      <pre lang="env">
PORT=3000
MONGO_URI=mongodb+srv://&lt;user&gt;:&lt;pass&gt;@&lt;cluster&gt;.mongodb.net/fest2027
JWT_SECRET=your_jwt_secret_key
GOOGLE_CLIENT_ID=your_id.apps.googleusercontent.com
RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxx
RAZORPAY_KEY_SECRET=your_razorpay_secret
CORS_ORIGIN=http://localhost:5173
      </pre>
    </td>
    <td width="50%" valign="top">
      <strong><code>client/.env</code></strong>
      <pre lang="env">
VITE_API_URL=http://localhost:3000/api/v1
VITE_GOOGLE_CLIENT_ID=your_id.apps.googleusercontent.com
VITE_RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxx
      </pre>
    </td>
  </tr>
</table>

### 3. Run Both Services Locally

```bash
# Terminal 1 — Start Express API (http://localhost:3000)
cd backend && npm install && npm start

# Terminal 2 — Start Vite Dev Server (http://localhost:5173)
cd client && npm install && npm run dev
```

---

## 🐳 Docker & Render Production Deployment

Both `/backend` and `/client` ship with independent `Dockerfile`s deployed as separate **Docker Web Services** on Render:

| Setting | `fest2027-backend` | `fest2027` (Frontend) |
| :--- | :--- | :--- |
| **Runtime** | `Docker` | `Docker` |
| **Root Directory** | `backend` | `client` |
| **Dockerfile Path** | `Dockerfile` | `Dockerfile` |
| **Build Context** | `.` *(blank)* | `.` *(blank)* |
| **Health Check Path** | `/health` | `/` |
| **Key Production Env** | `CORS_ORIGIN=https://fest2027.onrender.com` | `VITE_API_URL=https://fest2027-backend.onrender.com/api/v1` |

> **Deployment Checklist:**
>
> 1. Ensure `client/Dockerfile` declares `ARG VITE_API_URL`, `ARG VITE_GOOGLE_CLIENT_ID`, and `ARG VITE_RAZORPAY_KEY_ID` **before** `RUN npm run build` so Vite embeds production URLs into the Nginx static bundle.
> 2. Whitelist `https://fest2027.onrender.com` under **Authorized JavaScript origins** in Google Cloud Console.
> 3. Keep `0.0.0.0/0` active in **MongoDB Atlas → Network Access** so Render containers can connect.

---

<div align="center">
  <img src="https://img.shields.io/badge/CRAFTED_FOR-FEST_2027_CAMPUS_ARENA-D6F23A?style=for-the-badge&labelColor=0A0F2C" alt="Crafted for Fest 2027" />
  <p>Designed & Engineered by <a href="https://github.com/shivangpal039"><strong>Shivang Pal</strong></a></p>
</div>
