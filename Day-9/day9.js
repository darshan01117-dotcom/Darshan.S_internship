// Day 9 - Gemini AI Chatbot
// This practice file explains the backend chat integration used by the React app.
// The Gemini API key is kept in backend environment variables and is never sent to React.

const chatEndpoint = "/api/ai/chat";

function validateMessage(message) {
    return typeof message === "string" &&
        message.trim().length > 0 &&
        message.trim().length <= 4000;
}

async function sendChatMessage(message) {
    if (!validateMessage(message)) {
        throw new Error("Enter a message containing 1 to 4000 characters.");
    }

    console.log("Send POST", chatEndpoint, "with:", message.trim());
    console.log("The backend validates input, applies rate limiting, and calls Gemini securely.");
}

await sendChatMessage("Explain React useContext in beginner-friendly terms.");
