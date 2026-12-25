export const contactLimits = {
  name: { min: 2, max: 80 },
  email: { max: 254 },
  message: { min: 20, max: 2000 },
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** The problem with one field as a key ('required', 'tooShort', 'tooLong', 'format'), or null. */
export function validateField(field, value) {
  const text = value.trim();
  const { min, max } = contactLimits[field];

  if (!text) return 'required';
  if (min && text.length < min) return 'tooShort';
  if (text.length > max) return field === 'email' ? 'format' : 'tooLong';
  if (field === 'email' && !EMAIL.test(text)) return 'format';
  return null;
}

/** Problems by field, in the order of the form. An empty object means it can be submitted. */
export function validateContact(values) {
  const errors = {};
  for (const field of Object.keys(contactLimits)) {
    const error = validateField(field, values[field]);
    if (error) errors[field] = error;
  }
  return errors;
}
