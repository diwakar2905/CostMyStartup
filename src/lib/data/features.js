// Feature Cost Database — the core IP
// Each feature has: hours, difficulty (1-5), aiCost (INR), maintenanceCost (INR/month), category, description

export const features = {
    // Authentication & Users
    auth_email_password: {
        name: "Email/Password Auth",
        category: "authentication",
        hours: 16,
        difficulty: 2,
        aiCost: 0,
        maintenanceCost: 500,
        description: "User registration, login, password reset",
        keywords: ["login", "signup", "register", "auth", "user", "account"]
    },
    auth_social: {
        name: "Social Login (Google/Facebook)",
        category: "authentication",
        hours: 12,
        difficulty: 2,
        aiCost: 0,
        maintenanceCost: 300,
        description: "OAuth integration with social providers",
        keywords: ["google login", "facebook login", "social", "oauth"]
    },
    auth_otp: {
        name: "OTP / Phone Auth",
        category: "authentication",
        hours: 14,
        difficulty: 2,
        aiCost: 0,
        maintenanceCost: 2000,
        description: "SMS/WhatsApp OTP verification",
        keywords: ["otp", "phone", "sms", "verify", "whatsapp"]
    },
    user_profiles: {
        name: "User Profiles & Settings",
        category: "authentication",
        hours: 20,
        difficulty: 2,
        aiCost: 0,
        maintenanceCost: 500,
        description: "Profile pages, avatar upload, settings management",
        keywords: ["profile", "settings", "avatar", "account settings"]
    },
    role_management: {
        name: "Role-Based Access Control",
        category: "authentication",
        hours: 24,
        difficulty: 3,
        aiCost: 0,
        maintenanceCost: 800,
        description: "Admin, user, moderator roles with permissions",
        keywords: ["roles", "permissions", "admin", "moderator", "rbac", "access control"]
    },

    // Communication
    chat_realtime: {
        name: "Real-time Chat System",
        category: "communication",
        hours: 45,
        difficulty: 4,
        aiCost: 0,
        maintenanceCost: 3000,
        description: "1-on-1 and group messaging with WebSocket",
        keywords: ["chat", "messaging", "real-time", "instant message", "dm", "inbox"]
    },
    notifications_push: {
        name: "Push Notifications",
        category: "communication",
        hours: 20,
        difficulty: 3,
        aiCost: 0,
        maintenanceCost: 1500,
        description: "Web and mobile push notifications",
        keywords: ["notification", "push", "alert", "notify"]
    },
    email_system: {
        name: "Transactional Emails",
        category: "communication",
        hours: 14,
        difficulty: 2,
        aiCost: 0,
        maintenanceCost: 1000,
        description: "Automated emails for receipts, updates, marketing",
        keywords: ["email", "mail", "newsletter", "transactional"]
    },
    video_call: {
        name: "Video/Audio Calling",
        category: "communication",
        hours: 50,
        difficulty: 5,
        aiCost: 0,
        maintenanceCost: 5000,
        description: "WebRTC-based video and audio calls",
        keywords: ["video call", "audio call", "voice", "meeting", "webrtc", "zoom"]
    },

    // Payments
    payment_gateway: {
        name: "Payment Gateway Integration",
        category: "payments",
        hours: 28,
        difficulty: 3,
        aiCost: 0,
        maintenanceCost: 2000,
        description: "Stripe/Razorpay integration for payments",
        keywords: ["payment", "pay", "checkout", "stripe", "razorpay", "buy", "purchase"]
    },
    subscription_billing: {
        name: "Subscription & Billing",
        category: "payments",
        hours: 35,
        difficulty: 4,
        aiCost: 0,
        maintenanceCost: 2500,
        description: "Recurring payments, plans, invoicing",
        keywords: ["subscription", "billing", "recurring", "plan", "invoice", "saas"]
    },
    wallet_system: {
        name: "Wallet / Credits System",
        category: "payments",
        hours: 30,
        difficulty: 3,
        aiCost: 0,
        maintenanceCost: 1500,
        description: "In-app wallet, credits, refunds",
        keywords: ["wallet", "credits", "balance", "refund", "topup"]
    },

    // Content & Media
    cms: {
        name: "Content Management System",
        category: "content",
        hours: 40,
        difficulty: 3,
        aiCost: 0,
        maintenanceCost: 1500,
        description: "Admin panel for managing content, posts, pages",
        keywords: ["cms", "content", "blog", "posts", "articles", "editor"]
    },
    file_upload: {
        name: "File Upload & Storage",
        category: "content",
        hours: 18,
        difficulty: 2,
        aiCost: 0,
        maintenanceCost: 2000,
        description: "Image/document upload with cloud storage",
        keywords: ["upload", "file", "image", "photo", "document", "storage", "media"]
    },
    video_streaming: {
        name: "Video Streaming / Player",
        category: "content",
        hours: 45,
        difficulty: 4,
        aiCost: 0,
        maintenanceCost: 5000,
        description: "Video upload, transcoding, and streaming",
        keywords: ["video", "stream", "player", "watch", "course", "lesson"]
    },
    rich_text_editor: {
        name: "Rich Text Editor",
        category: "content",
        hours: 20,
        difficulty: 3,
        aiCost: 0,
        maintenanceCost: 500,
        description: "WYSIWYG editor for creating content",
        keywords: ["editor", "write", "compose", "wysiwyg", "markdown"]
    },

    // Search & Discovery
    search_basic: {
        name: "Search & Filters",
        category: "discovery",
        hours: 22,
        difficulty: 2,
        aiCost: 0,
        maintenanceCost: 500,
        description: "Full-text search with filters and sorting",
        keywords: ["search", "filter", "find", "browse", "sort", "explore"]
    },
    recommendation_engine: {
        name: "Recommendation Engine",
        category: "discovery",
        hours: 40,
        difficulty: 4,
        aiCost: 8000,
        maintenanceCost: 4000,
        description: "AI-powered personalized recommendations",
        keywords: ["recommend", "suggestion", "personalize", "for you", "discover"]
    },
    feed_algorithm: {
        name: "Feed / Timeline Algorithm",
        category: "discovery",
        hours: 35,
        difficulty: 4,
        aiCost: 5000,
        maintenanceCost: 3000,
        description: "Algorithmic content feed like Instagram/Twitter",
        keywords: ["feed", "timeline", "home", "newsfeed", "social feed"]
    },

    // Social Features
    social_follow: {
        name: "Follow / Friends System",
        category: "social",
        hours: 20,
        difficulty: 2,
        aiCost: 0,
        maintenanceCost: 500,
        description: "Follow/unfollow, friend requests, connections",
        keywords: ["follow", "friend", "connect", "social", "network"]
    },
    likes_comments: {
        name: "Likes, Comments & Reactions",
        category: "social",
        hours: 18,
        difficulty: 2,
        aiCost: 0,
        maintenanceCost: 500,
        description: "Engagement system with likes, comments, shares",
        keywords: ["like", "comment", "react", "share", "engage"]
    },
    reviews_ratings: {
        name: "Reviews & Ratings",
        category: "social",
        hours: 22,
        difficulty: 2,
        aiCost: 0,
        maintenanceCost: 500,
        description: "Star ratings, written reviews, review moderation",
        keywords: ["review", "rating", "star", "feedback", "testimonial"]
    },

    // AI & ML
    ai_chatbot: {
        name: "AI Chatbot / Assistant",
        category: "ai",
        hours: 35,
        difficulty: 4,
        aiCost: 15000,
        maintenanceCost: 8000,
        description: "LLM-powered chatbot for customer support or features",
        keywords: ["ai", "chatbot", "assistant", "gpt", "llm", "bot", "conversational"]
    },
    ai_image_generation: {
        name: "AI Image Generation",
        category: "ai",
        hours: 25,
        difficulty: 3,
        aiCost: 12000,
        maintenanceCost: 6000,
        description: "Generate images using AI models",
        keywords: ["image generation", "generate image", "dall-e", "midjourney", "stable diffusion"]
    },
    ai_text_analysis: {
        name: "AI Text Analysis / NLP",
        category: "ai",
        hours: 30,
        difficulty: 4,
        aiCost: 10000,
        maintenanceCost: 5000,
        description: "Sentiment analysis, summarization, classification",
        keywords: ["nlp", "sentiment", "analyze text", "summarize", "classify", "ai analysis"]
    },
    ai_voice: {
        name: "Voice AI (Speech-to-Text / TTS)",
        category: "ai",
        hours: 30,
        difficulty: 4,
        aiCost: 8000,
        maintenanceCost: 5000,
        description: "Speech recognition and text-to-speech",
        keywords: ["voice", "speech", "stt", "tts", "dictation", "voice command"]
    },
    ai_recommendation: {
        name: "AI-Powered Personalization",
        category: "ai",
        hours: 40,
        difficulty: 5,
        aiCost: 15000,
        maintenanceCost: 8000,
        description: "ML-based user behavior analysis and personalization",
        keywords: ["personalization", "ml", "machine learning", "behavior", "predict"]
    },

    // E-Commerce
    product_catalog: {
        name: "Product Catalog",
        category: "ecommerce",
        hours: 30,
        difficulty: 2,
        aiCost: 0,
        maintenanceCost: 1000,
        description: "Product listings, categories, variants, inventory",
        keywords: ["product", "catalog", "listing", "inventory", "shop", "store"]
    },
    cart_checkout: {
        name: "Shopping Cart & Checkout",
        category: "ecommerce",
        hours: 28,
        difficulty: 3,
        aiCost: 0,
        maintenanceCost: 1000,
        description: "Add to cart, wishlist, multi-step checkout",
        keywords: ["cart", "checkout", "buy", "order", "purchase"]
    },
    order_management: {
        name: "Order Management",
        category: "ecommerce",
        hours: 35,
        difficulty: 3,
        aiCost: 0,
        maintenanceCost: 1500,
        description: "Order tracking, status updates, returns",
        keywords: ["order", "tracking", "delivery", "shipping", "return"]
    },

    // Marketplace
    multi_vendor: {
        name: "Multi-vendor Marketplace",
        category: "marketplace",
        hours: 60,
        difficulty: 5,
        aiCost: 0,
        maintenanceCost: 5000,
        description: "Multiple sellers, vendor dashboards, commissions",
        keywords: ["marketplace", "vendor", "seller", "multi-vendor", "commission"]
    },
    booking_system: {
        name: "Booking / Scheduling System",
        category: "marketplace",
        hours: 40,
        difficulty: 3,
        aiCost: 0,
        maintenanceCost: 2000,
        description: "Appointment booking, calendar, availability",
        keywords: ["book", "schedule", "appointment", "calendar", "slot", "reservation"]
    },
    matching_algorithm: {
        name: "Matching Algorithm",
        category: "marketplace",
        hours: 35,
        difficulty: 4,
        aiCost: 5000,
        maintenanceCost: 3000,
        description: "Match users/products based on preferences",
        keywords: ["match", "pair", "connect users", "algorithm"]
    },

    // Admin & Analytics
    admin_dashboard: {
        name: "Admin Dashboard",
        category: "admin",
        hours: 40,
        difficulty: 3,
        aiCost: 0,
        maintenanceCost: 1500,
        description: "Admin panel with user management, content moderation",
        keywords: ["admin", "dashboard", "manage", "moderate", "panel", "backoffice"]
    },
    analytics_dashboard: {
        name: "Analytics & Reporting",
        category: "admin",
        hours: 35,
        difficulty: 3,
        aiCost: 0,
        maintenanceCost: 1500,
        description: "Charts, metrics, reports, data export",
        keywords: ["analytics", "reports", "metrics", "data", "insights", "statistics"]
    },

    // Infrastructure
    api_integration: {
        name: "Third-party API Integrations",
        category: "infrastructure",
        hours: 20,
        difficulty: 2,
        aiCost: 0,
        maintenanceCost: 1500,
        description: "Integrate with external APIs (maps, social, etc.)",
        keywords: ["api", "integration", "third-party", "connect", "external"]
    },
    maps_location: {
        name: "Maps & Location Services",
        category: "infrastructure",
        hours: 22,
        difficulty: 3,
        aiCost: 0,
        maintenanceCost: 2000,
        description: "Google Maps integration, geolocation, address lookup",
        keywords: ["map", "location", "gps", "geolocation", "address", "directions"]
    },
    offline_mode: {
        name: "Offline Mode / PWA",
        category: "infrastructure",
        hours: 30,
        difficulty: 4,
        aiCost: 0,
        maintenanceCost: 1000,
        description: "Progressive web app with offline capabilities",
        keywords: ["offline", "pwa", "service worker", "cache"]
    },
    multi_language: {
        name: "Multi-language Support",
        category: "infrastructure",
        hours: 25,
        difficulty: 3,
        aiCost: 0,
        maintenanceCost: 1000,
        description: "i18n support for multiple languages",
        keywords: ["language", "i18n", "translate", "multilingual", "localization"]
    },
    gamification: {
        name: "Gamification System",
        category: "engagement",
        hours: 30,
        difficulty: 3,
        aiCost: 0,
        maintenanceCost: 1000,
        description: "Points, badges, leaderboards, streaks",
        keywords: ["gamification", "points", "badges", "leaderboard", "streak", "rewards", "achievement"]
    },
};

export const featureCategories = {
    authentication: { name: "Authentication & Users", icon: "Shield", color: "#6c5ce7" },
    communication: { name: "Communication", icon: "MessageSquare", color: "#00cec9" },
    payments: { name: "Payments & Billing", icon: "CreditCard", color: "#00b894" },
    content: { name: "Content & Media", icon: "FileText", color: "#fdcb6e" },
    discovery: { name: "Search & Discovery", icon: "Search", color: "#a29bfe" },
    social: { name: "Social Features", icon: "Users", color: "#fd79a8" },
    ai: { name: "AI & Machine Learning", icon: "Brain", color: "#ff6b6b" },
    ecommerce: { name: "E-Commerce", icon: "ShoppingBag", color: "#fdcb6e" },
    marketplace: { name: "Marketplace", icon: "Store", color: "#00cec9" },
    admin: { name: "Admin & Analytics", icon: "BarChart", color: "#a29bfe" },
    infrastructure: { name: "Infrastructure", icon: "Server", color: "#6b6b80" },
    engagement: { name: "Engagement", icon: "Zap", color: "#fdcb6e" },
};
