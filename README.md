<div align="center">

<img src="./screenshots/logo.png" alt="TicketPlan Logo" width="90" />

# TicketPlan ✈️

**Your Journey, Our Passion**

A modern, animated and fully responsive travel & tour booking website  
built with **React**, **Tailwind CSS** and **GSAP**.

<p>
  <img src="https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=white" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-3-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=white" />
  <img src="https://img.shields.io/badge/GSAP-Animations-88CE02?style=for-the-badge&logo=greensock&logoColor=white" />
  <img src="https://img.shields.io/badge/Vite-Fast-646CFF?style=for-the-badge&logo=vite&logoColor=white" />
</p>

[Live Demo](https://your-demo-link.com) · [Report Bug](https://github.com/your-username/ticketplan/issues) · [Request Feature](https://github.com/your-username/ticketplan/issues)

<br />

<img src="./screenshots/preview.png" alt="TicketPlan Preview" width="90%" />

</div>

---

## 📖 About

**TicketPlan** is a polished travel agency landing page that lets users explore
destinations, discover hot deals, browse curated journeys and plan their next
trip. It features a clean purple & orange design, smooth scroll-based
animations powered by GSAP, and a mobile-first responsive layout.

## ✨ Features

- 🌍 **Hero Section** – Eye-catching intro with animated image cards and CTA
- 🔎 **Smart Search Bar** – Destination, check-in/out dates and travelers
- 🪜 **How It Works** – Simple 3-step booking flow
- 🎨 **Travel by Style** – Colorful category cards (Wild, Romantic, Luxury, Culture)
- 🔥 **Hot Deals Slider** – Discounted packages with prices and quick actions
- 📍 **Top Destinations** – Grid gallery of the world's most loved places
- 🧳 **Featured Journeys** – Handpicked trips with ratings, duration and price
- 📊 **Animated Counters** – Destinations, happy travelers, packages, experience
- 💜 **Why Travel With Us** – Trust and support highlights
- 💬 **Testimonials Slider** – Real traveler stories
- 📰 **Travel Journal** – Blog preview cards
- ❓ **FAQ Accordion** – Smooth expand / collapse answers
- 📩 **Newsletter** – Email subscription section
- 📱 **Fully Responsive** – Optimized for mobile, tablet and desktop
- 🎬 **GSAP Animations** – Scroll triggers, reveals and smooth transitions

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| [React](https://react.dev/) | UI library |
| [Tailwind CSS](https://tailwindcss.com/) | Utility-first styling |
| [GSAP](https://gsap.com/) | Animations & ScrollTrigger |
| [Vite](https://vitejs.dev/) | Build tool & dev server |
| [Lucide React](https://lucide.dev/) | Icons |

## 🚀 Getting Started

### Prerequisites

- Node.js `>= 18`
- npm or yarn or pnpm

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-username/ticketplan.git

# 2. Go to the project folder
cd ticketplan

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for production

```bash
npm run build
npm run preview
```

## 📂 Project Structure

```bash
ticketplan/
├── public/
├── screenshots/
├── src/
│   ├── assets/          # Images & icons
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── SearchBar.jsx
│   │   ├── HowItWorks.jsx
│   │   ├── TravelStyle.jsx
│   │   ├── HotDeals.jsx
│   │   ├── TopDestinations.jsx
│   │   ├── FeaturedJourneys.jsx
│   │   ├── Stats.jsx
│   │   ├── WhyUs.jsx
│   │   ├── Testimonials.jsx
│   │   ├── Journal.jsx
│   │   ├── FAQ.jsx
│   │   ├── CTA.jsx
│   │   ├── Newsletter.jsx
│   │   └── Footer.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── tailwind.config.js
├── vite.config.js
└── package.json
```

## 🎨 Design Tokens

| Color | Hex | Usage |
|-------|-----|-------|
| 🟣 Primary Purple | `#5B21B6` | Buttons, sections, accents |
| 🟠 Accent Orange | `#F97316` | Highlights, labels |
| ⚪ Light Lavender | `#F5F0FF` | Cards & backgrounds |
| ⚫ Dark Text | `#1F1235` | Headings |

## 🎬 Animation Example

```jsx
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Section() {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".reveal", {
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 80%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return <section ref={ref}>{/* ... */}</section>;
}
```

## 🗺️ Roadmap

- [ ] Dark mode
- [ ] Multi-language support (EN / FA)
- [ ] Real booking API integration
- [ ] User authentication
- [ ] Destination details page
- [ ] Blog CMS integration

## 🤝 Contributing

Contributions are welcome!

1. Fork the project
2. Create your branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m "Add amazing feature"`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

Distributed under the **MIT License**. See [`LICENSE`](./LICENSE) for more information.

## 📬 Contact

**Your Name** – [@your-handle](https://twitter.com/your-handle) – you@example.com

Project Link: [https://github.com/your-username/ticketplan](https://github.com/your-username/ticketplan)

<div align="center">

⭐ If you like this project, don't forget to give it a star! ⭐

Made with 💜 and ☕

</div>