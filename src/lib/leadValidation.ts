export type LeadValidationInput = {
  name: string;
  contact: string;
  message: string;
};

const repeatedCharsPattern = /(.)\1{5,}/;
const hasLetterPattern = /[a-zа-яё]/i;
const contactPattern = /^(@[a-z0-9_]{4,32}|\+?[0-9][0-9\s()\-]{7,}|[^\s@]+@[^\s@]+\.[^\s@]+)$/i;
const spamWordsPattern = /(https?:\/\/|www\.|казино|ставки|крипта|crypto|viagra|xxx)/i;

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
    return "Заполните имя, контакт и сообщение.";
  }

  if (name.length < 2 || name.length > 60 || !hasLetterPattern.test(name) || repeatedCharsPattern.test(name)) {
    return "Укажите корректное имя.";
  }

  if (!contactPattern.test(contact)) {
    return "Укажите корректный контакт: Telegram, телефон или email.";
  }

  if (message.length < 20) {
    return "Опишите задачу подробнее: минимум 20 символов.";
  }

  if (message.length > 1000) {
    return "Сообщение слишком длинное. Сократите текст до 1000 символов.";
  }

  if (!hasLetterPattern.test(message) || !hasEnoughUniqueCharacters(message)) {
    return "Сообщение должно содержать осмысленное описание задачи.";
  }

  if (repeatedCharsPattern.test(message) || hasTooManyDigits(message) || spamWordsPattern.test(message)) {
    return "Сообщение похоже на спам. Опишите задачу обычным текстом.";
  }

  return null;
}
