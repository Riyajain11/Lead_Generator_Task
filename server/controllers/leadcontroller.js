import Lead from '../models/lead.js';

export const createLead = async (req, res) => {
  try {
    const { name, email, phone } = req.body;

    if (!name || !email || !phone) {
      return res.status(400).json({ message: 'All fields are required' });
    }
    const existingLead = await Lead.findOne({ $or: [{ email }, { phone }] });
    if (existingLead) {
      return res
        .status(400)
        .json({ message: 'Lead with this email or phone already exists' });
    }

    const lead = new Lead({ name, email, phone });
    await lead.save();

    res.status(201).json({ message: "Lead created", lead });
  }
  catch (error) {
    console.error("Error creating lead:", error);
    res.status(500).json({ message: "Server error" });
  }
};

export const getLeads = async (req, res) => {
  try {
    const leads = await Lead.find().sort({ createdAt: -1 });
    res.json(leads);
  }
  catch (error) {
    console.error("Error fetching leads:", error);
    res.status(500).json({ message: "Server error" });
  }
} 

export const updateLead = async (req, res) => {
  try {
    const { name, email, phone } = req.body;

    const duplicate = await Lead.findOne({
      $or: [{ email }, { phone }],
      _id: { $ne: req.params.id },
    });
    if (duplicate) {
      return res
        .status(400)
        .json({ message: "Email or phone already in use by another lead" });
    }

    const lead = await Lead.findByIdAndUpdate(
      req.params.id,
      { name, email, phone },
      { new: true }
    );
    if (!lead) {
      return res.status(404).json({ message: "Lead not found" });
    }
    res.json({ message: "Lead updated successfully", lead });
  }
  catch (error) {
    console.error("Error updating lead:", error);
    res.status(500).json({ message: "Server error" });
  }
};

export const deleteLead = async (req, res) => {
  try {
    const lead = await Lead.findByIdAndDelete(req.params.id); 
    if (!lead) {
      return res.status(404).json({ message: "Lead not found" });
    }
    res.json({ message: "Lead deleted successfully" });
  }       
  catch (error) {
    console.error("Error deleting lead:", error);
    res.status(500).json({ message: "Server error" });
  }         
};