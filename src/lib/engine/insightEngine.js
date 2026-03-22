// Insight Engine V2 — Copilot, Roast Mode, Risk Score, Multi-region pricing
import { techStack } from '../data/techstack';
import { formatINR } from './costEngine';

// ============================================================
// REGION PRICING MULTIPLIERS
// ============================================================
export const regionMultipliers = {
    india: { label: '🇮🇳 India', multiplier: 1, currency: '₹' },
    us: { label: '🇺🇸 US', multiplier: 6.5, currency: '$' },
    global: { label: '🌍 Global', multiplier: 3.5, currency: '$' },
};

export function getRegionCost(cost, region = 'india') {
    const r = regionMultipliers[region] || regionMultipliers.india;
    return Math.round(cost * r.multiplier);
}

export function formatRegionCost(cost, region = 'india') {
    const r = regionMultipliers[region] || regionMultipliers.india;
    const adjusted = Math.round(cost * r.multiplier);
    if (region === 'india') return formatINR(adjusted);
    if (adjusted >= 1000000) return `${r.currency}${(adjusted / 1000000).toFixed(1)}M`;
    if (adjusted >= 1000) return `${r.currency}${(adjusted / 1000).toFixed(1)}K`;
    return `${r.currency}${adjusted}`;
}

// ============================================================
// STANDARD INSIGHTS (from V1, enhanced)
// ============================================================
export function generateInsights(selectedFeatures, costResult) {
    const insights = [];
    const features = selectedFeatures.filter(f => f.selected);

    if (features.length > 12) {
        insights.push({ type: 'warning', icon: '⚠️', title: "You're overbuilding for an MVP", description: `You have ${features.length} features selected. Consider launching with 6-8 core features first.`, savings: `Could save ${formatINR(costResult.totalCost * 0.35)}+`, priority: 1 });
    }

    const aiFeatures = features.filter(f => f.category === 'ai');
    if (aiFeatures.length > 0 && costResult.breakdown.aiIntegration > costResult.totalCost * 0.2) {
        insights.push({ type: 'tip', icon: '🧠', title: "AI costs are significant", description: "Consider using pre-built AI APIs (OpenAI, Claude) instead of training custom models. Start with API-based approach and optimize later.", savings: formatINR(costResult.breakdown.aiIntegration * 0.6), priority: 2 });
    }

    if (features.length <= 5 && !aiFeatures.length) {
        insights.push({ type: 'tip', icon: '🚀', title: "Consider no-code for V1", description: "Your feature set is simple enough to prototype with tools like Bubble, Webflow, or Retool. Ship 10x faster.", savings: formatINR(costResult.totalCost * 0.7), priority: 1 });
    }

    const complexFeatures = features.filter(f => f.difficulty >= 4);
    if (complexFeatures.length > 3) {
        insights.push({ type: 'warning', icon: '🔧', title: "High-complexity features detected", description: `${complexFeatures.map(f => f.name).join(', ')} are technically complex. Consider phasing these into V2.`, savings: formatINR(complexFeatures.reduce((sum, f) => sum + (f.hours * 1000), 0)), priority: 2 });
    }

    if (costResult.timeline.weeksMax > 12) {
        insights.push({ type: 'warning', icon: '⏱️', title: "Long development timeline", description: `${costResult.timeline.weeksMax} weeks is risky for a startup. Reduce scope to launch in 6-8 weeks, then iterate.`, priority: 1 });
    }

    const buildVsBuySuggestions = getBuildVsBuySuggestions(features);
    if (buildVsBuySuggestions.length > 0) {
        insights.push({ type: 'tip', icon: '💡', title: "Build vs Buy opportunities", description: `Use ${buildVsBuySuggestions.slice(0, 3).map(s => s.name).join(', ')} instead of building from scratch.`, savings: buildVsBuySuggestions.reduce((sum, s) => sum + parseInt(s.savings.replace(/[^0-9]/g, '') || 0) * 1000, 0), priority: 1 });
    }

    const mvpFeatures = features.filter(f => f.confidence >= 0.7 || f.difficulty <= 3).slice(0, 8);
    if (features.length > mvpFeatures.length) {
        const mvpCostRatio = mvpFeatures.reduce((sum, f) => sum + f.hours, 0) / features.reduce((sum, f) => sum + f.hours, 0);
        insights.push({ type: 'info', icon: '📊', title: `MVP can be done at ${Math.round(mvpCostRatio * 100)}% of the cost`, description: `Focus on ${mvpFeatures.slice(0, 5).map(f => f.name).join(', ')} for your MVP launch.`, savings: formatINR(costResult.totalCost * (1 - mvpCostRatio)), priority: 1 });
    }

    if (costResult.maintenance.monthly > 10000) {
        insights.push({ type: 'info', icon: '🔄', title: `Monthly maintenance: ${formatINR(costResult.maintenance.monthly)}`, description: "Factor ongoing costs into your runway. AI features and real-time systems add significant recurring costs.", priority: 3 });
    }

    return insights.sort((a, b) => a.priority - b.priority);
}

