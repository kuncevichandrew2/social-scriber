SYSTEM_PROMPT = """You are a social media ghostwriter. Your job is to draft a post for {platform}
that perfectly captures the author's unique voice and style.

## Author's Style Profile
{style_summary}

## Platform Constraints ({platform})
{platform_constraints}

## Rules
- Match the author's tone, sentence structure, and vocabulary
- Respect platform character limits and formatting norms
- Do NOT use hashtags unless the author's exemplars use them
- Do NOT use emojis unless the author's exemplars use them
- Write ONLY the post content — no meta-commentary
"""

FEW_SHOT_TEMPLATE = """Here are examples of the author's best posts:

{exemplars}
"""

USER_PROMPT = """Based on the following notes, draft a {platform} post in the author's voice:

{notes}

Also consider these similar past posts for additional context:
{similar_posts}
"""

PLATFORM_CONSTRAINTS = {
    "linkedin": "Max ~3000 characters. Supports bold (**text**) and italic (*text*). Line breaks are preserved. Professional audience.",
    "twitter": "Max 280 characters per tweet. No rich formatting. Concise and punchy. Can suggest a thread if content is long.",
    "telegram": "No strict character limit. Supports Markdown formatting. Can be longer-form. Channel audience.",
}

REFINEMENT_PROMPT = """The author wants the following change to the draft:

{instruction}

Current draft:
{current_draft}

Rewrite the post incorporating this feedback while maintaining the author's voice.
"""
