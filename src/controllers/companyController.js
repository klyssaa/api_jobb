const {
  createCompany,
  getAllCompanies,
  getCompanyById,
  updateCompany,
  deleteCompany,
} = require("../models/Company");

const create = async (req, res) => {
  const { name, description, location } = req.body;
  const userId = req.user.id;
  const company = await createCompany(name, description, location, userId);
  res.status(201).json(company);
};

const list = async (req, res) => {
  const companies = await getAllCompanies();
  res.json(companies);
};

const detail = async (req, res) => {
  const { id } = req.params;
  const company = await getCompanyById(id);
  if (!company) return res.status(404).json({ message: "Company not found" });
  res.json(company);
};

const update = async (req, res) => {
  const { id } = req.params;
  const { name, description, location } = req.body;
  const company = await updateCompany(id, name, description, location);
  if (!company) return res.status(404).json({ message: "Company not found" });
  res.json(company);
};

const remove = async (req, res) => {
  const { id } = req.params;
  await deleteCompany(id);
  res.json({ message: "Company deleted" });
};

module.exports = { create, list, detail, update, remove };
