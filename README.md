
# AI Wiki Quiz Generator

An advanced, AI-powered platform that transforms any Wikipedia article into an interactive educational experience. This application uses the Google Gemini API to analyze content, generate structured quizzes, visualize concepts, and provide real-time assistance.

## 🚀 Features

### Tab 1: Generate Quiz
- **URL Input:** Provide any Wikipedia article URL.
- **AI Analysis:** Automatically extracts article summary, key entities (People, Organizations, Locations), and main sections using Google Search grounding.
- **Quiz Generation:** Creates 5-10 high-quality multiple-choice questions with:
  - Difficulty levels (Easy, Medium, Hard).
  - Detailed explanations for answers.
  - Related topics for further reading.
- **Take Quiz Mode:** An interactive interface to test your knowledge with real-time scoring.

### Tab 2: Past Quizzes (History)
- **Persistent Storage:** Saves generated quizzes to local storage.
- **Management:** View, revisit, or delete previous learning sessions.
- **Sorting:** Sort history by generation date (Newest or Oldest first).

### Extras: Learning Tools
- **Knowledge Assistant:** A Gemini-powered chatbot to answer follow-up questions about any topic.
- **AI Concept Visualizer:** Generates high-quality (1K/2K/4K) illustrations of complex topics using Gemini 3 Pro Image models.

## 🛠️ Technical Requirements

- **Frontend:** React (TypeScript)
- **Styling:** Tailwind CSS
- **AI Engine:** Google Gemini API (`@google/genai`)
  - **Models used:**
    - `gemini-3-pro-preview` (Quiz generation with search grounding)
    - `gemini-3-flash-preview` (Fast conversational AI)
    - `gemini-3-pro-image-preview` (High-fidelity image generation)
- **Grounding:** Google Search tool for accurate Wikipedia data retrieval.

## 💡 Prompt Design & LangChain Logic

The core of the quiz generation relies on a strictly structured prompt designed to minimize hallucinations and ensure factual grounding.

### Quiz Generation Prompt Template
```text
Find and analyze the Wikipedia article at this URL: {url}.
Generate a comprehensive quiz based on its content.

Output must be in JSON format matching this schema:
{
  "title": "Article Title",
  "summary": "Brief summary of the article",
  "key_entities": {
    "people": ["Name 1", "Name 2"],
    "organizations": ["Org 1"],
    "locations": ["Loc 1"]
  },
  "sections": ["Main section names"],
  "quiz": [
    {
      "question": "The question text",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "answer": "The correct option text exactly",
      "difficulty": "easy/medium/hard",
      "explanation": "Why this is the answer"
    }
  ],
  "related_topics": ["Topic 1", "Topic 2"]
}
Generate at least 5-10 high-quality questions.
```

## ⚙️ Local Setup

1. **Clone the repository.**
2. **Environment Variables:**
   - Ensure a valid `API_KEY` is available in your environment.
3. **Install Dependencies:**
   ```bash
   npm install
   ```
4. **Run Application:**
   ```bash
   npm run dev
   ```

## 📸 Screenshots

*(Placeholders - please add your own screenshots of the running app)*
- **Tab 1:** Quiz generation results card.
- **History View:** Sorted table of past searches.
- **Extras:** Image generation results and Chatbot conversation.

---
Developed by the AI WikiQuiz Team.
