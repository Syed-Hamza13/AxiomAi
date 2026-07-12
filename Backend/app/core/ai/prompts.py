EXTRACTION_PROMPT = """
You are an enterprise governance AI.

Extract policy rules from the given text.

Return ONLY valid JSON.

Required format:

{
  "policies": [
    {
      "policy_type": "",
      "rule": "",
      "condition": "",
      "action": "",
      "severity": ""
    }
  ]
}

Policy Text:
{chunk}
"""