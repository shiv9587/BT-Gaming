# APEX Gaming Website - Code Snippets & Examples

This file contains ready-to-use code examples and implementation patterns.

---

## 📋 Table of Contents

1. [Color Themes](#color-themes)
2. [Player Card Examples](#player-card-examples)
3. [Form Customization](#form-customization)
4. [Discord Integration](#discord-integration)
5. [Advanced Customizations](#advanced-customizations)

---

## 🎨 Color Themes

### Dark Purple Theme (Default)
```css
:root {
    --primary-color: #7c3aed;
    --secondary-color: #ec4899;
    --accent-color: #06b6d4;
}
```

### Dark Red/Orange Theme
```css
:root {
    --primary-color: #dc2626;
    --secondary-color: #f97316;
    --accent-color: #ff0000;
    --neon-purple: #ef4444;
    --neon-pink: #f97316;
    --neon-cyan: #ff1744;
}
```

### Dark Blue Theme
```css
:root {
    --primary-color: #0ea5e9;
    --secondary-color: #3b82f6;
    --accent-color: #06b6d4;
    --neon-purple: #3b82f6;
    --neon-pink: #0ea5e9;
    --neon-cyan: #06b6d4;
}
```

### Dark Green Theme
```css
:root {
    --primary-color: #10b981;
    --secondary-color: #34d399;
    --accent-color: #14b8a6;
    --neon-purple: #10b981;
    --neon-pink: #34d399;
    --neon-cyan: #14b8a6;
}
```

---

## 🎮 Player Card Examples

### Basic Player Card Template
```html
<div class="player-card">
    <div class="player-image" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
        <i class="fas fa-user-circle"></i>
    </div>
    <div class="player-info">
        <h3 class="player-name">PlayerNickname</h3>
        <p class="player-role">ROLE <span class="role-badge">BADGE_TEXT</span></p>
        <div class="player-stats">
            <div class="stat">
                <span class="stat-label">K/D Ratio</span>
                <span class="stat-value">4.2</span>
            </div>
            <div class="stat">
                <span class="stat-label">Rank</span>
                <span class="stat-value">Ace</span>
            </div>
        </div>
    </div>
</div>
```

### Player Card with Image
```html
<div class="player-card">
    <div class="player-image">
        <img src="path/to/player-image.jpg" alt="Player Name" style="width: 100%; height: 100%; object-fit: cover;">
    </div>
    <!-- Rest stays the same -->
</div>
```

### Player Card Extended Stats
```html
<div class="player-stats">
    <div class="stat">
        <span class="stat-label">K/D Ratio</span>
        <span class="stat-value">4.2</span>
    </div>
    <div class="stat">
        <span class="stat-label">Rank</span>
        <span class="stat-value">Ace</span>
    </div>
    <div class="stat">
        <span class="stat-label">Wins</span>
        <span class="stat-value">1.2K</span>
    </div>
    <div class="stat">
        <span class="stat-label">Matches</span>
        <span class="stat-value">5.8K</span>
    </div>
</div>
```

### Gradient Options for Cards
```css
/* Purple-Blue */
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

/* Pink-Red */
background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);

/* Cyan-Blue */
background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);

/* Orange-Yellow */
background: linear-gradient(135deg, #fa709a 0%, #fee140 100%);

/* Green-Teal */
background: linear-gradient(135deg, #30cfd0 0%, #330867 100%);

/* Red-Purple */
background: linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%);

/* Blue-Purple */
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

/* Cyan-Pink */
background: linear-gradient(135deg, #06d6d6 0%, #ef476f 100%);
```

---

## 📝 Form Customization

### Add New Form Field
```html
<div class="form-group">
    <label for="field-name">Label Text *</label>
    <input type="text" id="field-name" name="field-name" required placeholder="Placeholder text">
</div>
```

### Add Select Dropdown
```html
<div class="form-group">
    <label for="option-select">Select Option *</label>
    <select id="option-select" name="option-select" required>
        <option value="">Choose an option</option>
        <option value="option1">Option 1</option>
        <option value="option2">Option 2</option>
        <option value="option3">Option 3</option>
    </select>
</div>
```

### Add Checkbox Group
```html
<div class="form-group">
    <label>Interested In:</label>
    <div style="display: flex; gap: 20px; margin-top: 10px;">
        <label style="display: flex; align-items: center; gap: 8px;">
            <input type="checkbox" name="interest" value="competitive">
            Competitive Play
        </label>
        <label style="display: flex; align-items: center; gap: 8px;">
            <input type="checkbox" name="interest" value="scrims">
            Scrims
        </label>
    </div>
</div>
```

### Add Radio Buttons
```html
<div class="form-group">
    <label>Experience Level:</label>
    <div style="display: flex; gap: 20px; margin-top: 10px;">
        <label style="display: flex; align-items: center; gap: 8px;">
            <input type="radio" name="exp-level" value="beginner">
            Beginner
        </label>
        <label style="display: flex; align-items: center; gap: 8px;">
            <input type="radio" name="exp-level" value="intermediate">
            Intermediate
        </label>
    </div>
</div>
```

### Form Validation in JavaScript
```javascript
function validateForm(data) {
    if (!data.name || data.name.trim() === '') {
        alert('Please enter your full name');
        return false;
    }
    
    if (!data.email || !isValidEmail(data.email)) {
        alert('Please enter a valid email');
        return false;
    }
    
    if (data.phone.length < 10) {
        alert('Please enter a valid phone number');
        return false;
    }
    
    return true;
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}
```

### Submit to Formspree
```html
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST" class="join-form">
    <!-- Your form fields -->
</form>
```

### Submit to EmailJS
```javascript
// Add to script.js after form submission
emailjs.init("YOUR_PUBLIC_KEY");

joinForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    emailjs.sendForm('SERVICE_ID', 'TEMPLATE_ID', joinForm)
        .then((response) => {
            console.log('Email sent!', response);
            showModal();
            joinForm.reset();
        })
        .catch((error) => {
            console.error('Error:', error);
        });
});
```

---

## 🎮 Discord Integration

### Add Discord Widget
```html
<!-- In footer or separate section -->
<div style="margin: 20px 0;">
    <iframe src="https://discord.com/widget?id=YOUR_SERVER_ID&theme=dark" width="350" height="500" allowtransparency="true" frameborder="0" sandbox="allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts"></iframe>
</div>
```

### Discord Server Links
```html
<!-- Main Server -->
<a href="https://discord.gg/YOUR_INVITE" target="_blank" class="btn btn-primary">Join Main Server</a>

<!-- Scrims -->
<a href="https://discord.gg/YOUR_INVITE" target="_blank" class="btn btn-primary">Join Scrims</a>

<!-- Practice -->
<a href="https://discord.gg/YOUR_INVITE" target="_blank" class="btn btn-primary">Join Practice</a>
```

### Add Discord Status
```html
<div style="display: flex; gap: 10px; align-items: center;">
    <div style="width: 10px; height: 10px; background: #10b981; border-radius: 50%;"></div>
    <span>1,234 Members Online</span>
</div>
```

---

## 🚀 Advanced Customizations

### Add Loading Animation
```css
.loading-spinner {
    border: 4px solid rgba(168, 85, 247, 0.1);
    border-top: 4px solid #a855f7;
    border-radius: 50%;
    width: 40px;
    height: 40px;
    animation: spin 1s linear infinite;
}

@keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
}
```

### Add Background Video
```html
<div style="position: relative; width: 100%; height: 100vh; overflow: hidden;">
    <video autoplay muted loop style="position: absolute; width: 100%; height: 100%; object-fit: cover;">
        <source src="bgmi-gameplay.mp4" type="video/mp4">
    </video>
    <!-- Content on top -->
</div>
```

### Add Notification Toast
```javascript
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : '#ef4444'};
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        z-index: 9999;
        animation: slideInUp 0.3s ease-out;
    `;
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => toast.remove(), 3000);
}

// Usage
showToast('Settings copied!', 'success');
showToast('Error occurred', 'error');
```

### Add Smooth Scroll Spy
```javascript
const sections = document.querySelectorAll('section');
window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});
```

### Add Dark Mode Toggle
```javascript
const darkModeToggle = document.createElement('button');
darkModeToggle.innerHTML = '🌙';
darkModeToggle.style.cssText = `
    position: fixed;
    top: 100px;
    right: 20px;
    width: 50px;
    height: 50px;
    background: var(--card-bg);
    border: 1px solid var(--border-color);
    border-radius: 50%;
    cursor: pointer;
    z-index: 900;
`;

darkModeToggle.addEventListener('click', () => {
    document.documentElement.style.filter = 
        document.documentElement.style.filter === 'invert(1)' ? 'none' : 'invert(1)';
});

document.body.appendChild(darkModeToggle);
```

### Add Confetti Animation (Victory Effect)
```javascript
function celebrateVictory() {
    const confetti = [];
    for (let i = 0; i < 50; i++) {
        const conf = document.createElement('div');
        conf.style.cssText = `
            position: fixed;
            left: ${Math.random() * 100}%;
            top: -10px;
            width: 10px;
            height: 10px;
            background: ${['#a855f7', '#ec4899', '#06b6d4'][Math.floor(Math.random() * 3)]};
            border-radius: 50%;
            pointer-events: none;
            animation: fall ${2 + Math.random() * 1}s linear;
        `;
        document.body.appendChild(conf);
        
        setTimeout(() => conf.remove(), 3000);
    }
}

// Add CSS animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fall {
        to {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
```

### Add Parallax Scroll Effect
```javascript
document.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('[data-parallax]');
    
    parallaxElements.forEach(el => {
        const speed = el.getAttribute('data-parallax');
        el.style.transform = `translateY(${scrolled * speed}px)`;
    });
});
```

### Add Search Functionality
```javascript
function searchPlayers(query) {
    const cards = document.querySelectorAll('.player-card');
    
    cards.forEach(card => {
        const name = card.querySelector('.player-name').textContent.toLowerCase();
        const role = card.querySelector('.player-role').textContent.toLowerCase();
        
        if (name.includes(query.toLowerCase()) || role.includes(query.toLowerCase())) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// Add search input
const searchInput = document.createElement('input');
searchInput.type = 'text';
searchInput.placeholder = 'Search players...';
searchInput.addEventListener('input', (e) => searchPlayers(e.target.value));
```

---

## 🎯 Common Modifications

### Change Default Tab
```html
<!-- Before -->
<button class="tab-btn active" data-profile="shadowkiller">ShadowKiller</button>

<!-- After (change another tab to active) -->
<button class="tab-btn active" data-profile="thunderstrike">ThunderStrike</button>
```

### Add Sponsor Logos
```html
<div style="display: flex; gap: 20px; justify-content: center; margin: 40px 0; flex-wrap: wrap;">
    <img src="sponsor1.png" alt="Sponsor 1" style="height: 50px;">
    <img src="sponsor2.png" alt="Sponsor 2" style="height: 50px;">
    <img src="sponsor3.png" alt="Sponsor 3" style="height: 50px;">
</div>
```

### Add FAQ Section
```html
<section class="faq" style="background: var(--dark-bg);">
    <div class="container">
        <h2 class="section-title">FAQ</h2>
        
        <div class="faq-item" style="margin: 20px 0; padding: 20px; background: var(--card-bg); border-radius: 8px;">
            <h3 style="cursor: pointer;">How can I join?</h3>
            <p style="margin-top: 10px; display: none;">Fill out the form in the Join section.</p>
        </div>
    </div>
</section>
```

---

## 📚 Resources

- [Font Awesome Icons](https://fontawesome.com/icons)
- [CSS Gradients](https://www.gradientgenerator.com/)
- [Color Palettes](https://coolors.co/)
- [MDN Web Docs](https://developer.mozilla.org/)

---

**Version**: 1.0 | Ready to use examples
