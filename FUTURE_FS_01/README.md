# FUTURE_FS_01 — Personal Professional Portfolio Website

> **Future Interns | Full Stack Web Development Internship — Task 1**

A fully responsive, SEO-optimised personal portfolio website built with **HTML5, CSS3, and Vanilla JavaScript**.

---

## 🔗 Live Demo

[👉 View Live Site](#) *(Replace with your deployed URL — GitHub Pages, Netlify, or Vercel)*

---

## 📋 Task Requirements Fulfilled

| Requirement | Status |
|---|---|
| Interactive resume & portfolio sections | ✅ |
| Contact form with email notifications | ✅ (EmailJS integration ready) |
| SEO-friendly structure | ✅ |
| Responsive design (mobile/tablet/desktop) | ✅ |
| Source code hosted on GitHub | ✅ |
| Live deployment | ✅ |

---

## 🛠 Tech Stack

**Frontend**
- HTML5 (semantic tags, Open Graph meta, SEO meta)
- CSS3 (custom properties, Grid, Flexbox, animations)
- Vanilla JavaScript (ES6+, Intersection Observer, custom cursor)

**Email**
- [EmailJS](https://emailjs.com) for contact form (no backend needed)

**Fonts**
- Bebas Neue (display)
- DM Sans (body)
- Fira Code (monospace / labels)

---

## 📁 Project Structure

```
FUTURE_FS_01/
├── index.html          # Main HTML (all sections)
├── css/
│   └── style.css       # Full stylesheet
├── js/
│   └── main.js         # Interactivity & animations
├── assets/
│   ├── resume.pdf      # Your CV (add your own)
│   └── avatar.jpg      # Profile photo (optional)
└── README.md
```

---

## ✨ Features

- **Custom cursor** with follower animation
- **Animated hero** with staggered title reveal
- **Scroll-reveal** animations via Intersection Observer
- **Skill bars** animated on scroll-into-view
- **Project tilt effect** on hover
- **Mobile hamburger menu** with animated icon
- **Sticky scrolled nav** with blur effect
- **Contact form** with validation + EmailJS hook
- **Counter animation** for stats section
- **Noise texture overlay** for visual depth
- **SEO meta tags** + Open Graph

---

## 🚀 Setup & Deployment

### Local Development

1. Clone the repo:
   ```bash
   git clone https://github.com/yourusername/FUTURE_FS_01.git
   cd FUTURE_FS_01
   ```

2. Open `index.html` in your browser (no build step needed).

### Personalise

1. **index.html** — Replace all `Your Name`, `yourusername`, `you@email.com` placeholders
2. **assets/resume.pdf** — Add your actual CV
3. **avatar** — Add your photo to `assets/avatar.jpg` and update the `<img>` tag in the card section
4. **Projects** — Update titles, descriptions, stack tags, and GitHub links

### Connect EmailJS (free)

1. Sign up at [emailjs.com](https://emailjs.com)
2. Create an **Email Service** and **Email Template**
3. Add the EmailJS SDK before `</body>` in `index.html`:
   ```html
   <script src="https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/email.min.js"></script>
   ```
4. In `js/main.js`, uncomment the `emailjs.send(...)` block and fill in your IDs

### Deploy to GitHub Pages

1. Push to GitHub
2. Go to **Settings → Pages**
3. Source: `main` branch, `/ (root)`
4. Your site will be live at `https://yourusername.github.io/FUTURE_FS_01`

---

## 🎨 Customisation

| Variable | Location | Description |
|---|---|---|
| `--accent` | `css/style.css :root` | Primary highlight colour (`#00e5ff`) |
| `--accent2` | `css/style.css :root` | Secondary colour (`#ff3d71`) |
| `--accent3` | `css/style.css :root` | Tertiary colour (`#a259ff`) |
| `--bg` | `css/style.css :root` | Page background |
| `--font-display` | `css/style.css :root` | Heading font |

---

## 📸 LinkedIn Post Checklist

After deploying, share on LinkedIn with:
- [ ] Screenshot of the live site
- [ ] Key tech used
- [ ] GitHub link + live URL
- [ ] Tag **@Future Interns**

---

## 📄 License

MIT — Free to use, modify, and deploy as your own portfolio.

---

*Built with ♥ for Future Interns Full Stack Web Development Internship.*
