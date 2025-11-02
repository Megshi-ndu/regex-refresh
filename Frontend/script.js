// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Mobile Menu Toggle - Add null checks
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileNav = document.getElementById('mobileNav');
    
    if (mobileMenu && mobileNav) {
        mobileMenu.addEventListener('click', function() {
            mobileNav.classList.toggle('active');
        });
    }

    // Auth Modal - Add null checks
    const loginBtn = document.getElementById('loginBtn');
    const signupBtn = document.getElementById('signupBtn');
    const authModal = document.getElementById('authModal');
    const closeModal = document.getElementById('closeModal');

    if (loginBtn && authModal) {
        loginBtn.addEventListener('click', function() {
            authModal.style.display = 'flex';
            switchTab('login');
        });
    }

    if (signupBtn && authModal) {
        signupBtn.addEventListener('click', function() {
            authModal.style.display = 'flex';
            switchTab('signup');
        });
    }

    if (closeModal && authModal) {
        closeModal.addEventListener('click', function() {
            authModal.style.display = 'none';
        });
    }

    // Close modal when clicking outside
    if (authModal) {
        window.addEventListener('click', function(event) {
            if (event.target === authModal) {
                authModal.style.display = 'none';
            }
        });
    }

    // Tab switching
    const tabs = document.querySelectorAll('.tab');
    const tabContents = document.querySelectorAll('.tab-content');

    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const tabName = this.getAttribute('data-tab');
            switchTab(tabName);
        });
    });

    function switchTab(tabName) {
        tabs.forEach(tab => {
            if (tab.getAttribute('data-tab') === tabName) {
                tab.classList.add('active');
            } else {
                tab.classList.remove('active');
            }
        });

        tabContents.forEach(content => {
            if (content.id === tabName + 'Tab') {
                content.classList.add('active');
            } else {
                content.classList.remove('active');
            }
        });
    }

    // Chatbot Toggle - Add null checks
    const chatbotToggle = document.getElementById('chatbotToggle');
    const chatbotWindow = document.getElementById('chatbotWindow');
    const closeChatbot = document.getElementById('closeChatbot');
    const sendMessage = document.getElementById('sendMessage');
    const chatbotInput = document.getElementById('chatbotInput');
    const chatbotMessages = document.getElementById('chatbotMessages');

    if (chatbotToggle && chatbotWindow) {
        chatbotToggle.addEventListener('click', function() {
            chatbotWindow.style.display = 'flex';
        });
    }

    if (closeChatbot && chatbotWindow) {
        closeChatbot.addEventListener('click', function() {
            chatbotWindow.style.display = 'none';
        });
    }

    if (sendMessage && chatbotInput && chatbotMessages) {
        sendMessage.addEventListener('click', function() {
            sendChatbotMessage();
        });

        chatbotInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendChatbotMessage();
            }
        });
    }

    function sendChatbotMessage() {
        const message = chatbotInput.value.trim();
        if (message === '') return;

        // Add user message
        const userMessage = document.createElement('div');
        userMessage.classList.add('message', 'user-message');
        userMessage.textContent = message;
        chatbotMessages.appendChild(userMessage);

        // Clear input
        chatbotInput.value = '';

        // Scroll to bottom
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;

        // Simulate bot response after a delay
        setTimeout(function() {
            const botResponse = getBotResponse(message);
            const botMessage = document.createElement('div');
            botMessage.classList.add('message', 'bot-message');
            botMessage.textContent = botResponse;
            chatbotMessages.appendChild(botMessage);
            
            // Scroll to bottom again
            chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
        }, 1000);
    }

    function getBotResponse(message) {
        const lowerMessage = message.toLowerCase();
        
        if (lowerMessage.includes('carbon') && lowerMessage.includes('credit')) {
            return "Carbon credits are earned through sustainable farming practices that sequester carbon in the soil. You can track your credits in the dashboard.";
        } else if (lowerMessage.includes('token') || lowerMessage.includes('reward')) {
            return "Tokens are rewards for verified carbon sequestration. You can use them in our marketplace or convert to local currency.";
        } else if (lowerMessage.includes('nft')) {
            return "NFTs represent unique digital assets tied to your carbon credits, providing proof of ownership on the blockchain.";
        } else if (lowerMessage.includes('sign up') || lowerMessage.includes('register')) {
            return "You can sign up by clicking the 'Sign Up' button in the top navigation. You'll need to provide some basic information about your farming activities.";
        } else if (lowerMessage.includes('help')) {
            return "I can help with questions about carbon credits, tokens, NFTs, registration, and general platform usage. What would you like to know?";
        } else {
            return "I'm here to help with questions about RegeFresh, carbon credits, tokens, and NFTs. Can you please rephrase your question?";
        }
    }

    // FAQ Accordion - Add null checks
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        if (question) {
            question.addEventListener('click', function() {
                // Close all other items
                faqItems.forEach(otherItem => {
                    if (otherItem !== item) {
                        otherItem.classList.remove('active');
                    }
                });
                
                // Toggle current item
                item.classList.toggle('active');
            });
        }
    });

    // Accessibility Features - Add null checks
    const increaseTextBtn = document.getElementById('increaseText');
    const decreaseTextBtn = document.getElementById('decreaseText');
    const highContrastBtn = document.getElementById('highContrast');
    const readPageBtn = document.getElementById('readPage');

    if (increaseTextBtn) {
        increaseTextBtn.addEventListener('click', function() {
            document.body.style.fontSize = 'larger';
        });
    }

    if (decreaseTextBtn) {
        decreaseTextBtn.addEventListener('click', function() {
            document.body.style.fontSize = 'smaller';
        });
    }

    if (highContrastBtn) {
        highContrastBtn.addEventListener('click', function() {
            document.body.classList.toggle('high-contrast');
            alert('High contrast mode would be activated in a full implementation.');
        });
    }

    if (readPageBtn) {
        readPageBtn.addEventListener('click', function() {
            alert('Text-to-speech would read the page content in a full implementation.');
        });
    }

    // Dark Mode Toggle - Add null checks
    const darkModeToggle = document.getElementById('darkModeToggle');
    
    if (darkModeToggle) {
        const darkModeIcon = darkModeToggle.querySelector('i');
        
        darkModeToggle.addEventListener('click', function() {
            document.body.classList.toggle('dark-mode');
            
            if (document.body.classList.contains('dark-mode')) {
                darkModeIcon.classList.remove('fa-moon');
                darkModeIcon.classList.add('fa-sun');
            } else {
                darkModeIcon.classList.remove('fa-sun');
                darkModeIcon.classList.add('fa-moon');
            }
        });
    }

    // Typing Text Effect - Add null checks
    const typedTextElement = document.getElementById('typedText');
    
    if (typedTextElement) {
        const textArray = [
            "Sustainable Farming Rewards",
            "Blockchain Carbon Credits",
            "Token Payment System",
            "NFT Verification",
            "African Farmer Empowerment"
        ];
        let textIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typingSpeed = 100;

        function typeText() {
            const currentText = textArray[textIndex];
            
            if (isDeleting) {
                // Deleting text
                typedTextElement.textContent = currentText.substring(0, charIndex - 1);
                charIndex--;
                typingSpeed = 50;
            } else {
                // Typing text
                typedTextElement.textContent = currentText.substring(0, charIndex + 1);
                charIndex++;
                typingSpeed = 100;
            }
            
            // Check if we've finished typing the current text
            if (!isDeleting && charIndex === currentText.length) {
                // Pause at the end of typing
                typingSpeed = 1000;
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                // Move to the next text
                isDeleting = false;
                textIndex++;
                if (textIndex >= textArray.length) {
                    textIndex = 0;
                }
                typingSpeed = 500;
            }
            
            setTimeout(typeText, typingSpeed);
        }

        // Start the typing effect
        setTimeout(typeText, 1000);
    }

    // Initialize API functionality
    initializeAPI();
}

