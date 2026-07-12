import fitz


def extract_text_from_pdf(pdf_path: str):

    doc = fitz.open(pdf_path)

    extracted_text = []

    for page_number, page in enumerate(doc):

        text = page.get_text()

        extracted_text.append({
            "page": page_number + 1,
            "text": text
        })


    return extracted_text