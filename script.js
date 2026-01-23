/**
 * Generátor promptu pro infografiky
 * JavaScript - Fixed Selectors
 */

// State
let selectedStyle = null;
let selectedAspectRatio = '16:9';
let selectedBackground = 'solid';
let selectedColorPalette = 'auto';
let selectedFontStyle = 'modern';
let selectedLayout = 'centered';

// Data
const structureTypes = {
    list: 'structured as a bullet point list with 4-5 key points',
    timeline: 'structured as a chronological timeline',
    process: 'structured as a step-by-step process with 5-7 steps',
    comparison: 'structured as a side-by-side comparison',
    hierarchy: 'structured as a pyramid diagram',
    cycle: 'structured as a circular cycle diagram',
    mindmap: 'structured as a mind map',
    dashboard: 'structured as a dashboard with metrics',
    beforeafter: 'structured as a before/after comparison',
    funnel: 'structured as a funnel diagram'
};

const audienceTypes = {
    beginners: 'Začátečníci',
    professionals: 'Profesionálové',
    general: 'Široká veřejnost',
    children: 'Děti',
    experts: 'Experti'
};

const toneTypes = {
    professional: 'Profesionální',
    friendly: 'Přátelský',
    playful: 'Hravý',
    serious: 'Vážný'
};

const styleData = {
    minimalist: { name: 'Minimalistický', prompt: 'clean minimalist design' },
    dataviz: { name: 'Data Viz', prompt: 'data visualization with charts and graphs' },
    illustrative: { name: 'Ilustrativní', prompt: 'hand-drawn illustration style' },
    futuristic: { name: 'Futuristický', prompt: 'futuristic neon tech aesthetic' },
    vintage: { name: 'Vintage', prompt: 'vintage retro style with aged textures' },
    abstract: { name: 'Abstraktní', prompt: 'abstract geometric patterns' }
};

const colorPalettes = {
    auto: '',
    blue: 'corporate blue and white',
    warm: 'warm orange and red tones',
    pastel: 'soft pastel colors',
    neon: 'vibrant neon colors',
    nature: 'natural green and earth tones'
};

// Init
document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initStyleCards();
    initOptionTabs();
    initToggleButtons();
    initColorButtons();
    initGenerateButton();
    initCopyButton();
});

// Particles
function initParticles() {
    const container = document.getElementById('particles');
    if (!container) return;

    for (let i = 0; i < 30; i++) {
        const p = document.createElement('div');
        p.className = 'particle';
        p.style.left = Math.random() * 100 + '%';
        p.style.animationDelay = Math.random() * 18 + 's';
        p.style.animationDuration = (15 + Math.random() * 10) + 's';
        container.appendChild(p);
    }
}

// Style Cards
function initStyleCards() {
    const cards = document.querySelectorAll('.style-card');
    cards.forEach(card => {
        card.addEventListener('click', () => {
            cards.forEach(c => c.classList.remove('selected'));
            card.classList.add('selected');
            selectedStyle = card.dataset.value;
        });
    });

    // Default select first
    if (cards.length > 0) cards[0].click();
}

// Option Tabs - FIXED: using .tab and .panel
function initOptionTabs() {
    const tabs = document.querySelectorAll('.tab');
    const panels = document.querySelectorAll('.panel');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const target = tab.dataset.tab;

            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            panels.forEach(p => {
                p.classList.remove('active');
                if (p.dataset.tab === target) p.classList.add('active');
            });
        });
    });
}

// Toggle Buttons - FIXED: using .toggle-buttons
function initToggleButtons() {
    document.querySelectorAll('.toggle-buttons').forEach(group => {
        const buttons = group.querySelectorAll('.toggle-btn');
        buttons.forEach(btn => {
            btn.addEventListener('click', () => {
                buttons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const value = btn.dataset.value;
                const label = btn.closest('.option-row')?.querySelector('.option-label')?.textContent.toLowerCase() || '';

                if (label.includes('aspect')) selectedAspectRatio = value;
                else if (label.includes('background')) selectedBackground = value;
                else if (label.includes('písma')) selectedFontStyle = value;
                else if (label.includes('rozložení')) selectedLayout = value;
            });
        });
    });
}

