// Markeer als server-only code — mag nooit op de client worden uitgevoerd
"use server";
// Importeer de Resend SDK voor het versturen van e-mails
import { Resend } from "resend";

// Afzender en ontvanger staan vast op de server: een server action is door iedereen
// aan te roepen, dus de bezoeker mag deze nooit zelf kunnen bepalen.
const TO = "info@lucamanuel.dev";
const FROM = "Luca Manuel <noreply@lucamanuel.dev>";
const SUBJECT = "Bericht van website lucamanuel.dev";

// Voorkom dat ingevulde tekst als HTML in de e-mail terechtkomt
function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Verstuur het contactformulier via de Resend service
async function sendContactMessage(input: { email: string; name: string; message: string }) {
  try {
    const email = String(input.email ?? "").trim();
    const name = String(input.name ?? "").trim();
    const message = String(input.message ?? "").trim();

    // Valideer dat alle verplichte velden aanwezig zijn
    if (!email || !name || !message) {
      throw new Error("All fields are required");
    }

    // Pas hier aanmaken: zonder sleutel gooit de constructor een fout
    const resend = new Resend(process.env.RESEND_API_KEY);

    // Verstuur de e-mail via de Resend API
    const { error } = await resend.emails.send({
      from: FROM,
      to: [TO],
      replyTo: email,
      subject: SUBJECT,
      // HTML e-mailtemplate met gestileerde opmaak
      html: `
      <!DOCTYPE html>
      <html lang="nl">
        <head>
          <meta charset="utf-8">
          <title>lucamanuel.nl</title>
          <meta name="description" content="lucamanuel.nl">
          <meta http-equiv="Content-Type" content="text/html charset=UTF-8" />
          <style>
            body {
              font-family: Arial, sans-serif;
              background-color: #f4f4f4;
              margin: 0;
              padding: 0;
            }
            /* Hoofdcontainer met maximale breedte en afgeronde hoeken */
            .container {
              max-width: 600px;
              margin: 20px auto;
              background-color: #ffffff;
              padding: 20px;
              border-radius: 8px;
              box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
            }
            /* Koptekst sectie met afscheider */
            .header {
              text-align: center;
              padding-bottom: 20px;
              border-bottom: 1px solid #dddddd;
            }
            .header h3 {
              margin: 0;
              color: #333333;
            }
            /* Hoofdinhoud van de e-mail */
            .content {
              font-size: 16px;
              line-height: 1.6;
              color: #333333;
            }
            .content p {
              margin: 0 0 10px;
            }
            /* Voettekst met afscheider */
            .footer {
              text-align: center;
              padding-top: 20px;
              border-top: 1px solid #dddddd;
              font-size: 12px;
              color: #777777;
            }
          </style>
        </head>
        <body>
          <div class="container">
            <!-- E-mail koptekst met naam en e-mail van de afzender -->
            <div class="header">
              <h3>Je hebt een nieuwe e-mail van ${escapeHtml(name)}</h3>
              <p>Hun e-mailadres is: ✉️${escapeHtml(email)}</p>
            </div>
            <!-- Berichtinhoud -->
            <div class="content">
              <p><strong>Bericht:</strong></p>
              <p style="white-space: pre-wrap">${escapeHtml(message)}</p>
            </div>
            <!-- E-mail voettekst -->
            <div class="footer">
              <p>lucamanuel.nl</p>
            </div>
          </div>
        </body>
      </html>`,
    });

    // Geef een fout terug als de Resend API een fout retourneert
    if (error) {
      return { data: null, error: error.message };
    }

    // Geef een succesbericht terug als de e-mail is verstuurd
    return { data: "Email sent successfully!", error: null };
  } catch (error) {
    // Vang alle onverwachte fouten op en geef een foutbericht terug
    const errorMessage = error instanceof Error ? error.message : "Error sending email";
    return { data: null, error: errorMessage };
  }
}

// Exporteer de functie voor gebruik in andere modules
export { sendContactMessage };
