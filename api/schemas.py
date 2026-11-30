from typing import Any, Dict, List, Optional
from pydantic import BaseModel, Field

class ScoreRequest(BaseModel):
    sk_id_curr: Optional[int] = Field(default=None, description="Applicant ID from dataset")
    overrides: Dict[str, Any] = Field(default_factory=dict, description="Optional feature overrides")

class ReasonCode(BaseModel):
    feature: str
    value: Any
    shap_impact: float
    direction: str

class ScoreResponse(BaseModel):
    sk_id_curr: Optional[int]
    default_probability: float
    risk_tier: str
    recommended_action: str
    model_version: str
    oof_roc_auc: float
    risk_drivers: List[ReasonCode]
    protective_factors: List[ReasonCode]
