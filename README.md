# APEX Gaming - BGMI Esports Team Website

A modern, fully responsive esports team website for APEX Gaming, an elite BGMI (Battlegrounds Mobile India) organization. Built with HTML, CSS, and vanilla JavaScript.

## 🎮 Features

### Core Sections
1. **Hero Section**
   - Animated title with gradient effects
   - Engaging tagline "Rise from T3 to T2"
   - Call-to-action buttons for team joining and Discord
   - Particle animations and twinkling stars background
   - Fully responsive design

2. **BGMI Roster**
   - Player cards with profile information
   - Role badges (IGL, Assaulter, Support, Sniper)
   - K/D ratios and rank display
   - Smooth hover animations
   - Gradient backgrounds for visual appeal

3. **Sensitivity Settings**
   - Pro player sensitivity configurations
   - Tabbed interface for switching between players
   - Copy-to-clipboard functionality
   - Camera, ADS, and Gyroscope settings
   - Clean card layout

4. **Discord Community**
   - Three Discord server cards (Main, Scrims, Practice)
   - Direct join buttons
   - Hover effects with icon animations
   - Quick community access

5. **T3 to T2 Roadmap**
   - 5-step journey visualization
   - Progress indicators (Completed, In Progress, Upcoming)
   - Icon-based step visualization
   - Timeline design with animated connector

6. **Join Team Form**
   - Comprehensive application form
   - Fields for name, IGN, rank, experience, role, email, and phone
   - Form validation with error messages
   - Success modal confirmation
   - Responsive form layout

7. **Footer**
   - Quick navigation links
   - Social media links (YouTube, Instagram, Discord, Twitter)
   - Contact information
   - Copyright text

### Design Features
- **Dark Theme**: Black and dark purple color scheme
- **Neon Accents**: Purple, pink, and cyan gradients
- **Gaming Aesthetic**: Glow effects, gradients, smooth animations
- **Responsive Design**: Works perfectly on mobile, tablet, and desktop
- **Smooth Animations**: Fade-in, slide-up, and hover effects
- **Sticky Navigation**: Always-accessible navbar with mobile hamburger menu
- **Modern Fonts**: Orbitron (headings) and Poppins (body)

## 📁 Project Structure

```
Esports/
├── index.html          # Main HTML file with all sections
├── styles.css          # Complete CSS with dark theme and animations
├── script.js           # JavaScript for interactivity
└── README.md          # This file
```

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No build tools or dependencies required
- Optional: Local server for testing (recommended)

### Installation

1. **Clone or Download the project**
   ```bash
   git clone <repository-url>
   cd Esports
   ```

2. **Open in Browser**
   - Double-click `index.html` to open directly, OR
   - Use a local server for best experience:
   
   ```bash
   # Using Python 3
   python -m http.server 8000
   
   # Using Python 2
   python -m SimpleHTTPServer 8000
   
   # Using Node.js http-server
   npx http-server
   ```

3. **Access the website**
   - Direct: `file:///path/to/Esports/index.html`
   - Local Server: `http://localhost:8000`

## 💻 Customization

### Update Team Information

**Edit HTML (`index.html`):**
- Change team name: Look for `APEX GAMING` text
- Update tagline: Modify "Rise from T3 to T2"
- Add/remove players in roster section
- Update Discord links in Discord section
- Modify roadmap steps as needed

### Customize Colors

**Edit CSS variables in `styles.css`:**
```css
:root {
    --primary-color: #7c3aed;        /* Main purple */
    --secondary-color: #ec4899;      /* Pink */
    --accent-color: #06b6d4;         /* Cyan */
    --dark-bg: #0f0f1e;              /* Dark background */
    --card-bg: #1a1a2e;              /* Card background */
    /* ... more colors ... */
}
```

### Update Player Data

Modify player cards in the roster section:
```html
<div class="player-card">
    <div class="player-image" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
        <i class="fas fa-user-circle"></i>
    </div>
    <div class="player-info">
        <h3 class="player-name">PlayerName</h3>
        <p class="player-role">Role <span class="role-badge">Badge</span></p>
        <div class="player-stats">
            <div class="stat">
                <span class="stat-label">K/D Ratio</span>
                <span class="stat-value">X.X</span>
            </div>
            <!-- ... -->
        </div>
    </div>
</div>
```

### Add Real Discord Links

Replace placeholder Discord links:
```javascript
// In HTML, change onclick URLs
onclick="window.open('https://discord.gg/YOUR_ACTUAL_LINK', '_blank')"
```

