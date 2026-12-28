# FemWell

A women's health screening web app for PCOS and anemia risk.

> This is a screening project, not a medical diagnosis. Please consult a doctor for medical advice.

## Features

- Sign up and log in (JWT authentication)
- PCOS screening using symptoms and basic health details
- Anemia screening using blood report (CBC) values
- Each prediction is saved in the database for the logged-in user

## Tech Stack

- **Frontend:** React (Vite), Tailwind CSS, Nginx
- **Backend:** FastAPI, SQLAlchemy
- **ML:** scikit-learn (SVM)
- **Database:** PostgreSQL
- **Containers:** Docker, Docker Compose

## Run Locally

You need Docker Desktop installed and running.

1. Clone the repository

   ```
   git clone https://github.com/shubhimishra1606/FemWell
   cd FemWell
   ```

2. Create a `.env` file in the project folder

   ```
   POSTGRES_PASSWORD=choose_a_password
   SECRET_KEY=choose_a_long_random_string
   ```

   Use only letters and numbers in the password.

3. Start the app

   ```
   docker compose up -d --build
   ```

4. Open http://localhost:5173

API documentation is at http://localhost:8000/docs

To stop the app:

```
docker compose stop
```