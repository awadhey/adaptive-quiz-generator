import os
import uuid

from fastapi import APIRouter, UploadFile, File, HTTPException

from app.ingestion.ingest import ingest_pdf


router = APIRouter(
    prefix="/resources",
    tags=["Resources"]
)


UPLOAD_DIR = "data/uploads"

os.makedirs(
    UPLOAD_DIR,
    exist_ok=True
)


@router.post("/upload")
async def upload_resource(
    file: UploadFile = File(...)
):
    """
    Upload a PDF study resource and ingest it
    into the vector store.
    """

    # --------------------------------------------------
    # 1. Validate file type
    # --------------------------------------------------

    if file.content_type != "application/pdf":
        raise HTTPException(
            status_code=400,
            detail="Only PDF files are currently supported."
        )

    # --------------------------------------------------
    # 2. Generate resource ID
    # --------------------------------------------------

    resource_id = str(uuid.uuid4())

    # --------------------------------------------------
    # 3. Save uploaded PDF
    # --------------------------------------------------

    file_path = os.path.join(
        UPLOAD_DIR,
        f"{resource_id}.pdf"
    )

    file_content = await file.read()

    with open(file_path, "wb") as saved_file:
        saved_file.write(file_content)

    # --------------------------------------------------
    # 4. Ingest PDF
    # --------------------------------------------------

    try:
        ingestion_result = ingest_pdf(
            pdf_path=file_path,
            resource_id=resource_id
        )

    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail=f"Failed to process PDF: {str(error)}"
        )

    # --------------------------------------------------
    # 5. Return resource information
    # --------------------------------------------------

    return {
        "resource_id": resource_id,
        "filename": file.filename,
        "document_type": ingestion_result["document_type"],
        "chunk_count": ingestion_result["chunk_count"]
    }