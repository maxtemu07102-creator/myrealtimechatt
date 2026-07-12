const chatMessages = document.getElementById('chat-messages');
const chatForm = document.getElementById('chat-form');
const messageInput = document.getElementById('message-input');
const usernameInput = document.getElementById('username-input');
const connectionStatus = document.getElementById('connection-status');
const onlineIndicator = document.querySelector('.online-indicator');

const imageInput = document.getElementById('image-input');
const attachBtn = document.getElementById('attach-btn');
const imagePreviewContainer = document.getElementById('image-preview-container');
const imagePreview = document.getElementById('image-preview');
const removeImageBtn = document.getElementById('remove-image-btn');

let selectedImageBase64 = null;

// Connect to the WebSocket server
// Use the current host dynamically
const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
const wsUrl = `${protocol}//${window.location.host}`;

let ws;

function connectWebSocket() {
    // If running directly from file system, fallback to localhost
    const url = window.location.protocol === 'file:' ? 'ws://localhost:3000' : wsUrl;
    
    ws = new WebSocket(url);

    ws.onopen = () => {
        connectionStatus.textContent = 'Connected';
        connectionStatus.style.color = 'var(--success-color)';
        onlineIndicator.classList.add('connected');
    };

    ws.onmessage = (event) => {
        const data = JSON.parse(event.data);
        displayMessage(data);
    };

    ws.onclose = () => {
        connectionStatus.textContent = 'Disconnected. Reconnecting...';
        connectionStatus.style.color = 'var(--danger-color)';
        onlineIndicator.classList.remove('connected');
        
        // Attempt to reconnect after 3 seconds
        setTimeout(connectWebSocket, 3000);
    };

    ws.onerror = (error) => {
        console.error('WebSocket Error:', error);
    };
}

// Initial connection
connectWebSocket();

// Image attachment handling
attachBtn.addEventListener('click', () => {
    imageInput.click();
});

imageInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
            selectedImageBase64 = event.target.result;
            imagePreview.src = selectedImageBase64;
            imagePreviewContainer.style.display = 'block';
        };
        reader.readAsDataURL(file);
    }
});

removeImageBtn.addEventListener('click', () => {
    selectedImageBase64 = null;
    imagePreview.src = '';
    imagePreviewContainer.style.display = 'none';
    imageInput.value = '';
});

// Handle form submission
chatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const text = messageInput.value.trim();
    const username = usernameInput.value.trim() || 'Anonymous';
    
    if ((text || selectedImageBase64) && ws && ws.readyState === WebSocket.OPEN) {
        const messageObj = { 
            username, 
            text: text,
            image: selectedImageBase64
        };
        
        // Send to server
        ws.send(JSON.stringify(messageObj));
        
        // Display my own message immediately
        displayMessage({
            type: 'user',
            username: 'You',
            text: text,
            image: selectedImageBase64,
            time: new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' }),
            isMine: true
        });
        
        messageInput.value = '';
        messageInput.focus();
        
        // Reset image
        selectedImageBase64 = null;
        imagePreview.src = '';
        imagePreviewContainer.style.display = 'none';
        imageInput.value = '';
    }
});

function displayMessage(data) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message');
    
    if (data.type === 'system') {
        messageDiv.classList.add('system-message');
        messageDiv.innerHTML = `<div class="msg-bubble">${data.text}</div>`;
    } else {
        messageDiv.classList.add(data.isMine ? 'my-message' : 'other-message');
        
        const headerDiv = document.createElement('div');
        headerDiv.classList.add('msg-header');
        headerDiv.innerHTML = `<span>${data.username}</span> <span>${data.time}</span>`;
        
        const bubbleDiv = document.createElement('div');
        bubbleDiv.classList.add('msg-bubble');
        
        if (data.text) {
            const textSpan = document.createElement('span');
            textSpan.textContent = data.text;
            bubbleDiv.appendChild(textSpan);
        }
        
        if (data.image) {
            const imgEl = document.createElement('img');
            imgEl.src = data.image;
            imgEl.classList.add('msg-image');
            bubbleDiv.appendChild(imgEl);
        }
        
        messageDiv.appendChild(headerDiv);
        messageDiv.appendChild(bubbleDiv);
    }
    
    chatMessages.appendChild(messageDiv);
    
    // Scroll to bottom
    chatMessages.scrollTop = chatMessages.scrollHeight;
}
