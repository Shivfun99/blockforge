from pypdf import PdfReader
import io
import re

def extract_text_from_pdf(file_bytes: bytes) -> str:
    """
    Extracts raw text from a PDF file byte stream.
    """
    reader = PdfReader(io.BytesIO(file_bytes))
    text = ""
    for page in reader.pages:
        page_text = page.extract_text()
        if page_text:
            text += page_text + "\n"
    return text

def normalize_text(text: str) -> str:
    """
    Normalizes text by removing excessive whitespace and trimming.
    This ensures that different input methods (pasted text vs. PDF)
    produce the same hash for the same core content.
    """
    # Replace all whitespace (tabs, newlines, multiple spaces) with a single space
    normalized = re.sub(r'\s+', ' ', text)
    return normalized.strip()
