import os
import resend

resend.api_key = os.environ["RESEND_API_KEY"]

FRONTEND_URL = os.environ.get("FRONTEND_URL")


def send_verification_email(email, token):

    verification_link = f"{FRONTEND_URL}/verify-email?token={token}"

    resend.Emails.send({
        "from": os.environ["EMAIL_FROM"],
        "to": email,
        "subject": "Email megerősítés - QuestGearHub",
        "html": f"""
        <h2>QuestGearHub</h2>
        <p>Kérlek erősítsd meg az emailed:</p>

        <a href="{verification_link}">
        Email megerősítése
        </a>

        """
    })
