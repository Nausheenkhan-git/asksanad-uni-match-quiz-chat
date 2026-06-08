const questions = [
  {
    text: "What field of study are you most passionate about?",
    options: ["Computer Science & IT", "Business & Management", "Engineering", "Medicine & Health Sciences", "Humanities & Social Sciences", "Natural Sciences", "Arts & Design"]
  },
  {
    text: "Which region would you like to study in?",
    options: ["Qatar", "United States/Canada", "United Kingdom/Europe", "Asia (UAE, Singapore, Malaysia)", "Australia/New Zealand", "Open to any"]
  },
  {
    text: "What's your preferred university size?",
    options: ["Large (20,000+ students)", "Medium (5,000-20,000)", "Small (under 5,000)", "No preference"]
  },
  {
    text: "How important are scholarships to you?",
    options: ["Very important - I need full funding", "Important - partial scholarship needed", "Nice to have", "Not important"]
  },
  {
    text: "What's your annual budget range (tuition + living)?",
    options: ["Under $10,000", "$10,000 - $20,000", "$20,000 - $40,000", "$40,000 - $60,000", "$60,000+", "Scholarship dependent"]
  },
  {
    text: "What type of campus environment do you prefer?",
    options: ["Urban city campus", "Suburban campus", "Rural/traditional campus", "Modern purpose-built campus (like Education City)", "No preference"]
  },
  {
    text: "How important is research output and faculty reputation?",
    options: ["Extremely important - top research university", "Somewhat important", "Not important - teaching focused is fine"]
  },
  {
    text: "What extracurricular opportunities matter to you?",
    options: ["Sports & athletics", "Arts & culture", "Entrepreneurship & startups", "Community service", "Student government", "All of the above"]
  },
  {
    text: "Do you need internship or co-op opportunities?",
    options: ["Essential - need work experience", "Important but not required", "Not a priority"]
  },
  {
    text: "What's your preferred class size and teaching style?",
    options: ["Small classes (<30 students) with professor interaction", "Mixed sizes with discussion sections", "Large lectures are fine", "No preference"]
  }
];

let currentQuestion = 0;
let answers = [];

function buildQuestion() {
  const q = questions[currentQuestion];
  document.getElementById('question-text').innerText = q.text;
  
  // Update counter
  document.getElementById('question-counter').innerText = `Question ${currentQuestion + 1} of ${questions.length}`;
  
  const percentComplete = ((currentQuestion) / questions.length) * 100;
  document.getElementById('progress-percent').innerText = `${Math.round(percentComplete)}%`;
  document.getElementById('progress-bar').style.width = `${percentComplete}%`;
  
  const container = document.getElementById('options-container');
  container.innerHTML = '';
  
  q.options.forEach(opt => {
    const btn = document.createElement('button');
    btn.innerText = opt;
    btn.classList.add('option-btn');
    btn.onclick = () => selectAnswer(opt);
    container.appendChild(btn);
  });
}

function selectAnswer(answer) {
  answers.push(answer);
  if (currentQuestion + 1 < questions.length) {
    currentQuestion++;
    buildQuestion();
  } else {
    // Complete the progress bar
    document.getElementById('progress-bar').style.width = '100%';
    document.getElementById('progress-percent').innerText = '100%';
    showResults();
  }
}

function showResults() {
  document.getElementById('question-container').style.display = 'none';
  const resultDiv = document.getElementById('result-container');
  resultDiv.style.display = 'block';
  
  const matches = generateMatches(answers);
  
  // Debug: log matches to console
  console.log('Generated matches:', matches);
  
  const matchesHtml = matches.map(m => {
    // Make sure all properties exist with fallbacks
    const uniName = m.university || m.name || 'University';
    const matchPercent = m.matchPercent || m.match || 85;
    const reason = m.reason || 'Based on your preferences';
    const highlight = m.highlight || 'Great opportunity for your field';
    
    return `
      <div class="match-card">
        <strong>${uniName}</strong>
        <div class="match-percent">${matchPercent}% Match</div>
        <div class="match-reason">${reason}</div>
        <div class="match-reason">🏆 ${highlight}</div>
      </div>
    `;
  }).join('');
  
  document.getElementById('matches').innerHTML = matchesHtml;
  
  // Generate smart AI prompt based on answers
  const promptText = generateAIPrompt(answers);
  document.getElementById('ai-prompt').innerText = promptText;
  
  document.getElementById('restart-btn').onclick = () => {
    answers = [];
    currentQuestion = 0;
    document.getElementById('question-container').style.display = 'block';
    resultDiv.style.display = 'none';
    buildQuestion();
  };
}

