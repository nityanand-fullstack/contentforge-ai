const generationModel = require('../models/generationModel');

const MAX_LIMIT = 100;

function publicGenerationListItem(g) {
  if (!g) return null;
  return {
    id: g.id,
    user_id: g.user_id,
    email: g.email,
    first_name: g.first_name,
    last_name: g.last_name,
    type: g.type,
    prompt: g.prompt,
    output_preview: g.output_preview,
    output_length: g.output_length,
    credits_used: g.credits_used,
    created_at: g.created_at,
  };
}

function publicGenerationDetail(g) {
  if (!g) return null;
  return {
    id: g.id,
    user_id: g.user_id,
    email: g.email,
    first_name: g.first_name,
    last_name: g.last_name,
    type: g.type,
    prompt: g.prompt,
    output: g.output,
    credits_used: g.credits_used,
    created_at: g.created_at,
  };
}

exports.list = async (req, res) => {
  try {
    const q = String(req.query.q || '').trim().slice(0, 200);
    const type = String(req.query.type || '').trim();
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.min(
      MAX_LIMIT,
      Math.max(1, parseInt(req.query.limit, 10) || 20)
    );

    const { items, total } = await generationModel.listForAdmin({
      q,
      type,
      page,
      limit,
    });
    return res.json({
      items: items.map(publicGenerationListItem),
      total,
      page,
      limit,
      pages: Math.max(1, Math.ceil(total / limit)),
    });
  } catch (err) {
    console.error('admin list generations error:', err);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

exports.getById = async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: 'Invalid generation id' });
    }
    const row = await generationModel.findById(id);
    if (!row) return res.status(404).json({ message: 'Generation not found' });
    return res.json({ generation: publicGenerationDetail(row) });
  } catch (err) {
    console.error('admin generation getById error:', err);
    return res.status(500).json({ message: 'Internal server error' });
  }
};
