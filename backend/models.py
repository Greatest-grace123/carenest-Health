
from sqlalchemy import Column, Integer, String, Date
from database import Base


class Patient(Base):
    __tablename__ = "patients"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(150), nullable=False)
    phone = Column(String(30), nullable=False)
    age = Column(Integer, nullable=False)
    address = Column(String(255), nullable=True)
    lmp = Column(Date, nullable=True)
