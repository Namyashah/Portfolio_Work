"""Streamlit custom component wrapping the React portfolio frontend."""
import os
from pathlib import Path

import streamlit.components.v1 as components

_DEV = os.getenv("PORTFOLIO_DEV") == "1"  # PORTFOLIO_DEV=1 → use the Vite dev server (hot reload)
_BUILD_DIR = Path(__file__).parent / "frontend" / "build"

if _DEV:
    _component = components.declare_component("portfolio", url="http://localhost:5173")
else:
    _component = components.declare_component("portfolio", path=str(_BUILD_DIR))


def portfolio(contact_result=None, key=None):
    """Render the portfolio. Returns the latest event sent from the frontend (or None)."""
    return _component(contact_result=contact_result, key=key, default=None)
