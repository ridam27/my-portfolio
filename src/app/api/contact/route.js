import { NextResponse } from 'next/server';
import { getDb } from '@/lib/mongodb';

const ALLOWED_SERVICES = {
  'web-design': 'Web design',
  development: 'Development',
  'ui-ux': 'UI/UX',
  ecommerce: 'E-commerce',
  'care-support': 'Care & support',
};

const ALLOWED_PROJECTS = {
  landing: 'Landing page (One page, one goal)',
  business: 'Business website (Around 5 to 8 pages)',
  larger: 'Larger website (More pages, CMS, integrations)',
  store: 'Online store (Products, cart and checkout)',
  unsure: 'Not sure yet (I’ll suggest a scope)',
};

const ALLOWED_BUDGETS = new Set([
  '₹40,000 – ₹75,000',
  '₹75,000 – ₹1,25,000',
  '₹1,25,000 – ₹2,00,000',
  'Above ₹2,00,000',
]);

const ALLOWED_LAUNCHES = new Set([
  'As soon as possible',
  'In 1 to 3 months',
  'In 3 to 6 months',
  'Just planning ahead',
]);

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function cleanStr(value, maxLen) {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

async function sendBrevoNotification(doc) {
  const apiKey = process.env.BREVO_API_KEY;
  const senderEmail = process.env.BREVO_SENDER_EMAIL;
  const senderName = process.env.BREVO_SENDER_NAME || 'Ridam Satkar Portfolio';
  const toEmail = process.env.CONTACT_TO_EMAIL || 'ridamsatkar1@gmail.com';

  if (!apiKey || !senderEmail) {
    console.warn('Brevo skipped: BREVO_API_KEY or BREVO_SENDER_EMAIL missing.');
    return false;
  }

  const serviceLabels = doc.services.map((id) => ALLOWED_SERVICES[id] || id);
  const projectLabel = ALLOWED_PROJECTS[doc.projectType] || doc.projectType;

  const textBody = [
    `New project brief from ${doc.name}`,
    ``,
    `Services: ${serviceLabels.join(', ')}`,
    `Project: ${projectLabel}`,
    `Budget: ${doc.budget}`,
    `Launch: ${doc.launch}`,
    ``,
    `Name: ${doc.name}`,
    `Email: ${doc.email}`,
    doc.location ? `Location: ${doc.location}` : null,
    doc.website ? `Current website: ${doc.website}` : null,
    doc.notes ? `\nProject details:\n${doc.notes}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const row = (label, value) => `
    <tr>
      <td style="padding:10px 0;border-bottom:1px solid #e6e2da;color:#77736D;font-size:12px;text-transform:uppercase;letter-spacing:0.08em;width:130px;vertical-align:top;">${escapeHtml(label)}</td>
      <td style="padding:10px 0;border-bottom:1px solid #e6e2da;color:#171717;font-size:14px;font-weight:600;">${escapeHtml(value)}</td>
    </tr>`;

  const htmlBody = `
    <div style="font-family:Inter,Arial,sans-serif;background:#F4F1EA;padding:28px;">
      <div style="max-width:560px;margin:0 auto;background:#FFFFFF;border-radius:16px;padding:28px;border:1px solid #D8D2C8;">
        <p style="margin:0 0 6px;color:#FF5A1F;font-size:12px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;">New Portfolio Inquiry</p>
        <h2 style="margin:0 0 20px;color:#171717;font-size:22px;line-height:1.2;">${escapeHtml(doc.name)} wants to build a project.</h2>
        <table style="width:100%;border-collapse:collapse;">
          ${row('Services', serviceLabels.join(', '))}
          ${row('Project', projectLabel)}
          ${row('Budget', doc.budget)}
          ${row('Launch', doc.launch)}
          ${row('Name', doc.name)}
          ${row('Email', doc.email)}
          ${doc.location ? row('Location', doc.location) : ''}
          ${doc.website ? row('Website', doc.website) : ''}
        </table>
        ${
          doc.notes
            ? `<div style="margin-top:20px;padding:16px;background:#F4F1EA;border-radius:12px;">
                 <p style="margin:0 0 6px;color:#77736D;font-size:11px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;">Project details</p>
                 <p style="margin:0;color:#171717;font-size:14px;line-height:1.6;white-space:pre-wrap;">${escapeHtml(doc.notes)}</p>
               </div>`
            : ''
        }
        <p style="margin:20px 0 0;color:#77736D;font-size:12px;">Hit reply to email ${escapeHtml(doc.name)} directly at ${escapeHtml(doc.email)}.</p>
      </div>
    </div>`;

  const response = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: {
      accept: 'application/json',
      'content-type': 'application/json',
      'api-key': apiKey,
    },
    body: JSON.stringify({
      sender: { name: senderName, email: senderEmail },
      to: [{ email: toEmail, name: 'Ridam Satkar' }],
      replyTo: { email: doc.email, name: doc.name },
      subject: `New brief: ${doc.name} — ${serviceLabels[0] || 'Project'}`,
      htmlContent: htmlBody,
      textContent: textBody,
    }),
  });

  if (!response.ok) {
    const errText = await response.text().catch(() => '');
    console.error('Brevo send failed:', response.status, errText);
    return false;
  }

  return true;
}

export async function POST(request) {
  let payload;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: 'Invalid request body.' },
      { status: 400 }
    );
  }

  // Honeypot: silently accept bot submissions without saving or emailing
  if (cleanStr(payload?.hp_token, 100)) {
    console.warn('Contact honeypot triggered; submission ignored.');
    return NextResponse.json({ ok: true, id: null, emailed: false });
  }

  const services = Array.isArray(payload?.services)
    ? [...new Set(payload.services.filter((id) => id in ALLOWED_SERVICES))]
    : [];
  const projectType = cleanStr(payload?.projectType, 40);
  const budget = cleanStr(payload?.budget, 60);
  const launch = cleanStr(payload?.launch, 60);
  const name = cleanStr(payload?.name, 120);
  const email = cleanStr(payload?.email, 180).toLowerCase();
  const location = cleanStr(payload?.location, 80);
  const website = cleanStr(payload?.website, 220);
  const notes = cleanStr(payload?.notes, 3000);

  const errors = {};
  if (services.length === 0) {
    errors.services = 'Please choose at least one service to continue.';
  }
  if (!(projectType in ALLOWED_PROJECTS)) {
    errors.project = 'Please choose a project type.';
  }
  if (!ALLOWED_BUDGETS.has(budget)) {
    errors.budget = 'Please pick an estimated budget range.';
  }
  if (!ALLOWED_LAUNCHES.has(launch)) {
    errors.launch = 'Please select your target launch window.';
  }
  if (!name) {
    errors.name = 'Please enter your name.';
  }
  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_RE.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, errors }, { status: 400 });
  }

  const doc = {
    services,
    projectType,
    budget,
    launch,
    name,
    email,
    location,
    website,
    notes,
    status: 'new',
    source: 'portfolio-contact-form',
    createdAt: new Date(),
  };

  let insertedId;
  try {
    const db = await getDb();
    const result = await db.collection('inquiries').insertOne(doc);
    insertedId = result.insertedId.toString();
  } catch (err) {
    console.error('MongoDB save failed:', err);
    return NextResponse.json(
      {
        ok: false,
        message:
          'Could not save your brief right now. Please try again or email me directly.',
      },
      { status: 500 }
    );
  }

  let emailed = false;
  try {
    emailed = await sendBrevoNotification(doc);
  } catch (err) {
    console.error('Brevo request error:', err);
  }

  console.info(`Contact inquiry saved (${insertedId}); emailed=${emailed}`);

  return NextResponse.json(
    { ok: true, id: insertedId, emailed },
    { status: 201 }
  );
}
