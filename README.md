# 🏥 Dr House (almost) - AI Medical Report Analyzer

An intelligent medical report analysis application powered by AI that helps users understand their clinical reports and get personalized medical insights using RAG (Retrieval-Augmented Generation) technology.

## Demo

![Demo Image](/demo.png)

## 🌟 Features

### 📋 Medical Report Upload & Extraction

- **File Upload**: Support for images (JPEG, PNG, WebP) and PDF documents
- **AI-Powered OCR**: Automatic extraction of medical data from uploaded reports using Google Gemini 1.5 Pro
- **Smart Image Compression**: Client-side image optimization for faster processing
- **Summary Generation**: Identifies abnormal biomarkers and generates concise summaries (100+ words)

### 💬 Intelligent Chat Interface

- **Context-Aware Conversations**: Ask questions about your medical reports
- **RAG Technology**: Retrieves relevant medical knowledge from a curated database (CMDT23)
- **Real-time Streaming**: Responses stream in real-time for better UX
- **Relevant Info Display**: Shows retrieved medical knowledge used to answer queries

### 🎨 Modern UI/UX

- **Beautiful Design**: Aesthetic color palette with navy blue (#1C223A), warm beige (#E5D4B6), and vibrant orange (#F44E1C) accents
- **Dark Mode**: Fully responsive dark mode with optimized contrast
- **Poppins Font**: Clean, modern typography throughout
- **Responsive Layout**: Adapts seamlessly to desktop, tablet, and mobile devices
- **Smooth Animations**: Elegant transitions and hover effects

## 🛠️ Technology Stack

### Frontend

- **Framework**: Next.js 14.2.2 (App Router)
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 3.4.1
- **UI Components**: Radix UI primitives
- **Icons**: Lucide React
- **Theme**: next-themes for dark mode support

### AI & Backend

- **LLM**: Google Gemini 1.5 Pro (via @ai-sdk/google)
- **Vector Database**: Pinecone for semantic search
- **RAG Implementation**: Custom retrieval pipeline with medical knowledge base
- **Streaming**: Vercel AI SDK for real-time response streaming
- **Image Processing**: Client-side compression with Canvas API

### Key Dependencies

```json
{
  "@ai-sdk/google": "^0.0.55",
  "@google/generative-ai": "^0.16.0",
  "@pinecone-database/pinecone": "^2.2.0",
  "ai": "^3.4.33",
  "next": "14.2.2",
  "react": "^18"
}
```

## 📁 Project Structure

```
almost-dr-house/
├── app/
│   ├── api/
│   │   ├── extractreportgemini/   # Report extraction endpoint
│   │   └── medichatgemini/        # Chat with RAG endpoint
│   ├── globals.css                # Global styles & theme variables
│   ├── layout.tsx                 # Root layout with Poppins font
│   └── page.tsx                   # Main application page
├── components/
│   ├── chatcomponent.tsx          # Chat interface component
│   ├── ReportComponent.tsx        # Report upload component
│   ├── messages.tsx               # Message display
│   ├── markdown.tsx               # Markdown renderer
│   └── ui/                        # Radix UI components
├── lib/
│   └── utils.ts                   # Utility functions
├── public/                        # Static assets
└── utils.ts                       # Pinecone query utilities
```

## 🔄 How It Works

### 1. Report Upload Flow

```
User uploads image/PDF → Client-side compression →
Base64 encoding → Gemini 1.5 Pro analysis →
Biomarker extraction → Summary generation →
Display in editable textarea
```

### 2. Chat Query Flow

```
User question + Report data →
Vector embedding generation →
Pinecone semantic search (CMDT23 index) →
Retrieve relevant medical knowledge →
Gemini 1.5 Pro with RAG context →
Stream response to user
```

### 3. RAG Architecture

- **Knowledge Base**: CMDT23 (Current Medical Diagnosis & Treatment 2023)
- **Vector Store**: Pinecone for fast semantic retrieval
- **Retrieval**: Top-K most relevant medical passages
- **Augmentation**: Combines patient data + retrieved knowledge + user query
- **Generation**: Gemini 1.5 Pro produces factual, context-aware responses

## 🎨 Design Philosophy

### Color Palette

- **Light Mode**:

  - Background: Soft cream (#F2EFE9)
  - Primary: Navy blue (#1C223A)
  - Secondary: Warm beige (#E5D4B6)
  - Accent: Vibrant orange (#F44E1C)

- **Dark Mode**:
  - Background: Deep navy (#1A1F36)
  - Cards: Lighter navy (#2A3150)
  - Text: Light beige
  - Accent: Bright orange

### UI Principles

- **Calming Aesthetics**: Soft colors to reduce anxiety for medical users
- **Clear Hierarchy**: Bold typography and spacing for readability
- **Subtle Shadows**: Spread shadows instead of harsh borders
- **Smooth Interactions**: Transitions and hover states for polish

## 🔐 Security & Privacy

- **Client-side Processing**: Image compression happens in the browser
- **No Data Storage**: Reports are processed in memory, not stored
- **Secure APIs**: Environment variables for sensitive keys
- **Content Safety**: Gemini safety settings configured for medical content

## 📝 API Endpoints

### POST `/api/extractreportgemini`

Extracts medical data from uploaded reports.

**Request:**

```json
{
  "base64": "data:image/jpeg;base64,..."
}
```

**Response:**

```
Plain text summary of medical report
```

### POST `/api/medichatgemini`

Processes chat queries with RAG.

**Request:**

```json
{
  "messages": [...],
  "data": {
    "reportData": "Patient report summary..."
  }
}
```

**Response:**

```
Streaming text response with medical insights
```

## 📄 License

This project is private and not licensed for public use.

## ⚠️ Disclaimer

**Important**: This application is for informational purposes only and should not be used as a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.

## 🙏 Acknowledgments

- **Google Gemini**: For powerful AI capabilities
- **Pinecone**: For vector database infrastructure
- **Vercel AI SDK**: For streaming implementations
- **Radix UI**: For accessible component primitives
- **CMDT**: For comprehensive medical knowledge base
