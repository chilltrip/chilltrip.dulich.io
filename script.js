const toggleBtn = document.getElementById("chat-toggle");
const chatWindow = document.querySelector(".chat-window");
const chatLog = document.getElementById("chat-log");
const chatInput = document.getElementById("chat-input");

toggleBtn.addEventListener("click", () => {
  chatWindow.style.display = chatWindow.style.display === "none" ? "block" : "none";
  if (chatLog.innerHTML.trim() === "") {
    addBotMsg("🌸 Xin chào! Mình là trợ lý Athu. Bạn cần tư vấn gì về chuyến đi?");
  }
});

chatInput.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    const input = chatInput.value.trim();
    if (!input) return;

    addUserMsg(input);
    chatInput.value = "";
    setTimeout(() => replyToUser(input), 500);
  }
});

function addUserMsg(text) {
  chatLog.innerHTML += `<p class="user">Bạn: ${text}</p>`;
  chatLog.scrollTop = chatLog.scrollHeight;
}

function addBotMsg(text) {
  chatLog.innerHTML += `<p>${text}</p>`;
  chatLog.scrollTop = chatLog.scrollHeight;
}

function replyToUser(input) {
  const lower = input.toLowerCase();
  if (lower.includes("giá vé") && lower.includes("đà lạt")) {
    addBotMsg("🎫 Vé đi Đà Lạt hiện từ 250.000đ - 350.000đ tuỳ hãng xe nhé bạn.");
  } else if (lower.includes("đặt phòng")) {
    addBotMsg("🌸 Bạn ơi, mình đã có form đặt phòng riêng rồi đó! Bạn kéo lên trên và điền vào nha, cần gì thì nhắn mình tiếp nè 🥰");
  } else if (lower.includes("vũng tàu") && lower.includes("gì chơi")) {
    addBotMsg("🏖 Ở Vũng Tàu có Bãi Sau, Hải đăng, Tượng Chúa, và nhiều món hải sản ngon lắm luôn 🍤🦑.");
  } else if (lower.includes("phan thiết")) {
    addBotMsg("🏜 Phan Thiết nổi tiếng với Mũi Né, Đồi Cát Bay, suối Tiên và các resort view biển xinh xẻo nha 🌴.");
  } else {
    addBotMsg("🤔 Mình chưa hiểu rõ lắm... Bạn thử hỏi lại cụ thể hơn được không ạ?");
  }
}
