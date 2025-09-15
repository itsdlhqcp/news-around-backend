<img width="1120" height="779" alt="Screenshot 2025-09-15 221921" src="https://github.com/user-attachments/assets/1425962d-3029-4bc0-b4fb-3227eea6664f" />

# RAG-Powered News Chatbot

A full-stack chatbot application that uses Retrieval-Augmented Generation (RAG) to answer queries about news articles with contextually relevant information.

## 🚀 Features

- **Intelligent Query Processing**: Natural language questions answered using retrieved news context
- **Real-time Chat Interface**: Interactive chat with message history and session management
- **News Article Ingestion**: Processes 50+ news articles from RSS feeds and web scraping
- **Vector-based Search**: Semantic similarity search for relevant content retrieval
- **Session Persistence**: Redis-powered chat history with session reset functionality

## 🛠️ Tech Stack

### Backend Output

<img width="1849" height="933" alt="Screenshot 2025-09-15 135544" src="https://github.com/user-attachments/assets/a0e04ce2-33a3-4c86-a1e3-0ea7454942c9" />
<img width="1865" height="927" alt="Screenshot 2025-09-15 135602" src="https://github.com/user-attachments/assets/4b1d8336-33ad-4db2-8bce-53097135e451" />
<img width="1867" height="940" alt="Screenshot 2025-09-15 135708" src="https://github.com/user-attachments/assets/1c952864-3e94-4511-b43b-3edce22ac120" />


<img width="1907" height="1019" alt="Screenshot 2025-09-15 013753" src="https://github.com/user-attachments/assets/9b153789-eac1-4d24-83b8-3e160ca4a0ff" />
<img width="1910" height="1019" alt="Screenshot 2025-09-15 014031" src="https://github.com/user-attachments/assets/128a7d7e-cefc-49cb-867a-2ac56bd75604" />


### Backend
- **Framework**: Node.js + Express
- **Database**: Redis (in-memory sessions)
- **API**: RESTful endpoints for chat and session management

### Frontend  
- **Framework**: React
- **Styling**: SCSS
- **Features**: Chat interface, message display, session controls

### AI/ML Pipeline
- **Embeddings**: Jina Embeddings (free tier)
- **Vector Store**: Chroma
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
