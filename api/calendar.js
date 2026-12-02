const crypto = require('crypto');
const { dbQuery } = require('../lib/db');

const MASTER_TEST_CODE = process.env.MASTER_UNLOCK_CODE || 'T27FBA';

module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();

  if (!process.env.DATABASE_URL) {
    return res.status(200).json({ ok: false, reason: 'NO_DB' });
  }

  try {
    // GET /api/calendar?g=<slug> -> Fetch shared recipient calendar
    if (req.method === 'GET') {
      const slug = String((req.query && req.query.g) || '').trim().toLowerCase();
      if (!slug) return res.status(400).json({ ok: false, error: 'Falta parámetro g' });
      const { rows } = await dbQuery('SELECT payload FROM calendars WHERE slug = $1 LIMIT 1', [slug]);
      if (!rows || rows.length === 0) {
        return res.status(404).json({ ok: false, error: 'Calendario no encontrado' });
      }
      return res.status(200).json({ ok: true, calendar: rows[0].payload });
    }

    // PUT /api/calendar -> Validate a single-use code WITHOUT consuming it until redeemed, or consume & bind to calendar!
    if (req.method === 'POST') {
      const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
      const { orderId, paidCode, slug: existingSlug, editToken: clientToken, calendar } = body;

      if (!orderId || !paidCode || !calendar) {
        return res.status(400).json({ ok: false, error: 'Datos incompletos' });
      }

      const cleanCode = String(paidCode).trim().toUpperCase();
      const isMaster = cleanCode === MASTER_TEST_CODE;

      // Case 1: Updating an already-published calendar by its rightful creator (editToken matches)
      if (existingSlug && clientToken) {
        const check = await dbQuery(
          'SELECT edit_token, activation_code FROM calendars WHERE slug = $1 LIMIT 1',
          [existingSlug]
        );
        if (check.rows.length > 0 && check.rows[0].edit_token === clientToken) {
          await dbQuery(
            'UPDATE calendars SET payload = $1::jsonb, updated_at = NOW() WHERE slug = $2',
            [JSON.stringify(calendar), existingSlug]
          );
          return res.status(200).json({ ok: true, slug: existingSlug, editToken: clientToken });
        }
      }

      // Case 2: Redeeming a single-use activation code for a brand-new calendar
      if (!isMaster) {
        const codeRow = await dbQuery(
          'SELECT code, is_used, used_by_slug FROM activation_codes WHERE code = $1 LIMIT 1',
          [cleanCode]
        );
        if (codeRow.rows.length === 0) {
          return res.status(403).json({ ok: false, error: '❌ Ese código de activación no existe.' });
        }
        if (codeRow.rows[0].is_used) {
          return res.status(403).json({
            ok: false,
            error: '⚠️ Este código ya fue utilizado en otro calendario (cada código es de un solo uso).'
          });
        }
      }

      const newSlug = crypto.randomBytes(4).toString('hex');
      const newEditToken = crypto.randomBytes(12).toString('hex');

      if (!isMaster) {
        const consume = await dbQuery(
          `UPDATE activation_codes
           SET is_used = TRUE, used_by_slug = $1, used_at = NOW()
           WHERE code = $2 AND is_used = FALSE
           RETURNING code`,
          [newSlug, cleanCode]
        );
        if (consume.rows.length === 0) {
          return res.status(403).json({ ok: false, error: '⚠️ Este código ya fue utilizado.' });
        }
      }

      await dbQuery(
        `INSERT INTO calendars (slug, order_id, edit_token, activation_code, payload)
         VALUES ($1, $2, $3, $4, $5::jsonb)`,
        [newSlug, orderId, newEditToken, cleanCode, JSON.stringify(calendar)]
      );

      return res.status(200).json({ ok: true, slug: newSlug, editToken: newEditToken });
    }

    return res.status(405).json({ ok: false, error: 'Método no permitido' });
  } catch (err) {
    console.error('Error en /api/calendar:', err);
    return res.status(500).json({ ok: false, error: 'Error guardando el calendario' });
  }
};
