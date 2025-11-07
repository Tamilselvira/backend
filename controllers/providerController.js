const Provider = require("../models/Provider");

// Get all providers by service type & location
exports.getProviders = async (req, res) => {
  try {
    const { serviceType, location } = req.query;
    const query = {};
    if (serviceType) query.serviceType = serviceType;
    if (location) query.location = location;

    const providers = await Provider.find(query);
    res.json(providers);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};
