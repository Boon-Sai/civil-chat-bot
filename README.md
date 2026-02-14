# Civil Chatbot

An AI-powered assistant specialized in Civil Engineering, designed to help students and professionals with quick answers, calculations, and concept explanations.

## Features
- **Expert AI Assistant**: Powered by Groq (Llama 3) for accurate civil engineering responses.
- **Modern Chat Interface**: Clean, dark-themed UI built with React.
- **Rich Text Support**: Responses include bold headings, lists, and code blocks.
- **Direct Access**: No login required – just start chatting.

## Tech Stack
- **Frontend**: React, Vite, Lucide React (Icons), React Markdown
- **Backend**: Python, FastAPI, Groq API

## Getting Started

### Prerequisites
- Node.js & npm
- Python 3.12+ (managed via `uv` or `pip`)
- A Groq API Key

### 1. Backend Setup
Navigate to the backend folder:
```bash
cd backend
```

Create a `.env` file:
```env
GROQ_API_KEY=your_groq_api_key_here
MODEL_NAME=llama-3.1-8b-instant
```

Install dependencies and run:
```bash
# Using uv (recommended)
uv sync
uv run main.py

# OR using pip
pip install -r requirements.txt
python main.py
```
*Backend runs on `http://localhost:8000`*

### 2. Frontend Setup
Navigate to the frontend folder:
```bash
cd frontend
```

Install dependencies and run:
```bash
npm install
npm run dev
```
*Frontend runs on `http://localhost:5173`*

## Usage
1. Open the frontend URL in your browser.
2. Click **"Start Chatting"**.
3. Ask questions like:
   - *"Explain the types of loads in a building"*
   - *"What is a truss?"*
   - *"Calculate the volume of a beam 3m x 0.5m x 0.5m"*

## License
This project is for educational purposes.
