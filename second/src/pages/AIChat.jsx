import { useState } from "react";
import ReactMarkdown from "react-markdown";
import { Scale } from "lucide-react";

export default function AIAssistant() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [fileContent, setFileContent] = useState("");
  const [uploadStatus, setUploadStatus] = useState("");

  // ✅ UPDATED UPLOAD HANDLER (Vector DB)
  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploadedFile(file);
    setUploadStatus("Uploading...");

    try {
      const form = new FormData();
      form.append("file", file);

      await fetch("http://localhost:5000/api/upload", {
        method: "POST",
        body: form,
      });

      setUploadStatus(`✓ ${file.name} uploaded & indexed`);

      const systemMsg = {
        role: "system",
        content: `Document "${file.name}" uploaded. You can now ask questions about it.`,
      };

      setMessages((prev) => [...prev, systemMsg]);
    } catch (err) {
      console.error(err);
      setUploadStatus("Upload failed");
    }
  };

  const clearDocument = () => {
    setUploadedFile(null);
    setFileContent("");
    setUploadStatus("");

    const systemMsg = {
      role: "system",
      content: "Document cleared. You can upload a new one.",
    };
    setMessages((prev) => [...prev, systemMsg]);
  };

  const sendMessage = async () => {
    if (!message.trim()) return;

    const userMsg = { role: "user", content: message };
    setMessages((prev) => [...prev, userMsg]);
    setMessage("");
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message }),
      });

      const data = await res.json();

      const botMsg = { role: "assistant", content: data.reply };
      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Sorry, there was an error processing your request.",
        },
      ]);
    }

    setLoading(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        
        <h1 style={styles.title}><Scale size={36} color="#facc15"/> LawFirm AI Assistant</h1>
      </div>

      <div style={styles.uploadSection}>
        <div style={styles.uploadArea}>
          <label htmlFor="file-upload" style={styles.uploadLabel}>
            📄 Upload Document
          </label>
          <input
            id="file-upload"
            type="file"
            accept=".txt,.pdf,.doc,.docx"
            onChange={handleFileUpload}
            style={styles.fileInput}
          />

          {uploadedFile && (
            <div style={styles.fileInfo}>
              <span style={styles.fileName}>📎 {uploadedFile.name}</span>
              <button onClick={clearDocument} style={styles.clearButton}>
                ✕
              </button>
            </div>
          )}

          {uploadStatus && <span style={styles.uploadStatus}>{uploadStatus}</span>}
        </div>
      </div>

      <div style={styles.chatBox}>
        {messages.length === 0 && (
          <div style={styles.welcomeMessage}>
            <p style={styles.welcomeText}>
              👋 Welcome! Upload a document and ask me questions about it, or just ask general legal questions.
            </p>
          </div>
        )}

        {messages.map((m, i) => (
          <div
            key={i}
            style={{
              ...styles.message,
              alignSelf:
                m.role === "user"
                  ? "flex-end"
                  : m.role === "system"
                  ? "center"
                  : "flex-start",
              background:
                m.role === "user"
                  ? "#10b981"
                  : m.role === "system"
                  ? "#f59e0b"
                  : "#374151",
              color: "white",
              fontStyle: m.role === "system" ? "italic" : "normal",
            }}
          >
            <ReactMarkdown>{m.content}</ReactMarkdown>
          </div>
        ))}

        {loading && <div style={styles.loadingMessage}>Thinking...</div>}
      </div>

      <div style={styles.inputRow}>
        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder={
            uploadedFile
              ? `Ask a question about ${uploadedFile.name}...`
              : "Ask your legal question..."
          }
          style={styles.input}
        />

        <button
          onClick={sendMessage}
          style={{
            ...styles.button,
            opacity: !message.trim() ? 0.5 : 1,
            cursor: !message.trim() ? "not-allowed" : "pointer",
          }}
          disabled={!message.trim()}
        >
          Send
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "900px",
    margin: "0 auto",
    padding: 20,
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    backgroundColor: "#1f2937",
  },
  header: { marginBottom: 15 },
  title: { fontSize: 28, fontWeight: "bold", color: "#fff" },
  uploadSection: { marginBottom: 15 },
  uploadArea: { display: "flex", gap: 15, padding: 15, backgroundColor: "#374151", borderRadius: 8, flexWrap: "wrap" },
  uploadLabel: { padding: "10px 20px", backgroundColor: "#10b981", color: "white", borderRadius: 6, cursor: "pointer" },
  fileInput: { display: "none" },
  fileInfo: { display: "flex", gap: 10 },
  fileName: { color: "#fff" },
  clearButton: { background: "transparent", border: "none", color: "#ef4444", cursor: "pointer" },
  uploadStatus: { color: "#10b981" },
  chatBox: { flex: 1, padding: 15, overflowY: "auto", backgroundColor: "#111827", borderRadius: 8 },
  welcomeMessage: { textAlign: "center" },
  welcomeText: { color: "#9ca3af" },
  message: { padding: 12, borderRadius: 8, maxWidth: "70%" },
  loadingMessage: { color: "#fff" },
  inputRow: { display: "flex", marginTop: 10, gap: 10 },
  input: { flex: 1, padding: 12, borderRadius: 6, backgroundColor: "#374151", color: "#fff" },
  button: { padding: "10px 24px", borderRadius: 6, background: "#2563eb", color: "white", border: "none" },
};







