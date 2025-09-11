# Personal Finance Tracker

Personal Finance Tracker is a full-stack web application designed to help users efficiently manage their income, expenses, and savings. The platform provides an intuitive interface to add transactions, categorize expenses, and visualize spending habits through interactive charts.

The frontend is built with React + Vite and deployed on Vercel, while the backend is powered by Node.js, Express, and MongoDB Atlas, deployed on Render. Secure API integration ensures smooth communication between client and server.

---

## Features

- View all transactions
- Add, edit, and delete transactions
- Filter by type (Income/Expense)
- Dashboard with animated charts
- Responsive, modern UI (black & blue theme)
- Data stored securely in MongoDB Atlas

---

## Folder Structure

```
Personal Finance Tracker/
│
├── personal_finance_tracker/      # Frontend (React)
│   ├── src/
│   │   ├── App.jsx
│   │   ├── AppRoutes.jsx
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── AddPage.jsx
│   │   │   ├── EditPage.jsx
│   │   │   ├── DeletePage.jsx
│   │   │   └── Main.jsx
│   │   └── ...
│   └── ...
│
├── Server/                       # Backend (Express)
│   ├── index.js
│   ├── db.js
│   ├── Model/
│   │   └── Transaction.js
│   ├── .env
│   └── package.json
│
└── README.md
```

---

## Full Setup Instructions

### 1. **Clone the repository**

```bash
git clone https://github.com/yourusername/personal-finance-tracker.git
cd personal-finance-tracker
```

---

### 2. **Setup Backend (Server folder)**

1. Go to the Server folder:
    ```bash
    cd Server
    ```

2. Install dependencies:
    ```bash
    npm install
    ```

3. Create a `.env` file with your MongoDB Atlas URI:
    ```
    MONGODB_URI=your-mongodb-atlas-connection-string
    ```

4. Start the server:
    ```bash
    npm start
    ```
    The backend runs on `http://localhost:5000`.

---

### 3. **Setup Frontend (personal_finance_tracker folder)**

1. Go to the frontend folder:
    ```bash
    cd ../personal_finance_tracker
    ```

2. Install dependencies:
    ```bash
    npm install
    ```

3. Start the React app:
    ```bash
    npm run dev
    ```
    The frontend runs on `http://localhost:5173`.

---

### 4. **Connect Frontend and Backend**

- Make sure the backend server is running (`http://localhost:5000`).
- The frontend will automatically fetch and send data to the backend endpoints for transactions.

---

### 5. **Environment Variables**

- Backend: Add your MongoDB Atlas connection string in `Server/.env` as `MONGODB_URI`.
- Frontend: No environment variables required for basic setup.

---

### 6. **Access the App**

- Open your browser and go to `http://localhost:5173` for the landing page.
- Click **Dashboard** to view, add, edit, or delete transactions.

---

## Tech Stack

- **Frontend:** React, Framer Motion, Chart.js, Tailwind CSS
- **Backend:** Express, Mongoose, MongoDB Atlas
- **Other:** dotenv, cors, body-parser

---

## Troubleshooting

- If you see errors about missing modules, run `npm install` in both `Server` and `personal_finance_tracker` folders.
- For MongoDB connection issues, double-check your `.env` file and connection string.
- Make sure both servers are running on their respective ports.

---

## License

MIT

---
