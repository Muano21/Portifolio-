import os, smtplib
from email.message import EmailMessage
from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

# Set these before running (see README):
GMAIL_ADDRESS = os.environ.get("GMAIL_ADDRESS", "")        # your Gmail
GMAIL_APP_PASSWORD = os.environ.get("GMAIL_APP_PASSWORD", "")  # 16-char app password

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/contact", methods=["POST"])
def contact():
    data = request.get_json(silent=True) or {}
    name = (data.get("name") or "").strip()
    email = (data.get("email") or "").strip()
    message = (data.get("message") or "").strip()

    if not name or not email or not message:
        return jsonify(ok=False, error="Please fill in your name, email and message."), 400
    if "@" not in email or "." not in email.split("@")[-1]:
        return jsonify(ok=False, error="Please enter a valid email address."), 400
    if not GMAIL_ADDRESS or not GMAIL_APP_PASSWORD:
        return jsonify(ok=False, error="Email is not set up on the server yet."), 500

    msg = EmailMessage()
    msg["Subject"] = f"Portfolio message from {name}"
    msg["From"] = GMAIL_ADDRESS
    msg["To"] = GMAIL_ADDRESS
    msg["Reply-To"] = email
    msg.set_content(f"Name: {name}\nEmail: {email}\n\n{message}")
    try:
        with smtplib.SMTP_SSL("smtp.gmail.com", 465) as s:
            s.login(GMAIL_ADDRESS, GMAIL_APP_PASSWORD)
            s.send_message(msg)
    except Exception:
        return jsonify(ok=False, error="Could not send right now. Please try again later."), 500
    return jsonify(ok=True)

if __name__ == "__main__":
    app.run(debug=True)
