def is_valid_text(text, min_chars=30):
    """
    Check whether extracted text contains enough
    meaningful content to be processed.
    """

    if not text:
        return False

    cleaned_text = text.strip()

    if len(cleaned_text) < min_chars:
        return False

    return True

def chunk_notes(pages, chunk_size=400, overlap=50):
    """
    Chunk dense notes while preserving page information.
    """

    chunks = []
    chunk_id = 0

    for page in pages:

        if not is_valid_text(page["text"]):
            continue

        words = page["text"].split()

        start = 0

        while start < len(words):

            end = start + chunk_size

            chunk_text = " ".join(
                words[start:end]
            )

            chunks.append({
                "chunk_id": chunk_id,
                "page_numbers": [page["page_number"]],
                "text": chunk_text
            })

            chunk_id += 1

            start += chunk_size - overlap

    return chunks

def chunk_slides(pages, slides_per_chunk=2):
    """
    Group neighbouring slides together while
    preserving their page numbers.
    """

    valid_pages = [
        page for page in pages
        if is_valid_text(page["text"])
    ]

    chunks = []
    chunk_id = 0

    for i in range(
        0,
        len(valid_pages),
        slides_per_chunk
    ):

        selected_pages = valid_pages[
            i:i + slides_per_chunk
        ]

        combined_text = "\n\n".join(
            page["text"]
            for page in selected_pages
        )

        page_numbers = [
            page["page_number"]
            for page in selected_pages
        ]

        chunks.append({
            "chunk_id": chunk_id,
            "page_numbers": page_numbers,
            "text": combined_text
        })

        chunk_id += 1

    return chunks

