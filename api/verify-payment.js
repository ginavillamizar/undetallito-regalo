const crypto = require('crypto');
const { dbQuery } = require('../lib/db');

const EXPECTED_WALLET_PHONE = '3173104097';
const MASTER_TEST_CODE = process.env.MASTER_UNLOCK_CODE || 'T27FBA';
const VISION_MODELS = ['gemini-3.1-flash-lite', 'gemini-3-flash-preview', 'gemini-2.5-flash-lite'];

function createRandomOneTimeCode() {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const bytes = crypto.randomBytes(6);
  let out = '';
  for (let i = 0; i < 6; i++) {
    out += alphabet[bytes[i] & 31];
  }
  return `UD-${out}`;
}

async function analyzeReceiptWithGemini(apiKey, mimeType, base64Img, prompt) {
  for (const model of VISION_MODELS) {
    try {
      const resp = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{
              parts: [
                { text: prompt },
                { inline_data: { mime_type: mimeType, data: base64Img } }
              ]
            }],
            generationConfig: {
              temperature: 0.1,
              responseMimeType: 'application/json'
            }
          }),
          signal: AbortSignal.timeout(10000)
        }
      );
      if (resp.ok) return await resp.json();
    } catch (e) {}
  }
  return null;
}

async function sendConfirmationEmailIfConfigured({ toEmail, orderId, unlockCode, bonusCode, recipientName }) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey || !toEmail || !toEmail.includes('@')) return false;
  const fromAddr = process.env.RESEND_FROM_EMAIL || 'UnDetallito <onboarding@resend.dev>';
  const bonusHtml = bonusCode
    ? `<p style="font-size:15px;">🎁 <strong>2do Código de un solo uso (Pack x2):</strong> <code style="font-size:18px;font-weight:bold;">${bonusCode}</code></p>`
    : '';
  try {
    await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: fromAddr,
        to: [toEmail.trim()],
        subject: `🔑 Tu código único de activación · UnDetallito`,
        html: `
          <div style="font-family:sans-serif;max-width:480px;margin:0 auto;padding:24px;background:#2b0912;color:#fff8ee;border-radius:18px;border:2px solid #ecc25c;">
            <h2 style="color:#ffe79a;margin-top:0;">🎉 ¡Pago verificado!</h2>
            <p>Aquí tienes tu código único de un solo uso para el regalo de <strong>${recipientName || 'tu persona especial'}</strong> (Pedido <strong>#${orderId}</strong>):</p>
            <div style="background:rgba(255,255,255,0.1);padding:16px;border-radius:12px;text-align:center;margin:18px 0;">
              <div style="font-size:28px;font-weight:800;letter-spacing:3px;">${unlockCode}</div>
            </div>
            ${bonusHtml}
          </div>`
      })
    });
    return true;
  } catch (e) {
    return false;
  }
}