### Form Submission

Currently, the form logs to browser console. To send emails:

**Option 1: Using Formspree**
1. Update the form in HTML to use action attribute:
```html
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
```

**Option 2: Using EmailJS**
1. Add EmailJS library
2. Configure service and template IDs
3. Update form submission in `script.js`

**Option 3: Backend Integration**
1. Create a backend endpoint
2. Send POST request from `script.js`

## 📱 Responsive Breakpoints

- **Desktop**: 1200px and above - Full layout
- **Tablet**: 768px to 1199px - Optimized grid layout
- **Mobile**: Below 768px - Single column, hamburger menu
- **Small Mobile**: Below 480px - Compact design

## 🎨 Color Palette

| Purpose | Color | Hex |
|---------|-------|-----|
| Primary | Purple | #7c3aed |
| Secondary | Pink | #ec4899 |
| Accent | Cyan | #06b6d4 |
| Dark Background | Black | #0f0f1e |
| Card Background | Dark Blue | #1a1a2e |
| Text Primary | White | #ffffff |
| Text Secondary | Gray | #b0b0c3 |

## 🎬 Animation Details

- **Fade In**: Used for initial page load and section visibility
- **Slide Up**: Form submission success modal
- **Hover Effects**: All interactive elements (buttons, cards, links)
- **Glow Effects**: Buttons and hover states
- **Particle Effects**: Hero section background
- **Counter Animation**: Player statistics on scroll

## 🔧 JavaScript Functions

### Core Functions
- `scrollToSection(id)` - Smooth scroll to sections
- `copySensitivity(text)` - Copy sensitivity settings
- `validateForm(data)` - Form validation
- `showModal() / closeModal()` - Modal management

### Event Listeners
- Mobile menu toggle
- Sensitivity tab switching
- Form submission and validation
- Scroll animations
- Keyboard navigation (Escape key)

## 📚 Dependencies

### External Libraries
- **Font Awesome 6.4.0**: Icon library
- **Google Fonts**: Orbitron and Poppins fonts

### No Installation Required
All dependencies are loaded via CDN in the HTML file.

## 🌐 Browser Support

- Chrome/Edge: ✅ Full support
- Firefox: ✅ Full support
- Safari: ✅ Full support
- Opera: ✅ Full support
- IE 11: ⚠️ Limited support

## 📊 Performance

- **Fully Optimized**: CSS animations use GPU acceleration
- **No Heavy Frameworks**: Pure vanilla JavaScript
- **Responsive Images**: Efficient SVG icons and gradients
- **Lazy Loading**: Content loads progressively
- **Mobile Optimized**: Reduced animations on mobile for performance

## 🔐 Best Practices

### Security
- No sensitive data exposed
- Form submission to secure endpoints recommended
- Regular security updates for dependencies

### SEO
- Semantic HTML structure
- Meta tags for viewport and charset
- Proper heading hierarchy
- Social meta tags can be added

### Accessibility
- ARIA labels for interactive elements
- Keyboard navigation support
- High contrast text and backgrounds
- Focus states for buttons and links

## 🐛 Troubleshooting

**Issue: Animations not working**
- Ensure CSS file is loaded correctly
- Check browser developer console for errors
- Try updating browser to latest version

**Issue: Form not submitting**
- Check browser console for JavaScript errors
- Ensure all required fields are filled
- Verify form validation logic

**Issue: Discord links not opening**
- Replace placeholder URLs with actual Discord links
- Check for CORS issues with external links
- Use target="_blank" for opening in new tabs

**Issue: Mobile menu not working**
- Clear browser cache
- Ensure JavaScript file is loaded
- Check for JavaScript errors in console

## 📝 License

This project is free to use and modify for personal and commercial purposes.

## 👥 Support

For questions or issues:
1. Check the README and code comments
2. Review browser console for error messages
3. Test in different browsers
4. Verify all files are in the correct location

## 🎯 Future Enhancements

Potential improvements:
- Add blog section for tournament updates
- Implement live statistics dashboard
- Add player profiles with detailed stats
- Team streaming integration
- Sponsorship showcase
- Event calendar
- Video gallery
- Store/merchandise section

## 📞 Contact

For customization or support:
- Email: contact@apexgaming.in
- Discord: [Join Server Link]
- Instagram: @apexgaming

---

**Last Updated**: April 2026
**Version**: 1.0
**Status**: Production Ready ✅
