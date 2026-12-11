import re

EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")
LIMITS = {"name": 100, "email": 254, "subject": 150, "message": 5000}


def validate_contact(payload):
    """Return (clean_data, None) or (None, error_message). Re-validates everything server-side."""
    if not isinstance(payload, dict):
        return None, "The form data was invalid. Reload the page and try again."
    data = {k: str(payload.get(k, "")).strip() for k in [*LIMITS, "website"]}
    for k in ("name", "email", "subject"):  # single-line fields: blocks header injection
        data[k] = " ".join(data[k].split())
    if not all(data[k] for k in LIMITS):
        return None, "Fill in every field before sending."
    if any(len(data[k]) > n for k, n in LIMITS.items()):
        return None, "One of the fields is too long."
    if not EMAIL_RE.match(data["email"]):
        return None, "Enter a valid email address."
    if len(data["message"]) < 10:
        return None, "Write a message of at least 10 characters."
    return data, None
