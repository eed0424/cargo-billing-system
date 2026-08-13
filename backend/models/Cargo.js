const mongoose = require('mongoose');

const cargoSchema = mongoose.Schema({
  cargoId: {
    type: String,
    unique: true,
    required: true
  },
  type: {
    type: String,
    enum: ['incoming', 'outgoing'],
    required: true
  },
  customer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Customer',
    required: true
  },
  origin: {
    type: String,
    required: true
  },
  destination: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  weight: {
    type: Number,
    required: true
  },
  dimensions: {
    length: Number,
    width: Number,
    height: Number
  },
  containerNumber: String,
  shippingLine: String,
  vesselName: String,
  voyageNumber: String,
  eta: Date,
  etd: Date,
  actualArrival: Date,
  actualDeparture: Date,
  status: {
    type: String,
    enum: ['pending', 'in-transit', 'arrived', 'delivered', 'cancelled'],
    default: 'pending'
  },
  charges: {
    freight: Number,
    handling: Number,
    customs: Number,
    insurance: Number,
    storage: Number,
    other: Number
  },
  totalAmount: {
    type: Number,
    required: true
  },
  paymentStatus: {
    type: String,
    enum: ['unpaid', 'partial', 'paid'],
    default: 'unpaid'
  },
  notes: String
}, {
  timestamps: true
});

// Generate cargo ID before saving
cargoSchema.pre('save', async function(next) {
  if (!this.cargoId) {
    const date = new Date();
    const year = date.getFullYear().toString().slice(-2);
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const count = await this.constructor.countDocuments();
    this.cargoId = `CRG-${year}${month}-${(count + 1).toString().padStart(4, '0')}`;
  }
  next();
});

module.exports = mongoose.model('Cargo', cargoSchema);