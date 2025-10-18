// Получаем элементы DOM
const messageInput = document.getElementById('messageInput');
const sendBtn = document.getElementById('sendBtn');
const fileUploadBtn = document.getElementById('fileUploadBtn');
const fileInput = document.getElementById('fileInput');
const urlInput = document.getElementById('urlInput');
const messagesArea = document.getElementById('messagesArea');
const priceListBtn = document.getElementById('priceListBtn');

// Состояние приложения
let isTyping = false;
let uploadedFiles = [];

// Инициализация
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Автоматическое изменение высоты textarea
    autoResizeTextarea();
    
    // Обработчики событий
    setupEventListeners();
    
    // Фокус на поле ввода
    messageInput.focus();
}

function setupEventListeners() {
    // Отправка сообщения
    sendBtn.addEventListener('click', handleSendMessage);
    
    // Отправка по Enter (Shift+Enter для новой строки)
    messageInput.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage();
        }
    });
    
    // Загрузка файлов
    fileUploadBtn.addEventListener('click', function() {
        fileInput.click();
    });
    
    fileInput.addEventListener('change', handleFileUpload);
    
    // Кнопка прайс-листа (пока без логики)
    priceListBtn.addEventListener('click', function() {
        showNotification('Функция прайс-листа будет добавлена позже', 'info');
    });
    
    // Автоматическое изменение размера поля ввода
    messageInput.addEventListener('input', autoResizeTextarea);
    
    // Обновление состояния кнопки отправки
    messageInput.addEventListener('input', updateSendButtonState);
    urlInput.addEventListener('input', updateSendButtonState);
}

function handleSendMessage() {
    const messageText = messageInput.value.trim();
    const urlText = urlInput.value.trim();
    
    if (!messageText && !urlText && uploadedFiles.length === 0) {
        return;
    }
    
    // Создаем сообщение пользователя
    const userMessage = createUserMessage(messageText, urlText, uploadedFiles);
    appendMessage(userMessage);
    
    // Очищаем поля ввода
    clearInputs();
    
    // Показываем индикатор печатания
    showTypingIndicator();
    
    // Симулируем ответ ассистента
    setTimeout(() => {
        hideTypingIndicator();
        const assistantMessage = createAssistantMessage(generateResponse(messageText, urlText));
        appendMessage(assistantMessage);
    }, 1000 + Math.random() * 2000);
}

function createUserMessage(text, url, files) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message user-message';
    
    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.textContent = '👤';
    
    const content = document.createElement('div');
    content.className = 'message-content';
    
    let messageHTML = '';
    
    if (text) {
        messageHTML += `<p>${escapeHtml(text)}</p>`;
    }
    
    if (url) {
        messageHTML += `<p><strong>Ссылка:</strong> <a href="${escapeHtml(url)}" target="_blank" style="color: #87ceeb;">${escapeHtml(url)}</a></p>`;
    }
    
    if (files.length > 0) {
        messageHTML += `<p><strong>Файлы:</strong></p><ul>`;
        files.forEach(file => {
            messageHTML += `<li>${escapeHtml(file.name)} (${formatFileSize(file.size)})</li>`;
        });
        messageHTML += `</ul>`;
    }
    
    content.innerHTML = messageHTML;
    
    messageDiv.appendChild(avatar);
    messageDiv.appendChild(content);
    
    return messageDiv;
}

function createAssistantMessage(text) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message assistant-message';
    
    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.textContent = '🤖';
    
    const content = document.createElement('div');
    content.className = 'message-content';
    content.innerHTML = `<p>${escapeHtml(text)}</p>`;
    
    messageDiv.appendChild(avatar);
    messageDiv.appendChild(content);
    
    return messageDiv;
}

function appendMessage(messageElement) {
    messagesArea.appendChild(messageElement);
    scrollToBottom();
}

function showTypingIndicator() {
    if (isTyping) return;
    
    isTyping = true;
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message assistant-message';
    typingDiv.id = 'typingIndicator';
    
    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.textContent = '🤖';
    
    const content = document.createElement('div');
    content.className = 'message-content';
    content.innerHTML = `
        <div class="typing-indicator">
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
        </div>
    `;
    
    typingDiv.appendChild(avatar);
    typingDiv.appendChild(content);
    
    messagesArea.appendChild(typingDiv);
    scrollToBottom();
}

