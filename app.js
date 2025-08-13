function startChat() {
    document.getElementById('welcomeScreen').classList.add('hidden');
    document.getElementById('chatScreen').classList.remove('hidden');
    addMessage("Hello! 😊 How can I help you today?", "bot");
  }
  
  function addMessage(text, sender) {
    const chatBox = document.getElementById("chatBox");
    const message = document.createElement("div");
    message.classList.add("chat-message", sender);
    message.innerText = text;
    chatBox.appendChild(message);
    chatBox.scrollTop = chatBox.scrollHeight;
  }
  
  function sendMessage() {
    const input = document.getElementById("userInput");
    const text = input.value.trim();
    if (text === "") return;
    
    addMessage(text, "user");
    input.value = "";
  
    setTimeout(() => {
      const response = getBotResponse(text);
      addMessage(response, "bot");
    }, 600);
  }
  
  function getBotResponse(input) {
    input = input.toLowerCase();
    if (input.includes("reservation")) return "Yes, your reservation is confirmed!";
    if (input.includes("available")) return "We are available on May 17th, 6pm - 8:30pm.";
    return "I'm sorry, I didn't understand that. 🤖";
  }
  function triggerPDF() {
    document.getElementById('pdfInput').click();
  }
  
  function handlePDFUpload() {
    const input = document.getElementById('pdfInput');
    const file = input.files[0];
  
    if (file && file.type === "application/pdf") {
      addMessage(`📄 Uploaded: ${file.name}`, "user");
      
      // Simulate bot acknowledgment
      setTimeout(() => {
        addMessage("Thanks! I’ve received your PDF file.", "bot");
      }, 500);
  
      // Optional: You can send it to a backend here using FormData + fetch
    } else {
      alert("Please upload a valid PDF file.");
    }
  
    input.value = ""; // Reset input
  }
  