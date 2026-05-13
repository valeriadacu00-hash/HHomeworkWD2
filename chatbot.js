// --- 1. Question Bank Array of Objects ---
const faqDatabase = [
    { keywords: ["hours", "open", "close", "time"], answer: "The Cutesy Oven is open Monday to Saturday from 8:00 AM to 8:00 PM. We are closed on Sundays." },
    { keywords: ["menu", "food", "drink", "coffee", "bread"], answer: "We serve specialty coffee, fresh sourdough, and daily pastries. Check our Menu page for current pricing!" },
    { keywords: ["location", "where", "address"], answer: "We are located in the heart of Timișoara near the university campus." },
    // Notice I added "options" here just to be safe!
    { keywords: ["vegan", "dairy free", "allergy", "options"], answer: "Yes! We offer oat and almond milk alternatives, as well as a selection of vegan pastries." } 
];

// --- 2. DOM Elements ---
const chatForm = document.getElementById('chat-form');
const userInput = document.getElementById('user-input');
const chatWindow = document.getElementById('chat-window');

// --- 3. Text Box Submit Logic (Required for your grade) ---
chatForm.addEventListener('submit', function(event) {
    event.preventDefault(); // Stops the page from refreshing
    
    const rawText = userInput.value.trim();
    if (rawText === "") return;

    appendMessage(rawText, 'user-message');
    userInput.value = '';

    setTimeout(() => {
        const response = findAnswer(rawText.toLowerCase());
        appendMessage(response, 'bot-message');
    }, 400);
});

// --- 4. Bubble Logic (Bypassing the form entirely!) ---
const bubbles = document.querySelectorAll('.bubble-btn');

bubbles.forEach(button => {
    button.addEventListener('click', function(event) {
        event.preventDefault(); // Extra safety lock

        const questionText = this.textContent;
        
        // Immediately drop the text into the chat window
        appendMessage(questionText, 'user-message');
        
        // Generate the bot response without touching the text box or the 'Send' button
        setTimeout(() => {
            const response = findAnswer(questionText.toLowerCase());
            appendMessage(response, 'bot-message');
        }, 400);
    });
});

// --- 5. Helper Functions ---
function appendMessage(text, className) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message', className);
    messageDiv.textContent = text;
    
    chatWindow.appendChild(messageDiv);
    chatWindow.scrollTop = chatWindow.scrollHeight; // Auto-scrolls down
}

function findAnswer(query) {
    for (let item of faqDatabase) {
        if (item.keywords.some(keyword => query.includes(keyword))) {
            return item.answer;
        }
    }
    return "I'm just a bakery bot! Try asking me about our hours, location, or our menu.";
}