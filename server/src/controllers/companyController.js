// Company profiles and the questions linked to each company through its topics.
const Company = require('../models/Company');
const Question = require('../models/Question');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');

const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const listCompanies = asyncHandler(async (req, res) => {
  const { search, type } = req.query;
  const filter = {};
  if (type && type !== 'All') filter.type = type;
  if (search) filter.name = { $regex: escapeRegex(search), $options: 'i' };

  const [items, types, counts] = await Promise.all([
    Company.find(filter).sort({ name: 1 }).select('slug name type tier summary categories').lean(),
    Company.aggregate([{ $group: { _id: '$type', count: { $sum: 1 } } }, { $sort: { _id: 1 } }]),
    Question.aggregate([{ $group: { _id: '$category', count: { $sum: 1 } } }]),
  ]);

  const perCategory = new Map(counts.map((row) => [row._id, row.count]));
  const data = items.map((item) => ({
    ...item,
    questionCount: item.categories.reduce((sum, name) => sum + (perCategory.get(name) || 0), 0),
  }));

  res.status(200).json({
    success: true,
    data,
    types: types.map((row) => ({ name: row._id, count: row.count })),
    total: data.length,
  });
});

const getCompany = asyncHandler(async (req, res) => {
  const company = await Company.findOne({ slug: req.params.slug }).lean();
  if (!company) throw ApiError.notFound('Company not found');

  const rows = await Question.aggregate([
    { $match: { category: { $in: company.categories } } },
    { $group: { _id: { category: '$category', difficulty: '$difficulty' }, count: { $sum: 1 } } },
  ]);

  const topics = company.categories.map((name) => {
    const own = rows.filter((row) => row._id.category === name);
    return {
      name,
      count: own.reduce((sum, row) => sum + row.count, 0),
      hard: own.filter((row) => row._id.difficulty === 'hard').reduce((sum, row) => sum + row.count, 0),
    };
  });

  res.status(200).json({
    success: true,
    company: { ...company, topics, questionCount: topics.reduce((sum, topic) => sum + topic.count, 0) },
  });
});

module.exports = { listCompanies, getCompany };