// Color Buttons - FIXED: using .color-opt
function initColorButtons() {
    const buttons = document.querySelectorAll('.color-opt');
    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            buttons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            selectedColorPalette = btn.dataset.value;
        });
    });
}

// Generate Button
function initGenerateButton() {
    document.getElementById('generateBtn')?.addEventListener('click', generatePrompt);
}

// Copy Button
function initCopyButton() {
    document.getElementById('copyBtn')?.addEventListener('click', copyPrompt);
}

// Generate Prompt
function generatePrompt() {
    const topic = document.getElementById('mainTopic')?.value.trim() || '';
    const idea = document.getElementById('mainIdea')?.value.trim() || '';
    const points = document.getElementById('keyPoints')?.value.trim() || '';
    const audience = document.getElementById('audience')?.value || '';
    const tone = document.getElementById('tone')?.value || '';
    const structure = document.getElementById('structure')?.value || '';
    const detail = document.getElementById('detailLevel')?.value || '';

    if (!topic) {
        alert('Prosím vyplňte téma infografiky.');
        document.getElementById('mainTopic')?.focus();
        return;
    }

    if (!selectedStyle) {
        alert('Prosím vyberte vizuální styl.');
        return;
    }

    // YAML-style output
    let prompt = `---
prompt_type: infographic
theme: ${topic}${idea ? ' - ' + idea : ''}
structure: ${structure ? structureTypes[structure]?.split(' ').slice(0, 3).join(' ') || 'Chronologická / Procesní' : 'Chronologická / Procesní'}
style: ${styleData[selectedStyle]?.name || 'Minimalistický'}
tone: ${tone ? toneTypes[tone] : 'Inspirativní, Přátelský'}
target_audience: ${audience ? audienceTypes[audience] : 'Široká veřejnost'}
key_points:`;

    if (points) {
        points.split('\n').filter(p => p.trim()).forEach(p => {
            prompt += `\n  - "${p.trim()}"`;
        });
    } else {
        prompt += `\n  - "Bude doplněno automaticky"`;
    }

    prompt += `\n---

Create an infographic about "${topic}"`;

    if (idea) prompt += ` with focus on "${idea}"`;
    if (structure && structureTypes[structure]) prompt += `, ${structureTypes[structure]}`;

    prompt += `. Use ${styleData[selectedStyle]?.prompt || 'clean modern design'}`;
    prompt += `. Format: ${selectedAspectRatio}`;

    if (selectedBackground !== 'solid') {
        prompt += `, ${selectedBackground === 'transparent' ? 'transparent background' : 'gradient background'}`;
    }

    if (audience) prompt += `. Target: ${audienceTypes[audience] || 'general audience'}`;
    if (tone) prompt += `. Tone: ${toneTypes[tone] || 'friendly'}`;

    if (selectedColorPalette !== 'auto' && colorPalettes[selectedColorPalette]) {
        prompt += `. Colors: ${colorPalettes[selectedColorPalette]}`;
    }

    if (points) prompt += `. Key points: ${points.replace(/\n/g, ', ')}`;

    prompt += `. Make it visually appealing and professional.`;

    // Display
    const output = document.getElementById('outputSection');
    const pre = document.getElementById('generatedPrompt');
    if (output && pre) {
        pre.textContent = prompt;
        output.classList.add('visible');
        setTimeout(() => output.scrollIntoView({ behavior: 'smooth' }), 100);
    }
}

// Copy - FIXED: simplified for current HTML structure
function copyPrompt() {
    const pre = document.getElementById('generatedPrompt');
    const btn = document.getElementById('copyBtn');
    if (!pre || !btn) return;

    const originalText = btn.textContent;

    navigator.clipboard.writeText(pre.textContent).then(() => {
        btn.classList.add('copied');
        btn.textContent = '✅ Zkopírováno!';

        setTimeout(() => {
            btn.classList.remove('copied');
            btn.textContent = originalText;
        }, 2000);
    }).catch(err => {
        console.error('Copy failed:', err);
        alert('Kopírování selhalo. Zkuste to ručně.');
    });
}
