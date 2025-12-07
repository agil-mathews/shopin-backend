import  User  from "../models/user_model.js";

// Update Profile Info
export const updateProfileService = async (userId, updateData) => {
  const user = await User.findByIdAndUpdate(
    userId,
    updateData,
    { new: true }
  ).select("-password");

  if (!user) throw new Error("User not found");

  return user;
};


// Get Logged-in User Profile
export const getProfileService = async (userId) => {
  const user = await User.findById(userId).select("-password");
  if (!user) throw new Error("User not found");
  return user;
};


// Add New Address
export const addAddressService = async (userId, addressData) => {
  const user = await User.findById(userId);

  if (!user) throw new Error("User not found");

  user.addresses.push(addressData);

  await user.save();
  return user.addresses;
};


// Update Existing Address
export const updateAddressService = async (userId, addressId, updateData) => {
  const user = await User.findById(userId);
  if (!user) throw new Error("User not found");

  const address = user.addresses.id(addressId);

  if (!address) throw new Error("Address not found");

  Object.assign(address, updateData);

  await user.save();
  return address;
};


// Delete Address
export const deleteAddressService = async (userId, addressId) => {
  const user = await User.findById(userId);
  if (!user) throw new Error("User not found");

  const address = user.addresses.id(addressId);
  if (!address) throw new Error("Address not found");

  address.deleteOne();
  await user.save();

  return true;
};


// Get All Addresses
export const getAllAddressesService = async (userId) => {
  const user = await User.findById(userId).select("addresses");
  if (!user) throw new Error("User not found");
  return user.addresses;
};
