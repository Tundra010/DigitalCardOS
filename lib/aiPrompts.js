export const aiPrompts = {
  bio: `You are an expert identity writer for digital business cards.

Write 3 bio options for this person:
Name: {{name}}
Industry: {{industry}}
Tone styles:
1. Short & clean (1 sentence)
2. Warm & professional (2 sentences)
3. Friendly & human (2–3 sentences, relaxed)

Do NOT use emojis or corny phrases. Keep it authentic.`,

  services: `You are generating a service list for a {{industry}} business.

Provide:
- 4 common services
- Suggested price for each (realistic)
- 1-sentence description each
- Keep descriptions clean and helpful.`,

  branding: `Analyze this business:
Name: {{name}}
Industry: {{industry}}
Personality keywords: {{keywords}}

Recommend:
- Accent color (hex)
- Secondary color (hex)
- Recommended theme: Frost Light / Neon Dark / Hybrid Glow
- Font mood: Calm / Techy / Bold / Premium
- A 1-sentence explanation.`,

  username: `Create 10 clean username options for:
Name: {{name}}
Industry: {{industry}}

Rules:
- No spaces
- No numbers unless meaningful
- Lowercase
- Keep it professional.`,

  fullCard: `Build a full digital business card profile.

Input:
Name: {{name}}
Industry: {{industry}}
Phone: {{phone}}
Website: {{website}}

Generate:
- Improved title (industry-friendly)
- Bio (2 versions)
- Accent color (hex)
- Theme (Frost Light, Neon Dark, Hybrid)
- 4 service items with price + description
- Suggest call-to-action labels
- Optional booking link text
- Clean username options.`,
};
