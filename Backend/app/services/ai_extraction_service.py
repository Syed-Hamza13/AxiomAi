from app.core.ai.ollama_client import (
    generate_response
)
from app.core.ai.prompts import EXTRACTION_PROMPT
from app.core.ai.structured_output import clean_json_response
from app.core.ai.validator import validate_policy_structure


async def extract_policies_from_chunk(chunk: str):

    try:

        prompt = EXTRACTION_PROMPT.format(
            chunk=chunk
        )

        response = generate_response(prompt)

        structured_data = clean_json_response(
            response
        )

        validated_data = validate_policy_structure(
            structured_data
        )

        return validated_data

    except Exception as e:

        return {
            "error": str(e),
            "policies": []
        }