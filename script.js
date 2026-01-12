// script.js - Enhanced Version
document.addEventListener('DOMContentLoaded', function () {
    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.getElementById('navMenu');

    mobileMenuBtn.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        mobileMenuBtn.innerHTML = navMenu.classList.contains('active')
            ? '<i class="fas fa-times"></i>'
            : '<i class="fas fa-bars"></i>';
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('nav a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
        });
    });

    // Dark Mode Toggle
    const darkModeToggle = document.getElementById('darkModeToggle');
    const darkModeIcon = darkModeToggle.querySelector('i');

    // Check for saved dark mode preference
    const savedDarkMode = localStorage.getItem('darkMode') === 'true';
    if (savedDarkMode) {
        document.body.classList.add('dark-mode');
        darkModeIcon.className = 'fas fa-sun';
    }

    darkModeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const isDarkMode = document.body.classList.contains('dark-mode');
        darkModeIcon.className = isDarkMode ? 'fas fa-sun' : 'fas fa-moon';
        localStorage.setItem('darkMode', isDarkMode);
    });

    // Service type change to update specific service options
    const serviceTypeSelect = document.getElementById('serviceType');
    const specificServiceSelect = document.getElementById('specificService');

    const serviceOptions = {
        'csc': [
            { text: 'Aadhaar Card Services', value: 'aadhaar' },
            { text: 'PAN Card Application', value: 'pan' },
            { text: 'Passport Application', value: 'passport' },
            { text: 'Voter ID Services', value: 'voter' },
            { text: 'Ration Card Services', value: 'ration' },
            { text: 'Government Scheme Forms', value: 'scheme' }
        ],
        'printing': [
            { text: 'Document Printing', value: 'document' },
            { text: 'Photo Printing', value: 'photo' },
            { text: 'T-Shirt Printing', value: 'tshirt' },
            { text: 'Mug & Gift Printing', value: 'mug' },
            { text: 'Xerox & Scanning', value: 'xerox' },
            { text: 'Binding & Lamination', value: 'binding' }
        ],
        'online': [
            { text: 'Online Form Applications', value: 'forms' },
            { text: 'Bill Payments', value: 'bill' },
            { text: 'Courier Services', value: 'courier' },
            { text: 'Legal & Notary Services', value: 'legal' },
            { text: 'Educational Services', value: 'education' },
            { text: 'Banking Services', value: 'banking' }
        ],
        'ticket': [
            { text: 'Bus Ticket Booking', value: 'bus' },
            { text: 'Train Ticket Booking', value: 'train' },
            { text: 'Flight Ticket Booking', value: 'flight' },
            { text: 'Movie Ticket Booking', value: 'movie' },
            { text: 'Event Ticket Booking', value: 'event' }
        ],
        'other': [
            { text: 'Other Printing Services', value: 'other-print' },
            { text: 'Other CSC Services', value: 'other-csc' },
            { text: 'Other Online Services', value: 'other-online' },
            { text: 'Consultation', value: 'consultation' }
        ]
    };

    serviceTypeSelect.addEventListener('change', function () {
        const selectedValue = this.value;
        specificServiceSelect.innerHTML = '<option value="">Select a Specific Service</option>';

        if (serviceOptions[selectedValue]) {
            serviceOptions[selectedValue].forEach(option => {
                addOption(option.text, option.value);
            });
        }
    });

    function addOption(text, value) {
        const option = document.createElement('option');
        option.value = value;
        option.textContent = text;
        specificServiceSelect.appendChild(option);
    }

    // Price Calculator
    const calculateBtn = document.getElementById('calculateBtn');
    const pageCountInput = document.getElementById('pageCount');
    const colorTypeSelect = document.getElementById('colorType');
    const sidesSelect = document.getElementById('sides');
    const paperTypeSelect = document.getElementById('paperType');
    const printCostDisplay = document.getElementById('printCost');
    const pageCountDisplay = document.getElementById('pageCountDisplay');
    const printTypeDisplay = document.getElementById('printTypeDisplay');
    const paperTypeDisplay = document.getElementById('paperTypeDisplay');
    const totalCostDisplay = document.getElementById('totalCostDisplay');
    const bookCalcBtn = document.getElementById('bookCalcBtn');

    const priceRates = {
        'bw': 2,
        'color': 10,
        'single': 1,
        'double': 1.8,
        'normal': 0,
        'photo': 15,
        'glossy': 20,
        'card': 25
    };

    function calculatePrintCost() {
        const pages = parseInt(pageCountInput.value) || 1;
        const color = colorTypeSelect.value;
        const sides = sidesSelect.value;
        const paper = paperTypeSelect.value;

        let costPerPage = priceRates[color];
        if (sides === 'double') costPerPage *= priceRates['double'];

        let paperCost = priceRates[paper];
        if (paper !== 'normal') paperCost = paperCost * pages;

        const total = (pages * costPerPage) + paperCost;

        // Update displays
        printCostDisplay.textContent = `₹${total}`;
        pageCountDisplay.textContent = pages;
        printTypeDisplay.textContent = color === 'color' ? 'Color Printing' : 'Black & White';
        paperTypeDisplay.textContent = paperTypeSelect.options[paperTypeSelect.selectedIndex].text;
        totalCostDisplay.textContent = `₹${total}`;

        // Store in localStorage for booking
        localStorage.setItem('calculatedCost', total);
        localStorage.setItem('printingDetails', JSON.stringify({
            pages: pages,
            color: color,
            sides: sides,
            paper: paper
        }));
    }

    // Initial calculation
    calculatePrintCost();

    // Recalculate on any input change
    [pageCountInput, colorTypeSelect, sidesSelect, paperTypeSelect].forEach(element => {
        element.addEventListener('change', calculatePrintCost);
    });

    calculateBtn.addEventListener('click', calculatePrintCost);

    // Book from calculator button
    bookCalcBtn.addEventListener('click', function () {
        const total = localStorage.getItem('calculatedCost') || '50';
        alert(`Booking printing service for ₹${total}. You'll be redirected to the booking form.`);
        document.querySelector('a[href="#booking"]').click();

        // Pre-fill the booking form
        document.getElementById('serviceType').value = 'printing';
        document.getElementById('specificService').value = 'document';
        document.getElementById('details').value = `Printing order: ${pageCountInput.value} pages, ${colorTypeSelect.options[colorTypeSelect.selectedIndex].text}, ${sidesSelect.options[sidesSelect.selectedIndex].text}, ${paperTypeSelect.options[paperTypeSelect.selectedIndex].text}`;
    });

    // Testimonials Slider
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const testimonialDots = document.querySelectorAll('.testimonial-dots .dot');
    const prevBtn = document.querySelector('.testimonial-prev');
    const nextBtn = document.querySelector('.testimonial-next');
    let currentTestimonial = 0;

    function showTestimonial(index) {
        testimonialCards.forEach(card => card.classList.remove('active'));
        testimonialDots.forEach(dot => dot.classList.remove('active'));

        testimonialCards[index].classList.add('active');
        testimonialDots[index].classList.add('active');
        currentTestimonial = index;
    }

    testimonialDots.forEach((dot, index) => {
        dot.addEventListener('click', () => showTestimonial(index));
    });

    prevBtn.addEventListener('click', () => {
        let newIndex = currentTestimonial - 1;
        if (newIndex < 0) newIndex = testimonialCards.length - 1;
        showTestimonial(newIndex);
    });

    nextBtn.addEventListener('click', () => {
        let newIndex = currentTestimonial + 1;
        if (newIndex >= testimonialCards.length) newIndex = 0;
        showTestimonial(newIndex);
    });

    // Auto-rotate testimonials
    let testimonialInterval = setInterval(() => {
        let newIndex = currentTestimonial + 1;
        if (newIndex >= testimonialCards.length) newIndex = 0;
        showTestimonial(newIndex);
    }, 5000);

    // Pause auto-rotation on hover
    const testimonialsSlider = document.querySelector('.testimonials-slider');
    testimonialsSlider.addEventListener('mouseenter', () => {
        clearInterval(testimonialInterval);
    });

    testimonialsSlider.addEventListener('mouseleave', () => {
        testimonialInterval = setInterval(() => {
            let newIndex = currentTestimonial + 1;
            if (newIndex >= testimonialCards.length) newIndex = 0;
            showTestimonial(newIndex);
        }, 5000);
    });

    // Chat Widget
    const chatToggle = document.getElementById('chatToggle');
    const chatBox = document.getElementById('chatBox');
    const chatClose = document.getElementById('chatClose');
    const chatInput = document.getElementById('chatInput');
    const chatSend = document.getElementById('chatSend');
    const chatBody = document.getElementById('chatBody');
    const chatBadge = document.querySelector('.chat-badge');

    let unreadMessages = 3;

    chatToggle.addEventListener('click', () => {
        chatBox.classList.toggle('active');
        if (chatBox.classList.contains('active')) {
            unreadMessages = 0;
            chatBadge.style.display = 'none';
        }
    });

    chatClose.addEventListener('click', () => {
        chatBox.classList.remove('active');
    });

    function addMessage(text, isUser = false) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `chat-message ${isUser ? 'user' : 'bot'}`;

        const messageTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

        messageDiv.innerHTML = `
            <p>${text}</p>
            <span class="chat-time">${messageTime}</span>
        `;

        chatBody.appendChild(messageDiv);
        chatBody.scrollTop = chatBody.scrollHeight;

        if (!isUser && !chatBox.classList.contains('active')) {
            unreadMessages++;
            chatBadge.textContent = unreadMessages;
            chatBadge.style.display = 'flex';
        }
    }

    chatSend.addEventListener('click', sendMessage);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage();
    });

    function sendMessage() {
        const message = chatInput.value.trim();
        if (message) {
            addMessage(message, true);
            chatInput.value = '';

            // Auto-reply after 1 second
            setTimeout(() => {
                const replies = [
                    "Thank you for your message! How can I assist you further?",
                    "I understand. Let me check that for you.",
                    "That's a great question! Our team will get back to you shortly.",
                    "Would you like me to help you book a service?",
                    "You can book any service through our online form or visit us in person."
                ];
                const randomReply = replies[Math.floor(Math.random() * replies.length)];
                addMessage(randomReply);
            }, 1000);
        }
    }

    // Form submission handling
    const bookingForm = document.getElementById('serviceBookingForm');
    const fileUpload = document.getElementById('fileUpload');

    bookingForm.addEventListener('submit', function (e) {
        e.preventDefault();

        // Get form data
        const name = document.getElementById('name').value;
        const serviceType = document.getElementById('serviceType').value;
        const specificService = document.getElementById('specificService').value;
        const details = document.getElementById('details').value;
        const file = fileUpload.files[0];

        let message = `Thank you ${name}! Your booking request for "${specificService}" has been submitted successfully.`;

        if (file) {
            message += ` File "${file.name}" uploaded successfully.`;
        }

        if (details) {
            message += ` We'll review your requirements: "${details.substring(0, 100)}..."`;
        }

        message += ` We will contact you shortly on your provided phone number.`;

        // Show success message
        alert(message);

        // Reset form
        bookingForm.reset();

        // Show booking confirmation
        showBookingConfirmation(name, specificService);
    });

    function showBookingConfirmation(name, service) {
        const confirmationHTML = `
            <div style="text-align: center; padding: 20px;">
                <i class="fas fa-check-circle" style="font-size: 4rem; color: var(--success-color); margin-bottom: 20px;"></i>
                <h3>Booking Confirmed!</h3>
                <p>Dear ${name}, your ${service} has been booked successfully.</p>
                <p>Booking ID: PCS${Date.now().toString().slice(-6)}</p>
                <p>We'll contact you within 30 minutes.</p>
            </div>
        `;

        // In a real implementation, you would show this in a modal
        console.log('Booking confirmed for:', name, service);
    }

    // File upload preview
    fileUpload.addEventListener('change', function () {
        const file = this.files[0];
        if (file) {
            const fileSize = file.size / 1024 / 1024; // in MB
            if (fileSize > 25) {
                alert('File size exceeds 25MB limit. Please choose a smaller file.');
                this.value = '';
            } else {
                console.log('File selected:', file.name, 'Size:', fileSize.toFixed(2), 'MB');
            }
        }
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            if (this.getAttribute('href') === '#') return;

            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Live service status updates
    function updateServiceStatus() {
        const statusItems = document.querySelectorAll('.status-item span:last-child');
        const statuses = ['All Online', 'Stable', 'Active', 'Available', 'Protected', 'Under 5 min'];

        // Randomly update one status every 30 seconds (simulating live updates)
        setInterval(() => {
            const randomIndex = Math.floor(Math.random() * statusItems.length);
            const currentStatus = statusItems[randomIndex].textContent;

            // Toggle between two statuses for demonstration
            if (currentStatus.includes('Online') || currentStatus.includes('Stable') || currentStatus.includes('Active')) {
                statusItems[randomIndex].innerHTML = '<span class="status-online">' + statuses[randomIndex] + '</span>';
            }
        }, 30000);
    }

    updateServiceStatus();

    // Initialize everything
    console.log('Patel Computer Solution website loaded successfully!');

    // Welcome message in console
    console.log('%c👋 Welcome to Patel Computer Solution!', 'color: #2563eb; font-size: 16px; font-weight: bold;');
    console.log('%cYour all-in-one cyber cafe and CSC services solution.', 'color: #64748b;');
});