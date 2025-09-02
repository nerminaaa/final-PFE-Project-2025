# Development Instructions

# Open a new git bash

cd cv-recommendation-backend
python -m venv venv
source venv/Scripts/activate
uvicorn app.main:app --reload

# Open a new git bash

cd main-backend
npm run dev

# Open a new git bash

cd frontend
npm start

# ⚠️ If you want to access the database from your local machine

npm run db:studio
