# BlockForge - Postal ZK Tracking

A blockchain-based postal tracking system with zero-knowledge proofs.

## Project Structure

```
BlockForge/
├── backend/                 # FastAPI backend server
│   ├── app/
│   │   ├── main.py         # Main application entry point
│   │   ├── core/
│   │   │   ├── config.py   # Application configuration
│   │   │   └── security.py # Security utilities (SHA256 hashing)
│   │   ├── api/
│   │   │   └── health.py   # Health check endpoint
│   │   └── __init__.py
│   ├── requirements.txt     # Python dependencies
│   ├── .env.example        # Environment variables template
│   └── venv/               # Virtual environment (auto-generated)
│
├── blockchain/             # Smart contracts
│   ├── contracts/
│   │   └── DocumentRegistry.sol
│   └── hardhat.config.js
│
├── zkp/                    # Zero-knowledge proof circuits
│   ├── circuits/
│   └── README.md
│
├── frontend/               # Frontend application (to be implemented)
│   └── README.md
│
└── README.md              # This file

## Backend Setup

### Installation

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create a virtual environment:
```bash
python3 -m venv venv
```

3. Activate the virtual environment:
```bash
source venv/bin/activate  # On Linux/Mac
# or
venv\Scripts\activate     # On Windows
```

4. Install dependencies:
```bash
pip install -r requirements.txt
```

### Running the Server

Start the development server:
```bash
uvicorn app.main:app --host 0.0.0.0 --port 8001 --reload
```

The server will be available at: `http://localhost:8001`

### API Endpoints

- **GET /** - Root endpoint
  - Returns: `{"message": "Postal ZK Tracking Backend Running"}`

- **GET /health** - Health check endpoint
  - Returns: `{"status": "ok", "service": "postal-zk-tracking"}`

## Testing

Test the endpoints using curl:

```bash
# Test root endpoint
curl http://localhost:8001/

# Test health endpoint
curl http://localhost:8001/health
```

## Environment Variables

Copy `.env.example` to `.env` and configure:

```
APP_NAME=Postal ZK Tracking
APP_ENV=development
```

## Tech Stack

### Backend
- **FastAPI** - Modern Python web framework
- **Uvicorn** - ASGI server
- **Pydantic** - Data validation
- **Python-dotenv** - Environment management

### Blockchain (Planned)
- Hardhat
- Solidity

### ZKP (Planned)
- Zero-knowledge proof circuits

## Status

✅ Backend server setup complete and running
⏳ Blockchain contracts - pending implementation
⏳ ZKP circuits - pending implementation
⏳ Frontend - pending implementation
