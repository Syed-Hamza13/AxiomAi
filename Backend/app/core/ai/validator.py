from app.schemas.policy_schema import PolicyExtraction


def validate_policy_structure(data):

    validated = PolicyExtraction(**data)

    return validated.dict()