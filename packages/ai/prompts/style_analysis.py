STYLE_DIMENSION_JUDGE = """You are a writing style analyst. Score the following social media post
on these 5 dimensions, each from 1 (lowest) to 10 (highest):

1. **Formality**: 1 = very casual/slang, 10 = highly formal/professional
2. **Humour**: 1 = completely serious, 10 = very humorous/witty
3. **Storytelling**: 1 = purely informational, 10 = rich narrative arc
4. **Data-density**: 1 = no data/stats, 10 = heavily data-driven
5. **CTA-strength**: 1 = no call-to-action, 10 = strong/explicit CTA

Return a JSON object with exactly these keys: formality, humour, storytelling, data_density, cta_strength.
Each value must be an integer 1-10.

Post:
{post_content}
"""

STYLE_SUMMARY = """Based on the following analysis of a user's social media posts, write a concise
style summary paragraph (2-3 sentences) that captures their unique voice.

Average dimension scores:
- Formality: {formality}/10
- Humour: {humour}/10
- Storytelling: {storytelling}/10
- Data-density: {data_density}/10
- CTA-strength: {cta_strength}/10

Top recurring phrases: {phrases}
Most common topics: {topics}

Write the summary in second person ("You write with..."). Be specific and actionable.
"""