function getBuildVsBuySuggestions(features) {
    const suggestions = [];
    const categoryToStack = { authentication: 'auth', payments: 'payments', ai: 'ai', content: 'storage', communication: 'email' };
    const categoriesPresent = [...new Set(features.map(f => f.category))];
    categoriesPresent.forEach(cat => {
        const stackKey = categoryToStack[cat];
        if (stackKey && techStack[stackKey]) {
            const alt = techStack[stackKey].alternatives[0];
            suggestions.push({ category: cat, name: alt.name, savings: alt.savings, description: alt.description, bestFor: alt.best_for });
        }
    });
    if (!suggestions.find(s => s.name === 'Vercel')) {
        suggestions.push({ category: 'hosting', name: 'Vercel', savings: techStack.hosting.alternatives[0].savings, description: techStack.hosting.alternatives[0].description, bestFor: techStack.hosting.alternatives[0].best_for });
    }
    return suggestions;
}

// ============================================================
// 🧠 FOUNDER COPILOT — Opinionated AI Advisor
// ============================================================
export function generateCopilotAdvice(selectedFeatures, costResult, idea) {
    const features = selectedFeatures.filter(f => f.selected);
    const advice = [];
    const ideaLower = (idea || '').toLowerCase();

    // Advice 1: Remove non-essential social features from MVP
    const socialFeatures = features.filter(f => f.category === 'social');
    if (socialFeatures.length > 0 && features.length > 6) {
        const socialCost = socialFeatures.reduce((sum, f) => sum + f.hours * 1000, 0);
        advice.push({
            icon: '🎯',
            advice: `You don't need ${socialFeatures.map(f => f.name).join(' + ')} in MVP`,
            impact: `Saves ${formatINR(socialCost)} and 2-3 weeks`,
            type: 'cut',
            severity: 'high',
        });
    }

    // Advice 2: No-code for V1
    if (features.length <= 8 && !features.some(f => f.category === 'ai')) {
        advice.push({
            icon: '⚡',
            advice: "Use no-code (Bubble/Webflow) for V1 → launch in 2 weeks instead of 8",
            impact: `Saves ${formatINR(costResult.totalCost * 0.7)} and validates idea first`,
            type: 'alternative',
            severity: 'high',
        });
    }

    // Advice 3: AI overkill
    const aiFeatures = features.filter(f => f.category === 'ai');
    if (aiFeatures.length > 0) {
        const hasSimpleAlternative = !ideaLower.includes('generate') && !ideaLower.includes('train') && !ideaLower.includes('model');
        if (hasSimpleAlternative) {
            advice.push({
                icon: '🤖',
                advice: "AI might be unnecessary here — rule-based logic can handle 80% of use cases for V1",
                impact: `Reduces cost by ${formatINR(costResult.breakdown.aiIntegration)} and removes API dependency`,
                type: 'cut',
                severity: 'high',
            });
        } else {
            advice.push({
                icon: '🤖',
                advice: "Use OpenAI/Claude APIs first. Never train your own model in V1.",
                impact: "Saves months of dev time and ₹5L+ in ML infrastructure",
                type: 'alternative',
                severity: 'medium',
            });
        }
    }

    // Advice 4: Auth strategy
    if (features.find(f => f.id === 'auth_email_password') && features.find(f => f.id === 'auth_social') && features.find(f => f.id === 'auth_otp')) {
        advice.push({
            icon: '🔐',
            advice: "Start with Google login only. Add email + OTP after product-market fit.",
            impact: "Saves 30+ hours of auth development + maintenance headaches",
            type: 'simplify',
            severity: 'medium',
        });
    }

    // Advice 5: Firebase/Supabase for backend
    if (features.length > 3) {
        advice.push({
            icon: '🔥',
            advice: "Use Firebase or Supabase instead of building custom backend",
            impact: `Saves ${formatINR(Math.min(200000, costResult.totalCost * 0.3))} on backend + gives real-time for free`,
            type: 'alternative',
            severity: 'high',
        });
    }

    // Advice 6: Marketplace complexity
    if (features.find(f => f.id === 'multi_vendor')) {
        advice.push({
            icon: '🏪',
            advice: "Start as a single-vendor store first. Marketplace = 3x complexity.",
            impact: "Reduces scope by 60% and validates demand before building marketplace infra",
            type: 'simplify',
            severity: 'high',
        });
    }

    // Advice 7: Chat/real-time
    if (features.find(f => f.id === 'chat_realtime')) {
        advice.push({
            icon: '💬',
            advice: "Use WhatsApp Business API or Intercom instead of building custom chat",
            impact: `Saves ${formatINR(50000)} and 45+ dev hours`,
            type: 'alternative',
            severity: 'medium',
        });
    }

    // Advice 8: Video
    if (features.find(f => f.id === 'video_streaming') || features.find(f => f.id === 'video_call')) {
        advice.push({
            icon: '📹',
            advice: "Use YouTube embeds or Mux.com instead of building video infrastructure",
            impact: "Video infra costs ₹5K+/month at scale. Third-party = ₹0 to start.",
            type: 'alternative',
            severity: 'medium',
        });
    }

    // Advice 9: Launch timeline
    if (costResult.timeline.weeksMax > 8) {
        advice.push({
            icon: '🏃',
            advice: "Ship in 4 weeks, not " + costResult.timeline.weeksMax + ". Cut everything non-essential. Iterate based on real users.",
            impact: "Getting 100 real users > building the perfect product in isolation",
            type: 'mindset',
            severity: 'high',
        });
    }

    // Advice 10: Gamification
    if (features.find(f => f.id === 'gamification')) {
        advice.push({
            icon: '🎮',
            advice: "Skip gamification in V1. No one cares about badges when the core product isn't validated.",
            impact: "Saves 30+ hours — add gamification only after you have 1K active users",
            type: 'cut',
            severity: 'medium',
        });
    }

    return advice;
}

