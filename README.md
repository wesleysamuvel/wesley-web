# Wesley Samuel - Portfolio Website

A modern, highly interactive 3D portfolio website built to showcase hardware engineering and software development skills.

## 🚀 Technologies Used

- **Framework:** Next.js 16 (App Router)
- **Styling:** Tailwind CSS & Shadcn UI
- **3D Graphics:** React Three Fiber (R3F) & Three.js
- **Animations:** Framer Motion & GSAP
- **Database:** Prisma ORM
- **Language:** TypeScript

## ✨ Key Features

- **Immersive 3D Environments:** Interactive scenes including a PCB Laboratory, VLSI Wafer visualization, and Neural Networks using React Three Fiber.
- **Cinematic Animations:** Smooth scroll-based animations and transitions powered by Framer Motion.
- **Modern UI Components:** Beautifully styled, accessible components built with Shadcn UI.
- **Responsive Design:** Fully responsive layout that looks great on desktop and mobile devices.

## 🛠️ Getting Started

First, install the dependencies:

```bash
npm install
# or
bun install
```

Generate the Prisma client (required for the database):

```bash
npm run db:generate
```

Run the development server:

```bash
npm run dev
# or
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📦 Building for Production

To create an optimized production build, run:

```bash
npm run build
```

The build script will generate a standalone build in the `.next/standalone` directory, ready for deployment.

## 🤝 Contributing

Contributions, issues and feature requests are welcome!
