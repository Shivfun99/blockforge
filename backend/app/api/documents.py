from fastapi import APIRouter, HTTPException, File, UploadFile, Form
from typing import Optional
from app.core.blockchain import contract, w3
from app.core.security import sha256_hash
from app.core.pdf_utils import extract_text_from_pdf, normalize_text

router = APIRouter(prefix="/documents")

@router.post("/register")
async def register_document(
    tracking_id: str = Form(...),
    content: Optional[str] = Form(None),
    file: Optional[UploadFile] = File(None)
):
    try:
        final_content = ""

        # 1. Extract content from either PDF or direct text
        if file:
            if not file.filename.lower().endswith('.pdf'):
                raise HTTPException(status_code=400, detail="Only PDF files are supported")
            
            pdf_bytes = await file.read()
            extracted_text = extract_text_from_pdf(pdf_bytes)
            if not extracted_text.strip():
                raise HTTPException(status_code=400, detail="Could not extract text from PDF")
            final_content = extracted_text
        elif content:
            final_content = content
        else:
            raise HTTPException(status_code=400, detail="Either content or file must be provided")

        # 2. Normalize text to ensure consistent hashing across input methods
        normalized_content = normalize_text(final_content)
        doc_hash = sha256_hash(normalized_content.encode())

        # 3. Blockchain Registration
        tx = contract.functions.registerDocument(
            tracking_id,
            w3.to_bytes(hexstr=doc_hash)
        ).transact({"from": w3.eth.accounts[0]})

        return {
            "tracking_id": tracking_id,
            "document_hash": doc_hash,
            "tx_hash": tx.hex()
        }
    except HTTPException as he:
        raise he
    except Exception as e:
        if "reverted with reason string 'Already registered'" in str(e):
            raise HTTPException(status_code=400, detail="Tracking ID already exists")
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/")
def list_documents():
    try:
        ids = contract.functions.getAllTrackingIds().call()
        results = []
        for tid in ids:
            doc = contract.functions.getDocument(tid).call()
            results.append({
                "tracking_id": tid,
                "document_hash": doc[0].hex(),
                "status": int(doc[1]),
                "timestamp": int(doc[2])
            })
        return results
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/status")
def update_document_status(tracking_id: str, new_status: int):
    try:
        # Enforce state machine (handled by contract, but good to catch here too)
        # 0: CREATED, 1: ACCEPTED, 2: IN_TRANSIT, 3: OUT_FOR_DELIVERY, 4: DELIVERED
        tx = contract.functions.updateStatus(
            tracking_id,
            new_status
        ).transact({"from": w3.eth.accounts[0]})
        
        return {"status": "success", "tx_hash": tx.hex()}
    except Exception as e:
        if "reverted with reason string 'Invalid status flow'" in str(e):
            raise HTTPException(status_code=400, detail="Invalid status transition")
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/{tracking_id}")
def get_document(tracking_id: str):
    try:
        doc = contract.functions.getDocument(tracking_id).call()

        return {
            "document_hash": doc[0].hex(),
            "status": int(doc[1]),
            "timestamp": int(doc[2])
        }

    except Exception as e:
        if "reverted with reason string 'Not found'" in str(e):
            raise HTTPException(status_code=404, detail="Document not found on-chain")
        raise HTTPException(status_code=500, detail=str(e))
