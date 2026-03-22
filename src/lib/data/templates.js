// Startup type templates — pre-built feature sets
export const templates = [
    {
        id: "saas",
        name: "SaaS Platform",
        icon: "Cloud",
        description: "Subscription-based software product",
        examples: "Notion, Slack, Canva",
        color: "#6c5ce7",
        features: [
            "auth_email_password", "auth_social", "user_profiles", "role_management",
            "subscription_billing", "admin_dashboard", "analytics_dashboard",
            "notifications_push", "email_system", "search_basic", "file_upload"
        ]
    },
    {
        id: "marketplace",
        name: "Marketplace",
        icon: "Store",
        description: "Connect buyers and sellers",
        examples: "Airbnb, Uber, Swiggy",
        color: "#00cec9",
        features: [
            "auth_email_password", "auth_social", "user_profiles", "payment_gateway",
            "multi_vendor", "search_basic", "reviews_ratings", "chat_realtime",
            "notifications_push", "admin_dashboard", "maps_location", "booking_system",
            "order_management"
        ]
    },
    {
        id: "ai_tool",
        name: "AI-Powered Tool",
        icon: "Brain",
        description: "AI/ML product for specific use case",
        examples: "ChatGPT, Jasper, Midjourney",
        color: "#ff6b6b",
        features: [
            "auth_email_password", "auth_social", "user_profiles", "ai_chatbot",
            "subscription_billing", "file_upload", "analytics_dashboard",
            "api_integration", "notifications_push"
        ]
    },
    {
        id: "social",
        name: "Social App",
        icon: "Users",
        description: "Community or social networking platform",
        examples: "Instagram, Discord, Reddit",
        color: "#fd79a8",
        features: [
            "auth_email_password", "auth_social", "user_profiles", "social_follow",
            "likes_comments", "chat_realtime", "notifications_push", "feed_algorithm",
            "file_upload", "search_basic", "cms"
        ]
    },
    {
        id: "ecommerce",
        name: "E-Commerce",
        icon: "ShoppingBag",
        description: "Online store or D2C brand",
        examples: "Amazon, Myntra, Nykaa",
        color: "#fdcb6e",
        features: [
            "auth_email_password", "user_profiles", "product_catalog", "cart_checkout",
            "payment_gateway", "order_management", "search_basic", "reviews_ratings",
            "notifications_push", "email_system", "admin_dashboard"
        ]
    },
    {
        id: "edtech",
        name: "EdTech Platform",
        icon: "GraduationCap",
        description: "Online learning or course platform",
        examples: "Udemy, Coursera, Unacademy",
        color: "#00b894",
        features: [
            "auth_email_password", "auth_social", "user_profiles", "video_streaming",
            "payment_gateway", "subscription_billing", "search_basic", "reviews_ratings",
            "gamification", "analytics_dashboard", "admin_dashboard", "notifications_push"
        ]
    },
    {
        id: "fintech",
        name: "FinTech App",
        icon: "Wallet",
        description: "Financial services or payments",
        examples: "PhonePe, Zerodha, CRED",
        color: "#a29bfe",
        features: [
            "auth_email_password", "auth_otp", "user_profiles", "payment_gateway",
            "wallet_system", "analytics_dashboard", "notifications_push",
            "admin_dashboard", "api_integration", "role_management"
        ]
    },
    {
        id: "health",
        name: "Health & Fitness",
        icon: "Heart",
        description: "Health tracking, fitness, or wellness app",
        examples: "Cult.fit, HealthifyMe, Practo",
        color: "#ff6b6b",
        features: [
            "auth_email_password", "auth_social", "user_profiles", "booking_system",
            "payment_gateway", "video_streaming", "gamification", "notifications_push",
            "analytics_dashboard", "ai_recommendation", "chat_realtime"
        ]
    }
];
