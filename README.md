[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/c4wSHrp5)
[![Open in Visual Studio Code](https://classroom.github.com/assets/open-in-vscode-2e0aaae1b6195c2367325f4f02e2d04e9abb55f0b24a779b69b11b9e10269abc.svg)](https://classroom.github.com/online_ide?assignment_repo_id=23789080&assignment_repo_type=AssignmentRepo)

# StudySync
StudySync is a web application designed to help students connect with peers, create study groups, and collaborate effectively. Users can browse available study sessions, create their own sessions, join sessions hosted by others, manage their academic profiles, and review study partners. The platform aims to make finding study opportunities easier while fostering collaboration among students enrolled in similar courses.

Here are the [Figma designs.](https://www.figma.com/design/zEsawLYCeYfgm63YY7D5lV/StudySync?node-id=10-46&t=FkxeJhT1pVCwYOH5-1).

## Features

- User authentication (register, login, logout)
- Browse and search study sessions by subject, date, time, and location type
- Create and join study sessions
- User profiles with bio, major, school, availability, and enrolled courses
- Reviews and ratings for study partners
- Authenticated and public navbar with role-based rendering
  
## Setup:

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Runs on [localhost:3000](http://localhost:3000).

Code quality:

- Format with Prettier: `npm run format`
- Lint check: `npm run lint`

### Backend

```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
```

#### PostgreSQL Setup

**Mac (Homebrew):**
We are using a local database for now. If you have Homebrew installed:

```bash
brew install postgresql@16
brew services start postgresql@16
createdb studysync
```

**Windows:**
1. Download and install PostgreSQL 16 from https://www.postgresql.org/download/windows/
2. During the installation, make sure to keep the default port (5432) and set a password.
3. Open a terminal and run:
```bash
psql -U postgres -c "CREATE DATABASE studysync;"

#### Configure your `.env`

The `.env.example` in `backend/` is a template. Copy it and fill in your own values.

For your PostgreSQL user, run:

```bash
whoami
```

Use that as the `POSTGRES_USER` value. Leave the password blank.

#### Run the backend

From the `backend/` folder with your virtual environment active:

```bash
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```
## To Run the App :
Cd into the frontend and backend in two separate terminals, and `run npm run dev` and `python manage.py runserver` respectively. The app will run on localhost:3000/.

**Terminal 1 (frontend):**
```bash
cd frontend
npm run dev
```

**Terminal 2 (backend):**
```bash
cd backend
source venv/bin/activate   # Mac
venv\Scripts\activate      # Windows
python manage.py runserver
```

The app will now run on [localhost:3000](http://localhost:3000).

## Technologies Used

- **Frontend:** React, TypeScript, Tailwind CSS v4.0, Vite
- **Backend:** Python, Django
- **Database:** PostgreSQL
- **Design & Tools:** Figma, Git, GitHub, Sonnet 4.6, ChatGPT

## Project Structure

```
studysync/
├── frontend/
│   ├── public/               # Images and icons
│   ├── src/
│   │   ├── api/              # API call definitions
│   │   ├── assets/           # Static assets
│   │   ├── components/
│   │   │   ├── anon/         # Public components (navbar, login, signup)
│   │   │   └── auth/         # Authenticated components (auth navbar)
│   │   ├── pages/
│   │   │   └── anon/         # Public pages (login, signup, browse sessions)
│   │   ├── App.tsx
│   │   └── main.tsx
│   └── index.html
└── backend/
    ├── courses/              # Courses Django app
    │   ├── models.py
    │   ├── views.py
    │   └── admin.py
    ├── sessions/             # Sessions Django app
    │   ├── models.py
    │   ├── views.py
    │   ├── serializers.py
    │   └── urls.py
    ├── studysync_backend/    # Django project settings
    │   ├── settings.py
    │   └── asgi.py
    ├── manage.py
    └── requirements.txt
```

## Database Models

| Model | Description | Key Fields |
|-------|-------------|------------|
| User | Built-in Django user model | first_name, last_name, email, password |
| StudySession | A study session | title, course, session_date, start_time, end_time, location_type, max_members |
| SessionMembership | Tracks who joined which session | user, session, join_date |
| Course | A course like CS110 | course_code, course_name, subject |

## Team Members

| Name | GitHub |
|------|--------|
| Natalie | [@ngrigorian1](https://github.com/ngrigorian1) |
| Neha | [@nlloy005-commits](https://github.com/nlloy005-commits) |
| Heli | [@helivagh](https://github.com/helivagh) |

# Team Member Contributions
## Natalie Grigorian
- Backend API development
- Authentication endpoints
- Session endpoints
- Profile endpoints
- Sessions and Reviews page modal creations
## Neha Lloyd
- Frontend UI development
- Session browsing and filtering
- User experience improvements
- Testing and bug fixes
## Heli Vaghasia
- Database schema design
- Dashboard implementation
- Created multiple reusable components for Browse Sessions, Dashboard, and SignUp/LogIn pages
- Dashboard page modal creation for Up Next card
- Documentation and project coordination

# AI Usage
## ChatGPT/Claude was used for various unimportant parts of the project such as:
- Explain programming concepts and debugging errors
- Assist with how to break down frontend and backend implementation into smaller issues
- Suggest UI improvements and component structures

All AI-generated suggestions were reviewed, tested, and modified by team members before being incorporated into the project. Final design decisions, implementation choices, testing, and project requirements were completed by the development team.
