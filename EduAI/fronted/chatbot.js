function addUserMessage(message) {
    const chatArea = document.getElementById("chatArea");
    const userMsg = document.createElement("p");
    userMsg.className = "user-msg";
    userMsg.textContent = "👤: " + message;
    chatArea.appendChild(userMsg);
    chatArea.scrollTop = chatArea.scrollHeight;
}

function addBotMessage(message) {
    const chatArea = document.getElementById("chatArea");
    const botMsg = document.createElement("p");
    botMsg.className = "bot-msg";
    botMsg.textContent = "🤖: " + message;
    chatArea.appendChild(botMsg);
    chatArea.scrollTop = chatArea.scrollHeight;
}

document.getElementById("sendBtn")?.addEventListener("click", async function () {
    const input = document.getElementById("userInput").value;
    if (!input) return;

    addUserMessage(input);
    document.getElementById("userInput").value = "";

    addBotMessage("... جاري التفكير 🤔");

    try {
        let response = await fetch("http://127.0.0.1:5000/api/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ message: input }),
        });

        let data = await response.json();
        let botReplies = document.getElementsByClassName("bot-msg");
        botReplies[botReplies.length - 1].textContent = "🤖: " + data.reply;
    } catch (err) {
        addBotMessage("❌ حصل خطأ في الاتصال بالسيرفر.");
    }
});
