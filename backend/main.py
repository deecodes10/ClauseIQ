from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from database import get_connection, create_table

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"]
)

create_table()


class Contract(BaseModel):
    name: str
    company: str
    type: str
    expiry: str
    status: str = "Pending"


@app.get("/")
def home():
    return {"message": "Welcome to ClauseIQ API"}


# READ
@app.get("/contracts")
def get_contracts():
    conn = get_connection()
    rows = conn.execute(
        "SELECT * FROM contracts"
    ).fetchall()
    conn.close()

    return [dict(row) for row in rows]


# CREATE
@app.post("/contracts", status_code=201)
def add_contract(contract: Contract):
    conn = get_connection()

    cursor = conn.execute("""
        INSERT INTO contracts
        (name, company, type, expiry, status)
        VALUES (?, ?, ?, ?, ?)
    """, (
        contract.name,
        contract.company,
        contract.type,
        contract.expiry,
        contract.status
    ))

    conn.commit()
    new_id = cursor.lastrowid
    conn.close()

    return {
        "id": new_id,
        **contract.model_dump()
    }


# UPDATE
@app.put("/contracts/{contract_id}")
def update_contract(contract_id: int, contract: Contract):

    if contract.status not in ["Pending", "Approved", "Rejected"]:
        raise HTTPException(
            status_code=400,
            detail="Invalid contract status"
        )

    conn = get_connection()

    cursor = conn.execute("""
        UPDATE contracts
        SET name = ?, company = ?, type = ?,
            expiry = ?, status = ?
        WHERE id = ?
    """, (
        contract.name,
        contract.company,
        contract.type,
        contract.expiry,
        contract.status,
        contract_id
    ))

    updated = cursor.rowcount
    conn.commit()
    conn.close()

    if updated == 0:
        raise HTTPException(
            status_code=404,
            detail="Contract not found"
        )

    return {
        "id": contract_id,
        **contract.model_dump()
    }


# DELETE
@app.delete("/contracts/{contract_id}")
def delete_contract(contract_id: int):
    conn = get_connection()

    cursor = conn.execute(
        "DELETE FROM contracts WHERE id = ?",
        (contract_id,)
    )

    deleted = cursor.rowcount
    conn.commit()
    conn.close()

    if deleted == 0:
        raise HTTPException(
            status_code=404,
            detail="Contract not found"
        )

    return {"message": "Contract deleted successfully"}