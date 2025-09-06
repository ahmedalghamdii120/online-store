// تطبيق معادلات الخصم المرسلة
export function calculateDiscount(original, percentage) {
  // المعادلة: السعر بعد الخصم = السعر الأصلي / (1 - نسبة الخصم)
  return original / (1 - (percentage / 100));
}

// مثال: 
// calculateDiscount(120, 20) => 150 (120 / (1 - 0.2))

// نظام الخصومات المتدرجة
export function tieredDiscount(quantity, basePrice) {
  if (quantity >= 10) return basePrice * 0.7; // 30% خصم
  if (quantity >= 5) return basePrice * 0.85; // 15% خصم
  return basePrice;
}