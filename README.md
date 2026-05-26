# AA Plastics Private Limited - MERN Brochure Website

A premium, state-of-the-art corporate brochure website for **AA Plastics Private Limited**, Noida, India—manufacturers of industrial and food-grade packaging solutions. 

This website utilizes a modern, sleek industrial palette (dark navy blues, clean whites, slate grays, and eco-friendly emerald green accents) with scroll-based animations, glassmorphism panels, and mobile-first responsive breakpoints.

---

## 🛠️ Project Structure

The project is structured as follows:

```bash
├── README.md               # Setup instructions and documentation
├── client/                 # React frontend
│   ├── package.json        # Frontend dependencies
│   ├── vite.config.js      # Vite dev setup with Tailwind integration
│   ├── index.html          # SEO structured entry document
│   └── src/
│       ├── App.jsx         # App router and view configuration
│       ├── index.css       # Tailwind CSS v4 & custom animations
│       ├── main.jsx        # Mounting entrypoint
│       ├── components/     # Global layout components
│       │   ├── Navbar.jsx  # Sticky navigation with mobile drawer
│       │   ├── Footer.jsx  # Corporate information & quick menus
│       │   └── WhatsAppButton.jsx # Floating pulsing quick-chat trigger
│       ├── data/
│       │   └── productsData.js # Static catalog metadata
│       └── pages/          # Page route views
│           ├── Home.jsx           # Hero, previews, stats, certifications
│           ├── About.jsx          # Vision, mission, history timeline
│           ├── Products.jsx       # Category filters & spec sheets
│           ├── Infrastructure.jsx  # Machinery inventory & process flow
│           └── Contact.jsx        # Validation form & Google maps
│
└── server/                 # Express backend (Optional/MERN expansion)
    ├── package.json        # Express, Mongoose, and CORS dependencies
    ├── server.js           # Server routes mounting and cors control
    ├── .env                # Port and MongoDB URI details
    ├── config/
    │   └── db.js           # MongoDB connection handler
    ├── controllers/
    │   ├── contactController.js # Handles contact form submissions
    │   └── productController.js # Supplies raw products JSON
    ├── models/
    │   └── Contact.js      # Contact Schema (name, email, phone, message)
    └── routes/
        └── api.js          # REST endpoints mapping
```

---

## 🚀 How to Run the Frontend (Vite + React)

The frontend is fully functional in standalone mode, drawing product data from the local store and running mock success states for form submission.

### Prerequisite
Ensure you have [Node.js](https://nodejs.org/) installed (v18 or higher recommended).

### Steps
1. Open a terminal and navigate to the `client/` folder:
   ```bash
   cd client
   ```
2. Install the necessary dependencies:
   ```bash
   npm install
   ```
3. Launch the development server:
   ```bash
   npm run dev
   ```
4. Open the displayed URL (usually `http://localhost:5173/`) in your browser to view the application.

---

## 🗄️ Enabling the Backend & MongoDB (Optional)

If you wish to switch from the standalone mock mode to saving submissions in a database, the entire backend is pre-written and configured:

1. Install MongoDB on your system or create an Atlas URI.
2. In `server/.env`, modify the `MONGODB_URI` to point to your database.
3. Open a terminal and navigate to the `server/` folder:
   ```bash
   cd server
   ```
4. Install backend dependencies:
   ```bash
   npm install
   ```
5. Launch the backend server:
   ```bash
   npm start
   ```
   *The server will run on `http://localhost:5001/`*
6. In `client/src/pages/Contact.jsx`, swap the mock submission code block to make a real axios call to the backend:
   ```javascript
   // Replace the mock setTimeout block with:
   import axios from 'axios';
   const response = await axios.post('http://localhost:5001/api/contact', formData);
   if (response.data.success) {
      setSubmitSuccess(true);
   }
   ```