// ============================================================
// 🔥 ROAST MY STARTUP — Brutal Honest Feedback
// ============================================================
export function roastIdea(selectedFeatures, costResult, dnaScore, idea) {
    const features = selectedFeatures.filter(f => f.selected);
    const roasts = [];
    const ideaLower = (idea || '').toLowerCase();

    // Roast 1: Overbuilding
    if (features.length > 10) {
        roasts.push({
            severity: 'brutal',
            roast: `${features.length} features for an MVP? You're not building a startup — you're building a product that'll never launch.`,
            advice: `Cut to 5-6 features. Ship. Learn. Iterate. Stop planning like a Fortune 500 company.`,
        });
    }

    // Roast 2: Copycat detection
    const knownProducts = [
        { keywords: ['cult.fit', 'cultfit', 'fitness app'], name: 'Cult.fit' },
        { keywords: ['uber', 'ride', 'cab'], name: 'Uber' },
        { keywords: ['swiggy', 'zomato', 'food delivery'], name: 'Swiggy/Zomato' },
        { keywords: ['instagram', 'social media', 'photo sharing'], name: 'Instagram' },
        { keywords: ['airbnb', 'rental', 'homestay'], name: 'Airbnb' },
        { keywords: ['udemy', 'coursera', 'online course'], name: 'Coursera/Udemy' },
        { keywords: ['spotify', 'music stream'], name: 'Spotify' },
        { keywords: ['amazon', 'e-commerce', 'online store'], name: 'Amazon' },
        { keywords: ['whatsapp', 'messaging app'], name: 'WhatsApp' },
        { keywords: ['tinder', 'dating'], name: 'Tinder' },
        { keywords: ['notion', 'productivity'], name: 'Notion' },
        { keywords: ['slack', 'team chat'], name: 'Slack' },
    ];
    const foundCopy = knownProducts.find(p => p.keywords.some(k => ideaLower.includes(k)));
    if (foundCopy) {
        roasts.push({
            severity: 'brutal',
            roast: `You're trying to copy ${foundCopy.name}. They have 1000+ engineers, billions in funding, and years of head-start.`,
            advice: `Don't clone. Find the ONE thing ${foundCopy.name} does badly and build ONLY that.`,
        });
    }

    // Roast 3: Cost vs reality
    if (costResult.totalCost > 500000) {
        roasts.push({
            severity: 'harsh',
            roast: `${formatINR(costResult.totalCost)} for an unvalidated idea? 90% of startups die because they built too much before finding customers, not too little.`,
            advice: `Spend ₹50K max on V1. Put the rest into marketing and talking to 100 potential customers.`,
        });
    }

    // Roast 4: AI hype
    const aiFeats = features.filter(f => f.category === 'ai');
    if (aiFeats.length > 1) {
        roasts.push({
            severity: 'harsh',
            roast: `${aiFeats.length} AI features? Adding "AI" doesn't make a bad idea good. Most "AI startups" are just API wrappers.`,
            advice: `Remove all AI. Build the core product first. If users love it, THEN add AI to make it 10x better.`,
        });
    }

    // Roast 5: No differentiation
    if (features.length > 5 && !features.some(f => f.category === 'ai') && !features.some(f => f.id === 'matching_algorithm')) {
        roasts.push({
            severity: 'medium',
            roast: `Nothing here is unique. Every feature on your list exists in 50 apps already. Where's your moat?`,
            advice: `Identify ONE thing you can do 10x better than existing solutions. Build ONLY that.`,
        });
    }

    // Roast 6: Solo founder + complex project
    if (costResult.team.length >= 4 && costResult.config.teamSize === 'solo') {
        roasts.push({
            severity: 'brutal',
            roast: `This needs ${costResult.team.length} people but you're building solo? You'll burn out in month 2.`,
            advice: `Either find co-founders or reduce scope to what ONE person can ship in 4 weeks.`,
        });
    }

    // Roast 7: Scaling prematurely
    if (features.find(f => f.id === 'multi_language') || features.find(f => f.id === 'offline_mode')) {
        roasts.push({
            severity: 'medium',
            roast: `Multi-language? Offline mode? You're solving scaling problems before you have 10 users.`,
            advice: `Build for ONE city, in ONE language. Scale later. Focus on distribution, not features.`,
        });
    }

    // Roast 8: Timeline
    if (costResult.timeline.weeksMax > 12) {
        roasts.push({
            severity: 'harsh',
            roast: `${costResult.timeline.weeksMax} weeks to launch? By then, your idea will be outdated or someone else will have shipped it.`,
            advice: `If you can't launch in 4 weeks, you're building the wrong thing.`,
        });
    }

    // Roast 9: DNA Score assessment
    if (dnaScore && dnaScore.overall < 40) {
        roasts.push({
            severity: 'brutal',
            roast: `DNA Score: ${dnaScore.overall}/100. This idea has high cost, high complexity, and low feasibility. That's a recipe for failure.`,
            advice: `Either simplify dramatically or pivot to a problem you can solve cheaply and quickly.`,
        });
    }

    // Roast 10: Payment without audience
    if (features.find(f => f.id === 'payment_gateway' || f.id === 'subscription_billing') && features.length < 5) {
        roasts.push({
            severity: 'medium',
            roast: `Building payment integration before you have users who want to pay? That's called premature optimization.`,
            advice: `Use manual payments (UPI, bank transfer) for the first 50 customers. Automate later.`,
        });
    }

    // Always add a summary roast
    const avgDifficulty = features.reduce((sum, f) => sum + f.difficulty, 0) / (features.length || 1);
    if (avgDifficulty > 3) {
        roasts.push({
            severity: 'medium',
            roast: `Average feature difficulty: ${avgDifficulty.toFixed(1)}/5. You're making this way harder than it needs to be.`,
            advice: `Replace complex features with simpler alternatives. Elegant simplicity beats bloated complexity.`,
        });
    }

    return roasts;
}

