// Cost Engine — calculates total cost, breakdown, timeline, and team
import { roles } from '../data/roles';

const INFRA_BASE_COST = 5000; // Base monthly infra cost (INR)
const DESIGN_MULTIPLIER = 0.15; // Design adds 15% to dev hours
const TESTING_MULTIPLIER = 0.2; // Testing adds 20% to dev hours
const PM_MULTIPLIER = 0.1; // PM adds 10% overhead

export function calculateCost(selectedFeatures, config = {}) {
    const {
        teamLevel = 'mid', // junior, mid, senior
        teamSize = 'small', // solo, small, medium, large
        timeline = 'standard', // rush, standard, relaxed
        region = 'india'
    } = config;

    // Calculate base hours
    let totalHours = 0;
    let totalAiCost = 0;
    let totalMaintenanceCost = 0;
    const featureBreakdown = [];
    const categoryBreakdown = {};

    selectedFeatures.filter(f => f.selected).forEach(feature => {
        const adjustedHours = feature.hours * getDifficultyMultiplier(feature.difficulty);
        const hourlyRate = getHourlyRate(feature.category, teamLevel);
        const devCost = adjustedHours * hourlyRate;

        totalHours += adjustedHours;
        totalAiCost += feature.aiCost || 0;
        totalMaintenanceCost += feature.maintenanceCost || 0;

        featureBreakdown.push({
            id: feature.id,
            name: feature.name,
            category: feature.category,
            hours: Math.round(adjustedHours),
            cost: Math.round(devCost),
            difficulty: feature.difficulty,
            aiCost: feature.aiCost || 0,
            maintenanceCost: feature.maintenanceCost || 0,
        });

        if (!categoryBreakdown[feature.category]) {
            categoryBreakdown[feature.category] = { hours: 0, cost: 0, features: 0 };
        }
        categoryBreakdown[feature.category].hours += adjustedHours;
        categoryBreakdown[feature.category].cost += devCost;
        categoryBreakdown[feature.category].features += 1;
    });

    // Add design, testing, PM overhead
    const designHours = totalHours * DESIGN_MULTIPLIER;
    const testingHours = totalHours * TESTING_MULTIPLIER;
    const pmHours = totalHours * PM_MULTIPLIER;
    const totalAdjustedHours = totalHours + designHours + testingHours + pmHours;

    // Calculate costs
    const avgRate = getAvgRate(teamLevel);
    const devCost = totalHours * avgRate;
    const designCost = designHours * roles.designer.rates[teamLevel];
    const testingCost = testingHours * avgRate * 0.8;
    const pmCost = pmHours * roles.pm.rates[teamLevel];
    const infraCost = INFRA_BASE_COST * getInfraMultiplier(selectedFeatures);

    const subtotal = devCost + designCost + testingCost + pmCost + totalAiCost + infraCost;

    // Timeline multiplier
    const timelineMultiplier = getTimelineMultiplier(timeline);
    const totalCost = subtotal * timelineMultiplier;

    // Calculate range (±20%)
    const costMin = Math.round(totalCost * 0.8);
    const costMax = Math.round(totalCost * 1.3);

    // Timeline calculation
    const teamSizeNum = getTeamSizeNumber(teamSize);
    const weeksMin = Math.max(2, Math.round((totalAdjustedHours / (teamSizeNum * 40)) * 0.8));
    const weeksMax = Math.round((totalAdjustedHours / (teamSizeNum * 40)) * 1.3);

    // Team recommendation
    const team = recommendTeam(selectedFeatures, teamLevel);

    return {
        totalCost: Math.round(totalCost),
        costRange: { min: costMin, max: costMax },
        breakdown: {
            development: Math.round(devCost),
            design: Math.round(designCost),
            testing: Math.round(testingCost),
            projectManagement: Math.round(pmCost),
            aiIntegration: Math.round(totalAiCost),
            infrastructure: Math.round(infraCost),
        },
        featureBreakdown,
        categoryBreakdown,
        timeline: {
            weeksMin,
            weeksMax,
            totalHours: Math.round(totalAdjustedHours),
        },
        team,
        maintenance: {
            monthly: Math.round(totalMaintenanceCost + infraCost),
            yearly: Math.round((totalMaintenanceCost + infraCost) * 12),
        },
        config: { teamLevel, teamSize, timeline, region },
    };
}

function getDifficultyMultiplier(difficulty) {
    const multipliers = { 1: 0.8, 2: 1, 3: 1.3, 4: 1.6, 5: 2 };
    return multipliers[difficulty] || 1;
}

function getHourlyRate(category, level) {
    if (['ai', 'ai_ml'].includes(category)) return roles.ai_ml.rates[level];
    if (category === 'infrastructure') return roles.devops?.rates[level] || roles.backend.rates[level];
    return roles.fullstack.rates[level];
}

function getAvgRate(level) {
    return roles.fullstack.rates[level];
}

function getTimelineMultiplier(timeline) {
    const multipliers = { rush: 1.4, standard: 1, relaxed: 0.9 };
    return multipliers[timeline] || 1;
}

function getTeamSizeNumber(size) {
    const sizes = { solo: 1, small: 2, medium: 4, large: 6 };
    return sizes[size] || 2;
}

function getInfraMultiplier(features) {
    let multiplier = 1;
    features.forEach(f => {
        if (f.selected) {
            if (f.category === 'ai') multiplier += 0.5;
            if (f.id === 'video_streaming') multiplier += 0.8;
            if (f.id === 'chat_realtime') multiplier += 0.3;
            if (f.id === 'multi_vendor') multiplier += 0.4;
        }
    });
    return multiplier;
}

function recommendTeam(features, level) {
    const selectedFeatures = features.filter(f => f.selected);
    const team = [];
    const categories = {};

    selectedFeatures.forEach(f => {
        categories[f.category] = (categories[f.category] || 0) + 1;
    });

    // Always need frontend
    team.push({ role: 'Frontend Developer', count: 1, level, icon: 'Monitor', color: roles.frontend.color });

    // Always need backend
    team.push({ role: 'Backend Developer', count: 1, level, icon: 'Server', color: roles.backend.color });

    // AI engineer if AI features
    if (categories.ai > 0) {
        team.push({ role: 'AI/ML Engineer', count: 1, level, icon: 'Brain', color: roles.ai_ml.color });
    }

    // Designer
    team.push({ role: 'UI/UX Designer', count: 1, level: level === 'junior' ? 'junior' : 'mid', icon: 'Palette', color: roles.designer.color });

    // DevOps if complex infra
    if (selectedFeatures.length > 8 || categories.infrastructure > 0) {
        team.push({ role: 'DevOps Engineer', count: 1, level: 'mid', icon: 'Cloud', color: roles.devops.color });
    }

    return team;
}

// Format currency in INR
export function formatINR(amount) {
    if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(1)}Cr`;
    if (amount >= 100000) return `₹${(amount / 100000).toFixed(1)}L`;
    if (amount >= 1000) return `₹${(amount / 1000).toFixed(1)}K`;
    return `₹${amount}`;
}

export function formatINRFull(amount) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0,
    }).format(amount);
}
