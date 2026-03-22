// Build vs Buy alternatives — smart recommendations
export const techStack = {
    backend: {
        name: "Custom Backend",
        category: "Backend",
        buildCost: 200000,
        buildHours: 160,
        alternatives: [
            { name: "Firebase", cost: 5000, description: "Google's BaaS — auth, database, storage, hosting", savings: "₹1.5L+", best_for: "MVPs, real-time apps" },
            { name: "Supabase", cost: 3000, description: "Open-source Firebase alternative with PostgreSQL", savings: "₹1.5L+", best_for: "PostgreSQL lovers, open-source fans" },
            { name: "Appwrite", cost: 0, description: "Self-hosted open-source backend", savings: "₹1.8L+", best_for: "Self-hosted, privacy-first" },
        ]
    },
    auth: {
        name: "Custom Auth System",
        category: "Authentication",
        buildCost: 80000,
        buildHours: 60,
        alternatives: [
            { name: "Clerk", cost: 0, description: "Drop-in auth with beautiful UI", savings: "₹70K+", best_for: "Fast launch, great DX" },
            { name: "Auth0", cost: 0, description: "Enterprise-grade auth service", savings: "₹70K+", best_for: "Enterprise, compliance" },
            { name: "NextAuth.js", cost: 0, description: "Open-source auth for Next.js", savings: "₹60K+", best_for: "Next.js projects" },
        ]
    },
    payments: {
        name: "Custom Payment System",
        category: "Payments",
        buildCost: 150000,
        buildHours: 80,
        alternatives: [
            { name: "Stripe", cost: 0, description: "Industry-standard payments API", savings: "₹1.2L+", best_for: "Global payments" },
            { name: "Razorpay", cost: 0, description: "India-focused payment gateway", savings: "₹1.2L+", best_for: "Indian market" },
            { name: "Cashfree", cost: 0, description: "Fast settlement, UPI-first", savings: "₹1L+", best_for: "UPI, fast payouts" },
        ]
    },
    hosting: {
        name: "Custom Server Setup",
        category: "Hosting",
        buildCost: 50000,
        buildHours: 30,
        alternatives: [
            { name: "Vercel", cost: 0, description: "Zero-config frontend deployment", savings: "₹40K+", best_for: "Next.js, React apps" },
            { name: "Railway", cost: 500, description: "Simple cloud deployment", savings: "₹35K+", best_for: "Full-stack apps" },
            { name: "Render", cost: 0, description: "Easy deployment with free tier", savings: "₹40K+", best_for: "Side projects" },
        ]
    },
    database: {
        name: "Self-managed Database",
        category: "Database",
        buildCost: 60000,
        buildHours: 40,
        alternatives: [
            { name: "PlanetScale", cost: 0, description: "Serverless MySQL with branching", savings: "₹45K+", best_for: "MySQL, scale" },
            { name: "Supabase DB", cost: 0, description: "Managed PostgreSQL", savings: "₹50K+", best_for: "PostgreSQL" },
            { name: "MongoDB Atlas", cost: 0, description: "Managed NoSQL database", savings: "₹45K+", best_for: "Flexible schema" },
        ]
    },
    ai: {
        name: "Train Custom AI Model",
        category: "AI / ML",
        buildCost: 500000,
        buildHours: 300,
        alternatives: [
            { name: "OpenAI API", cost: 5000, description: "GPT-4, DALL-E, Whisper APIs", savings: "₹4L+", best_for: "Text, chat, image AI" },
            { name: "Claude API", cost: 5000, description: "Anthropic's AI — great for analysis", savings: "₹4L+", best_for: "Long content, analysis" },
            { name: "Replicate", cost: 2000, description: "Run open-source models via API", savings: "₹3.5L+", best_for: "Custom models, image AI" },
        ]
    },
    email: {
        name: "Custom Email System",
        category: "Email",
        buildCost: 40000,
        buildHours: 25,
        alternatives: [
            { name: "Resend", cost: 0, description: "Modern email API for developers", savings: "₹35K+", best_for: "Transactional emails" },
            { name: "SendGrid", cost: 0, description: "Scalable email delivery", savings: "₹35K+", best_for: "Marketing + transactional" },
            { name: "Postmark", cost: 1000, description: "Fast, reliable transactional email", savings: "₹30K+", best_for: "Deliverability" },
        ]
    },
    storage: {
        name: "Custom File Storage",
        category: "Storage",
        buildCost: 35000,
        buildHours: 20,
        alternatives: [
            { name: "Cloudinary", cost: 0, description: "Image & video management", savings: "₹30K+", best_for: "Media-heavy apps" },
            { name: "AWS S3", cost: 500, description: "Industry-standard object storage", savings: "₹25K+", best_for: "Any file storage" },
            { name: "Uploadthing", cost: 0, description: "Simple file uploads for Next.js", savings: "₹30K+", best_for: "Next.js projects" },
        ]
    },
};
