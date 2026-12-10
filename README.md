# Palni website

React and Vite website with page-specific content and shared components.

## Edit the website

- **Content and section order:** src/data/pages/ - one file per page.
- **Homepage introduction:** src/data/pages/homeServiceIntro.js.
- **Navigation and footer:** src/data/pages/navigation.js.
- **Routes, browser titles and metadata:** src/content/pages.js.
- **Reusable UI:** src/components/composed/ and src/components/sections/.
- **Design:** src/styles/site.css and src/styles/app.css.
- **Images, logos and fonts:** public/assets/.

See [the Content & Design Editing Guide](docs/CONTENT-EDITING-GUIDE.md) for exact page-to-component mappings and editing examples.

## Run and build

Run npm install when dependencies are needed, npm run dev for a local preview, and npm run build for production output.

## Email delivery for website forms

The contact, careers, and Engagement Models Guide forms post to the Vercel function at `/api/submissions`, which sends through [Mailgun SMTP](https://documentation.mailgun.com/docs/mailgun/user-manual/sending-messages/send-smtp).

Form notifications go to the addresses listed below. When `ENGAGEMENT_GUIDE_PDF_URL` is configured, the optional guide PDF is emailed directly to the requester.

| Form | Normal recipients |
| --- | --- |
| Contact | `info@palni.com`, `sudhi@palni.com`, `liza@palni.com`, `sales@palni.com`, `prem.l@palni.com` |
| Careers job application | `jobs@palni.com` |
| Engagement Models Guide | `sales@palni.com` |

Set these server-side variables in the Vercel project before deploying. For local development and preview, use the same variables in the ignored `.env.local` file.

| Variable | Value |
| --- | --- |
| `SMTP_HOST` | `smtp.mailgun.org` |
| `SMTP_PORT` | `587` |
| `SMTP_SECURE` | `false` for port 587. The connection requires STARTTLS before authentication. |
| `SMTP_USER` | `noreply@mg.palni.com`, which is also the sender address. |
| `SMTP_PASS` | Mailgun SMTP password for the sending user. |
| `ENGAGEMENT_GUIDE_PDF_URL` | Optional HTTPS URL for the approved guide PDF. The server attempts to email the PDF to the requester after submitting the sales notification. |

Vite dev and preview run the same submission handler locally. Applications accept a PDF, DOC, or DOCX resume up to 3 MB. The cover letter and resume are sent with the application in one email.

If a submitted contact form shows **Enquiry Sent** but the email is missing, check Mailgun Logs for the configured recipient and the subject **New enquiry from the Palni website**. Vercel function logs record the SMTP message ID for accepted submissions so you can match the event in Mailgun. An **Accepted** event means the message is queued. A **Delivered** event means the receiving mail server accepted it. Use the delivery status on failed events to identify rejection or suppression, and check the recipient’s mail trace or quarantine if Mailgun shows **Delivered**.

## Verify routes and content isolation

Start the server with npm run dev -- --host 127.0.0.1 --port 5174, then run node scripts/verify-site.mjs in another terminal.

The check covers all route aliases, mobile menus, section rendering and page-data isolation. It writes no screenshots or reports. Set SITE_URL for another local server address, or CHROME_PATH for another Chrome executable. On Windows the default is the standard Chrome installation; elsewhere Playwright uses its installed Chromium.

## Animation engine maintenance

Edit src/vendor/site.raw.js or src/vendor/scenes.raw.js, then run node scripts/wrap-vendor.mjs to regenerate the lifecycle-wrapped runtime modules. Copy and design edits do not require regenerating these engines. Preserve route cleanup in src/vendor/pageEffects.js.
