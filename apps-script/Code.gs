/**
 * Precious Butterflies Child Care: website form mailer (Google Apps Script)
 *
 * The website's Cloudflare Worker checks each Enrollment, Contact and Employment
 * submission, then sends it here. This script:
 *   1. checks the shared secret,
 *   2. emails the lead (with any resume attached) from the Google account that
 *      deployed it, to TO_EMAIL,
 *   3. adds a row to a "Website Leads" Google Sheet, so there's a record of every
 *      lead even if an email is deleted.
 *
 * Setup: see apps-script/README.md.
 */

/** Who receives the lead emails. Separate several addresses with commas. */
var TO_EMAIL = 'preciousbutterflieschildcare@gmail.com';

/** Name shown as the sender of the lead emails. */
var SENDER_NAME = 'Precious Butterflies Website';

/** Name of the spreadsheet created on first use (stored in Script Properties as SHEET_ID). */
var SHEET_NAME = 'Precious Butterflies Website Leads';

var MAX_ATTACHMENT_BYTES = 5 * 1024 * 1024;

function doPost(e) {
  try {
    var data = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    var props = PropertiesService.getScriptProperties();
    var secret = props.getProperty('FORM_SECRET');
    if (!secret || data.secret !== secret) {
      return json_({ ok: false, error: 'unauthorized' });
    }
    if (!data.subject || !Array.isArray(data.rows)) {
      return json_({ ok: false, error: 'bad request' });
    }

    var rows = data.rows
      .filter(function (r) { return Array.isArray(r) && r.length === 2 && String(r[1]).trim() !== ''; })
      .map(function (r) { return [String(r[0]).slice(0, 200), String(r[1]).slice(0, 10000)]; });

    var attachments = [];
    (data.attachments || []).forEach(function (a) {
      var bytes = Utilities.base64Decode(a.content || '');
      if (bytes.length > 0 && bytes.length <= MAX_ATTACHMENT_BYTES) {
        attachments.push(Utilities.newBlob(bytes, a.mimeType || 'application/octet-stream', safeName_(a.filename)));
      }
    });

    var text = rows.map(function (r) { return r[0] + ': ' + r[1]; }).join('\n');
    var html =
      '<h2 style="font-family:sans-serif">' + esc_(data.subject) + '</h2>' +
      '<table cellpadding="6" style="font-family:sans-serif;border-collapse:collapse">' +
      rows.map(function (r) {
        return '<tr><th align="left" valign="top" style="border-bottom:1px solid #eee">' + esc_(r[0]) +
          '</th><td style="border-bottom:1px solid #eee;white-space:pre-wrap">' + esc_(r[1]) + '</td></tr>';
      }).join('') +
      '</table>' +
      '<p style="font-family:sans-serif;color:#888;font-size:12px">Sent from the preciousbutterflieschildcare.com ' +
      esc_(data.form || '') + ' form. Reply to this email to answer the sender.</p>';

    var mail = {
      to: TO_EMAIL,
      subject: String(data.subject).slice(0, 250),
      body: text,
      htmlBody: html,
      name: SENDER_NAME,
      attachments: attachments
    };
    if (isEmail_(data.replyTo)) mail.replyTo = data.replyTo;
    MailApp.sendEmail(mail);

    try {
      logRow_(data.form, data.subject, data.replyTo, text, attachments.length);
    } catch (sheetErr) {
      console.error('Sheet log failed: ' + sheetErr);
    }

    return json_({ ok: true });
  } catch (err) {
    console.error(err);
    return json_({ ok: false, error: 'server error' });
  }
}

/** Opening the web app URL in a browser just shows that it's running. */
function doGet() {
  return json_({ ok: true, service: 'Precious Butterflies form mailer' });
}

/**
 * Run once from the editor (select "setup" and press Run) after pasting the script.
 * It asks for permission to send email and create the sheet, creates the shared
 * secret, and prints it in the execution log so it can be added to the Worker.
 */
function setup() {
  var props = PropertiesService.getScriptProperties();
  var secret = props.getProperty('FORM_SECRET');
  if (!secret) {
    secret = Utilities.getUuid().replace(/-/g, '') + Utilities.getUuid().replace(/-/g, '');
    props.setProperty('FORM_SECRET', secret);
  }
  var sheet = getSheet_();
  console.log('FORM_SECRET (add to the Worker with: npx wrangler secret put APPS_SCRIPT_SECRET):\n' + secret);
  console.log('Leads sheet: ' + sheet.getParent().getUrl());
}

/** Optional: run from the editor to check that email arrives at TO_EMAIL. */
function sendTestEmail() {
  MailApp.sendEmail({
    to: TO_EMAIL,
    subject: 'Test: Precious Butterflies website form mailer',
    body: 'If you can read this, the form mailer can send email to ' + TO_EMAIL + '.',
    name: SENDER_NAME
  });
  console.log('Test email sent to ' + TO_EMAIL);
}

function getSheet_() {
  var props = PropertiesService.getScriptProperties();
  var id = props.getProperty('SHEET_ID');
  var ss = null;
  if (id) {
    try { ss = SpreadsheetApp.openById(id); } catch (e) { ss = null; }
  }
  if (!ss) {
    ss = SpreadsheetApp.create(SHEET_NAME);
    props.setProperty('SHEET_ID', ss.getId());
    var sh = ss.getSheets()[0];
    sh.setName('Leads');
    sh.appendRow(['Received', 'Form', 'Subject', 'Reply-to', 'Details', 'Attachments']);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, 6).setFontWeight('bold');
  }
  return ss.getSheets()[0];
}

function logRow_(form, subject, replyTo, text, attachmentCount) {
  getSheet_().appendRow([new Date(), form || '', subject || '', replyTo || '', text, attachmentCount]);
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function esc_(s) {
  return String(s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}

function isEmail_(s) {
  return typeof s === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
}

function safeName_(name) {
  return String(name || 'attachment').replace(/[^\w.() -]/g, '_').slice(0, 120);
}
