import os
import pickle

import faiss
import numpy as np

from app.AI.embedding_model import embedding_model
from app.ingestion.pdf_loader import extract_pages_from_pdf
from app.ingestion.document_detector import detect_pdf_type
from app.ingestion.chunker import chunk_notes, chunk_slides


def ingest_pdf(pdf_path, resource_id):
    """
    Process a PDF and create:
    1. FAISS vector index
    2. Chunk metadata file

    resource_id identifies the uploaded study resource.
    """

    # --------------------------------------------------
    # 1. Extract pages
    # --------------------------------------------------

    pages = extract_pages_from_pdf(pdf_path)

    if not pages:
        raise ValueError("No pages could be extracted from the PDF.")

    # --------------------------------------------------
    # 2. Detect document type
    # --------------------------------------------------

    pdf_type = detect_pdf_type(pages)

    print(f"Detected PDF type: {pdf_type}")

    # --------------------------------------------------
    # 3. Chunk document
    # --------------------------------------------------

    if pdf_type == "slides":
        chunks = chunk_slides(pages)
    else:
        chunks = chunk_notes(pages)

    if not chunks:
        raise ValueError(
            "No usable text chunks could be created from the PDF."
        )

    print(f"Created {len(chunks)} chunks.")

    # --------------------------------------------------
    # 4. Generate embeddings
    # --------------------------------------------------

    texts = [
        chunk["text"]
        for chunk in chunks
    ]

    embeddings = embedding_model.encode(
        texts,
        convert_to_numpy=True
    )

    embeddings = np.asarray(
        embeddings,
        dtype="float32"
    )

    # --------------------------------------------------
    # 5. Create FAISS index
    # --------------------------------------------------

    embedding_dimension = embeddings.shape[1]

    index = faiss.IndexFlatL2(
        embedding_dimension
    )

    index.add(embeddings)

    # --------------------------------------------------
    # 6. Build metadata
    # --------------------------------------------------

    metadata = []

    for chunk in chunks:

        metadata.append({
            "chunk_id": chunk["chunk_id"],
            "resource_id": resource_id,
            "page_numbers": chunk["page_numbers"],
            "text": chunk["text"]
        })

    # --------------------------------------------------
    # 7. Save vector index + metadata
    # --------------------------------------------------

    vector_store_dir = "data/vector_store"

    os.makedirs(
        vector_store_dir,
        exist_ok=True
    )

    index_path = os.path.join(
        vector_store_dir,
        f"{resource_id}.index"
    )

    metadata_path = os.path.join(
        vector_store_dir,
        f"{resource_id}_meta.pkl"
    )

    faiss.write_index(
        index,
        index_path
    )

    with open(
        metadata_path,
        "wb"
    ) as file:

        pickle.dump(
            metadata,
            file
        )

    print(f"Saved FAISS index: {index_path}")
    print(f"Saved metadata: {metadata_path}")

    return {
        "resource_id": resource_id,
        "document_type": pdf_type,
        "chunk_count": len(chunks),
        "index_path": index_path,
        "metadata_path": metadata_path
    }