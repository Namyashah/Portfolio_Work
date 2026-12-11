import streamlit as st

from backend.services.email_service import send_contact_message
from portfolio_component import portfolio

st.set_page_config(
    page_title="Namya Shah — AI/ML Engineer & Data Scientist",
    page_icon="🧠",
    layout="wide",
    initial_sidebar_state="collapsed",
)

# Strip Streamlit chrome and make the component iframe fill the viewport.
# The React app scrolls inside the iframe, so its fixed navbar, 100svh hero
# and scroll-spy behave exactly like a normal website.
st.markdown(
    """
    <style>
      header, footer, #MainMenu, [data-testid="stToolbar"], [data-testid="stDecoration"],
      [data-testid="stStatusWidget"] { display: none !important; }
      html, body, .stApp, [data-testid="stAppViewContainer"], [data-testid="stMain"], .main {
        background: #080D19 !important; overflow: hidden !important;
      }
      .block-container, [data-testid="stMainBlockContainer"] { padding: 0 !important; max-width: 100% !important; }
      [data-testid="stVerticalBlock"] { gap: 0 !important; }
      iframe[title="portfolio_component.portfolio"], [data-testid="stCustomComponentV1"] {
        position: fixed !important; inset: 0 !important; width: 100vw !important;
        height: 100vh !important; height: 100dvh !important; border: 0 !important; z-index: 10;
      }
    </style>
    """,
    unsafe_allow_html=True,
)

MAX_MESSAGES_PER_SESSION = 3
handled = st.session_state.setdefault("handled_ids", set())

event = portfolio(contact_result=st.session_state.get("contact_result"), key="portfolio")

if isinstance(event, dict) and event.get("type") == "contact" and event.get("id") not in handled:
    handled.add(event["id"])
    if len(handled) > MAX_MESSAGES_PER_SESSION:
        result = {"ok": False, "message": "Message limit reached for this visit. Use the email link instead."}
    else:
        result = send_contact_message(event.get("payload"))
    st.session_state.contact_result = {"id": event["id"], **result}
    st.rerun()
