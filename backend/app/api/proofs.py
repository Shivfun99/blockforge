from fastapi import APIRouter, HTTPException, Query
from app.core.blockchain import contract
from app.core.zkp import generate_and_verify_proof

router = APIRouter(prefix="/proofs")

@router.get("/verify/{tracking_id}")
def verify_document_integrity(tracking_id: str, document_hash: str = Query(...)):
    """
    Endpoint to verify document integrity using a Groth16 Zero-Knowledge Proof.
    This generates a fresh proof at runtime by comparing the provided document_hash
    with the stored_hash fetched from the blockchain.
    """
    try:
        # 1. Fetch stored hash from blockchain
        doc = contract.functions.getDocument(tracking_id).call()
        stored_hash = doc[0].hex()
        
        # 2. Trigger full dynamic ZKP pipeline (Generation + Verification)
        proof_valid = generate_and_verify_proof(document_hash, stored_hash)

        return {
            "tracking_id": tracking_id,
            "proof_valid": proof_valid,
            "proof_type": "groth16_hash_integrity"
        }

    except Exception as e:
        if "reverted with reason string 'Not found'" in str(e):
            raise HTTPException(status_code=404, detail="Tracking ID not found for ZKP verification")
        raise HTTPException(status_code=500, detail=str(e))