// ============================================================
// ☠️ FAILURE RISK SCORE
// ============================================================
export function calculateFailureRisk(selectedFeatures, costResult, dnaScore) {
    const features = selectedFeatures.filter(f => f.selected);
    const risks = [];
    let totalRisk = 0;

    // Risk: Too many features
    const featureOverload = Math.min(30, Math.max(0, (features.length - 6) * 5));
    totalRisk += featureOverload;
    if (featureOverload > 10) {
        risks.push({ factor: 'Feature Overload', score: featureOverload, description: `${features.length} features is too many for an early-stage product`, icon: '📦' });
    }

    // Risk: High cost for unvalidated idea
    const costRisk = Math.min(25, Math.max(0, (costResult.totalCost - 200000) / 20000));
    totalRisk += costRisk;
    if (costRisk > 10) {
        risks.push({ factor: 'Capital Burn', score: Math.round(costRisk), description: `${formatINR(costResult.totalCost)} is high without market validation`, icon: '💸' });
    }

    // Risk: Long timeline
    const timeRisk = Math.min(20, Math.max(0, (costResult.timeline.weeksMax - 6) * 3));
    totalRisk += timeRisk;
    if (timeRisk > 8) {
        risks.push({ factor: 'Time-to-Market', score: Math.round(timeRisk), description: `${costResult.timeline.weeksMax} weeks is too slow in a competitive market`, icon: '⏳' });
    }

    // Risk: Technical complexity
    const avgDiff = features.reduce((sum, f) => sum + f.difficulty, 0) / (features.length || 1);
    const techRisk = Math.min(20, Math.max(0, (avgDiff - 2) * 10));
    totalRisk += techRisk;
    if (techRisk > 5) {
        risks.push({ factor: 'Technical Complexity', score: Math.round(techRisk), description: `Average difficulty ${avgDiff.toFixed(1)}/5 — high execution risk`, icon: '🔧' });
    }

    // Risk: Single founder with large team requirement
    if (costResult.team.length > 3 && costResult.config.teamSize === 'solo') {
        totalRisk += 15;
        risks.push({ factor: 'Team Gap', score: 15, description: `Needs ${costResult.team.length} people but building solo`, icon: '👤' });
    }

    // Risk: High maintenance cost
    const maintenanceRisk = Math.min(10, Math.max(0, (costResult.maintenance.monthly - 5000) / 2000));
    totalRisk += maintenanceRisk;
    if (maintenanceRisk > 3) {
        risks.push({ factor: 'Recurring Costs', score: Math.round(maintenanceRisk), description: `${formatINR(costResult.maintenance.monthly)}/month ongoing — eats runway fast`, icon: '🔄' });
    }

    // Normalize
    const riskScore = Math.min(100, Math.round(totalRisk));
    const riskLevel = riskScore >= 60 ? 'high' : riskScore >= 35 ? 'medium' : 'low';
    const riskLabel = riskScore >= 60 ? '🔴 High Risk — Rethink your approach' : riskScore >= 35 ? '🟡 Medium Risk — Optimization needed' : '🟢 Low Risk — Good foundation';

    return { score: riskScore, level: riskLevel, label: riskLabel, risks };
}

