const Role = require('../models/Role');

const getAllRoles = async (req, res) => {
  try {
    const { activeOnly } = req.query;
    const filter = activeOnly === 'true' ? { isActive: true } : {};
    const roles = await Role.find(filter).sort({ name: 1 });
    res.status(200).json({ success: true, data: roles });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getRoleById = async (req, res) => {
  try {
    const role = await Role.findById(req.params.id);
    if (!role) {
      return res.status(404).json({ success: false, message: 'Role not found' });
    }
    res.status(200).json({ success: true, data: role });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const createRole = async (req, res) => {
  try {
    const { name, description, isActive } = req.body;
    if (!name) {
      return res.status(400).json({ success: false, message: 'Role name is required' });
    }
    const existing = await Role.findOne({ name: name.trim() });
    if (existing) {
      return res.status(409).json({ success: false, message: 'Role already exists' });
    }
    const role = await Role.create({ name: name.trim(), description,   isActive: isActive ?? true });
    res.status(201).json({ success: true, data: role, message: 'Role created successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const updateRole = async (req, res) => {
  try {
    const { name, description, isActive } = req.body;
    const role = await Role.findById(req.params.id);
    if (!role) {
      return res.status(404).json({ success: false, message: 'Role not found' });
    }
    if (name && name.trim() !== role.name) {
      const existing = await Role.findOne({ name: name.trim() });
      if (existing) {
        return res.status(409).json({ success: false, message: 'Role name already taken' });
      }
    }
    const updated = await Role.findByIdAndUpdate(
      req.params.id,
      { name: name?.trim() || role.name, description, isActive },
      { new: true, runValidators: true }
    );
    res.status(200).json({ success: true, data: updated, message: 'Role updated successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const deleteRole = async (req, res) => {
  try {
    const role = await Role.findById(req.params.id);
    if (!role) {
      return res.status(404).json({ success: false, message: 'Role not found' });
    }
    await Role.findByIdAndDelete(req.params.id);
    res.status(200).json({ success: true, message: 'Role deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getAllRoles, getRoleById, createRole, updateRole, deleteRole };