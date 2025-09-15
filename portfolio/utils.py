import os
import json
import fitz  # PyMuPDF
import re
from dotenv import load_dotenv
import google.generativeai as genai

# Load environment variables
load_dotenv()
genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

model = genai.GenerativeModel("gemini-2.0-flash-lite")

# -------- Extract text --------
def extract_text_from_pdf(pdf_path):
    text = ""
    with fitz.open(pdf_path) as doc:
        for page in doc:
            text += page.get_text("text")
    return text

# -------- Extract links with context --------
def extract_links_with_context(pdf_path, context_window=40):
    links = []
    with fitz.open(pdf_path) as doc:
        for page_num, page in enumerate(doc, start=1):
            for link in page.get_links():
                if "uri" in link:
                    rect = fitz.Rect(link["from"])
                    text_instances = page.get_text("words")

                    # Get words near the link rectangle
                    nearby_words = [
                        w[4] for w in text_instances
                        if rect.y0 - 20 <= w[1] <= rect.y1 + 20
                    ]
                    context_text = " ".join(nearby_words[:context_window])
                    links.append({"url": link["uri"], "context": context_text})
    return links

# -------- Prompt creation --------
def create_prompt(resume_text, links):
    return f"""
You are an expert resume parser. Extract structured JSON from the resume text and links below.

Resume Text:
\"\"\"{resume_text}\"\"\"

Links with context:
{json.dumps(links, indent=2)}

Return valid JSON only in this format:
{{
  "name": "...",
  "email": "...",
  "phone": "...",
  "linkedin": "...",
  "github": "...",
  "other_links": {{
      "other1": "...",
      "other2": "..."
  }},
  "education": [
    {{
      "degree": "...",
      "institution": "...",
      "year": "..."
    }}
  ],
  "experience": [
    {{
      "company": "...",
      "role": "...",
      "duration": "...",
      "description": "...", 
      "certificate":"...",
    }}
  ],
  "projects": [
    {{
      "title": "...",
      "description": "...",
      "link": "..."
    }}
  ],
  "skills": ["...", "..."],
  "achievements": ["...", "..."]
}}

Rules:
- If a link clearly matches LinkedIn/GitHub, put it in those fields.
- If a link belongs to a project (based on context), put it inside that project's "link".
- If a link belongs to a experience section (certificate), put it inside that experience's "certificate".
- If a link does not match, put it under "other_links" as other1, other2, etc.
- Always return valid JSON, no explanation, no extra text.
"""

# -------- JSON extractor --------
def extract_json(response_text):
    match = re.search(r"\{[\s\S]*\}", response_text)
    if not match:
        raise ValueError("No valid JSON object found in response")
    return json.loads(match.group(0))

# -------- Main processor --------
def parse_resume(pdf_path):
    resume_text = extract_text_from_pdf(pdf_path)
    links = extract_links_with_context(pdf_path)

    prompt = create_prompt(resume_text, links)
    response = model.generate_content(prompt)

    try:
        resume_data = extract_json(response.text)
    except Exception as e:
        print("⚠️ JSON parsing failed:", e)
        print("Raw output from Gemini:\n", response.text)
        raise

    return resume_data
