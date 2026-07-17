function App() {
  return (
    <div
      style={{
        backgroundColor: "#0f172a",
        color: "white",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          width: "700px",
          height: "700px",
          background: "#1e293b",
          borderRadius: "20px",
          padding: "30px",
          boxSizing: "border-box",
        }}
      >
        <h1>🤖 Nova AI</h1>

        <p>Hello, I'm Nova.</p>

        <div
          style={{
            height: "500px",
            background: "#334155",
            borderRadius: "10px",
            padding: "15px",
            marginTop: "20px",
          }}
        >
          <p>Welcome! Ask me anything.</p>
        </div>

        <div
          style={{
            display: "flex",
            marginTop: "20px",
            gap: "10px",
          }}
        >
          <input
            type="text"
            placeholder="Type your message..."
            style={{
              flex: 1,
              padding: "12px",
              borderRadius: "10px",
              border: "none",
            }}
          />

          <button
            style={{
              padding: "12px 20px",
              borderRadius: "10px",
              border: "none",
              cursor: "pointer",
            }}
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;