import json
import re


def clean_json_response(response_text: str):

    # Remove markdown json blocks
    cleaned = re.sub(
        r"```json",
        "",
        response_text
    )

    cleaned = re.sub(
        r"```",
        "",
        cleaned
    )

    cleaned = cleaned.strip()

    # Convert string to Python dict
    parsed_json = json.loads(cleaned)

    return parsed_json