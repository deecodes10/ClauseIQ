# ClauseIQ — Contract Management System

ClauseIQ is a full-stack contract management application designed to simplify the creation, management and approval of business contracts through a centralized dashboard.

Built using React, FastAPI and SQLite, the application provides a responsive interface, RESTful API integration and persistent database storage.

## Features

- **Dashboard:** Real-time statistics for total, approved, pending and rejected contracts.
- **Contract Management:** Create, view, edit and delete contracts.
- **Approval Workflow:** Approve or reject contracts directly from the management interface.
- **Database Persistence:** Store and retrieve contract information using SQLite.
- **REST API Integration:** Seamless communication between frontend and backend.
- **Responsive UI:** Clean and user-friendly interface with reusable React components.

## Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| JavaScript | Application logic and state management |
| CSS3 | Styling and responsive design |
| FastAPI | Backend development |
| Python | Server-side programming |
| SQLite | Database management |
| Pydantic | Request data validation |
| Vite | Frontend development environment |
| Lucide React | UI icons |
| Git & GitHub | Version control |

## System Architecture

```text
React Frontend
      |
      | HTTP Requests / JSON
      |
FastAPI Backend
      |
      | SQL Queries
      |
SQLite Database
```

## REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /contracts | Retrieve all contracts |
| POST | /contracts | Create a new contract |
| PUT | /contracts/{id} | Update contract details or status |
| DELETE | /contracts/{id} | Delete a contract |

## Project Structure

```text
ClauseIQ/
├── backend/
│   ├── main.py
│   ├── database.py
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Sidebar.jsx
│   │   │   ├── StatsCard.jsx
│   │   │   └── ContractForm.jsx
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.css
│   └── package.json
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/deecodes10/ClauseIQ.git
cd ClauseIQ
```

### 2. Start the backend

```bash
python -m venv venv
```

Activate the virtual environment on Windows:

```powershell
.\venv\Scripts\Activate.ps1
```

Install dependencies and start the server:

```bash
pip install -r backend/requirements.txt
cd backend
uvicorn main:app --reload
```

Backend URL: http://127.0.0.1:8000

API Documentation: http://127.0.0.1:8000/docs

### 3. Start the frontend

Open a separate terminal from the project root:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL: http://localhost:5173

The SQLite database is automatically initialized when the backend starts.

## Key Learning Outcomes

- Full-stack application development
- RESTful API design and implementation
- React components, props and hooks
- Asynchronous JavaScript programming
- CRUD operations and SQL queries
- Frontend and backend integration
- Database persistence and state management
- Responsive user interface development

## Future Enhancements

- User authentication and role-based access
- Contract document uploads
- Automated expiry notifications
- Advanced search and filtering
- AI-powered contract analysis

## Author

**Dhanashree Pawar**

GitHub: [deecodes10](https://github.com/deecodes10)

Developed as a full-stack portfolio project to explore contract lifecycle management and modern web application development.