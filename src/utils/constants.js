export const ROLES = {
  ADMIN: 'admin',
  CLERK: 'clerk',
  STUDENT: 'student'
}

export const FEE_STATUS = {
  PAID: 'paid',
  UNPAID: 'unpaid',
  PARTIAL: 'partial',
  OVERDUE: 'overdue'
}

export const ROOM_STATUS = {
  AVAILABLE: 'available',
  OCCUPIED: 'occupied',
  FULL: 'full',
  MAINTENANCE: 'maintenance',
  CLEANING: 'cleaning'
}

export const NOTIFICATION_TYPES = {
  STUDENT_ADDED: 'student_added',
  STUDENT_DELETED: 'student_deleted',
  FEE_STATUS_CHANGED: 'fee_status_changed',
  PAYMENT_REMINDER: 'payment_reminder',
  ROOM_FULL: 'room_full',
  COMPLAINT_SUBMITTED: 'complaint_submitted',
  SYSTEM_ALERT: 'system_alert'
}

export const NOTIFICATION_PRIORITY = {
  URGENT: 'urgent',
  IMPORTANT: 'important',
  NORMAL: 'normal'
}

export const EXPENSE_CATEGORIES = [
  { value: 'food', label: 'Food & Dining' },
  { value: 'utilities', label: 'Utilities' },
  { value: 'maintenance', label: 'Maintenance' },
  { value: 'cleaning', label: 'Cleaning Supplies' },
  { value: 'staff_salary', label: 'Staff Salary' },
  { value: 'security', label: 'Security' },
  { value: 'internet', label: 'Internet' },
  { value: 'electricity', label: 'Electricity' },
  { value: 'water', label: 'Water' },
  { value: 'gas', label: 'Gas' },
  { value: 'repair', label: 'Repairs' },
  { value: 'furniture', label: 'Furniture' },
  { value: 'equipment', label: 'Equipment' },
  { value: 'stationery', label: 'Stationery' },
  { value: 'transport', label: 'Transportation' },
  { value: 'miscellaneous', label: 'Miscellaneous' }
]

export const PROVINCES = [
  { value: 'kabul', label: 'Kabul' },
  { value: 'herat', label: 'Herat' },
  { value: 'nangarhar', label: 'Nangarhar' },
  { value: 'balkh', label: 'Balkh' },
  { value: 'kandahar', label: 'Kandahar' },
  { value: 'khost', label: 'Khost' },
  { value: 'paktya', label: 'Paktya' },
  { value: 'logar', label: 'Logar' },
  { value: 'parwan', label: 'Parwan' },
  { value: 'kapisa', label: 'Kapisa' },
  { value: 'panjshir', label: 'Panjshir' },
  { value: 'bamyan', label: 'Bamyan' },
  { value: 'ghor', label: 'Ghor' },
  { value: 'badghis', label: 'Badghis' },
  { value: 'farah', label: 'Farah' },
  { value: 'nimroz', label: 'Nimroz' },
  { value: 'helmand', label: 'Helmand' },
  { value: 'uruzgan', label: 'Uruzgan' },
  { value: 'zabul', label: 'Zabul' },
  { value: 'paktika', label: 'Paktika' },
  { value: 'kunar', label: 'Kunar' },
  { value: 'nuristan', label: 'Nuristan' },
  { value: 'laghman', label: 'Laghman' },
  { value: 'wardak', label: 'Wardak' },
  { value: 'ghazni', label: 'Ghazni' },
  { value: 'daykundi', label: 'Daykundi' },
  { value: 'sar_e_pul', label: 'Sar-e-Pul' },
  { value: 'faryab', label: 'Faryab' },
  { value: 'jawzjan', label: 'Jawzjan' },
  { value: 'samangan', label: 'Samangan' },
  { value: 'kunduz', label: 'Kunduz' },
  { value: 'takhar', label: 'Takhar' },
  { value: 'badakhshan', label: 'Badakhshan' }
]

export const ROOM_TYPES = [
  { value: 'single', label: 'Single Room' },
  { value: 'double', label: 'Double Room' },
  { value: 'triple', label: 'Triple Room' },
  { value: 'quad', label: 'Quad Room' },
  { value: 'dormitory', label: 'Dormitory (6+ beds)' },
  { value: 'ac', label: 'AC Room' },
  { value: 'non_ac', label: 'Non-AC Room' },
  { value: 'attached_bath', label: 'Room with Attached Bath' },
  { value: 'common_bath', label: 'Room with Common Bath' }
]

export const PAYMENT_METHODS = [
  { value: 'cash', label: 'Cash' },
  { value: 'bank_transfer', label: 'Bank Transfer' },
  { value: 'online_payment', label: 'Online Payment' },
  { value: 'mobile_money', label: 'Mobile Money' },
  { value: 'cheque', label: 'Cheque' }
]

export const MEAL_TYPES = [
  { value: 'breakfast', label: 'Breakfast' },
  { value: 'lunch', label: 'Lunch' },
  { value: 'dinner', label: 'Dinner' },
  { value: 'snacks', label: 'Snacks' }
]

export const DAYS_OF_WEEK = [
  { value: 'saturday', label: 'Saturday' },
  { value: 'sunday', label: 'Sunday' },
  { value: 'monday', label: 'Monday' },
  { value: 'tuesday', label: 'Tuesday' },
  { value: 'wednesday', label: 'Wednesday' },
  { value: 'thursday', label: 'Thursday' },
  { value: 'friday', label: 'Friday' }
]