# 🎓 Ask Sanad – University Match Quiz

> A guided preference-capture quiz that helps students get better university recommendations from the SANAD AI chatbot.

**Live Demo:** [https://Nausheenkhan-git.github.io/asksanad-uni-match-quiz-chat/](https://Nausheenkhan-git.github.io/asksanad-uni-match-quiz-chat/)

**Built for:** Ask Sanad Technical Assessment (Web Development & AI Role)

---

## 🎯 The Problem

Ask Sanad's AI chatbot (SANAD) is powerful, but new students often don't know **what to ask first**. They face:

- **Choice overload** – 50+ universities to choose from
- **Blank slate syndrome** – don't know which questions matter
- **Vague queries** – "find me a good university" leads to back-and-forth clarification
- **Drop-off** – some students leave before getting useful recommendations

**The gap:** Between landing on the website and having an effective conversation with SANAD AI.

---

## 💡 The Solution

A **10-question University Match Quiz** that:

1. Collects structured student preferences (major, region, budget, scholarships, campus type, etc.)
2. Shows **3 personalized university matches** with match percentages
3. Generates a **ready-to-copy prompt** for the SANAD AI chatbot
4. Provides a seamless handoff from "exploring" to "chatting"

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| **10 preference questions** | Covers major, region, budget, scholarships, campus, research, extracurriculars, internships, class size |
| **Progress indicator** | Shows question count and percentage completion |
| **Dynamic matching engine** | Rule-based logic maps answers to university strengths |
| **Match percentage scores** | Transparent 85–98% match scores |
| **University highlights** | Brief reason + standout feature for each match |
| **AI prompt generator** | Auto-creates a detailed prompt for SANAD chat |
| **Mobile responsive** | Works on all devices |
| **Start over** | Easy quiz reset |

---

## 🖥️ Tech Stack

- **HTML5** – Semantic markup
- **CSS3** – Custom properties, flexbox, gradients, animations
- **Vanilla JavaScript** – No frameworks, no dependencies
- **GitHub Pages** – Static hosting

---

## 📁 Project Structure

```text
asksanad-uni-match-quiz-chat/
├── index.html # Main quiz interface/           
├── style.css # Styling and responsive design
├── script.js # Quiz logic and matching engine
└── README.md # This file
```
---

## 🚀 How to Run Locally

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Nausheenkhan-git/asksanad-uni-match-quiz-chat.git
   ```
2. **Navigate to the folder:**
  ```bash
  cd asksanad-uni-match-quiz-chat
  ```
3. **Open index.html in your browser:**
  - double click the file , Or
  - use the local server
   ```bash
    # Python 3
    python -m http.server 8000
    # Then visit http://localhost:8000
   ```
That's it! No build step, no dependencies.

## 🧠 How the Matching Works

The quiz uses a rule-based matching engine (easily upgradable to AI):

```javascript
const universityDB = {
  "Computer Science & IT": [
    { university: "Carnegie Mellon University Qatar", matchPercent: 96, ... },
    { university: "Texas A&M University Qatar", matchPercent: 88, ... },
    { university: "Qatar University", matchPercent: 85, ... }
  ],
  "Business & Management": [ ... ],
  "Engineering": [ ... ],
  "Medicine & Health Sciences": [ ... ]
};
```
## Logic Flow
 1. Student's field of study determines the base university set.
 2. Scholarship need adjusts match scores (+4 to +8%).
 3. Region preference adds additional recommendations if not Qatar.
 4. Top 3 matches are returned and displayed.

## 🤖 AI Integration
The generated prompt is designed to be pasted directly into the SANAD chatbot:

```Plaintext
I'm interested in Computer Science & IT, prefer studying in Qatar, with very important,I need full funding.
My budget is $10,000 - $20,000. I want extremely important top research university research opportunities,
and entrepreneurship & startups extracurriculars.
Can you recommend 3 specific universities with scholarship details, application deadlines, and admission requirements?
```

### Future Integration Options
- Auto-populate the chat input via URL parameter: ?prompt=...
- Send quiz data to analytics for continuous improvement.
- Connect to real university API for live data.

## 📊 Impact Estimate

| Metric | Before | After |
| :--- | :--- | :--- |
| **Chat completion rate** | Baseline | +15–20% estimated |
| **Back-and-forth messages** | 5–10 | 1–2 |
| **Student clarity** | Low | High |
| **Structured data collected** | None | 10 data points per student |

For Ask Sanad's 250+ students, this could mean **35–50 more successful university matches** per cycle.

## 🔮 Future Enhancements
- Save quiz results to localStorage for returning users
- Add university logos and detailed profile cards
- Connect to real university API (e.g., QS Rankings, local Qatar universities)
- A/B test quiz placement (homepage hero vs before chat)
- Add "Copy Prompt" button with clipboard API
- Multi-language support (Arabic/English)
- AI-powered matching using embeddings instead of rules

## 🧪 Testing
The prototype has been tested on:
✅ Chrome (desktop + mobile)
✅ Firefox
✅ Safari
✅ Edge

## 📝 License
This project was built as a technical assessment submission for Ask Sanad. Free to use, modify, and extend.

## 👤 Author
Nausheen Khan
- GitHub: @Nausheenkhan-git
- Project Link: https://github.com/Nausheenkhan-git/asksanad-uni-match-quiz-cha

## 🙏 Acknowledgments
- Ask Sanad for the opportunity and the inspiring mission of helping students find their dream universities
- The SANAD AI chatbot – the quiz is designed to complement, not replace, its capabilities

<div align="center">
⭐ If you found this useful, consider starring the repo! ⭐

Built with ❤️ for students everywhere

</div> 
    
