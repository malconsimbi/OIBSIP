import Inventory from '../models/Inventory.js';
import { sendEmail } from '../services/emailService.js';

// Simple in-memory cache to prevent duplicate threshold emails
// For production, use Redis.
const thresholdAlertCache = new Set(); 

export const updateInventoryStock = async (customPizzaIngredients) => {
  // Flatten ingredients into an array of names to deduct
  const itemsToDeduct = [
    customPizzaIngredients.base,
    customPizzaIngredients.sauce,
    customPizzaIngredients.cheese,
    ...customPizzaIngredients.veggies,
    ...(customPizzaIngredients.meat || [])
  ];

  for (const itemName of itemsToDeduct) {
    // Atomically decrement stock
    const item = await Inventory.findOneAndUpdate(
      { name: itemName },
      { $inc: { stock: -1 } },
      { new: true }
    );

    // Check threshold
    if (item && item.stock < item.threshold) {
      if (!thresholdAlertCache.has(item.name)) {
        await sendEmail({
          to: process.env.ADMIN_EMAIL,
          subject: `URGENT: Restock Required for ${item.name}`,
          text: `The stock for ${item.name} has fallen to ${item.stock}. Please restock immediately.`
        });
        
        // Cache the alert so we don't spam the admin on the next order
        thresholdAlertCache.add(item.name);
      }
    } else if (item && item.stock >= item.threshold) {
      // Clear from cache if admin restocked it
      thresholdAlertCache.delete(item.name);
    }
  }
};