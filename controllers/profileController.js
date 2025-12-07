import {
  updateProfileService,
  getProfileService,
  addAddressService,
  updateAddressService,
  deleteAddressService,
  getAllAddressesService
} from "../services/profileService.js";


// Get Profile
export const getProfile = async (req, res) => {
  try {
    const user = await getProfileService(req.user.id);
    return res.json(user);

  } catch (error) {
    return res.status(404).json({ error: error.message });
  }
};


// Update Profile
export const updateProfile = async (req, res) => {
  try {
    const updatedUser = await updateProfileService(req.user.id, req.body);
    return res.json(updatedUser);

  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
};


// Add Address
export const addAddress = async (req, res) => {
  try {
    const addresses = await addAddressService(req.user.id, req.body);
    return res.status(201).json(addresses);

  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
};


// Update Address
export const updateAddress = async (req, res) => {
  try {
    const address = await updateAddressService(
      req.user.id,
      req.params.addressId,
      req.body
    );

    return res.json(address);

  } catch (error) {
    return res.status(404).json({ error: error.message });
  }
};


// Delete Address
export const deleteAddress = async (req, res) => {
  try {
    await deleteAddressService(req.user.id, req.params.addressId);
    return res.json({ message: "Address deleted" });

  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
};


// Get All Addresses
export const getAllAddresses = async (req, res) => {
  try {
    const addresses = await getAllAddressesService(req.user.id);
    return res.json(addresses);

  } catch (error) {
    return res.status(404).json({ error: error.message });
  }
};
