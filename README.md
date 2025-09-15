<img width="1120" height="779" alt="Screenshot 2025-09-15 221921" src="https://github.com/user-attachments/assets/1425962d-3029-4bc0-b4fb-3227eea6664f" />

# RAG-Powered News Chatbot

A full-stack chatbot application that uses Retrieval-Augmented Generation (RAG) to answer queries about news articles with contextually relevant information.

## 🚀 Features

- **Intelligent Query Processing**: Natural language questions answered using retrieved news context
- **Real-time Chat Interface**: Interactive chat with message history and session management
- **News Article Ingestion**: Processes ~50 news articles from RSS feeds and web scraping
- **Vector-based Search**: Semantic similarity search for relevant content retrieval
- **Session Persistence**: Redis-powered chat history with session reset functionality

## 🛠️ Tech Stack

### Backend
- **Framework**: Node.js + Express
- **Database**: Redis (in-memory sessions), MySQL (optional persistence)
- **API**: RESTful endpoints for chat and session management

### Frontend  
- **Framework**: React
- **Styling**: SCSS
- **Features**: Chat interface, message display, session controls

### AI/ML Pipeline
- **Embeddings**: Jina Embeddings (free tier)
- **Vector Store**: Qdrant/Chroma/FAISS
- **LLM**: Google Gemini (free trial)
- **RAG Pipeline**: Custom implementation for document retrieval and generation

## 📋 System Architecture

```
News Sources → Data Pipeline → Embeddings → Vector Store
     ↓              ↓            ↓           ↓
User Query → Query Embedding → Similarity Search → Context Retrieval
     ↓                                              ↓
Frontend ← Backend API ← LLM Generation ← Retrieved Context
```

## 🔧 Installation & Setup

```bash
# Clone repository
git clone <your-repo-url>
cd rag-news-chatbot

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Add your Gemini API key, Redis config, etc.

# Start Redis server
redis-server

# Run the application
npm run dev
```

## 📊 Performance & Caching

- **Session Caching**: Redis for fast message history retrieval
- **Vector Search**: Optimized similarity search with configurable top-k results
- **Response Streaming**: Real-time message display with typing indicators

## 📝 Usage

1. Start a new chat session
2. Ask questions about current news topics
3. System retrieves relevant articles and generates contextual answers
4. View conversation history and reset sessions as needed

## 🎯 Key Capabilities

- Answers questions using current news context
- Maintains conversation continuity across sessions  
- Provides source-attributed responses
- Handles follow-up questions with context awareness

---

Built for Voosh Full Stack Developer Assignment
