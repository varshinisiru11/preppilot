// Turns a company slug into a question filter on that company's topics.
const Company = require('../models/Company');
const ApiError = require('./ApiError');

/** Returns the list of category names for a company slug, or null when no company is given. */
const companyCategories = async (slug) => {
  if (!slug) return null;
  const company = await Company.findOne({ slug }).select('categories').lean();
  if (!company) throw ApiError.notFound('Company not found');
  return company.categories;
};

module.exports = { companyCategories };
