// AI Decomposition Engine — extracts features from startup idea text
import { features } from '../data/features';

export function decomposeIdea(ideaText) {
    const text = ideaText.toLowerCase();
    const matched = [];
    const scores = {};

    // Score each feature based on keyword matches
    Object.entries(features).forEach(([key, feature]) => {
        let score = 0;
        feature.keywords.forEach(keyword => {
            if (text.includes(keyword)) {
                score += keyword.split(' ').length; // multi-word keywords score higher
            }
        });

        // Also check against the feature name and description
        const nameWords = feature.name.toLowerCase().split(' ');
        nameWords.forEach(word => {
            if (word.length > 3 && text.includes(word)) score += 0.5;
        });

        if (score > 0) {
            scores[key] = score;
        }
    });

    // Sort by score and take matches
    const sortedKeys = Object.keys(scores).sort((a, b) => scores[b] - scores[a]);

    sortedKeys.forEach(key => {
        matched.push({
            id: key,
            ...features[key],
            confidence: Math.min(scores[key] / 3, 1), // normalize to 0-1
            selected: true
        });
    });

    // Always include basic features if not already matched
    const essentials = ['auth_email_password', 'user_profiles'];
    essentials.forEach(id => {
        if (!matched.find(f => f.id === id)) {
            matched.push({
                id,
                ...features[id],
                confidence: 0.8,
                selected: true
            });
        }
    });

    // Smart additions based on context clues
    const contextRules = [
        { trigger: ['marketplace', 'platform', 'connect', 'two-sided'], add: ['multi_vendor', 'reviews_ratings', 'search_basic'] },
        { trigger: ['ai', 'artificial intelligence', 'ml', 'machine learning', 'gpt', 'chatbot'], add: ['ai_chatbot', 'api_integration'] },
        { trigger: ['social', 'community', 'share', 'follow', 'network'], add: ['social_follow', 'likes_comments', 'feed_algorithm'] },
        { trigger: ['shop', 'store', 'sell', 'product', 'buy', 'ecommerce', 'e-commerce'], add: ['product_catalog', 'cart_checkout', 'payment_gateway'] },
        { trigger: ['subscribe', 'saas', 'monthly', 'plan', 'tier'], add: ['subscription_billing', 'admin_dashboard'] },
        { trigger: ['course', 'learn', 'education', 'teach', 'student', 'class'], add: ['video_streaming', 'gamification'] },
        { trigger: ['book', 'appointment', 'schedule', 'reserve'], add: ['booking_system', 'notifications_push'] },
        { trigger: ['fitness', 'health', 'workout', 'exercise', 'gym', 'diet'], add: ['gamification', 'notifications_push', 'analytics_dashboard'] },
        { trigger: ['deliver', 'food', 'order', 'restaurant'], add: ['maps_location', 'order_management', 'payment_gateway'] },
        { trigger: ['fintech', 'finance', 'money', 'invest', 'trading', 'bank'], add: ['wallet_system', 'payment_gateway', 'analytics_dashboard'] },
    ];

    contextRules.forEach(rule => {
        if (rule.trigger.some(t => text.includes(t))) {
            rule.add.forEach(id => {
                if (!matched.find(f => f.id === id) && features[id]) {
                    matched.push({
                        id,
                        ...features[id],
                        confidence: 0.6,
                        selected: true
                    });
                }
            });
        }
    });

    return matched;
}

// Get features from a template
export function getFeaturesFromTemplate(templateId, templatesData) {
    const template = templatesData.find(t => t.id === templateId);
    if (!template) return [];

    return template.features.map(id => ({
        id,
        ...features[id],
        confidence: 1,
        selected: true
    })).filter(f => f.name); // filter out any invalid IDs
}
