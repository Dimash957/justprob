// DOM Elements
const messagesArea = document.getElementById('messagesArea');
const messageInput = document.getElementById('messageInput');
const sendBtn = document.getElementById('sendBtn');
const attachBtn = document.getElementById('attachBtn');
const urlBtn = document.getElementById('urlBtn');
const fileInput = document.getElementById('fileInput');
const filePreview = document.getElementById('filePreview');
const fileName = document.getElementById('fileName');
const fileRemoveBtn = document.getElementById('fileRemoveBtn');
const urlInputContainer = document.getElementById('urlInputContainer');
const urlInput = document.getElementById('urlInput');
const urlCloseBtn = document.getElementById('urlCloseBtn');
const priceListBtn = document.querySelector('.price-list-btn');
const newChatBtn = document.querySelector('.new-chat-btn');

// State
let selectedFile = null;
let urlValue = '';

// Auto-resize textarea
messageInput.addEventListener('input', function() {
    this.style.height = 'auto';
    this.style.height = this.scrollHeight + 'px';
});

// Send message on Enter (Shift+Enter for new line)
messageInput.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
    }
});

// Send button click
sendBtn.addEventListener('click', sendMessage);

// Attach file button
attachBtn.addEventListener('click', function() {
    fileInput.click();
});

// File input change
fileInput.addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (file) {
        selectedFile = file;
        fileName.textContent = file.name;
        filePreview.style.display = 'flex';
    }
});

// Remove file
fileRemoveBtn.addEventListener('click', function() {
    selectedFile = null;
    fileInput.value = '';
    filePreview.style.display = 'none';
});

// URL button
urlBtn.addEventListener('click', function() {
    const isVisible = urlInputContainer.style.display !== 'none';
    urlInputContainer.style.display = isVisible ? 'none' : 'flex';
    if (!isVisible) {
        urlInput.focus();
    }
});

// URL input change
urlInput.addEventListener('input', function() {
    urlValue = this.value;
});

// Close URL input
urlCloseBtn.addEventListener('click', function() {
    urlInputContainer.style.display = 'none';
    urlInput.value = '';
    urlValue = '';
});

// Price list button (placeholder)
priceListBtn.addEventListener('click', function() {
    alert('Функционал "Прайс-лист" будет добавлен позже.');
});

// New chat button
newChatBtn.addEventListener('click', function() {
    if (confirm('Начать новый чат? Текущая история будет очищена.')) {
        messagesArea.innerHTML = `
            <div class="message assistant-message">
                <div class="message-avatar">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <circle cx="12" cy="12" r="10" fill="#10a37f"/>
                        <path d="M12 6v12M6 12h12" stroke="white" stroke-width="2"/>
                    </svg>
                </div>
                <div class="message-content">
                    <p>Привет! Я здесь, чтобы помочь вам. Задайте мне вопрос или отправьте файл.</p>
                </div>
            </div>
        `;
    }
});

// Send message function
function sendMessage() {
    const messageText = messageInput.value.trim();
    
    // Check if there's any content to send
    if (!messageText && !selectedFile && !urlValue) {
        return;
    }

    // Create user message
    const userMessage = document.createElement('div');
    userMessage.className = 'message user-message';
    
    let messageContent = '';
    
    // Add file info if exists
    if (selectedFile) {
        messageContent += `<div style="background-color: rgba(16, 163, 127, 0.1); padding: 8px 12px; border-radius: 6px; margin-bottom: 8px;">
            <span style="font-size: 16px;">📄</span> ${selectedFile.name}
        </div>`;
    }
    
    // Add URL if exists
    if (urlValue) {
        messageContent += `<div style="background-color: rgba(16, 163, 127, 0.1); padding: 8px 12px; border-radius: 6px; margin-bottom: 8px;">
            <span style="font-size: 16px;">🔗</span> <a href="${urlValue}" target="_blank" style="color: #10a37f; text-decoration: none;">${urlValue}</a>
        </div>`;
    }
    
    // Add message text
    if (messageText) {
        messageContent += `<p>${escapeHtml(messageText)}</p>`;
    }
    
    userMessage.innerHTML = `
        <div class="message-avatar">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" fill="white"/>
                <path d="M12 8v8M8 12h8" stroke="#10a37f" stroke-width="2"/>
            </svg>
        </div>
        <div class="message-content">
            ${messageContent}
        </div>
    `;
    
    messagesArea.appendChild(userMessage);
    
    // Clear input
    messageInput.value = '';
    messageInput.style.height = 'auto';
    
    // Clear file
    selectedFile = null;
    fileInput.value = '';
    filePreview.style.display = 'none';
    
    // Clear URL
    urlValue = '';
    urlInput.value = '';
    urlInputContainer.style.display = 'none';
    
    // Scroll to bottom
    messagesArea.scrollTop = messagesArea.scrollHeight;
    
    // Simulate assistant response
    setTimeout(() => {
        addAssistantMessage('Спасибо за ваше сообщение! Это демо-интерфейс. В реальном приложении здесь был бы ответ от AI.');
    }, 1000);
}

// Add assistant message
function addAssistantMessage(text) {
    const assistantMessage = document.createElement('div');
    assistantMessage.className = 'message assistant-message';
    assistantMessage.innerHTML = `
        <div class="message-avatar">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" fill="#10a37f"/>
                <path d="M12 6v12M6 12h12" stroke="white" stroke-width="2"/>
            </svg>
        </div>
        <div class="message-content">
            <p>${escapeHtml(text)}</p>
        </div>
    `;
    messagesArea.appendChild(assistantMessage);
    messagesArea.scrollTop = messagesArea.scrollHeight;
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    messageInput.focus();
});
