import { Resend } from "resend";

function getResend() {
  if (!process.env.RESEND_API_KEY) {
    throw new Error("RESEND_API_KEY environment variable is not set.");
  }
  return new Resend(process.env.RESEND_API_KEY);
}

const FROM = () => process.env.RESEND_FROM_EMAIL ?? "noreply@automator.app";
const APP_URL = () => process.env.NEXT_PUBLIC_APP_URL ?? "https://automator.app";

export async function sendTrialWelcomeEmail({
  name,
  email,
  token,
}: {
  name: string;
  email: string;
  token: string;
}) {
  const resend = getResend();
  const appUrl = APP_URL();

  const { error } = await resend.emails.send({
    from: `Automator <${FROM()}>`,
    to: email,
    subject: "Your Automator trial token — get started in 2 minutes",
    html: buildWelcomeHtml({ name, token, appUrl }),
    text: buildWelcomeText({ name, token, appUrl }),
  });

  if (error) {
    throw new Error(`Resend error: ${error.message}`);
  }
}

function buildWelcomeHtml({
  name,
  token,
  appUrl,
}: {
  name: string;
  token: string;
  appUrl: string;
}) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Your Automator trial token</title>
</head>
<body style="margin:0;padding:0;background:#0f172a;font-family:system-ui,sans-serif;color:#cbd5e1;">
  <table width="100%" cellpadding="0" cellspacing="0" style="padding:40px 20px;">
    <tr>
      <td align="center">
        <table width="560" cellpadding="0" cellspacing="0" style="background:#1e293b;border-radius:12px;border:1px solid #334155;overflow:hidden;">

          <!-- Header -->
          <tr>
            <td style="background:#2563eb;padding:24px 32px;">
              <h1 style="margin:0;font-size:20px;font-weight:700;color:#ffffff;">
                ⚙️ Automator
              </h1>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:32px;">
              <h2 style="margin:0 0 16px;font-size:22px;font-weight:700;color:#f1f5f9;">
                Hi ${name}, your trial is ready!
              </h2>
              <p style="margin:0 0 24px;line-height:1.6;color:#94a3b8;">
                Your 14-day trial of Automator has started. Here's your API token — you'll
                need it when launching Automator for the first time.
              </p>

              <!-- Token box -->
              <div style="background:#0f172a;border:1px solid #3b82f6;border-radius:8px;padding:16px 20px;margin-bottom:24px;">
                <p style="margin:0 0 6px;font-size:11px;text-transform:uppercase;letter-spacing:.08em;color:#64748b;font-weight:600;">Your API Token</p>
                <p style="margin:0;font-family:monospace;font-size:15px;color:#93c5fd;letter-spacing:.05em;word-break:break-all;">${token}</p>
              </div>

              <h3 style="margin:0 0 12px;font-size:15px;font-weight:600;color:#f1f5f9;">Get started in 3 steps:</h3>
              <ol style="margin:0 0 24px;padding-left:20px;line-height:1.8;color:#94a3b8;">
                <li><strong style="color:#e2e8f0;">Download Automator</strong> from our website</li>
                <li><strong style="color:#e2e8f0;">Paste the token above</strong> on first launch</li>
                <li><strong style="color:#e2e8f0;">Configure a watch folder</strong> and start converting PDFs</li>
              </ol>

              <!-- CTA -->
              <table cellpadding="0" cellspacing="0">
                <tr>
                  <td style="background:#2563eb;border-radius:8px;">
                    <a href="${appUrl}/download"
                       style="display:inline-block;padding:12px 24px;color:#ffffff;font-weight:600;text-decoration:none;font-size:14px;">
                      Download Automator →
                    </a>
                  </td>
                </tr>
              </table>

              <p style="margin:24px 0 0;font-size:12px;color:#64748b;line-height:1.6;">
                Need help? Visit <a href="${appUrl}/docs" style="color:#60a5fa;">our quick start guide</a>.
                Your trial expires in 14 days. No charges will be made automatically.
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="border-top:1px solid #334155;padding:16px 32px;text-align:center;">
              <p style="margin:0;font-size:11px;color:#475569;">
                © ${new Date().getFullYear()} Automator · You're receiving this because you signed up for a trial.
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function buildWelcomeText({
  name,
  token,
  appUrl,
}: {
  name: string;
  token: string;
  appUrl: string;
}) {
  return `Hi ${name},

Your Automator 14-day trial has started!

Your API Token:
${token}

Get started:
1. Download Automator: ${appUrl}/download
2. Launch it and paste your token
3. Configure a watch folder and start converting PDFs

Quick start guide: ${appUrl}/docs

Your trial expires in 14 days. No charges will be made automatically.

— The Automator Team
`;
}