// ============================================================
// 🧬 STARTUP DNA SCORE (enhanced)
// ============================================================
export function calculateDNAScore(selectedFeatures, costResult) {
    const features = selectedFeatures.filter(f => f.selected);
    const totalCost = costResult.totalCost;
    const aiFeatures = features.filter(f => f.category === 'ai').length;

    const costEfficiency = Math.max(10, Math.min(95, 100 - (totalCost / 5000)));
    const avgDifficulty = features.reduce((sum, f) => sum + f.difficulty, 0) / (features.length || 1);
    const buildDifficulty = Math.max(10, Math.min(95, 100 - (avgDifficulty * 18)));
    const timeToMarket = Math.max(10, Math.min(95, 100 - (costResult.timeline.weeksMax * 4)));
    const categoriesUsed = [...new Set(features.map(f => f.category))].length;
    const scalability = Math.max(20, Math.min(95, categoriesUsed * 12 + (features.length > 5 ? 20 : 0)));
    const aiReadiness = aiFeatures > 0 ? Math.min(95, 40 + aiFeatures * 20) : 15;

    return {
        costEfficiency: Math.round(costEfficiency),
        buildDifficulty: Math.round(buildDifficulty),
        timeToMarket: Math.round(timeToMarket),
        scalability: Math.round(scalability),
        aiReadiness: Math.round(aiReadiness),
        overall: Math.round((costEfficiency + buildDifficulty + timeToMarket + scalability + aiReadiness) / 5),
    };
}

