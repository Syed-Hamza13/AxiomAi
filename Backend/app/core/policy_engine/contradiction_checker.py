from app.core.ai.ollama_client import (
    generate_response
)

def check_policy_contradiction(
    policy_a,
    policy_b
):

    prompt = f"""
You are a governance policy analyzer.

Determine whether these policies:

1. Contradict each other
2. Are duplicates
3. Are unrelated

Return ONLY one word:

CONTRADICTION
DUPLICATE
UNRELATED

Policy A:
{policy_a}

Policy B:
{policy_b}
"""

    response = generate_response(prompt)

    return response.strip()