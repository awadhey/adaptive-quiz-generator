import re


def detect_pdf_type(pages):
    """
    Determine whether a PDF is more likely to contain
    presentation slides or dense written notes.

    Returns:
        "slides" or "notes"
    """

    if not pages:
        return "notes"

    # Use only the first few pages for detection
    sample_pages = pages[:5]

    total_chars = 0
    total_lines = 0
    total_words = 0
    punctuation_count = 0

    for page in sample_pages:

        text = page["text"]

        if not text:
            continue

        lines = [
            line.strip()
            for line in text.split("\n")
            if line.strip()
        ]

        total_chars += len(text)
        total_lines += len(lines)

        for line in lines:

            words = line.split()

            total_words += len(words)

            punctuation_count += len(
                re.findall(r"[.,;:]", line)
            )

    if total_lines == 0:
        return "slides"

    avg_chars_per_page = (
        total_chars / len(sample_pages)
    )

    avg_words_per_line = (
        total_words / total_lines
    )

    punctuation_density = (
        punctuation_count / max(total_words, 1)
    )

    # Slides generally contain less text
    # and shorter lines than written notes.
    if (
        avg_chars_per_page < 800
        and avg_words_per_line < 8
    ):
        return "slides"

    return "notes"