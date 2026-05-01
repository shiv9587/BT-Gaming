# APEX Gaming Website - Setup & Customization Guide

## 📋 Quick Start Checklist

- [ ] All files downloaded/cloned to your local machine
- [ ] Opened in a browser (http://localhost:8000 recommended)
- [ ] Verified all sections load properly
- [ ] Customized team information
- [ ] Updated Discord links
- [ ] Set up form submission (optional)
- [ ] Tested on mobile devices
- [ ] Deployed to hosting

---

## 🎯 Step-by-Step Customization

### 1. Update Team Name & Branding

**File: `index.html`**

Find and replace:
```html
<!-- Old -->
<h1 class="hero-title">APEX GAMING</h1>

<!-- New -->
<h1 class="hero-title">YOUR TEAM NAME</h1>
```

Update navbar logo:
```html
<!-- Find this -->
<div class="navbar-logo">
    <i class="fas fa-gamepad"></i>
    <span>APEX</span>
</div>

<!-- Change to -->
<div class="navbar-logo">
    <i class="fas fa-gamepad"></i>
    <span>YOUR TEAM</span>
</div>
```

### 2. Add Player Information

**Location**: Roster section in `index.html`

**Template for each player:**
```html
<div class="player-card">
    <!-- Background gradient (choose from color combinations) -->
    <div class="player-image" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
        <i class="fas fa-user-circle"></i>
        <!-- OR replace with: <img src="player-image.jpg" alt="Player Name"> -->
    </div>
    
    <div class="player-info">
        <h3 class="player-name">PlayerNickname</h3>
        
        <p class="player-role">
            ROLE_NAME 
            <span class="role-badge">ROLE_TYPE</span>
        </p>
        
        <div class="player-stats">
            <div class="stat">
                <span class="stat-label">K/D Ratio</span>
                <span class="stat-value">X.X</span>
            </div>
            <div class="stat">
                <span class="stat-label">Rank</span>
                <span class="stat-value">RANK</span>
            </div>
        </div>
    </div>
</div>
```

**Role Badge Options:**
- `<span class="role-badge">In-Game Leader</span>` - for IGL
- `<span class="role-badge">Aggressive</span>` - for Assaulter
- `<span class="role-badge">Team Player</span>` - for Support
- `<span class="role-badge">Precision</span>` - for Sniper

**Gradient Color Combinations:**
```css
<!-- Purple Blue -->
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

<!-- Pink Red -->
background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);

<!-- Cyan Blue -->
background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);

<!-- Yellow Pink -->
background: linear-gradient(135deg, #fa709a 0%, #fee140 100%);

<!-- Green Cyan -->
background: linear-gradient(135deg, #30cfd0 0%, #330867 100%);

<!-- Orange Red -->
background: linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%);
```

### 3. Update Sensitivity Settings

**File: `index.html`**

Find the sensitivity section and update tab names and values:

```html
<!-- Update tab buttons -->
<button class="tab-btn active" data-profile="player1">PlayerName1</button>
<button class="tab-btn" data-profile="player2">PlayerName2</button>

<!-- Update sensitivity profiles -->
<div class="sensitivity-profile active" data-profile="player1">
    <h3>PlayerName1's Settings</h3>
    <div class="sensitivity-grid">
        <!-- Camera Sensitivity -->
        <div class="sensitivity-card">
            <div class="sensitivity-header">
                <i class="fas fa-camera"></i>
                <h4>Camera Sensitivity</h4>
            </div>
            <div class="sensitivity-value">40</div>
            <button class="copy-btn" onclick="copySensitivity('Camera: 40')">
                <i class="fas fa-copy"></i> Copy
            </button>
        </div>
        <!-- Repeat for ADS and Gyroscope -->
    </div>
</div>
```

### 4. Add Discord Server Links

**File: `index.html`**

Find Discord buttons and replace placeholder links:

```html
<!-- Main Server -->
<button class="btn btn-primary" onclick="window.open('https://discord.gg/YOUR_MAIN_LINK', '_blank')">
    Join Server
</button>

<!-- Scrims Server -->
<button class="btn btn-primary" onclick="window.open('https://discord.gg/YOUR_SCRIMS_LINK', '_blank')">
    Join Server
</button>

<!-- Practice Server -->
<button class="btn btn-primary" onclick="window.open('https://discord.gg/YOUR_PRACTICE_LINK', '_blank')">
    Join Server
</button>
```

### 5. Customize Roadmap Steps

**File: `index.html`**

Update roadmap timeline if needed:

```html
<div class="roadmap-step">
    <div class="step-number">1</div>
    <div class="step-icon">
        <i class="fas fa-users"></i>
    </div>
    <h3>Step Title</h3>
    <p>Step description</p>
    <span class="step-status completed">✓ Completed</span>
</div>
```

**Status Classes:**
- `completed` - Green status
- `in-progress` - Purple status
- `pending` - Pink/Red status

### 6. Update Footer Information

**File: `index.html`**

Update contact info in footer:

```html
<div class="footer-section">
    <h4>Contact</h4>
    <p>Email: <a href="mailto:your.email@example.com">your.email@example.com</a></p>
    <p>Discord: <a href="https://discord.gg/YOUR_LINK" target="_blank">Join Server</a></p>
</div>

<!-- Social Links -->
<div class="social-links">
    <a href="https://youtube.com/@yourhandle" target="_blank" title="YouTube"><i class="fab fa-youtube"></i></a>
    <a href="https://instagram.com/yourhandle" target="_blank" title="Instagram"><i class="fab fa-instagram"></i></a>
    <a href="https://discord.gg/YOUR_LINK" target="_blank" title="Discord"><i class="fab fa-discord"></i></a>
    <a href="https://twitter.com/yourhandle" target="_blank" title="Twitter"><i class="fab fa-twitter"></i></a>
</div>
```

---

## 🎨 Design Customization

### Change Color Scheme

**File: `styles.css`**

Update CSS variables at the top:

```css
:root {
    /* Colors */
    --primary-color: #7c3aed;        /* Main accent - change for different theme */
    --secondary-color: #ec4899;      /* Secondary accent */
    --accent-color: #06b6d4;         /* Cyan accent */
    --dark-bg: #0f0f1e;              /* Main background */
    --card-bg: #1a1a2e;              /* Card background */
    --text-primary: #ffffff;          /* Main text */
    --text-secondary: #b0b0c3;       /* Secondary text */
    --border-color: #2a2a3e;         /* Border color */
    --neon-purple: #a855f7;          /* Neon colors */
    --neon-pink: #ec4899;
    --neon-cyan: #06b6d4;
}
```

**Example: Change to Red/Orange Theme**
```css
:root {
    --primary-color: #ff6b6b;        /* Red */
    --secondary-color: #ff922b;      /* Orange */
    --accent-color: #ff1744;         /* Bright Red */
    /* ... rest stays same ... */
}
```

### Adjust Font Sizes

```css
/* In styles.css */

.hero-title {
    font-size: 80px;  /* Change this value */
}

.section-title {
    font-size: 48px;  /* Change this value */
}

/* And so on for other elements */
```

---

## 📧 Form Submission Setup

### Option 1: Formspree (Easiest)

1. Go to https://formspree.io
2. Sign up and create a new form
3. Get your form ID (e.g., `f/abc123xyz`)
4. Update the form in `index.html`:

```html
<form id="joinForm" class="join-form" action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
    <!-- Form fields stay the same -->
</form>
```

### Option 2: EmailJS

1. Go to https://www.emailjs.com
2. Set up account and email service
3. Add EmailJS script to `index.html`:

```html
<script type="text/javascript" src="https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/index.min.js"></script>

<script>
    // Initialize EmailJS
    emailjs.init("YOUR_PUBLIC_KEY");
    
    // In script.js, modify form submission
    joinForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', joinForm)
            .then(() => {
                showModal();
                joinForm.reset();
            });
    });
</script>
```

### Option 3: Backend Integration

Create a backend endpoint and modify `script.js`:

```javascript
joinForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = new FormData(joinForm);
    
    try {
        const response = await fetch('/api/submit-application', {
            method: 'POST',
            body: JSON.stringify(Object.fromEntries(formData))
        });
        
        if (response.ok) {
            showModal();
            joinForm.reset();
        }
    } catch (error) {
        console.error('Error:', error);
    }
});
```

---

## 🚀 Deployment

### Deploy to Netlify (Free, Recommended)

1. Push your code to GitHub
2. Go to https://netlify.com
3. Click "New site from Git"
4. Select your repository
5. Deploy automatically

Or drag & drop the folder:
1. Go to https://app.netlify.com
2. Drag and drop your `Esports` folder
3. Get instant hosting

### Deploy to Vercel

1. Push to GitHub
2. Go to https://vercel.com
3. Import project
4. Deploy with one click

### Deploy to GitHub Pages

1. Push to GitHub
2. Go to Settings → Pages
3. Select `main` branch as source
4. Site goes live at `username.github.io/Esports`

---

## 🔍 SEO Optimization

### Add Meta Tags

In `index.html` `<head>`:

```html
<meta name="description" content="Elite BGMI esports organization. Join APEX Gaming - T3 to T2 growth.">
<meta name="keywords" content="BGMI, Esports, Gaming, India, APEX">
<meta name="author" content="APEX Gaming">
<meta property="og:title" content="APEX Gaming - BGMI Esports Team">
<meta property="og:description" content="Elite BGMI esports organization">
<meta property="og:image" content="https://your-site.com/preview-image.jpg">
<meta property="og:url" content="https://your-site.com">
<meta name="twitter:card" content="summary_large_image">
```

### Google Analytics

Add to `index.html`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

---

## 📱 Testing Checklist

- [ ] Test on Chrome/Edge
- [ ] Test on Firefox
- [ ] Test on Safari
- [ ] Mobile responsive (375px width)
- [ ] Tablet responsive (768px width)
- [ ] All links working
- [ ] Forms submitting
- [ ] Animations smooth
- [ ] No console errors
- [ ] Hamburger menu working
- [ ] Sensitivity copy button working
- [ ] Modal closing properly

---

## 🎯 Performance Tips

1. **Compress Images**: Use TinyPNG for player avatars if added
2. **Minimize CSS/JS**: Use minification tools for production
3. **Use CDN**: Fonts and icons already on CDN ✅
4. **Caching**: Configure cache headers on server
5. **Load Testing**: Use GTmetrix or PageSpeed Insights

---

## ❓ Common Issues & Fixes

**Issue: Hamburger menu not showing on mobile**
- Clear browser cache
- Check if navbar CSS loaded correctly
- Inspect with developer tools

**Issue: Colors look different**
- Check browser color management
- Try different browser
- Verify CSS file is linked

**Issue: Form not validating**
- Open browser console (F12)
- Check for JavaScript errors
- Verify form field names match

**Issue: Discord links not working**
- Check if URL is correct
- Verify target="_blank" attribute
- Test link directly in browser

---

## 📚 Additional Resources

- **Color Palette Generator**: https://coolors.co
- **Gradient Generator**: https://gradientgenerator.com
- **Icon Library**: https://fontawesome.com
- **Fonts**: https://fonts.google.com
- **CSS Reference**: https://developer.mozilla.org/en-US/docs/Web/CSS

---

## 💡 Pro Tips

1. **Add Analytics**: Track visitor behavior
2. **A/B Testing**: Test different CTA button colors
3. **Social Proof**: Add testimonials from players
4. **Email Campaigns**: Collect emails for newsletters
5. **Live Updates**: Add a blog for tournament updates
6. **Team Stats**: Update K/D ratios regularly
7. **Media Gallery**: Add tournament photos/videos

---

## 🆘 Need Help?

1. Check the README.md for general info
2. Review code comments in HTML/CSS/JS
3. Check browser developer console (F12)
4. Test in incognito/private mode
5. Clear browser cache and reload

**Version**: 1.0 | **Last Updated**: April 2026
