# AI Chatbot Integration Guide

This branch `feature/ai-chatbot` contains the integration of a Python FastAPI backend with the React frontend, containerized using Docker.

## Prerequisites

- **Docker Desktop**: You need to install Docker Desktop to run the containerized application. [Download here](https://www.docker.com/products/docker-desktop/).
- **Python 3.9+**: For local backend development (optional if using Docker).
- **Node.js**: For local frontend development.

## Running with Docker (Recommended)

1.  Ensure Docker Desktop is running.
2.  Open a terminal in the project root.
3.  Run the following command to build and start both services:
    ```bash
    docker-compose up --build
    ```
4.  The application will be available at:
    - Frontend: `http://localhost:5173`
    - Backend API: `http://localhost:8000`

## Running Locally (Without Docker)

If you prefer to run services individually:

### 1. Start the Backend
```bash
cd backend
# Create a virtual environment (optional but recommended)
python -m venv venv
# Windows:
.\venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run the server
uvicorn main:app --reload --port 8000
```

### 2. Start the Frontend
Open a new terminal:
```bash
# Return to root if in backend dir
cd ..
npm run dev
```
The frontend will proxy `/chat` requests to `http://localhost:8000`.

## AI Integration

Currently, the backend (`backend/main.py`) uses a **mock response**.
To integrate a real LLM (like OpenAI or Gemini):
1.  Get an API Key.
2.  Update `backend/main.py` to call the API using the `messages` received from the frontend.
3.  Install necessary SDKs (e.g., `pip install openai`).
