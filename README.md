# Neural RAG
WebSite:- [Neural Rag](https://neural-rag.vercel.app/)

Neural RAG is an advanced Agentic Retrieval-Augmented Generation (RAG) platform built with Next.js and LangGraph. It allows users to upload documents (PDF, TXT, MD, DOCX), chunk and embed them using Google Gemini, store vectors in Pinecone, and interact with the data through a sophisticated chat interface with Human-in-the-Loop (HITL) capabilities.

## Features

- **Multi-format Document Upload**: Support for PDF, TXT, Markdown, and DOCX files.
- **Agentic RAG Pipeline**: Built with LangGraph, featuring a Supervisor agent, Ingestion, Retrieval, and Generation sub-agents.
- **Human-in-the-Loop (HITL)**: Inspect the RAG pipeline step-by-step, review retrieved context, adjust parameters, and override generation.
- **High-Performance Vector Search**: Powered by Pinecone vector database.
- **Modern UI/UX**: Premium aesthetic with dark mode, glassmorphism, and smooth animations using Framer Motion.
- **Secure Authentication**: Google OAuth and Credentials login powered by Auth.js (NextAuth v5).
- **Relational Database**: PostgreSQL powered by **Supabase** and managed via Prisma ORM.

## Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **AI & Orchestration**: [LangChain](https://js.langchain.com/) & [LangGraph](https://langchain-ai.github.io/langgraphjs/)
- **LLM & Embeddings**: Google Gemini (`gemini-2.5-flash`, `text-embedding-004`)
- **Vector Database**: [Pinecone](https://www.pinecone.io/)
- **Relational Database**: [Supabase](https://supabase.com/) (PostgreSQL)
- **ORM**: [Prisma](https://www.prisma.io/)
- **Authentication**: [Auth.js](https://authjs.dev/) (NextAuth v5)
- **Styling**: Vanilla CSS with modern custom properties

## Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/Aakash-Kumawat-621/NEURAL-RAG.git
cd NEURAL-RAG
```

### 2. Install dependencies
```bash
npm install
```

### 3. Environment Variables
Create a `.env.local` file in the root directory and add the following variables:
```env
# Google AI
GOOGLE_API_KEY=your_gemini_api_key

# Pinecone
PINECONE_API_KEY=your_pinecone_api_key
PINECONE_INDEX=rag-education
PINECONE_HOST=your_pinecone_host_url

# NextAuth
NEXTAUTH_SECRET=your_nextauth_secret
NEXTAUTH_URL=http://localhost:3000

# Google OAuth
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
```

Create a `.env` file in the root directory for your Supabase Database URL:
```env
DATABASE_URL="postgresql://postgres.[project-ref]:[password]@aws-1-ap-southeast-2.pooler.supabase.com:5432/postgres?pgbouncer=true"
```

### 4. Database Setup
Push the Prisma schema to your Supabase PostgreSQL database:
```bash
npx prisma db push
```

### 5. Run the development server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the application.

## Deployment

This project is fully optimized for deployment on **Vercel**. Since it uses Serverless/Edge functions, the Supabase PostgreSQL database provides a perfect serverless-compatible relational data store. Make sure to set all environment variables in your Vercel Project Settings before deploying.
