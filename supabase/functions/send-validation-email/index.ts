import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    const { firstName, lastName, email, dossierNumber, productCode } = await req.json();

    if (!email) {
      throw new Error("email is required");
    }

    const resendApiKey = Deno.env.get("RESEND_API_KEY");
    if (!resendApiKey) {
      throw new Error("RESEND_API_KEY not configured");
    }

    const dossier = dossierNumber || "—";
    const product = productCode || "votre demande";
    const name = `${firstName || ""} ${lastName || ""}`.trim() || "Cher client";

    const html = `
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Votre autorisation de voyage est approuvée</title>
</head>
<body style="margin:0;padding:0;background:#f4f6f9;font-family:'Helvetica Neue',Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f6f9;padding:40px 16px;">
    <tr>
      <td align="center">
        <table width="100%" style="max-width:600px;background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.08);">
          <!-- Header -->
          <tr>
            <td style="background:linear-gradient(135deg,#0f6fcc 0%,#0a4fa0 100%);padding:36px 40px;text-align:center;">
              <p style="margin:0;font-size:26px;font-weight:800;color:#ffffff;letter-spacing:-0.5px;">MyPassNow</p>
              <p style="margin:6px 0 0;font-size:13px;color:rgba(255,255,255,0.75);letter-spacing:1px;text-transform:uppercase;">Votre partenaire de voyage</p>
            </td>
          </tr>
          <!-- Badge -->
          <tr>
            <td style="padding:36px 40px 0;text-align:center;">
              <div style="display:inline-block;background:#ecfdf5;border:2px solid #bbf7d0;border-radius:50px;padding:12px 28px;">
                <span style="font-size:22px;">✅</span>
                <span style="font-size:16px;font-weight:700;color:#16a34a;margin-left:8px;">Autorisation approuvée</span>
              </div>
            </td>
          </tr>
          <!-- Body -->
          <tr>
            <td style="padding:28px 40px 36px;">
              <p style="margin:0 0 16px;font-size:20px;font-weight:700;color:#111827;">Bonjour ${name},</p>
              <p style="margin:0 0 20px;font-size:15px;color:#374151;line-height:1.7;">
                Bonne nouvelle ! Votre autorisation de voyage a été <strong style="color:#16a34a;">validée avec succès</strong>. Vous pouvez désormais voyager en toute sérénité.
              </p>

              <!-- Info box -->
              <table width="100%" style="background:#f0f7ff;border-radius:12px;border:1px solid #bfdbfe;margin:0 0 24px;">
                <tr>
                  <td style="padding:20px 24px;">
                    <p style="margin:0 0 10px;font-size:12px;font-weight:700;color:#6b7280;text-transform:uppercase;letter-spacing:0.8px;">Détails du dossier</p>
                    <table width="100%" cellpadding="0" cellspacing="0">
                      <tr>
                        <td style="padding:5px 0;font-size:14px;color:#6b7280;">N° dossier</td>
                        <td style="padding:5px 0;font-size:14px;font-weight:700;color:#111827;text-align:right;">${dossier}</td>
                      </tr>
                      <tr>
                        <td style="padding:5px 0;font-size:14px;color:#6b7280;">Produit</td>
                        <td style="padding:5px 0;font-size:14px;font-weight:700;color:#111827;text-align:right;">${product}</td>
                      </tr>
                      <tr>
                        <td style="padding:5px 0;font-size:14px;color:#6b7280;">Statut</td>
                        <td style="padding:5px 0;font-size:14px;font-weight:700;color:#16a34a;text-align:right;">Validé ✓</td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

              <p style="margin:0 0 16px;font-size:15px;color:#374151;line-height:1.7;">
                Votre autorisation sera envoyée à cette adresse email dans les prochaines heures. Veillez à vérifier également vos spams.
              </p>
              <p style="margin:0 0 28px;font-size:15px;color:#374151;line-height:1.7;">
                Si vous avez des questions, n'hésitez pas à nous contacter via notre site web.
              </p>

              <!-- CTA -->
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td align="center">
                    <a href="https://www.mypassnow.com" style="display:inline-block;background:linear-gradient(135deg,#0f6fcc,#0a4fa0);color:#ffffff;font-size:15px;font-weight:700;text-decoration:none;padding:14px 36px;border-radius:10px;">
                      Visiter MyPassNow
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <!-- Footer -->
          <tr>
            <td style="background:#f9fafb;border-top:1px solid #e5e7eb;padding:24px 40px;text-align:center;">
              <p style="margin:0 0 6px;font-size:12px;color:#9ca3af;">Cet email a été envoyé par MyPassNow · Service de traitement de visas</p>
              <p style="margin:0;font-size:12px;color:#d1d5db;">© ${new Date().getFullYear()} MyPassNow. Tous droits réservés.</p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "MyPassNow <noreply@mypassnow.com>",
        to: [email],
        subject: `Votre autorisation ${product} a été approuvée — Dossier ${dossier}`,
        html,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message || "Failed to send email");
    }

    return new Response(
      JSON.stringify({ success: true, id: data.id }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return new Response(
      JSON.stringify({ error: message }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
