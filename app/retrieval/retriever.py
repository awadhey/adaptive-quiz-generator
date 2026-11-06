import pickle
import faiss
import numpy as np

from app.AI.embedding_model import embedding_model


def retrieve_relevant_chunks(
    query,
    index_path,
    metadata_path,
    top_k=3
):
    """
    Retrieve the most semantically relevant chunks
    for a given query.

    Returns chunk metadata including:
    - chunk_id
    - resource_id
    - page_numbers
    - text
    - distance
    """

    # --------------------------------------------------
    # 1. Load FAISS index
    # --------------------------------------------------

    index = faiss.read_index(index_path)

    # --------------------------------------------------
    # 2. Load metadata
    # --------------------------------------------------

    with open(metadata_path, "rb") as file:
        metadata = pickle.load(file)

    # --------------------------------------------------
    # 3. Create query embedding
    # --------------------------------------------------

    query_embedding = embedding_model.encode(
        [query],
        convert_to_numpy=True
    )

    query_embedding = np.asarray(
        query_embedding,
        dtype="float32"
    )

    # --------------------------------------------------
    # 4. Search FAISS
    # --------------------------------------------------

    distances, indices = index.search(
        query_embedding,
        top_k
    )

    # --------------------------------------------------
    # 5. Map FAISS results back to metadata
    # --------------------------------------------------

    results = []

    for distance, index_position in zip(
        distances[0],
        indices[0]
    ):

        if index_position < 0:
            continue

        if index_position >= len(metadata):
            continue

        chunk = metadata[index_position].copy()

        chunk["distance"] = float(distance)

        results.append(chunk)

    return results

def retrieve_initial_quiz_chunks(
    metadata_path,
    chunk_count=8
):
    """
    Select chunks spread across the entire document
    to give the first quiz broad coverage.

    This is not semantic retrieval.
    """

    with open(metadata_path, "rb") as file:
        metadata = pickle.load(file)

    if not metadata:
        return []

    # If the document has fewer chunks than requested,
    # just return all of them.
    if len(metadata) <= chunk_count:
        return metadata

    selected_chunks = []

    step = (len(metadata) - 1) / (chunk_count - 1)

    for i in range(chunk_count):
        index_position = round(i * step)
        selected_chunks.append(
            metadata[index_position]
        )

    return selected_chunks

def build_context_from_chunks(chunks):
    """
    Combine retrieved chunks into one context string
    for the quiz generator.
    """

    return "\n\n".join(
        chunk["text"]
        for chunk in chunks
    )