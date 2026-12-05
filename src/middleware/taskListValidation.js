const statuses = new Set(['pending', 'in-progress', 'completed']);
const priorities = new Set(['low', 'medium', 'high']);
const sortFields = new Set(['createdAt', 'updatedAt', 'title', 'status', 'priority', 'assignee']);
const allowedQueryFields = new Set([
  'status', 'priority', 'assignee', 'keyword', 'sort', 'page', 'limit', 'sortBy', 'sortOrder'
]);

function validateTaskListQuery(req, res, next) {
  const query = req.query;
  const unknownFields = Object.keys(query).filter((field) => !allowedQueryFields.has(field));

  if (unknownFields.length > 0) {
    return res.status(400).json({
      message: 'Desteklenmeyen sorgu parametreleri: ' + unknownFields.join(', ')
    });
  }

  for (const [field, value] of Object.entries(query)) {
    if (typeof value !== 'string') {
      return res.status(400).json({ message: field + ' tek bir değer olmalıdır.' });
    }
  }

  if (query.status && !statuses.has(query.status)) {
    return res.status(400).json({
      message: 'status şu değerlerden biri olmalıdır: pending, in-progress, completed.'
    });
  }

  if (query.priority && !priorities.has(query.priority)) {
    return res.status(400).json({
      message: 'priority şu değerlerden biri olmalıdır: low, medium, high.'
    });
  }

  for (const field of ['assignee', 'keyword']) {
    if (query[field] !== undefined && query[field].trim() === '') {
      return res.status(400).json({ message: field + ' boş olamaz.' });
    }
  }

  if (query.page !== undefined && (!/^\d+$/.test(query.page) || !Number.isSafeInteger(Number(query.page)) || Number(query.page) < 1)) {
    return res.status(400).json({ message: 'page pozitif bir tam sayı olmalıdır.' });
  }

  if (query.limit !== undefined &&
      (!/^\d+$/.test(query.limit) || !Number.isSafeInteger(Number(query.limit)) || Number(query.limit) < 1 || Number(query.limit) > 100)) {
    return res.status(400).json({ message: 'limit 1 ile 100 arasında bir tam sayı olmalıdır.' });
  }

  if (query.sort !== undefined && !sortFields.has(query.sort)) {
    return res.status(400).json({ message: 'sortBy createdAt, updatedAt, title, status, priority veya assignee olmalıdır.' });
  }

  if (query.sort !== undefined && query.sortBy !== undefined && query.sort !== query.sortBy) {
    return res.status(400).json({ message: 'sort ve sortBy aynı değeri göstermelidir.' });
  }

  if (query.sortBy !== undefined && !sortFields.has(query.sortBy)) {
    return res.status(400).json({
      message: 'sortBy createdAt, updatedAt, title, status, priority veya assignee olmalıdır.'
    });
  }

  if (query.sortOrder !== undefined && !['asc', 'desc'].includes(query.sortOrder)) {
    return res.status(400).json({ message: 'sortOrder asc veya desc olmalıdır.' });
  }

  next();
}

module.exports = { validateTaskListQuery };
