export type LeadValidationInput = {
  name: string;
  contact: string;
  message: string;
};

const repeatedCharsPattern = /(.)\1{5,}/;
const hasLetterPattern = /[a-zа-яё]/i;
const contactPattern = /^(@[a-z0-9_]{4,32}|\+?[0-9][0-9\s()\-]{7,}|[^\s@]+@[^\s@]+\.[^\s@]+)$/i;
const spamWordsPattern = /(https?:\/\/|www\.|casino|betting|crypto|viagra|xxx)/i;

function normalize(value: string) {
  return value.trim().replace(/\s+/g, " ");
}

function hasEnoughUniqueCharacters(value: string) {
  return new Set(value.toLowerCase().replace(/\s/g, "").split("")).size >= 4;
}

function hasTooManyDigits(value: string) {
  const chars = value.replace(/\s/g, "");
  const digits = chars.replace(/\D/g, "").length;
  return chars.length > 0 && digits / chars.length > 0.7;
}

export function validateLead(input: LeadValidationInput) {
  const name = normalize(input.name);
  const contact = normalize(input.contact);
  const message = normalize(input.message);

  if (!name || !contact || !message) {
    return "Please fill in your name, contact, and message.";
  }

  if (name.length < 2 || name.length > 60 || !hasLetterPattern.test(name) || repeatedCharsPattern.test(name)) {
    return "Please enter a valid name.";
  }

  if (!contactPattern.test(contact)) {
    return "Please enter a valid contact: Telegram, phone, or email.";
  }

  if (message.length < 20) {
    return "Please describe your task in more detail: minimum 20 characters.";
  }

  if (message.length > 1000) {
    return "Message is too long. Please shorten it to 1000 characters.";
  }

  if (!hasLetterPattern.test(message) || !hasEnoughUniqueCharacters(message)) {
    return "The message must contain a meaningful task description.";
  }

  if (repeatedCharsPattern.test(message) || hasTooManyDigits(message) || spamWordsPattern.test(message)) {
    return "The message looks like spam. Please describe your task in plain text.";
  }

  return null;
}
