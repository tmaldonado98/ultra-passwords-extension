
function randomInt(min, max) {
  const range = max - min;
  const byteArray = new Uint32Array(1);
  window.crypto.getRandomValues(byteArray);
  return min + (byteArray[0] % range);
}

export function generatePassword(length = 25) {
  const vowels = 'aeiouAEIOU';
  const consonants = 'bcdfghjklmnpqrstvwxyzBCDFGHJKLMNPQRSTVWXYZ';
  const digits = '0123456789';
  const symbolChars = '!@#$%^&*()_+[]{}|;:,.<>?';
  let password = '';

  let useVowel = true;
  let charSet = vowels + consonants;

  for (let i = 0; i < length; i++) {
    let char = '';

    if (useVowel) {
      char = vowels.charAt(randomInt(0, vowels.length));
    } else {
      char = consonants.charAt(randomInt(0, consonants.length));
    }

    if (randomInt(0, 5) === 0 && (i > 1 && i < length - 2)) {
      char = digits.charAt(randomInt(0, digits.length));
    }

    if (Math.random() < 0.5) {
      char = symbolChars.charAt(randomInt(0, symbolChars.length));
    }

    password += char;
    useVowel = !useVowel;
  }

  return password;
}
