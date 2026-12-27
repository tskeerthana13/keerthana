from flask import (
    Flask,
    request,
    jsonify,
    send_from_directory
)

from pathlib import Path

from email.message import EmailMessage
from email.utils import parseaddr

from dotenv import load_dotenv

import os
import re
import smtplib
import ssl


# =====================================
# PROJECT DIRECTORY
# =====================================

BASE_DIR = Path(__file__).resolve().parent

load_dotenv(BASE_DIR / ".env")


# =====================================
# FLASK APP
# =====================================

app = Flask(
    __name__,
    static_folder=None
)

app.config["MAX_CONTENT_LENGTH"] = 16384


# =====================================
# EMAIL SETTINGS
# =====================================

OWNER_EMAIL = "tskeerthana13@gmail.com"

SMTP_EMAIL = os.getenv(
    "SMTP_EMAIL",
    ""
).strip()

SMTP_APP_PASSWORD = os.getenv(
    "SMTP_APP_PASSWORD",
    ""
).replace(" ", "").strip()


# =====================================
# HOME PAGE
# =====================================

@app.route("/")
def home():

    return send_from_directory(
        BASE_DIR,
        "index.html"
    )


# =====================================
# CSS
# =====================================

@app.route("/style.css")
def styles():

    return send_from_directory(
        BASE_DIR,
        "style.css"
    )


# =====================================
# JAVASCRIPT
# =====================================

@app.route("/script.js")
def scripts():

    return send_from_directory(
        BASE_DIR,
        "script.js"
    )


# =====================================
# ASSETS
# =====================================

@app.route("/assets/<path:filename>")
def assets(filename):

    return send_from_directory(
        BASE_DIR / "assets",
        filename
    )


# =====================================
# CERTIFICATE API
# =====================================

@app.route("/api/certificates")
def list_certificates():

    folder = (
        BASE_DIR
        / "assets"
        / "certificates"
    )

    if not folder.is_dir():

        return jsonify([])

    allowed_extensions = {
        ".png",
        ".jpg",
        ".jpeg",
        ".webp"
    }

    files = sorted(

        file.name

        for file in folder.iterdir()

        if file.is_file()

        and file.suffix.lower()
        in allowed_extensions

    )

    return jsonify(files)


# =====================================
# CONTACT FORM
# =====================================

@app.route(
    "/api/contact",
    methods=["POST"]
)
def contact():

    data = request.get_json(silent=True)

    if not isinstance(data, dict):

        return jsonify({
            "error": "Invalid request."
        }), 400

    name = data.get("name", "")

    email = data.get("email", "")

    message = data.get("message", "")

    if not all(
        isinstance(value, str)
        for value in (name, email, message)
    ):

        return jsonify({
            "error": "Invalid fields."
        }), 400

    name = name.strip()

    email = email.strip()

    message = message.strip()

    # Required fields

    if not name or not email or not message:

        return jsonify({
            "error": "All fields are required."
        }), 400

    # Length validation

    if (
        len(name) > 100
        or len(email) > 254
        or len(message) > 5000
    ):

        return jsonify({
            "error": "Field length exceeded."
        }), 400

    # Email validation

    if (
        "\r" in email
        or "\n" in email
        or not re.fullmatch(
            r"[^@\s]+@[^@\s]+\.[^@\s]+",
            email
        )
        or parseaddr(email)[1] != email
    ):

        return jsonify({
            "error": "Invalid email address."
        }), 400

    # Check SMTP settings

    if not SMTP_EMAIL or not SMTP_APP_PASSWORD:

        return jsonify({
            "error":
                "Email service is not configured yet."
        }), 503

    # Prepare email

    try:

        mail = EmailMessage()

        mail["Subject"] = (
            "Portfolio Contact Message"
        )

        mail["From"] = SMTP_EMAIL

        mail["To"] = OWNER_EMAIL

        mail["Reply-To"] = email

        mail.set_content(

            f"Name: {name}\n"

            f"Email: {email}\n\n"

            f"Message:\n{message}\n"

        )

        context = ssl.create_default_context()

        # Gmail SMTP

        with smtplib.SMTP_SSL(
            "smtp.gmail.com",
            465,
            context=context,
            timeout=20
        ) as smtp:

            smtp.login(
                SMTP_EMAIL,
                SMTP_APP_PASSWORD
            )

            smtp.send_message(mail)

        return jsonify({
            "success": True
        })

    except (
        smtplib.SMTPException,
        OSError
    ):

        app.logger.exception(
            "Contact email delivery failed"
        )

        return jsonify({
            "error":
                "Email could not be sent. Please try again later."
        }), 502


# =====================================
# RUN SERVER
# =====================================

if __name__ == "__main__":

    app.run(

        host="127.0.0.1",

        port=5000,

        debug=False

    )