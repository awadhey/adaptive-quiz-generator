import fitz


def extract_pages_from_pdf(pdf_path):
    """
    Extract text from a PDF while preserving page numbers.

    Returns:     
        [
            {
                "page_number": 1,
                "text": "..."
            },
            ...
        ]
    """

    pages = []

    with fitz.open(pdf_path) as document:

        for page_number, page in enumerate(document, start=1):

            text = page.get_text("text").strip()

            pages.append({
                "page_number": page_number,
                "text": text
            })

    return pages