function hideTypingIndicator() {
    const typingIndicator = document.getElementById('typingIndicator');
    if (typingIndicator) {
        typingIndicator.remove();
    }
    isTyping = false;
}

function generateResponse(message, url) {
    const responses = [
        "Понял вас! Это интересная задача. Дайте мне немного времени подумать над решением.",
        "Отличный вопрос! Я проанализирую информацию и предоставлю вам детальный ответ.",
        "Спасибо за сообщение! Я обработаю ваш запрос и предложу наилучшее решение.",
        "Интересно! Позвольте мне разобрать этот вопрос по частям и дать вам исчерпывающий ответ.",
        "Я понимаю вашу задачу. Сейчас проанализирую все детали и предложу оптимальное решение."
    ];
    
    if (url) {
        return "Я получил ссылку, которую вы предоставили. К сожалению, пока я не могу обрабатывать внешние ссылки, но в будущих версиях эта функция будет добавлена.";
    }
    
    return responses[Math.floor(Math.random() * responses.length)];
}

function handleFileUpload(event) {
    const files = Array.from(event.target.files);
    
    if (files.length === 0) return;
    
    // Проверяем размер файлов (максимум 10MB на файл)
    const maxSize = 10 * 1024 * 1024; // 10MB
    const oversizedFiles = files.filter(file => file.size > maxSize);
    
    if (oversizedFiles.length > 0) {
        showNotification(`Файлы слишком большие: ${oversizedFiles.map(f => f.name).join(', ')}. Максимальный размер: 10MB`, 'error');
        return;
    }
    
    uploadedFiles = [...uploadedFiles, ...files];
    updateFileUploadButton();
    showNotification(`Загружено файлов: ${files.length}`, 'success');
    
    // Очищаем input для возможности повторной загрузки тех же файлов
    fileInput.value = '';
}

function updateFileUploadButton() {
    if (uploadedFiles.length > 0) {
        fileUploadBtn.style.backgroundColor = '#10a37f';
        fileUploadBtn.style.color = 'white';
        fileUploadBtn.title = `Загружено файлов: ${uploadedFiles.length}`;
    } else {
        fileUploadBtn.style.backgroundColor = '';
        fileUploadBtn.style.color = '';
        fileUploadBtn.title = 'Загрузить файл';
    }
}

function clearInputs() {
    messageInput.value = '';
    urlInput.value = '';
    uploadedFiles = [];
    updateFileUploadButton();
    autoResizeTextarea();
    updateSendButtonState();
}

function updateSendButtonState() {
    const hasMessage = messageInput.value.trim().length > 0;
    const hasUrl = urlInput.value.trim().length > 0;
    const hasFiles = uploadedFiles.length > 0;
    
    if (hasMessage || hasUrl || hasFiles) {
        sendBtn.disabled = false;
        sendBtn.style.opacity = '1';
    } else {
        sendBtn.disabled = true;
        sendBtn.style.opacity = '0.5';
    }
}

function autoResizeTextarea() {
    messageInput.style.height = 'auto';
    messageInput.style.height = Math.min(messageInput.scrollHeight, 200) + 'px';
}

function scrollToBottom() {
    messagesArea.scrollTop = messagesArea.scrollHeight;
}

function showNotification(message, type = 'info') {
    // Создаем уведомление
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Стили для уведомления
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '12px 20px',
        borderRadius: '8px',
        color: 'white',
        fontWeight: '500',
        zIndex: '1000',
        opacity: '0',
        transform: 'translateY(-20px)',
        transition: 'all 0.3s ease',
        maxWidth: '300px',
        wordWrap: 'break-word'
    });
    
    // Цвета в зависимости от типа
    switch (type) {
        case 'success':
            notification.style.backgroundColor = '#10a37f';
            break;
        case 'error':
            notification.style.backgroundColor = '#ef4444';
            break;
        case 'info':
        default:
            notification.style.backgroundColor = '#3b82f6';
            break;
    }
    
    document.body.appendChild(notification);
    
    // Анимация появления
    setTimeout(() => {
        notification.style.opacity = '1';
        notification.style.transform = 'translateY(0)';
    }, 10);
    
    // Автоматическое скрытие через 3 секунды
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateY(-20px)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

// Инициализация состояния кнопки отправки при загрузке
updateSendButtonState();