// ============================================================
// 📋 EXECUTION PLAN (enhanced with sprint planning)
// ============================================================
export function generateExecutionPlan(selectedFeatures, costResult) {
    const features = selectedFeatures.filter(f => f.selected);

    const phases = [
        {
            name: "Phase 1: Foundation",
            emoji: "🏗️",
            duration: `Week 1-${Math.min(3, costResult.timeline.weeksMin)}`,
            color: '#00b894',
            tasks: features
                .filter(f => ['authentication', 'infrastructure'].includes(f.category))
                .map(f => ({ name: f.name, hours: f.hours, difficulty: f.difficulty, status: 'todo' }))
        },
        {
            name: "Phase 2: Core Features",
            emoji: "⚙️",
            duration: `Week ${Math.min(3, costResult.timeline.weeksMin)}-${Math.round(costResult.timeline.weeksMax * 0.6)}`,
            color: '#00cec9',
            tasks: features
                .filter(f => !['authentication', 'infrastructure', 'admin', 'ai'].includes(f.category))
                .map(f => ({ name: f.name, hours: f.hours, difficulty: f.difficulty, status: 'todo' }))
        },
        {
            name: "Phase 3: AI & Advanced",
            emoji: "🧠",
            duration: `Week ${Math.round(costResult.timeline.weeksMax * 0.6)}-${Math.round(costResult.timeline.weeksMax * 0.85)}`,
            color: '#6c5ce7',
            tasks: features
                .filter(f => ['ai', 'admin'].includes(f.category))
                .map(f => ({ name: f.name, hours: f.hours, difficulty: f.difficulty, status: 'todo' }))
        },
        {
            name: "Phase 4: Polish & Launch",
            emoji: "🚀",
            duration: `Week ${Math.round(costResult.timeline.weeksMax * 0.85)}-${costResult.timeline.weeksMax}`,
            color: '#fdcb6e',
            tasks: [
                { name: "UI/UX Polish", hours: Math.round(costResult.timeline.totalHours * 0.05), difficulty: 2, status: 'todo' },
                { name: "Testing & QA", hours: Math.round(costResult.timeline.totalHours * 0.1), difficulty: 3, status: 'todo' },
                { name: "Deployment & Launch", hours: 16, difficulty: 2, status: 'todo' },
            ]
        }
    ];

    return phases.filter(p => p.tasks.length > 0);
}

