import { useState } from "react";
import axios from "axios";
import ReactMarkdown from "react-markdown";
import "./App.css";

function App() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);

  async function generateAnswer() {
    if (!question.trim()) return;

    const newMessages = [...messages, { role: "user", text: question }];
    setMessages('Loading...');
    setMessages(newMessages);
    setQuestion("");

    try {
      const response = await axios({
        url: "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=AIzaSyCMgd7p4rViNdPk_HI-2ulf0bQiWrv7Dwk",
        method: "post",
        data: {
          contents: [{ parts: [{ text: question }] }]
        }
      });

      const text = response.data.candidates[0].content.parts[0].text;

      setMessages([...newMessages, { role: "ai", text }]);
    } catch (err) {
      console.error("Error:", err);
      setMessages([
        ...newMessages,
        { role: "ai", text: "Error fetching response. Try again!" }
      ]);
    }
  }

  return (
    <div className="container">
      <h1>NavGuru Mentor AI</h1>
      <div className="chat-box">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`message ${msg.role === "user" ? "user" : "ai"}`}
          >
            <b>{msg.role === "user" ? "You" : "AI"}:</b>{" "}
            {msg.role === "ai" ? (
              <ReactMarkdown>{msg.text}</ReactMarkdown>
            ) : (
              <span>{msg.text}</span>
            )}
          </div>
        ))}
      </div>

      <textarea
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        placeholder="Ask a question or paste code..."
        rows={3}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            generateAnswer();
          }
        }}
      ></textarea>
    </div>
  );
}

export default App;