// API Functions - Moved to separate function
function initializeAPI() {
    const API_BASE_URL = 'http://localhost:5000/api';

    // Authentication state
    let currentUser = null;
    let authToken = null;

    // Check if user is logged in on page load
    const savedToken = localStorage.getItem('authToken');
    if (savedToken) {
        authToken = savedToken;
        fetchUserProfile();
    }

    // API Helper Functions
    async function apiCall(endpoint, options = {}) {
        const url = `${API_BASE_URL}${endpoint}`;
        const config = {
            headers: {
                'Content-Type': 'application/json',
                ...options.headers
            },
            ...options
        };

        if (authToken) {
            config.headers.Authorization = `Bearer ${authToken}`;
        }

        try {
            const response = await fetch(url, config);
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'API request failed');
            }

            return data;
        } catch (error) {
            console.error('API call failed:', error);
            throw error;
        }
    }

    // Authentication Functions
    async function registerUser(userData) {
        try {
            const result = await apiCall('/register', {
                method: 'POST',
                body: JSON.stringify(userData)
            });
            
            authToken = result.token;
            localStorage.setItem('authToken', authToken);
            currentUser = result.user;
            
            return result;
        } catch (error) {
            throw error;
        }
    }

    async function loginUser(credentials) {
        try {
            const result = await apiCall('/login', {
                method: 'POST',
                body: JSON.stringify(credentials)
            });
            
            authToken = result.token;
            localStorage.setItem('authToken', authToken);
            currentUser = result.user;
            
            return result;
        } catch (error) {
            throw error;
        }
    }

    async function fetchUserProfile() {
        try {
            const result = await apiCall('/profile');
            currentUser = result.user;
            updateUIForLoggedInUser();
            return result;
        } catch (error) {
            // If token is invalid, logout user
            logout();
            throw error;
        }
    }

    function logout() {
        authToken = null;
        currentUser = null;
        localStorage.removeItem('authToken');
        updateUIForLoggedOutUser();
        showNotification('Logged out successfully', 'info');
    }

    // Update UI based on authentication state
    function updateUIForLoggedInUser() {
        // Update navigation
        const authButtons = document.querySelector('.auth-buttons');
        if (authButtons && currentUser) {
            authButtons.innerHTML = `
                <span style="margin-right: 10px;">Welcome, ${currentUser.name}</span>
                <button class="btn btn-outline" id="dashboardBtn">Dashboard</button>
                <button class="btn btn-outline" id="logoutBtn">Logout</button>
            `;
            
            // Reattach event listeners
            document.getElementById('logoutBtn').addEventListener('click', logout);
            document.getElementById('dashboardBtn').addEventListener('click', showDashboard);
        }
        
        // Close auth modal if open
        const authModal = document.getElementById('authModal');
        if (authModal) {
            authModal.style.display = 'none';
        }
    }

    function updateUIForLoggedOutUser() {
        const authButtons = document.querySelector('.auth-buttons');
        if (authButtons) {
            authButtons.innerHTML = `
                <button class="btn btn-outline" id="loginBtn">Login</button>
                <button class="btn btn-primary" id="signupBtn">Sign Up</button>
                <button class="dark-mode-toggle" id="darkModeToggle">
                    <i class="fas fa-moon"></i>
                </button>
            `;
            
            // Reattach event listeners
            const loginBtn = document.getElementById('loginBtn');
            const signupBtn = document.getElementById('signupBtn');
            const darkModeToggle = document.getElementById('darkModeToggle');
            
            if (loginBtn) {
                loginBtn.addEventListener('click', function() {
                    document.getElementById('authModal').style.display = 'flex';
                    switchTab('login');
                });
            }
            
            if (signupBtn) {
                signupBtn.addEventListener('click', function() {
                    document.getElementById('authModal').style.display = 'flex';
                    switchTab('signup');
                });
            }
            
            // Reattach dark mode toggle
            if (darkModeToggle) {
                const darkModeIcon = darkModeToggle.querySelector('i');
                darkModeToggle.addEventListener('click', function() {
                    document.body.classList.toggle('dark-mode');
                    
                    if (document.body.classList.contains('dark-mode')) {
                        darkModeIcon.classList.remove('fa-moon');
                        darkModeIcon.classList.add('fa-sun');
                    } else {
                        darkModeIcon.classList.remove('fa-sun');
                        darkModeIcon.classList.add('fa-moon');
                    }
                });
            }
        }
    }

    // Update Form Submissions - Use event delegation
    document.addEventListener('submit', function(e) {
        if (e.target.id === 'loginForm') {
            e.preventDefault();
            
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;
            
            loginUser({ email, password })
                .then(() => showNotification('Login successful!', 'success'))
                .catch(error => showNotification(error.message, 'error'));
        }
        
        if (e.target.id === 'signupForm') {
            e.preventDefault();
            
            const name = document.getElementById('signupName').value;
            const email = document.getElementById('signupEmail').value;
            const phone = document.getElementById('signupPhone').value;
            const password = document.getElementById('signupPassword').value;
            const confirmPassword = document.getElementById('signupConfirmPassword').value;
            
            if (password !== confirmPassword) {
                showNotification('Passwords do not match', 'error');
                return;
            }
            
            registerUser({ name, email, phone, password })
                .then(() => showNotification('Registration successful!', 'success'))
                .catch(error => showNotification(error.message, 'error'));
        }
    });

    // Dashboard Functions
    function showDashboard() {
        // Remove existing dashboard if any
        const existingDashboard = document.getElementById('dashboardModal');
        if (existingDashboard) {
            existingDashboard.remove();
        }

        const dashboardHTML = `
            <div class="modal" id="dashboardModal" style="display: flex;">
                <div class="modal-content" style="max-width: 800px;">
                    <span class="close-modal" id="closeDashboard">&times;</span>
                    <h2>Farmer Dashboard</h2>
                    <div class="dashboard-stats">
                        <div class="stat-card">
                            <h3>Carbon Credits</h3>
                            <p id="carbonCreditsCount">0</p>
                        </div>
                        <div class="stat-card">
                            <h3>Tokens</h3>
                            <p id="tokensCount">0</p>
                        </div>
                        <div class="stat-card">
                            <h3>NFTs</h3>
                            <p id="nftsCount">0</p>
                        </div>
                    </div>
                    <div class="dashboard-actions">
                        <button class="btn btn-primary" id="addCarbonCredit">Add Carbon Credit</button>
                        <button class="btn btn-outline" id="viewTransactions">View Transactions</button>
                    </div>
                    <div id="dashboardContent">
                        <p>Welcome to your dashboard! Use the buttons above to manage your carbon credits.</p>
                    </div>
                </div>
            </div>
        `;
        
        document.body.insertAdjacentHTML('beforeend', dashboardHTML);
        
        // Add event listeners
        document.getElementById('closeDashboard').addEventListener('click', function() {
            document.getElementById('dashboardModal').remove();
        });
        
        document.getElementById('addCarbonCredit').addEventListener('click', showCarbonCreditForm);
        document.getElementById('viewTransactions').addEventListener('click', showTransactions);
        
        loadDashboardData();
    }

    async function loadDashboardData() {
        try {
            const result = await fetchUserProfile();
            const user = result.user;
            
            const carbonCreditsCount = document.getElementById('carbonCreditsCount');
            const tokensCount = document.getElementById('tokensCount');
            const nftsCount = document.getElementById('nftsCount');
            
            if (carbonCreditsCount) carbonCreditsCount.textContent = user.carbonCredits || 0;
            if (tokensCount) tokensCount.textContent = user.tokens || 0;
            if (nftsCount) nftsCount.textContent = user.nfts?.length || 0;
        } catch (error) {
            showNotification('Failed to load dashboard data', 'error');
        }
    }

    function showCarbonCreditForm() {
        const formHTML = `
            <div class="carbon-credit-form">
                <h3>Submit Carbon Credit</h3>
                <form id="carbonCreditForm">
                    <div class="form-group">
                        <label for="creditAmount">Amount (tons of CO2)</label>
                        <input type="number" id="creditAmount" class="form-control" step="0.1" min="0.1" required>
                    </div>
                    <div class="form-group">
                        <label for="creditMethod">Method</label>
                        <select id="creditMethod" class="form-control" required>
                            <option value="">Select method</option>
                            <option value="agroforestry">Agroforestry</option>
                            <option value="conservation_tillage">Conservation Tillage</option>
                            <option value="cover_cropping">Cover Cropping</option>
                            <option value="improved_grazing">Improved Grazing Management</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="creditLocation">Location (optional)</label>
                        <input type="text" id="creditLocation" class="form-control" placeholder="Farm location">
                    </div>
                    <button type="submit" class="btn btn-primary">Submit for Verification</button>
                </form>
            </div>
        `;
        
        document.getElementById('dashboardContent').innerHTML = formHTML;
    }

    // Add CSS for new elements
    const additionalCSS = `
        .dashboard-stats {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 20px;
            margin: 20px 0;
        }
        
        .stat-card {
            background: var(--white);
            padding: 20px;
            border-radius: var(--radius);
            text-align: center;
            box-shadow: var(--shadow);
        }
        
        .stat-card h3 {
            margin-bottom: 10px;
            color: var(--text-light);
            font-size: 0.9rem;
        }
        
        .stat-card p {
            font-size: 2rem;
            font-weight: bold;
            color: var(--primary);
        }
        
        .dashboard-actions {
            display: flex;
            gap: 15px;
            margin: 20px 0;
        }
        
        .carbon-credit-form {
            margin-top: 20px;
        }
        
        @keyframes slideInRight {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        .notification {
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 15px 20px;
            border-radius: 5px;
            color: white;
            z-index: 10000;
            animation: slideInRight 0.3s ease;
        }
        
        .notification-success {
            background-color: #4caf50;
        }
        
        .notification-error {
            background-color: #f44336;
        }
        
        .notification-info {
            background-color: #2196f3;
        }
    `;

    // Inject additional CSS
    if (!document.getElementById('additional-styles')) {
        const style = document.createElement('style');
        style.id = 'additional-styles';
        style.textContent = additionalCSS;
        document.head.appendChild(style);
    }

    // Notification System
    window.showNotification = function(message, type = 'info') {
        // Remove existing notifications
        const existingNotifications = document.querySelectorAll('.notification');
        existingNotifications.forEach(notification => notification.remove());

        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 5000);
    };
}
// Get all databases (this doesn't work the same way in Node.js)
// Instead, you'd typically work with your connected database

