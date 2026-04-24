# 📝 Full Stack Todo Application

A modern, feature-rich Todo application built with React, Express, and Supabase.

## ✨ Features

- ✅ **Add, Edit, Delete Todos** - Full CRUD operations
- ✅ **Mark Complete/Incomplete** - Checkbox toggle with visual feedback
- ✅ **Due Dates** - Set and track deadlines with overdue indicators
- ✅ **Filter & Search** - Filter by status (All/Active/Completed) and search todos
- ✅ **Responsive Design** - Works perfectly on desktop, tablet, and mobile
- ✅ **Real-time Updates** - Instant UI updates after operations
- ✅ **Input Validation** - Server-side validation with helpful error messages
- ✅ **Clean UI** - Modern design with smooth animations and gradients

## 🏗️ Tech Stack

- **Frontend:** React 18, Axios, CSS3 with animations
- **Backend:** Node.js, Express.js, Supabase
- **Database:** Supabase (PostgreSQL)

## 📁 Project Structure

```
├── backend/                 # Express API server
│   ├── controllers/         # Business logic
│   ├── models/             # Data models
│   ├── routes/             # API routes
│   ├── server.js           # Main server file
│   ├── package.json        # Backend dependencies
│   └── .env                 # Environment variables
├── frontend/               # React application
│   ├── src/
│   │   ├── App.jsx         # Main component
│   │   ├── index.css       # Styles
│   │   └── main.jsx        # React entry point
│   ├── package.json        # Frontend dependencies
│   └── vite.config.js      # Vite configuration
└── README.md               # This file
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Supabase account

### 1. Clone & Install

```bash
git clone https://github.com/HarshithaSuresh567/Full-Stack-Todo-Application.git
cd Full-Stack-Todo-Application

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 2. Setup Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to **SQL Editor** and run this query:

```sql
-- Create todos table
CREATE TABLE IF NOT EXISTS todos (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  text TEXT NOT NULL,
  completed BOOLEAN DEFAULT FALSE,
  due_date TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS (Row Level Security)
ALTER TABLE todos ENABLE ROW LEVEL SECURITY;

-- Create policies for public access
CREATE POLICY "Enable read access for all users" ON todos FOR SELECT USING (true);
CREATE POLICY "Enable insert for all users" ON todos FOR INSERT WITH CHECK (true);
CREATE POLICY "Enable update for all users" ON todos FOR UPDATE USING (true);
CREATE POLICY "Enable delete for all users" ON todos FOR DELETE USING (true);

-- Create indexes for performance
CREATE INDEX idx_todos_created_at ON todos(created_at DESC);
CREATE INDEX idx_todos_completed ON todos(completed);
```

3. Get your project credentials from **Settings → API**

### 3. Environment Setup

Create `backend/.env` file:

```env
SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
PORT=5000
```

### 4. Run the Application

```bash
# Terminal 1: Start backend
cd backend
npm run dev

# Terminal 2: Start frontend
cd ../frontend
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser! 🎉

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/todos` | Get all todos (with optional `filter` and `search` query params) |
| POST | `/todos` | Create new todo |
| PUT | `/todos/:id` | Update todo text and due date |
| PATCH | `/todos/:id/toggle` | Toggle todo completion status |
| DELETE | `/todos/:id` | Delete todo |

### Query Parameters
- `filter=all|active|completed` - Filter todos by status
- `search=text` - Search todos by text content

## 🎨 UI Features

- **Responsive Design** - Adapts to all screen sizes
- **Smooth Animations** - Fade-in effects and hover transitions
- **Visual Feedback** - Completed todos are strikethrough and faded
- **Overdue Indicators** - Due dates show red when past due
- **Inline Editing** - Click edit to modify todos directly
- **Real-time Search** - Instant filtering as you type
- **Status Filters** - Quick tabs for All/Active/Completed

## 🔧 Development

### Available Scripts

```bash
# Backend
npm run dev      # Start development server with nodemon
npm start        # Start production server

# Frontend
npm run dev      # Start Vite dev server
npm run build    # Build for production
npm run preview  # Preview production build
```

### Environment Variables

**Backend (.env):**
- `SUPABASE_URL` - Your Supabase project URL
- `SUPABASE_SERVICE_ROLE_KEY` - Service role key for backend operations
- `PORT` - Server port (default: 5000)


## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

**Built with ❤️ using React, Express, and Supabase**