module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, x-seller-pin');
  if (req.method === 'OPTIONS') return res.status(200).end();

  // PUT /api/verify-payment -> Check if a single-use code is valid & unused (or seller manual generation)
  if (req.method === 'PUT') {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
    if (body.action === 'seller_generate') {
      const expectedPin = process.env.SELLER_PIN || '2026';
      if (String(body.pin) !== String(expectedPin)) {
        return res.status(401).json({ ok: false, error: 'PIN inválido' });
      }
      const newCode = createRandomOneTimeCode();
      const ord = String(body.orderId || 'MANUAL').trim().toUpperCase();
      await dbQuery(
        `INSERT INTO activation_codes (code, order_id, reference_code, buyer_contact)
         VALUES ($1, $2, $3, $4)`,
        [newCode, ord, `MANUAL-${Date.now()}`, 'soporte']
      );
      return res.status(200).json({ ok: true, code: newCode });
    }

    const codeToCheck = String(body.code || '').trim().toUpperCase();
    if (!codeToCheck) return res.status(400).json({ ok: false, error: 'Ingresa tu código' });
    if (codeToCheck === MASTER_TEST_CODE) return res.status(200).json({ ok: true, valid: true });

    const { rows } = await dbQuery(
      'SELECT code, is_used FROM activation_codes WHERE code = $1 LIMIT 1',
      [codeToCheck]
    );
    if (rows.length === 0) {
      return res.status(404).json({ ok: false, error: '❌ Código no válido. Verifica que esté bien escrito.' });
    }
    if (rows[0].is_used) {
      return res.status(400).json({ ok: false, error: '⚠️ Este código ya fue utilizado anteriormente.' });
    }
    return res.status(200).json({ ok: true, valid: true });
  }

  // GET /api/verify-payment?pin=... -> Seller Audit Log
  if (req.method === 'GET') {
    const pin = req.headers['x-seller-pin'] || (req.query && req.query.pin);
    const expectedPin = process.env.SELLER_PIN || '2026';
    if (String(pin) !== String(expectedPin)) {
      return res.status(401).json({ ok: false, error: 'PIN inválido' });
    }
    try {
      const { rows } = await dbQuery(
        `SELECT id, order_id, method, plan, reference_code, amount_detected, currency,
                buyer_contact, unlock_code, bonus_code, receipt_thumb, created_at
         FROM payment_verifications
         ORDER BY created_at DESC
         LIMIT 40`
      );
      return res.status(200).json({ ok: true, items: rows });
    } catch (e) {
      return res.status(500).json({ ok: false, error: 'Error consultando historial' });
    }
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Método no permitido' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
    const { orderId, method, plan, buyerContact, buyerEmail, recipientName, receiptDataUrl } = body;

    if (!orderId || !receiptDataUrl || !buyerContact) {
      return res.status(400).json({ ok: false, error: 'Adjunta la captura del comprobante y deja tu WhatsApp o correo.' });
    }
    if (!process.env.DATABASE_URL || !process.env.GEMINI_API_KEY) {
      return res.status(500).json({ ok: false, error: 'Servicio de verificación temporalmente no disponible. Escríbele a soporte.' });
    }

    const match = String(receiptDataUrl).match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
    if (!match) {
      return res.status(400).json({ ok: false, error: 'Sube una imagen válida (JPG o PNG) del comprobante.' });
    }
    const mimeType = match[1];
    const base64Img = match[2];
    const imageHash = crypto.createHash('sha256').update(base64Img).digest('hex');

    const dupImg = await dbQuery('SELECT id FROM payment_verifications WHERE image_hash = $1 LIMIT 1', [imageHash]);
    if (dupImg.rows.length > 0) {
      return res.status(400).json({
        ok: false,
        error: '⚠️ Esta captura de comprobante ya fue utilizada anteriormente.'
      });
    }

    const prompt = `Analiza esta imagen y determina si es un comprobante real de transferencia o pago exitoso (Nequi, Llave Bre-B desde cualquier banco en Colombia, Bancolombia o PayPal).
Devuelve ÚNICAMENTE JSON válido sin markdown con estas claves exactas:
{
  "isReceipt": boolean,
  "isSuccessful": boolean,
  "platform": "string",
  "currency": "COP" | "USD" | "OTHER",
  "amount": number,
  "recipientText": "texto exacto del destinatario, llave Bre-B, handle o número destino visible",
  "referenceCode": "código único de referencia/aprobación/comprobante/ID transacción sin espacios",
  "dateText": "fecha visible"
}
Nota Colombia: montos como $10.000 o 10.000,00 equivalen al número 10000.`;

    const geminiJson = await analyzeReceiptWithGemini(process.env.GEMINI_API_KEY, mimeType, base64Img, prompt);
    if (!geminiJson) {
      return res.status(503).json({
        ok: false,
        error: '⏳ El verificador está con alta demanda en este segundo. Toca «Verificar» nuevamente.'
      });
    }

    const rawText = (((geminiJson.candidates || [])[0]?.content?.parts || [])[0]?.text || '{}').trim();
    let parsed;
    try {
      parsed = JSON.parse(rawText.replace(/^```json\s*|\s*```$/g, ''));
    } catch (e) {
      return res.status(400).json({ ok: false, error: 'No se pudo leer la imagen. Sube una captura clara y completa del comprobante.' });
    }

    if (!parsed.isReceipt || !parsed.isSuccessful) {
      return res.status(400).json({
        ok: false,
        error: '❌ La imagen no corresponde a un comprobante de pago exitoso.'
      });
    }

    const amount = Number(parsed.amount || 0);
    const recNorm = String(parsed.recipientText || '').toLowerCase().replace(/\s+/g, '');
    const refClean = String(parsed.referenceCode || '').trim().toUpperCase().replace(/[^A-Z0-9-]/g, '');

    if (!refClean || refClean.length < 4) {
      return res.status(400).json({
        ok: false,
        error: '⚠️ No se ve el número de referencia o ID de transacción. Sube el comprobante completo.'
      });
    }

    const isPack2 = plan === 'pack2';
    if (method === 'paypal') {
      const minUsd = isPack2 ? 6.5 : 3.8;
      if (amount < minUsd) {
        return res.status(400).json({
          ok: false,
          error: `⚠️ El monto detectado ($${amount}) es menor al total del plan ($${isPack2 ? '6.99' : '4.00'} USD).`
        });
      }
      const matchesPaypal =
        recNorm.includes('undetallito') ||
        recNorm.includes('brayan') ||
        recNorm.includes('villamizar');
      if (!matchesPaypal) {
        return res.status(400).json({
          ok: false,
          error: '⚠️ El comprobante de PayPal no corresponde a @UnDetallitoRegalo.'
        });
      }
    } else {
      const minCop = isPack2 ? 16900 : 10000;
      if (amount < minCop) {
        return res.status(400).json({
          ok: false,
          error: `⚠️ El valor en el comprobante ($${amount.toLocaleString('es-CO')} COP) es menor al plan elegido ($${minCop.toLocaleString('es-CO')} COP).`
        });
      }
      const matchesWallet =
        recNorm.includes(EXPECTED_WALLET_PHONE) ||
        recNorm.includes('4097') ||
        recNorm.includes('brayan') ||
        recNorm.includes('villamizar') ||
        (recNorm.includes('bra') && recNorm.includes('vil'));

      if (!matchesWallet) {
        return res.status(400).json({
          ok: false,
          error: '❌ El comprobante no coincide con el número destino 317 310 4097.'
        });
      }
    }

    const dupRef = await dbQuery('SELECT id FROM payment_verifications WHERE reference_code = $1 LIMIT 1', [refClean]);
    if (dupRef.rows.length > 0) {
      return res.status(400).json({
        ok: false,
        error: `⚠️ La transacción con referencia #${refClean} ya fue registrada anteriormente.`
      });
    }

    // Generate unique one-time code(s) and store in activation_codes table!
    const unlockCode = createRandomOneTimeCode();
    const bonusCode = isPack2 ? createRandomOneTimeCode() : null;

    await dbQuery(
      `INSERT INTO activation_codes (code, order_id, reference_code, buyer_contact)
       VALUES ($1, $2, $3, $4)`,
      [unlockCode, orderId, refClean, buyerContact]
    );
    if (bonusCode) {
      await dbQuery(
        `INSERT INTO activation_codes (code, order_id, reference_code, buyer_contact)
         VALUES ($1, $2, $3, $4)`,
        [bonusCode, `${orderId}-2`, `${refClean}-2`, buyerContact]
      );
    }

    await dbQuery(
      `INSERT INTO payment_verifications (
         order_id, method, plan, reference_code, image_hash, amount_detected,
         currency, recipient_detected, buyer_contact, unlock_code, bonus_code, receipt_thumb
       ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)`,
      [
        orderId, method || 'nequi_daviplata', plan || 'single', refClean, imageHash,
        amount, parsed.currency || 'COP', parsed.recipientText || '',
        buyerContact, unlockCode, bonusCode, receiptDataUrl.slice(0, 160000)
      ]
    );

    const emailed = await sendConfirmationEmailIfConfigured({
      toEmail: buyerEmail || (buyerContact.includes('@') ? buyerContact : ''),
      orderId,
      unlockCode,
      bonusCode,
      recipientName
    });

    return res.status(200).json({
      ok: true,
      unlockCode,
      bonusCode,
      referenceCode: refClean,
      emailed,
      message: '🎉 ¡Pago verificado! Aquí tienes tu código único de activación.'
    });
  } catch (err) {
    console.error('Error en /api/verify-payment:', err);
    return res.status(500).json({
      ok: false,
      error: 'Error procesando el comprobante. Intenta de nuevo o escríbele a soporte.'
    });
  }
};