// List collections in your database
const collections = await mongoose.connection.db.listCollections().toArray();
console.log('Collections:', collections.map(c => c.name));

// Count documents
const userCount = await User.countDocuments();
const creditCount = await CarbonCredit.countDocuments();
console.log(`Users: ${userCount}, Credits: ${creditCount}`);

// Find users
const users = await User.find().exec();
console.log('Users:', users);

// Find carbon credits
const credits = await CarbonCredit.find().populate('farmerId').exec();
console.log('Carbon Credits:', credits);

// API Configuration
        const API_BASE_URL = 'https://your-postman-api-base-url.com/api';
        const API_ENDPOINTS = {
            login: '/auth/login',
            signup: '/auth/signup',
            carbonCredits: '/carbon-credits',
            tokens: '/tokens',
            nfts: '/nfts',
            farmers: '/farmers'
        };

        // API Utility Functions
        async function apiRequest(endpoint, method = 'GET', data = null) {
            const url = `${API_BASE_URL}${endpoint}`;
            const options = {
                method,
                headers: {
                    'Content-Type': 'application/json',
                },
            };

            if (data) {
                options.body = JSON.stringify(data);
            }

            try {
                const response = await fetch(url, options);
                const result = await response.json();
                
                if (!response.ok) {
                    throw new Error(result.message || 'API request failed');
                }
                
                return result;
            } catch (error) {
                console.error('API Error:', error);
                showApiStatus('error', `API Error: ${error.message}`);
                throw error;
            }
        }

        // Show API status message
        function showApiStatus(type, message) {
            const statusElement = document.getElementById('apiStatus');
            statusElement.textContent = message;
            statusElement.className = `api-status api-${type}`;
            statusElement.style.display = 'block';
            
            setTimeout(() => {
                statusElement.style.display = 'none';
            }, 5000);
        }

        // Typing animation
        document.addEventListener('DOMContentLoaded', function() {
            const typed = new Typed('#typedText', {
                strings: [
                    'Sustainable Farming Rewards',
                    'Carbon Credit Marketplace',
                    'NFT Blockchain Solutions',
                    'Token Reward System'
                ],
                typeSpeed: 50,
                backSpeed: 30,
                backDelay: 2000,
                startDelay: 500,
                loop: true,
                showCursor: true,
                cursorChar: '|'
            });
        });

        // Mobile menu toggle
        document.getElementById('mobileMenu').addEventListener('click', function() {
            const mobileNav = document.getElementById('mobileNav');
            mobileNav.style.display = mobileNav.style.display === 'block' ? 'none' : 'block';
        });

        // FAQ toggle functionality
        document.querySelectorAll('.faq-question').forEach(question => {
            question.addEventListener('click', () => {
                const faqItem = question.parentElement;
                faqItem.classList.toggle('active');
            });
        });

        // Chatbot functionality
        const chatbotToggle = document.getElementById('chatbotToggle');
        const chatbotWindow = document.getElementById('chatbotWindow');
        const closeChatbot = document.getElementById('closeChatbot');
        const sendMessage = document.getElementById('sendMessage');
        const chatbotInput = document.getElementById('chatbotInput');
        const chatbotMessages = document.getElementById('chatbotMessages');

        chatbotToggle.addEventListener('click', () => {
            chatbotWindow.style.display = 'flex';
        });

        closeChatbot.addEventListener('click', () => {
            chatbotWindow.style.display = 'none';
        });

        sendMessage.addEventListener('click', () => {
            const message = chatbotInput.value.trim();
            if (message) {
                addMessage(message, 'user');
                chatbotInput.value = '';
                
                // Simulate bot response
                setTimeout(() => {
                    const responses = [
                        "That's a great question! Our carbon credit system works by...",
                        "I can help you with that. Farmers earn tokens by...",
                        "Thanks for asking! To get started with RegeFresh...",
                        "I understand your question. Our NFT marketplace allows..."
                    ];
                    const randomResponse = responses[Math.floor(Math.random() * responses.length)];
                    addMessage(randomResponse, 'bot');
                }, 1000);
            }
        });

        function addMessage(text, sender) {
            const messageDiv = document.createElement('div');
            messageDiv.classList.add('message');
            messageDiv.classList.add(sender === 'user' ? 'user-message' : 'bot-message');
            messageDiv.textContent = text;
            chatbotMessages.appendChild(messageDiv);
            chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
        }

        // Modal functionality
        const loginBtn = document.getElementById('loginBtn');
        const signupBtn = document.getElementById('signupBtn');
        const authModal = document.getElementById('authModal');
        const closeModal = document.getElementById('closeModal');
        const tabs = document.querySelectorAll('.tab');
        const tabContents = document.querySelectorAll('.tab-content');

        loginBtn.addEventListener('click', () => {
            authModal.style.display = 'flex';
            switchTab('login');
        });

        signupBtn.addEventListener('click', () => {
            authModal.style.display = 'flex';
            switchTab('signup');
        });

        closeModal.addEventListener('click', () => {
            authModal.style.display = 'none';
        });

        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const tabName = tab.getAttribute('data-tab');
                switchTab(tabName);
            });
        });

        function switchTab(tabName) {
            tabs.forEach(tab => {
                tab.classList.toggle('active', tab.getAttribute('data-tab') === tabName);
            });
            
            tabContents.forEach(content => {
                content.classList.toggle('active', content.id === `${tabName}Tab`);
            });
        }

        // Form submission with API integration
        document.getElementById('loginForm').addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;
            
            try {
                const result = await apiRequest(API_ENDPOINTS.login, 'POST', { email, password });
                showApiStatus('success', 'Login successful!');
                authModal.style.display = 'none';
                // Redirect or update UI based on login success
            } catch (error) {
                showApiStatus('error', 'Login failed. Please try again.');
            }
        });

        document.getElementById('signupForm').addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const name = document.getElementById('signupName').value;
            const email = document.getElementById('signupEmail').value;
            const phone = document.getElementById('signupPhone').value;
            const password = document.getElementById('signupPassword').value;
            const confirmPassword = document.getElementById('signupConfirmPassword').value;
            
            if (password !== confirmPassword) {
                showApiStatus('error', 'Passwords do not match');
                return;
            }
            
            try {
                const result = await apiRequest(API_ENDPOINTS.signup, 'POST', { 
                    name, email, phone, password 
                });
                showApiStatus('success', 'Account created successfully!');
                authModal.style.display = 'none';
                // Redirect or update UI based on signup success
            } catch (error) {
                showApiStatus('error', 'Signup failed. Please try again.');
            }
        });

        // Dark mode toggle
        document.getElementById('darkModeToggle').addEventListener('click', function() {
            document.body.classList.toggle('dark-mode');
            const icon = this.querySelector('i');
            if (document.body.classList.contains('dark-mode')) {
                icon.classList.remove('fa-moon');
                icon.classList.add('fa-sun');
            } else {
                icon.classList.remove('fa-sun');
                icon.classList.add('fa-moon');
            }
        });

        // Accessibility features
        document.getElementById('increaseText').addEventListener('click', () => {
            document.body.style.fontSize = 'larger';
        });

        document.getElementById('decreaseText').addEventListener('click', () => {
            document.body.style.fontSize = 'smaller';
        });

        document.getElementById('highContrast').addEventListener('click', () => {
            document.body.classList.toggle('high-contrast');
            // In a full implementation, this would toggle a high contrast theme
            alert('High contrast mode activated');
        });

        document.getElementById('readPage').addEventListener('click', () => {
            // In a full implementation, this would use the Web Speech API
            alert('Page reading activated. This feature would use text-to-speech in a full implementation.');
        });

        // Load carbon credits data on dashboard button click
        document.getElementById('exploreDashboardBtn').addEventListener('click', async function() {
            try {
                const credits = await apiRequest(API_ENDPOINTS.carbonCredits);
                showApiStatus('success', 'Dashboard data loaded successfully');
                // In a real implementation, you would update the UI with the credits data
                console.log('Carbon credits:', credits);
            } catch (error) {
                showApiStatus('error', 'Failed to load dashboard data');
            }
        });

        // Close modals when clicking outside
        window.addEventListener('click', (e) => {
            if (e.target === authModal) {
                authModal.style.display = 'none';
            }
        });

        // Smooth scrolling for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth'
                    });
                }
            });
        });

         async function checkApiStatus() {
    try {
      const res = await fetch('http://localhost:5000/api/payments/health');
      if (res.ok) {
        document.getElementById('apiStatus').textContent = 'Backend Connected';
        document.getElementById('apiStatus').style.background = '#4caf50';
      } else {
        throw new Error('Not OK');
      }
    } catch {
      document.getElementById('apiStatus').textContent = 'Backend Disconnected';
      document.getElementById('apiStatus').style.background = '#f44336';
    }
  }
  checkApiStatus();
  setInterval(checkApiStatus, 10000);