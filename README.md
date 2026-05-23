[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/c4wSHrp5)
[![Open in Visual Studio Code](https://classroom.github.com/assets/open-in-vscode-2e0aaae1b6195c2367325f4f02e2d04e9abb55f0b24a779b69b11b9e10269abc.svg)](https://classroom.github.com/online_ide?assignment_repo_id=23789080&assignment_repo_type=AssignmentRepo)

# StudySync

Here are the [Figma designs.](https://www.figma.com/design/zEsawLYCeYfgm63YY7D5lV/StudySync?node-id=10-46&t=FkxeJhT1pVCwYOH5-1).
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

We are using a local database for now. If you have Homebrew installed:

```bash
brew install postgresql@16
brew services start postgresql@16
createdb studysync
```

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
## Components

### PublicNavbar
Located in `frontend/src/components/anon/PublicNavbar.tsx`

A responsive navbar for unauthenticated users. Includes links to Browse Sessions and About, along with Log In and Sign Up buttons. Collapses into a hamburger menu on mobile.


Open [localhost:8000/admin/](http://localhost:8000/admin/) and log in with the superuser account you created to access the database.

### To run the app:

Cd into the frontend and backend in two separate terminals, and `run npm run dev` and `python manage.py runserver` respectively.
The app will run on localhost:3000/.
