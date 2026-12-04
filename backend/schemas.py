
from datetime import date
from pydantic import BaseModel, ConfigDict, Field


class PatientCreate(BaseModel):
    name: str = Field(min_length=1, max_length=150)
    phone: str = Field(min_length=1, max_length=30)
    age: int = Field(ge=10, le=100)
    address: str | None = None
    lmp: date | None = None


class PatientResponse(PatientCreate):
    id: int

    model_config = ConfigDict(from_attributes=True)
