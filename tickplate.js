'use strict';

const SEPARATOR = '=';

const jsonParse = (value) => {
  let result;
  try {
    result = JSON.parse(value);
  } catch {
    result = undefined;
  }
  return result;
};

const parsePlaceholder = (placeholder) => {
  const index = placeholder.indexOf(SEPARATOR);
  if (index === -1) return { key: placeholder.trim() };
  const key = placeholder.slice(0, index).trim();
  const value = jsonParse(placeholder.slice(index + 1).trim());
  return { key, value };
};

const parsePlaceholders = (placeholders) => {
  const keys = [];
  const defaults = Object.create(null);
  for (const placeholder of placeholders) {
    const { key, value } = parsePlaceholder(placeholder);
    keys.push(key);
    defaults[key] ??= value;
  }
  return { keys, defaults };
};

const tickplate = (strings, ...placeholders) => {
  const { keys, defaults } = parsePlaceholders(placeholders);
  return (values, opts = {}) => {
    const data = { ...defaults, ...values };
    const result = [strings[0]];
    for (let i = 0; i < keys.length; i++) {
      const value = data[keys[i]];
      const text = Array.isArray(value) ? value.join(opts.delimiter) : value;
      result.push(text, strings[i + 1]);
    }
    return result.join('');
  };
};

module.exports = tickplate;
