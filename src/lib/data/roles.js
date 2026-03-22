// Team roles and hourly rates (INR)
export const roles = {
    frontend: {
        name: "Frontend Developer",
        icon: "Monitor",
        rates: { junior: 500, mid: 1000, senior: 2000 },
        description: "React, Next.js, UI/UX implementation",
        color: "#6c5ce7"
    },
    backend: {
        name: "Backend Developer",
        icon: "Server",
        rates: { junior: 600, mid: 1200, senior: 2500 },
        description: "APIs, database, server architecture",
        color: "#00cec9"
    },
    fullstack: {
        name: "Full-stack Developer",
        icon: "Code",
        rates: { junior: 600, mid: 1100, senior: 2200 },
        description: "End-to-end development",
        color: "#a29bfe"
    },
    ai_ml: {
        name: "AI/ML Engineer",
        icon: "Brain",
        rates: { junior: 800, mid: 1500, senior: 3000 },
        description: "AI integration, model training, ML ops",
        color: "#ff6b6b"
    },
    designer: {
        name: "UI/UX Designer",
        icon: "Palette",
        rates: { junior: 400, mid: 800, senior: 1800 },
        description: "Wireframes, prototypes, design system",
        color: "#fd79a8"
    },
    devops: {
        name: "DevOps Engineer",
        icon: "Cloud",
        rates: { junior: 600, mid: 1200, senior: 2500 },
        description: "CI/CD, cloud infra, monitoring",
        color: "#fdcb6e"
    },
    pm: {
        name: "Project Manager",
        icon: "ClipboardList",
        rates: { junior: 400, mid: 800, senior: 1500 },
        description: "Coordination, planning, delivery",
        color: "#00b894"
    },
};

export const experienceLevels = {
    junior: { name: "Junior", multiplier: 1, description: "0-2 years experience" },
    mid: { name: "Mid-level", multiplier: 1.5, description: "2-5 years experience" },
    senior: { name: "Senior", multiplier: 2.2, description: "5+ years experience" },
};
