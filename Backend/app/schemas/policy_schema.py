from pydantic import BaseModel
from typing import List


class PolicyRule(BaseModel):

    policy_type: str
    rule: str
    condition: str
    action: str
    severity: str


class PolicyExtraction(BaseModel):

    policies: List[PolicyRule]