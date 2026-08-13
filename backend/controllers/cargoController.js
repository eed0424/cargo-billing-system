const Cargo = require('../models/Cargo');
const Customer = require('../models/Customer');

// @desc    Create cargo
// @route   POST /api/cargo
// @access  Private
const createCargo = async (req, res) => {
  try {
    const cargo = await Cargo.create(req.body);
    
    // Update customer balance if payment pending
    if (cargo.paymentStatus === 'unpaid') {
      await Customer.findByIdAndUpdate(
        cargo.customer,
        { $inc: { outstandingBalance: cargo.totalAmount } }
      );
    }
    
    res.status(201).json(cargo);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Get all cargo
// @route   GET /api/cargo
// @access  Private
const getAllCargo = async (req, res) => {
  try {
    const { type, status, paymentStatus, search } = req.query;
    let query = {};
    
    if (type) query.type = type;
    if (status) query.status = status;
    if (paymentStatus) query.paymentStatus = paymentStatus;
    if (search) {
      query.$or = [
        { cargoId: { $regex: search, $options: 'i' } },
        { origin: { $regex: search, $options: 'i' } },
        { destination: { $regex: search, $options: 'i' } },
        { containerNumber: { $regex: search, $options: 'i' } }
      ];
    }
    
    const cargo = await Cargo.find(query)
      .populate('customer', 'name email')
      .sort({ createdAt: -1 });
    
    res.json(cargo);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Get single cargo
// @route   GET /api/cargo/:id
// @access  Private
const getCargoById = async (req, res) => {
  try {
    const cargo = await Cargo.findById(req.params.id)
      .populate('customer', 'name email phone');
    
    if (!cargo) {
      res.status(404);
      throw new Error('Cargo not found');
    }
    
    res.json(cargo);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

// @desc    Update cargo
// @route   PUT /api/cargo/:id
// @access  Private
const updateCargo = async (req, res) => {
  try {
    const cargo = await Cargo.findById(req.params.id);
    
    if (!cargo) {
      res.status(404);
      throw new Error('Cargo not found');
    }
    
    // Handle customer balance update
    if (cargo.paymentStatus !== req.body.paymentStatus) {
      const balanceUpdate = cargo.paymentStatus === 'paid' 
        ? cargo.totalAmount 
        : cargo.paymentStatus === 'partial' 
          ? cargo.totalAmount * 0.5 
          : 0;
      
      await Customer.findByIdAndUpdate(
        cargo.customer,
        { $inc: { outstandingBalance: balanceUpdate } }
      );
    }
    
    const updatedCargo = await Cargo.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    
    res.json(updatedCargo);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Delete cargo
// @route   DELETE /api/cargo/:id
// @access  Private
const deleteCargo = async (req, res) => {
  try {
    const cargo = await Cargo.findById(req.params.id);
    
    if (!cargo) {
      res.status(404);
      throw new Error('Cargo not found');
    }
    
    if (cargo.paymentStatus === 'unpaid') {
      await Customer.findByIdAndUpdate(
        cargo.customer,
        { $inc: { outstandingBalance: -cargo.totalAmount } }
      );
    }
    
    await cargo.deleteOne();
    res.json({ message: 'Cargo removed' });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = {
  createCargo,
  getAllCargo,
  getCargoById,
  updateCargo,
  deleteCargo
};