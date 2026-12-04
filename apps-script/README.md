# Form mailer: Google Apps Script setup

The website's forms are emailed by this Apps Script, running in the **redmelitante@digitalservicesmaster.com** Google account. Emails come from that account and go to **preciousbutterflieschildcare@gmail.com** (set as `TO_EMAIL` at the top of `Code.gs`), so there's nothing to verify and no email service to pay for. Each lead is also added to a Google Sheet.

Setup takes about 5 minutes. Do it while signed in to Google as **redmelitante@digitalservicesmaster.com**.

## 1. Create the script
1. Go to script.google.com and click **New project**.
2. Rename the project (top left) to `Precious Butterflies form mailer`.
3. Delete everything in `Code.gs`, then paste in the contents of `apps-script/Code.gs` from this repository. Press **Save** (Ctrl+S).

## 2. Run setup once
1. In the toolbar's function menu, choose **setup**, then click **Run**.
2. Google asks for permission. Click **Review permissions**, choose the account, then **Advanced → Go to Precious Butterflies form mailer (unsafe)** → **Allow**. This warning appears for every personal script; the script can only send email and create its own sheet.
3. Open the **Execution log**. It shows:
   - `FORM_SECRET`: a long code. Copy it; it's needed in step 4.
   - The link to the new **Website Leads** sheet.
4. Optional: choose **sendTestEmail**, click **Run**, and check the inbox.

## 3. Deploy as a web app
1. Click **Deploy → New deployment**.
2. Click the gear next to "Select type" and choose **Web app**.
3. Set **Execute as: Me** and **Who has access: Anyone**. The script rejects any request without the secret.
4. Click **Deploy** and copy the **Web app URL** (it ends in `/exec`).

## 4. Connect the website
The current Web app URL is already set as `APPS_SCRIPT_URL` in `wrangler.jsonc`. If you ever create a *new* deployment (a new URL), update it there.

From the website repository, set the secret and paste the `FORM_SECRET` from step 2 when asked:

```bash
npx wrangler secret put APPS_SCRIPT_SECRET
```

## Changing things later
- **Recipients:** edit `TO_EMAIL` at the top of the script (separate several addresses with commas). Then **Deploy → Manage deployments → Edit → Version: New version → Deploy**. The URL stays the same.
- **Any edit to the script** needs that same "new version" step before the website uses it.
- **Why a test works but the form doesn't:** **Run** in the editor (for example `sendTestEmail`) uses the code as saved in the editor. The website calls the deployed version, which only changes when you deploy a new version. If test emails arrive but form emails go to the old address, the deployment still runs the old version.
- **Limit:** a free Gmail account can send about 100 emails a day through Apps Script, far more than this site needs.
