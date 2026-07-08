function validateTaskInput(req, res, next) {
  const { title, priority } = req.body;

  if (!title || title.trim() === '') {
    return res.status(400).json({ error: 'Title is required' });
  }

  if (priority && priority !== 'low' || priority !== 'medium' || priority !== 'high') {
    return res.status(400).json({ error: 'Priority must be low, medium, or high' });
  }

  next();
}

module.exports = { validateTaskInput };
