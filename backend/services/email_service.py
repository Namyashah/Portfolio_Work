"""Sends contact-form messages over SMTP. Credentials live only in st.secrets (never in the frontend)."""
import smtplib
import ssl
from email.message import EmailMessage

import streamlit as st

from backend.utils.validation import validate_contact

SENT = "Message sent. Thanks for reaching out — I'll reply soon."


def _smtp_config():
    try:
        return dict(st.secrets["smtp"])
    except Exception:
        return None


def send_contact_message(payload):
    data, error = validate_contact(payload)
    if error:
        return {"ok": False, "message": error}
    if data.get("website"):  # honeypot filled → bot; pretend success
        return {"ok": True, "message": SENT}

    cfg = _smtp_config()
    if not cfg:
        return {"ok": False, "message": "The contact form isn't set up yet. Use the email link instead."}

    msg = EmailMessage()
    msg["Subject"] = f"[Portfolio] {data['subject']}"
    msg["From"] = cfg["sender"]
    msg["To"] = cfg["recipient"]
    msg["Reply-To"] = data["email"]
    msg.set_content(f"Name: {data['name']}\nEmail: {data['email']}\n\n{data['message']}")
    try:
        with smtplib.SMTP(cfg.get("host", "smtp.gmail.com"), int(cfg.get("port", 587)), timeout=15) as server:
            server.starttls(context=ssl.create_default_context())
            server.login(cfg["username"], cfg["password"])
            server.send_message(msg)
        return {"ok": True, "message": SENT}
    except Exception:
        return {"ok": False, "message": "The message couldn't be sent. Try again, or use the email link."}
