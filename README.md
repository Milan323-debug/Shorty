# Shorty: AI-Powered Video Creation Platform

![Next.js](https://img.shields.io/badge/Next.js-13-blue?logo=next.js)
![License](https://img.shields.io/github/license/vercel/next.js)

Shorty is an AI-powered platform for generating, editing, and sharing short-form videos. Built with Next.js, Remotion, and modern UI components, it enables users to create engaging content with ease.

---

## 🚀 Features
- ✨ AI Script Generation
- 🎬 Video Style & Voice Selection
- 📝 Captions & Preview
- 🔒 Authentication & User Dashboard
- 💳 Billing & Payment Integration
- 📈 Explore & Analytics
- ⚡ Fast, Modern UI

---

## 📚 Table of Contents
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Usage](#usage)
- [Configuration](#configuration)
- [Contributing](#contributing)
- [FAQ & Support](#faq--support)
- [Learn More](#learn-more)
- [Deploy](#deploy-on-vercel)

---

## Getting Started

### Prerequisites
- Node.js 18+
- npm, yarn, pnpm, or bun

### Installation
```bash
git clone https://github.com/your-username/shorty.git
cd shorty
npm install # or yarn or pnpm or bun
```

### Running the Development Server
```bash
npm run dev
```
Visit [http://localhost:3000](http://localhost:3000) to view the app.

---

## Project Structure

```
shorty/
  app/                # Next.js app directory
    (main)/           # Main app features (dashboard, billing, etc.)
    api/              # API routes
    _components/      # Shared UI components
    _context/         # React context providers
  components/         # UI primitives
  configs/            # App configuration files
  convex/             # Database & backend logic
  hooks/              # Custom React hooks
  inngest/            # Event-driven functions
  lib/                # Utility functions
  public/             # Static assets
  remotion/           # Remotion video logic
  ...
```

---

## Usage

- **Create a Video:**
  1. Sign in or register.
  2. Go to `Create New Video`.
  3. Enter a topic, select style, voice, and captions.
  4. Preview and generate your video.
- **Dashboard:** View, edit, or delete your videos.
- **Billing:** Manage your subscription and payments.
- **Explore:** Discover trending videos.

---

## Configuration

- **Environment Variables:**
  - Copy `.env.example` to `.env.local` and fill in required values (API keys, etc).
- **Customizing UI:**
  - Edit files in `components/ui/` and `app/(main)/_components/`.
- **Remotion:**
  - Video logic in `remotion/` directory.

---

## Contributing

1. Fork the repo and create your branch: `git checkout -b feature/your-feature`
2. Commit your changes: `git commit -m 'Add feature'`
3. Push to the branch: `git push origin feature/your-feature`
4. Open a Pull Request

See [CONTRIBUTING.md](CONTRIBUTING.md) for more details.

---

## FAQ & Support

- **How do I report a bug?**
  - Open an issue [here](https://github.com/your-username/shorty/issues)
- **Where can I get help?**
  - Join the [Discussions](https://github.com/your-username/shorty/discussions)
- **How do I deploy?**
  - See [Deploy on Vercel](#deploy-on-vercel)

---

## Learn More

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.
- [Remotion Docs](https://www.remotion.dev/docs/) - create videos programmatically.
- [Convex Docs](https://docs.convex.dev/) - backend as a service.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

---

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

---

> _Enjoy building with Shorty!_