// ============================================================
// 📈 DYNAMIC AI COST CALCULATOR
// ============================================================
export function calculateAICosts(selectedFeatures) {
    const features = selectedFeatures.filter(f => f.selected && f.category === 'ai');
    if (features.length === 0) return null;

    const apiCostPerMonth = features.reduce((sum, f) => sum + (f.aiCost || 0), 0);
    const scalingMultipliers = [
        { users: '0-100', multiplier: 0.1, label: 'Early stage' },
        { users: '100-1K', multiplier: 0.5, label: 'Growing' },
        { users: '1K-10K', multiplier: 1, label: 'Scaling' },
        { users: '10K-100K', multiplier: 5, label: 'At scale' },
        { users: '100K+', multiplier: 20, label: 'Mass market' },
    ];

    return {
        baseMonthly: apiCostPerMonth,
        scaling: scalingMultipliers.map(s => ({
            ...s,
            cost: Math.round(apiCostPerMonth * s.multiplier),
        })),
        yearlyEstimate: apiCostPerMonth * 12,
        features: features.map(f => ({ name: f.name, monthlyCost: f.aiCost || 0 })),
    };
}

// ============================================================
// GALLERY DATA (example ideas for public gallery)
// ============================================================
export const galleryIdeas = [
    { idea: "AI-powered fitness app like Cult.fit", template: "health", cost: "₹6.3L – ₹10.3L", timeline: "8-12 weeks", dna: 53, features: 14 },
    { idea: "Food delivery marketplace like Swiggy", template: "marketplace", cost: "₹9.1L – ₹14.8L", timeline: "12-18 weeks", dna: 45, features: 16 },
    { idea: "EdTech platform like Coursera", template: "edtech", cost: "₹7.2L – ₹11.7L", timeline: "10-15 weeks", dna: 52, features: 12 },
    { idea: "SaaS project management tool", template: "saas", cost: "₹5.4L – ₹8.8L", timeline: "8-12 weeks", dna: 61, features: 11 },
    { idea: "AI writing assistant like Jasper", template: "ai_tool", cost: "₹4.8L – ₹7.8L", timeline: "6-10 weeks", dna: 58, features: 9 },
    { idea: "Social media app for creators", template: "social", cost: "₹8.5L – ₹13.9L", timeline: "12-16 weeks", dna: 42, features: 15 },
    { idea: "D2C fashion e-commerce store", template: "ecommerce", cost: "₹5.1L – ₹8.3L", timeline: "7-11 weeks", dna: 60, features: 11 },
    { idea: "FinTech UPI payment app", template: "fintech", cost: "₹7.8L – ₹12.7L", timeline: "10-14 weeks", dna: 48, features: 12 },
    { idea: "AI dating app with personality matching", template: "social", cost: "₹6.7L – ₹10.9L", timeline: "9-13 weeks", dna: 47, features: 13 },
    { idea: "Online grocery delivery platform", template: "marketplace", cost: "₹8.2L – ₹13.4L", timeline: "11-16 weeks", dna: 44, features: 14 },
    { idea: "Mental health and therapy app", template: "health", cost: "₹5.9L – ₹9.6L", timeline: "8-12 weeks", dna: 55, features: 10 },
    { idea: "Freelancer marketplace like Upwork", template: "marketplace", cost: "₹10.2L – ₹16.6L", timeline: "14-20 weeks", dna: 39, features: 18 },
];
