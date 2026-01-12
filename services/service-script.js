// Service Pages JavaScript

document.addEventListener('DOMContentLoaded', function () {
    // Service Search Functionality
    const serviceSearch = document.getElementById('serviceSearch');
    const serviceCards = document.querySelectorAll('.service-card');

    if (serviceSearch) {
        serviceSearch.addEventListener('input', function () {
            const searchTerm = this.value.toLowerCase();

            serviceCards.forEach(card => {
                const title = card.querySelector('h3').textContent.toLowerCase();
                const description = card.querySelector('p').textContent.toLowerCase();

                if (title.includes(searchTerm) || description.includes(searchTerm)) {
                    card.style.display = 'block';
                    card.style.animation = 'fadeIn 0.5s ease';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }

    // Category Filtering
    const categoryTabs = document.querySelectorAll('.category-tab');

    categoryTabs.forEach(tab => {
        tab.addEventListener('click', function () {
            // Remove active class from all tabs
            categoryTabs.forEach(t => t.classList.remove('active'));
            // Add active class to clicked tab
            this.classList.add('active');

            const category = this.getAttribute('data-category');

            serviceCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');

                if (category === 'all' || category === cardCategory) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 10);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    // Service Page Booking Form
    const serviceBookingForms = document.querySelectorAll('.booking-form');

    serviceBookingForms.forEach(form => {
        form.addEventListener('submit', function (e) {
            e.preventDefault();

            const serviceName = document.querySelector('.service-page-header h1')?.textContent || 'Service';
            const name = this.querySelector('input[type="text"]').value;
            const phone = this.querySelector('input[type="tel"]').value;
            const date = this.querySelector('input[type="datetime-local"]')?.value;

            // Generate booking ID
            const bookingId = 'PCS' + Date.now().toString().slice(-8);

            // Show success message
            const message = `✅ Booking Confirmed!\n\nService: ${serviceName}\nName: ${name}\nPhone: ${phone}\nBooking ID: ${bookingId}\n\nWe will contact you shortly to confirm the appointment.`;

            alert(message);

            // Reset form
            this.reset();

            // Redirect to WhatsApp
            const whatsappMessage = `Hello! I want to confirm my booking for ${serviceName}.\nBooking ID: ${bookingId}\nName: ${name}\nPhone: ${phone}`;
            const encodedMessage = encodeURIComponent(whatsappMessage);
            window.open(`https://wa.me/919708455512?text=${encodedMessage}`, '_blank');
        });
    });

    // FAQ Accordion
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(question => {
        question.addEventListener('click', function () {
            const answer = this.nextElementSibling;
            const icon = this.querySelector('i');

            // Toggle answer visibility
            if (answer.style.display === 'block') {
                answer.style.display = 'none';
                icon.className = 'fas fa-chevron-down';
            } else {
                answer.style.display = 'block';
                icon.className = 'fas fa-chevron-up';
            }
        });
    });

    // Price Calculator for Individual Services
    const calculatePrice = () => {
        const priceElements = document.querySelectorAll('[data-price]');

        priceElements.forEach(element => {
            const basePrice = parseFloat(element.getAttribute('data-price'));
            const quantityInput = element.parentElement.querySelector('input[type="number"]');

            if (quantityInput) {
                quantityInput.addEventListener('input', function () {
                    const quantity = parseInt(this.value) || 1;
                    const total = basePrice * quantity;
                    element.textContent = `₹${total}`;
                });
            }
        });
    };

    calculatePrice();

    // Gallery Lightbox
    const galleryItems = document.querySelectorAll('.gallery-item');

    galleryItems.forEach(item => {
        item.addEventListener('click', function () {
            const imgSrc = this.querySelector('img').src;
            const imgAlt = this.querySelector('img').alt;

            // Create lightbox
            const lightbox = document.createElement('div');
            lightbox.className = 'lightbox';
            lightbox.innerHTML = `
                <div class="lightbox-content">
                    <button class="lightbox-close"><i class="fas fa-times"></i></button>
                    <img src="${imgSrc}" alt="${imgAlt}">
                    <p>${imgAlt}</p>
                </div>
            `;

            document.body.appendChild(lightbox);
            document.body.style.overflow = 'hidden';

            // Close lightbox
            lightbox.addEventListener('click', function (e) {
                if (e.target === lightbox || e.target.closest('.lightbox-close')) {
                    document.body.removeChild(lightbox);
                    document.body.style.overflow = 'auto';
                }
            });
        });
    });

    // Add lightbox styles dynamically
    const lightboxStyles = document.createElement('style');
    lightboxStyles.textContent = `
        .lightbox {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.9);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 9999;
            animation: fadeIn 0.3s ease;
        }
        
        .lightbox-content {
            position: relative;
            max-width: 90%;
            max-height: 90%;
        }
        
        .lightbox-content img {
            max-width: 100%;
            max-height: 70vh;
            border-radius: 10px;
        }
        
        .lightbox-content p {
            color: white;
            text-align: center;
            margin-top: 15px;
            font-size: 1.1rem;
        }
        
        .lightbox-close {
            position: absolute;
            top: -40px;
            right: 0;
            background: none;
            border: none;
            color: white;
            font-size: 1.5rem;
            cursor: pointer;
        }
        
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
    `;
    document.head.appendChild(lightboxStyles);

    // Service Time Estimation
    const updateServiceTime = () => {
        const timeElements = document.querySelectorAll('[data-time]');

        timeElements.forEach(element => {
            const baseTime = element.getAttribute('data-time');
            const now = new Date();
            const deliveryTime = new Date(now.getTime() + (baseTime * 60000));

            element.textContent = `Ready by: ${deliveryTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
        });
    };

    updateServiceTime();

    // Real-time Price Updates
    const updatePrices = () => {
        // Simulate real-time price updates (in a real app, this would come from an API)
        setInterval(() => {
            const priceElements = document.querySelectorAll('.price');
            priceElements.forEach(element => {
                const currentPrice = element.textContent.replace('₹', '');
                const fluctuation = Math.random() * 0.1 - 0.05; // ±5%
                const newPrice = Math.round(parseFloat(currentPrice) * (1 + fluctuation));
                element.textContent = `₹${newPrice}`;
                element.style.animation = 'pulse 0.5s ease';

                setTimeout(() => {
                    element.style.animation = '';
                }, 500);
            });
        }, 30000); // Update every 30 seconds
    };

    // Only update prices if not on a booking page
    if (!window.location.pathname.includes('individual-pages')) {
        updatePrices();
    }

    // Service Availability Check
    const checkServiceAvailability = () => {
        const serviceStatus = {
            'aadhaar': 'available',
            'printing': 'available',
            'passport': 'available',
            'ticket': 'available',
            'courier': 'available'
        };

        // Check current time for availability
        const now = new Date();
        const hour = now.getHours();
        const isBusinessHours = hour >= 8 && hour < 21;

        // Update status indicators
        const statusIndicators = document.querySelectorAll('.status-indicator');
        statusIndicators.forEach(indicator => {
            const service = indicator.getAttribute('data-service');
            if (serviceStatus[service] === 'available' && isBusinessHours) {
                indicator.innerHTML = '<span class="status-available">Available Now</span>';
                indicator.style.color = 'var(--success-color)';
            } else {
                indicator.innerHTML = '<span class="status-busy">Check Availability</span>';
                indicator.style.color = 'var(--accent-color)';
            }
        });
    };

    checkServiceAvailability();
    setInterval(checkServiceAvailability, 60000); // Check every minute

    // Print Service Preview
    const printButtons = document.querySelectorAll('.print-preview-btn');

    printButtons.forEach(button => {
        button.addEventListener('click', function () {
            const serviceCard = this.closest('.service-card');
            const serviceName = serviceCard.querySelector('h3').textContent;
            const serviceDesc = serviceCard.querySelector('p').textContent;
            const servicePrice = serviceCard.querySelector('.price').textContent;

            const printWindow = window.open('', '_blank');
            printWindow.document.write(`
                <html>
                <head>
                    <title>${serviceName} - Quote</title>
                    <style>
                        body { font-family: Arial, sans-serif; padding: 20px; }
                        .header { text-align: center; margin-bottom: 30px; }
                        .service-info { margin: 20px 0; }
                        .price { font-size: 24px; color: green; font-weight: bold; }
                        .footer { margin-top: 50px; text-align: center; font-size: 12px; color: #666; }
                    </style>
                </head>
                <body>
                    <div class="header">
                        <h1>Patel Computer Solution</h1>
                        <h2>${serviceName}</h2>
                    </div>
                    <div class="service-info">
                        <p><strong>Description:</strong> ${serviceDesc}</p>
                        <p class="price">Estimated Price: ${servicePrice}</p>
                        <p><strong>Date:</strong> ${new Date().toLocaleDateString()}</p>
                        <p><strong>Time:</strong> ${new Date().toLocaleTimeString()}</p>
                    </div>
                    <div class="footer">
                        <p>Hajipur, Vaishali Bihar 844118</p>
                        <p>Phone: +91 8252435158 | +91 9708455512</p>
                        <p>Email: patelcomputer2022@zohomail.in</p>
                    </div>
                </body>
                </html>
            `);
            printWindow.document.close();
            printWindow.print();
        });
    });

    // Service Comparison
    const compareButtons = document.querySelectorAll('.compare-btn');
    const compareList = [];

    compareButtons.forEach(button => {
        button.addEventListener('click', function () {
            const serviceCard = this.closest('.service-card');
            const serviceName = serviceCard.querySelector('h3').textContent;
            const servicePrice = serviceCard.querySelector('.price').textContent;

            compareList.push({ name: serviceName, price: servicePrice });

            // Update compare badge
            const compareBadge = document.getElementById('compareBadge') || createCompareBadge();
            compareBadge.textContent = compareList.length;
            compareBadge.style.display = 'flex';

            // Show notification
            showNotification(`${serviceName} added to comparison`);
        });
    });

    function createCompareBadge() {
        const badge = document.createElement('div');
        badge.id = 'compareBadge';
        badge.style.cssText = `
            position: fixed;
            top: 100px;
            right: 30px;
            background: var(--accent-color);
            color: white;
            width: 30px;
            height: 30px;
            border-radius: 50%;
            display: none;
            align-items: center;
            justify-content: center;
            font-weight: bold;
            cursor: pointer;
            z-index: 1000;
            box-shadow: 0 4px 10px rgba(0,0,0,0.2);
        `;
        badge.addEventListener('click', showCompareModal);
        document.body.appendChild(badge);
        return badge;
    }

    function showCompareModal() {
        if (compareList.length === 0) return;

        const modal = document.createElement('div');
        modal.className = 'compare-modal';
        modal.innerHTML = `
            <div class="modal-content">
                <h3>Service Comparison</h3>
                <table>
                    <thead>
                        <tr>
                            <th>Service</th>
                            <th>Price</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${compareList.map((service, index) => `
                            <tr>
                                <td>${service.name}</td>
                                <td>${service.price}</td>
                                <td><button class="remove-btn" data-index="${index}">Remove</button></td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
                <button class="clear-all">Clear All</button>
                <button class="close-modal">Close</button>
            </div>
        `;

        document.body.appendChild(modal);
        document.body.style.overflow = 'hidden';

        // Add modal styles
        const modalStyles = document.createElement('style');
        modalStyles.textContent = `
            .compare-modal {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0,0,0,0.8);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 9999;
            }
            
            .modal-content {
                background: white;
                padding: 30px;
                border-radius: 15px;
                max-width: 500px;
                width: 90%;
                max-height: 80vh;
                overflow-y: auto;
            }
            
            .modal-content table {
                width: 100%;
                margin: 20px 0;
                border-collapse: collapse;
            }
            
            .modal-content th, .modal-content td {
                padding: 10px;
                text-align: left;
                border-bottom: 1px solid #ddd;
            }
            
            .modal-content button {
                margin: 5px;
                padding: 8px 15px;
                border: none;
                border-radius: 5px;
                cursor: pointer;
            }
            
            .remove-btn {
                background: #ef4444;
                color: white;
            }
            
            .clear-all {
                background: var(--accent-color);
                color: white;
            }
            
            .close-modal {
                background: var(--primary-color);
                color: white;
            }
        `;
        document.head.appendChild(modalStyles);

        // Event listeners for modal
        modal.querySelectorAll('.remove-btn').forEach(btn => {
            btn.addEventListener('click', function () {
                const index = parseInt(this.getAttribute('data-index'));
                compareList.splice(index, 1);
                showCompareModal();
            });
        });

        modal.querySelector('.clear-all').addEventListener('click', function () {
            compareList.length = 0;
            document.getElementById('compareBadge').style.display = 'none';
            document.body.removeChild(modal);
            document.body.style.overflow = 'auto';
        });

        modal.querySelector('.close-modal').addEventListener('click', function () {
            document.body.removeChild(modal);
            document.body.style.overflow = 'auto';
        });

        modal.addEventListener('click', function (e) {
            if (e.target === modal) {
                document.body.removeChild(modal);
                document.body.style.overflow = 'auto';
            }
        });
    }

    function showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: var(--success-color);
            color: white;
            padding: 15px 25px;
            border-radius: 10px;
            box-shadow: 0 4px 15px rgba(0,0,0,0.2);
            z-index: 9999;
            animation: slideIn 0.3s ease, slideOut 0.3s ease 2.7s;
        `;

        document.body.appendChild(notification);

        setTimeout(() => {
            if (notification.parentNode) {
                document.body.removeChild(notification);
            }
        }, 3000);
    }

    // Add notification animation
    const notificationStyles = document.createElement('style');
    notificationStyles.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
    `;
    document.head.appendChild(notificationStyles);

    // Initialize all service pages
    console.log('Service pages loaded successfully!');
});