const allowedFields = new Set(['title', 'description', 'assignee', 'status', 'priority']);
const statuses = new Set(['pending', 'in-progress', 'completed']);
const priorities = new Set(['low', 'medium', 'high']);

function validateTaskBody({ partial = false } = {}) {
  return (req, res, next) => {
    const body = req.body;

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return res.status(400).json({ message: 'İstek gövdesi JSON nesnesi olmalıdır.' });
    }

    const unknownFields = Object.keys(body).filter((field) => !allowedFields.has(field));
    if (unknownFields.length > 0) {
      return res.status(400).json({
        message: 'Desteklenmeyen alanlar: ' + unknownFields.join(', ')
      });
    }

    const fields = Object.keys(body);
    if (!partial) {
      for (const field of ['title', 'description', 'assignee', 'priority']) {
        if (!Object.prototype.hasOwnProperty.call(body, field)) {
          return res.status(400).json({ message: field + ' alanı zorunludur.' });
        }
      }
    }
    if (partial && fields.length === 0) {
      return res.status(400).json({ message: 'Güncellemek için en az bir alan gönderilmelidir.' });
    }

    if (Object.prototype.hasOwnProperty.call(body, 'title')) {
      if (typeof body.title !== 'string' || body.title.trim() === '') {
        return res.status(400).json({ message: 'title boş olmayan bir metin olmalıdır.' });
      }
      if (body.title.trim().length > 120) {
        return res.status(400).json({ message: 'title en fazla 120 karakter olabilir.' });
      }
    }

    if (Object.prototype.hasOwnProperty.call(body, 'description')) {
      if (typeof body.description !== 'string' || body.description.trim() === '') {
        return res.status(400).json({ message: 'description metin olmalıdır.' });
      }
      if (body.description.length > 1000) {
        return res.status(400).json({ message: 'description en fazla 1000 karakter olabilir.' });
      }
    }

    if (Object.prototype.hasOwnProperty.call(body, 'assignee')) {
      if (typeof body.assignee !== 'string' || body.assignee.trim() === '') {
        return res.status(400).json({ message: 'assignee metin olmalıdır.' });
      }
      if (body.assignee.trim().length > 100) {
        return res.status(400).json({ message: 'assignee en fazla 100 karakter olabilir.' });
      }
    }

    if (Object.prototype.hasOwnProperty.call(body, 'status') && !statuses.has(body.status)) {
      return res.status(400).json({
        message: 'status şu değerlerden biri olmalıdır: pending, in-progress, completed.'
      });
    }

    if (Object.prototype.hasOwnProperty.call(body, 'priority') && !priorities.has(body.priority)) {
      return res.status(400).json({
        message: 'priority şu değerlerden biri olmalıdır: low, medium, high.'
      });
    }

    next();
  };
}

module.exports = { validateTaskBody };