function generateMatches(answers) {
  const field = answers[0];
  const region = answers[1];
  const scholarship = answers[3];
  
  // Comprehensive university database with correct property names
  const universityDB = {
    "Computer Science & IT": [
      { 
        university: "Carnegie Mellon University Qatar", 
        matchPercent: 96, 
        reason: "Top-ranked CS program in Education City with world-class faculty", 
        highlight: "Partnership with Google & Microsoft, strong industry connections" 
      },
      { 
        university: "Texas A&M University Qatar", 
        matchPercent: 88, 
        reason: "Strong computer engineering program with CS minor options", 
        highlight: "Research opportunities in AI and cybersecurity" 
      },
      { 
        university: "Qatar University", 
        matchPercent: 85, 
        reason: "Comprehensive CS program with generous scholarship opportunities", 
        highlight: "Lowest tuition in Qatar + government scholarships available" 
      }
    ],
    "Business & Management": [
      { 
        university: "Georgetown University Qatar", 
        matchPercent: 94, 
        reason: "Top-tier economics and international business program", 
        highlight: "Global alumni network in finance and consulting" 
      },
      { 
        university: "HEC Paris in Qatar", 
        matchPercent: 91, 
        reason: "World-renowned business school with strategic management focus", 
        highlight: "Luxury brand management and entrepreneurship specializations" 
      },
      { 
        university: "Qatar University - College of Business", 
        matchPercent: 87, 
        reason: "AACSB accredited with strong local industry connections", 
        highlight: "Internship opportunities with Qatar's top companies" 
      }
    ],
    "Engineering": [
      { 
        university: "Texas A&M University Qatar", 
        matchPercent: 98, 
        reason: "Top-ranked engineering programs in chemical, petroleum, electrical, and mechanical", 
        highlight: "Direct pathway to main campus in College Station" 
      },
      { 
        university: "Carnegie Mellon University Qatar", 
        matchPercent: 89, 
        reason: "Strong electrical and computer engineering programs", 
        highlight: "Interdisciplinary projects with computer science" 
      },
      { 
        university: "Qatar University", 
        matchPercent: 86, 
        reason: "ABET-accredited engineering programs", 
        highlight: "Research centers focused on energy and sustainability" 
      }
    ],
    "Medicine & Health Sciences": [
      { 
        university: "Weill Cornell Medicine-Qatar", 
        matchPercent: 97, 
        reason: "Cornell University's prestigious medical program in Doha", 
        highlight: "US medical degree taught by Cornell faculty" 
      },
      { 
        university: "Qatar University - Health Cluster", 
        matchPercent: 90, 
        reason: "Comprehensive health programs including pharmacy, dentistry, and public health", 
        highlight: "Clinical training at Hamad Medical Corporation" 
      },
      { 
        university: "University of Calgary Qatar", 
        matchPercent: 88, 
        reason: "Excellence in nursing and health sciences", 
        highlight: "Canadian curriculum with international accreditation" 
      }
    ]
  };
  
  // Get matches for the selected field, or default to CS if field not found
  let matches = universityDB[field] || universityDB["Computer Science & IT"];
  
  // Make a copy so we don't modify the original
  matches = JSON.parse(JSON.stringify(matches));
  
  // Adjust match percentages based on scholarship need
  if (scholarship && scholarship.includes("Very important")) {
    matches = matches.map(m => ({
      ...m,
      matchPercent: Math.min(100, m.matchPercent + 8),
      reason: m.reason + ". Excellent scholarship opportunities available for international students."
    }));
  } else if (scholarship && scholarship.includes("Important")) {
    matches = matches.map(m => ({
      ...m,
      matchPercent: Math.min(100, m.matchPercent + 4),
      reason: m.reason + ". Merit-based scholarships and financial aid options exist."
    }));
  }
  
  // Add note about region if not Qatar
  if (region !== "Qatar" && region !== "Open to any") {
    matches.push({ 
      university: `Top universities in ${region}`, 
      matchPercent: 75, 
      reason: `Based on your preference to study in ${region}`, 
      highlight: "Ask SANAD AI for specific recommendations in this region" 
    });
  }
  
  // Return top 3 matches
  return matches.slice(0, 3);
}

function generateAIPrompt(answers) {
  const field = answers[0] || "my field";
  const region = answers[1] || "any region";
  const scholarship = answers[3] || "scholarships";
  const budget = answers[4] || "flexible budget";
  const research = answers[6] || "research opportunities";
  const extracurricular = answers[7] || "extracurriculars";
  
  return `I'm interested in ${field}, prefer studying in ${region}, with ${scholarship.toLowerCase()}. My budget is ${budget}. I want ${research.toLowerCase()}, and ${extracurricular.toLowerCase()}. Can you recommend 3 specific universities with scholarship details, application deadlines, and admission requirements?`;
}

// Make sure we have a restart button handler even if it doesn't exist yet
document.addEventListener('DOMContentLoaded', () => {
  buildQuestion();
  
  // Handle restart button if it exists
  const restartBtn = document.getElementById('restart-btn');
  if (restartBtn) {
    restartBtn.onclick = () => {
      answers = [];
      currentQuestion = 0;
      document.getElementById('question-container').style.display = 'block';
      document.getElementById('result-container').style.display = 'none';
      buildQuestion();
    };
  }
});