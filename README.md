# 🚀 Tirth K Patel — Portfolio Website

A production-grade, component-based React portfolio with AWS hosting and automated CI/CD deployment.

**Live Demo:** `https://your-cloudfront-domain.cloudfront.net`

---

## ✨ Features

| Feature | Details |
|---|---|
| ⚡ Framework | React 18 + Vite |
| 🎨 Animations | Framer Motion (page load, scroll, hover) |
| 🌑 Theme | Dark cyberpunk — Orbitron + JetBrains Mono |
| 🖱 Custom Cursor | Magnetic ring cursor with hover states |
| 🌐 Particles | Canvas-based connected particle system |
| ⌨️ Typing FX | Cycling role titles in Hero |
| 📱 Responsive | Mobile-first, works on all screen sizes |
| ☁️ Hosting | AWS S3 + CloudFront (global CDN) |
| 🔄 CI/CD | GitHub Actions → auto deploy on every push |

---

## 📁 Project Structure

```
portfolio/
├── .github/
│   └── workflows/
│       └── deploy.yml          ← CI/CD pipeline
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navbar.jsx           ← Sticky nav, mobile hamburger, active section
│   │   ├── Hero.jsx             ← Particle canvas, TypeAnimation, stats
│   │   ├── About.jsx            ← Bio, education cards, certification
│   │   ├── Skills.jsx           ← Filterable skill categories with animated tags
│   │   ├── Experience.jsx       ← Animated timeline (desktop) / stacked (mobile)
│   │   ├── Projects.jsx         ← Interactive cards with tech filter
│   │   ├── Contact.jsx          ← Contact form + social links
│   │   └── Footer.jsx
│   ├── data/
│   │   └── resumeData.js        ← 🔑 Edit YOUR info here!
│   ├── hooks/
│   │   └── useCursor.js         ← Custom cursor hook
│   ├── styles/
│   │   └── globals.css          ← Design system, CSS variables
│   ├── App.jsx                  ← Root with loading screen
│   └── main.jsx                 ← ReactDOM entry point
├── aws-setup.sh                 ← One-time AWS infrastructure script
├── index.html
├── package.json
└── vite.config.js
```

---

## 🛠️ Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev
# → Opens at http://localhost:5173

# 3. Build for production
npm run build

# 4. Preview production build locally
npm run preview
```

---

## ✏️ Personalizing Your Portfolio

All your content lives in **one file**: `src/data/resumeData.js`

```js
// Update your info:
export const personalInfo = {
  name: "Your Name",
  email: "you@email.com",
  linkedin: "https://linkedin.com/in/yourprofile",
  github: "https://github.com/yourusername",
  // ...
};

// Add/remove projects:
export const projects = [
  {
    name: "My Project",
    description: "What it does...",
    tech: ["React", "AWS", "Node.js"],
    github: "https://github.com/...",
    live: "https://...",
    // ...
  }
];
```

---

## ☁️ AWS Hosting Setup (One Time)

### Option A — Automated Script (Recommended)

```bash
# 1. Install & configure AWS CLI
#    https://aws.amazon.com/cli/
aws configure

# 2. Run the setup script (creates S3 + CloudFront + IAM user)
chmod +x aws-setup.sh
./aws-setup.sh

# ✅ Script outputs your GitHub secrets — copy them!
```

### Option B — Manual Setup

**1. Create S3 Bucket**
```bash
aws s3 mb s3://YOUR-BUCKET-NAME --region us-east-1
aws s3 website s3://YOUR-BUCKET-NAME \
  --index-document index.html \
  --error-document index.html
```

**2. Set Bucket Policy (public read)**
```json
{
  "Version": "2012-10-17",
  "Statement": [{
    "Effect": "Allow",
    "Principal": "*",
    "Action": "s3:GetObject",
    "Resource": "arn:aws:s3:::YOUR-BUCKET-NAME/*"
  }]
}
```

**3. Create CloudFront Distribution**
- AWS Console → CloudFront → Create Distribution
- Origin: your S3 website endpoint
- Viewer protocol: Redirect HTTP to HTTPS
- Default root object: `index.html`
- Custom error response: 404 → `/index.html` (for React Router)

---

## 🔄 CI/CD Pipeline Setup

### Step 1 — Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
git push -u origin main
```

### Step 2 — Add GitHub Secrets

Go to: **GitHub Repo → Settings → Secrets and variables → Actions**

| Secret Name | Value |
|---|---|
| `AWS_ACCESS_KEY_ID` | From aws-setup.sh output |
| `AWS_SECRET_ACCESS_KEY` | From aws-setup.sh output |
| `AWS_S3_BUCKET` | Your bucket name |
| `AWS_CLOUDFRONT_ID` | Your distribution ID |
| `AWS_REGION` | e.g. `us-east-1` |

### Step 3 — Deploy!

```bash
# Any push to main triggers auto-deploy:
git add .
git commit -m "Update my projects"
git push origin main

# GitHub Actions will:
# ✓ Install dependencies
# ✓ Build production bundle
# ✓ Sync to S3 (with smart cache headers)
# ✓ Invalidate CloudFront CDN cache
# → Site is live in ~2 minutes!
```

---

## 📬 Contact Form (EmailJS)

To make the contact form actually send emails:

```bash
# 1. Sign up at https://emailjs.com (free tier available)
# 2. Create a service + template
# 3. Install SDK:
npm install @emailjs/browser

# 4. In Contact.jsx, replace the handleSubmit function:
```

```js
import emailjs from '@emailjs/browser';

const handleSubmit = async (e) => {
  e.preventDefault();
  setStatus('sending');
  try {
    await emailjs.send(
      'YOUR_SERVICE_ID',
      'YOUR_TEMPLATE_ID',
      formData,
      'YOUR_PUBLIC_KEY'
    );
    setStatus('sent');
  } catch {
    setStatus('error');
  }
};
```

---

## 🏗️ Tech Stack

- **React 18** — UI framework
- **Vite 5** — Build tool (10x faster than CRA)
- **Framer Motion** — Production-grade animations
- **react-type-animation** — Typing effect in Hero
- **react-intersection-observer** — Scroll-triggered animations
- **AWS S3** — Static file hosting
- **AWS CloudFront** — Global CDN (HTTPS, edge caching)
- **GitHub Actions** — CI/CD automation

---

## 📄 License

MIT — feel free to use as a template for your own portfolio.
