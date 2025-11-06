// Course filtering functionality
document.addEventListener('DOMContentLoaded', function() {
    console.log('Website loaded successfully!');
    
    // Initialize all functionality
    initializeCourseFiltering();
    initializeFeeCalculator();
    initializeNavigation();
});

// Course filtering
function initializeCourseFiltering() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const courseCategories = document.querySelectorAll('.course-category');

    if (tabButtons.length > 0) {
        tabButtons.forEach(button => {
            button.addEventListener('click', function() {
                console.log('Tab clicked:', this.getAttribute('data-category'));
                
                // Remove active class from all buttons
                tabButtons.forEach(btn => btn.classList.remove('active'));
                
                // Add active class to clicked button
                this.classList.add('active');
                
                const category = this.getAttribute('data-category');
                
                // Show/hide categories based on selection
                courseCategories.forEach(categoryElement => {
                    if (category === 'all') {
                        categoryElement.style.display = 'block';
                    } else {
                        if (categoryElement.id.includes(category)) {
                            categoryElement.style.display = 'block';
                        } else {
                            categoryElement.style.display = 'none';
                        }
                    }
                });
            });
        });
    }
}

// Fee calculator functionality
function initializeFeeCalculator() {
    const calculateBtn = document.getElementById('calculate-btn');
    const calculationResult = document.getElementById('calculation-result');

    if (calculateBtn && calculationResult) {
        calculateBtn.addEventListener('click', function() {
            console.log('Calculate button clicked');
            calculateFees();
            calculationResult.classList.add('active');
        });
    }
}

function calculateFees() {
    const checkboxes = document.querySelectorAll('.course-checkbox:checked');
    let subtotal = 0;
    const selectedCourses = [];
    
    console.log('Selected courses:', checkboxes.length);
    
    // Calculate subtotal and collect selected courses
    checkboxes.forEach(checkbox => {
        const price = parseInt(checkbox.getAttribute('data-price'));
        const courseName = checkbox.getAttribute('data-course');
        subtotal += price;
        selectedCourses.push(courseName);
        console.log('Course:', courseName, 'Price:', price);
    });
    
    // Calculate discount based on number of courses
    let discountRate = 0;
    if (checkboxes.length === 2) {
        discountRate = 0.05; // 5%
    } else if (checkboxes.length === 3) {
        discountRate = 0.10; // 10%
    } else if (checkboxes.length > 3) {
        discountRate = 0.15; // 15%
    }
    
    const discountAmount = subtotal * discountRate;
    const afterDiscount = subtotal - discountAmount;
    const vat = afterDiscount * 0.15; // 15% VAT
    const total = afterDiscount + vat;
    
    console.log('Calculation results:', {
        subtotal, discountAmount, afterDiscount, vat, total
    });
    
    // Update the display
    if (document.getElementById('subtotal')) {
        document.getElementById('subtotal').textContent = `R${subtotal.toFixed(2)}`;
        document.getElementById('discount').textContent = `R${discountAmount.toFixed(2)} (${(discountRate * 100).toFixed(0)}%)`;
        document.getElementById('after-discount').textContent = `R${afterDiscount.toFixed(2)}`;
        document.getElementById('vat').textContent = `R${vat.toFixed(2)}`;
        document.getElementById('total-fee').textContent = `R${total.toFixed(2)}`;
        
        // Show success message
        alert(`Thank you for your interest! Your calculated fee is R${total.toFixed(2)}. We will contact you to discuss your course selection: ${selectedCourses.join(', ')}.`);
    }
}

// Navigation active state
function initializeNavigation() {
    // Get current page filename
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    // Update navigation active state
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        const linkHref = link.getAttribute('href');
        if (linkHref === currentPage || (currentPage === '' && linkHref === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});