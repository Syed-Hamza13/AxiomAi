from app.core.policy_engine.duplicate_detector import (
    detect_duplicate_policies
)

from app.core.policy_engine.contradiction_checker import (
    check_policy_contradiction
)


async def analyze_policy_conflicts(
    policy_text
):

    duplicates = detect_duplicate_policies(
        policy_text
    )

    contradictions = []

    for item in duplicates:

        result = check_policy_contradiction(
            policy_text,
            item["matched_policy"]
        )

        contradictions.append({
            "policy": item["matched_policy"],
            "analysis": result
        })

    return {
        "duplicates_found": duplicates,
        "analysis": contradictions
    }