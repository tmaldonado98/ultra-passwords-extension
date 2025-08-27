
async function showPasswordSuggestion() {
  const extensionContainer = document.getElementById('ultra-passwords-output');
  if (!extensionContainer) return;

  let browserObj = window.browser || window.chrome;

  const ultraSecurePassword = generatePassword();
  const ultraSecurePasswordLatin = generatePasswordLatin();

  let timeToCrack = await describeHugeNumberShort(ultraSecurePassword);

  const box = document.createElement("div");
  box.id = "password-suggestion-box";
  box.className = "password-box";
  box.style.display = "flex";
  box.style.flexDirection = "column";
  box.style.width = "auto";
  box.style.gap = "10px";
  box.style.padding = "8px 8px";
  box.style.borderRadius = "6px";
  box.style.fontSize = "14px";
  box.style.fontFamily = "monospace";
  box.style.zIndex = "9999";
  box.style.boxShadow = "0 2px 6px rgba(0,0,0,0.2)";
  box.style.transition = "opacity 0.2s";

  // Apply theme styles
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  if (prefersDark) {
    box.style.background = "#222";
    box.style.color = "#eee";
    // box.style.border = "1px solid #444";
  } else {
    box.style.background = "#f9f9f9";
    box.style.color = "#222";
    box.style.border = "1px solid #ccc";
  }

  const titleContainer = document.createElement("div");
  titleContainer.style.display = "flex";
  titleContainer.style.flexDirection = "row";
  titleContainer.style.alignItems = "center";
  titleContainer.style.justifyContent = "start";
  titleContainer.style.gap = "2.5rem";

  const titleIcon = document.createElement("img");
  titleIcon.src = browserObj.runtime.getURL('public/128-ultra-secure-passwords-icon-circle.png');
  titleIcon.alt = "Ultra Secure Passwords Icon";
  titleIcon.style.width = "2.5rem";
  titleIcon.style.height = "2.5rem";
  titleIcon.style.borderRadius = "20px";
  titleIcon.style.verticalAlign = "middle";

  titleContainer.appendChild(titleIcon);

  const title = document.createElement("h2");
  title.textContent = "ULTRA Secure Passwords";
  title.style.fontSize = "1.5rem";
  title.style.color = "#eee";
  title.style.fontFamily = "'Courier New', Courier, monospace";
  titleContainer.appendChild(title);

  const description = document.createElement("p");
  description.textContent = "This extension does not store any data.";
  description.style.fontSize = "1rem";
  description.style.color = "#aaa";
  // description.style.fontFamily = "'Courier New', Courier, monospace";


  const textDiv = document.createElement("div");
  textDiv.style.display = "flex";
  textDiv.style.flexDirection = "row";
  textDiv.style.alignItems = "left";
  textDiv.style.cursor = "pointer";


  const text = document.createElement("p");
  text.textContent = ultraSecurePassword;
  text.style.userSelect = "none";
  text.style.flexGrow = "1";
  text.style.whiteSpace = "nowrap";
  text.style.overflow = "hidden";
  text.style.textOverflow = "ellipsis";
  text.style.textAlign = "center";
  text.id = "ultra-passwords-text";

  const secondBox = document.createElement("div");
  secondBox.style.display = "flex";
  secondBox.style.flexDirection = "row";
  secondBox.style.alignItems = "center";
  secondBox.style.justifyContent = "center"
  secondBox.style.gap = "1.5rem";


  const subText = document.createElement("span");
  subText.textContent = "ULTRA secure password";
  subText.style.fontSize = "12px";
  subText.style.color = "#aaa";

  const latinAlphabetOnly = document.createElement("p");
  latinAlphabetOnly.textContent = "Latin Alphabet Only";
  latinAlphabetOnly.style.fontSize = "14px";
  latinAlphabetOnly.style.color = "#aaa";

  const switchLabel = document.createElement("label");
  switchLabel.className = "switch";

  const switchInput = document.createElement("input");
  switchInput.type = "checkbox";
  switchInput.checked = false;

  const switchSpan = document.createElement("span");
  switchSpan.className = "slider round";

  switchLabel.appendChild(switchInput);
  switchLabel.appendChild(switchSpan);

  description.appendChild(latinAlphabetOnly);
  description.appendChild(switchLabel);

  switchInput.addEventListener("change", async () => {
    if (switchInput.checked) {
      document.getElementById("ultra-passwords-text").textContent = ultraSecurePasswordLatin;
      const possibleCombinations = (86 ** 50).toLocaleString();  // number of characters to the power of the length of the password
      document.getElementById("ultra-passwords-possible-combinations").textContent = `Possible combinations:\n${possibleCombinations}`;
      timeToCrack = await describeHugeNumberShort(ultraSecurePasswordLatin);
      console.log('time to crack', timeToCrack);
      document.getElementById("ultra-passwords-years-required").textContent = timeToCrack;
      
    } else {
      document.getElementById("ultra-passwords-text").textContent = ultraSecurePassword;
      const possibleCombinations = (110 ** 50).toLocaleString();  // number of characters to the power of the length of the password
      document.getElementById("ultra-passwords-possible-combinations").textContent = `Possible combinations:\n${possibleCombinations}`;
      timeToCrack = await describeHugeNumberShort(ultraSecurePassword);
      console.log('time to crack', timeToCrack);
      document.getElementById("ultra-passwords-years-required").textContent = timeToCrack;

    }
  });

  // // Copy icon
  const copyBtn = document.createElement("div");
  copyBtn.style.display = "flex";
  copyBtn.style.flexDirection = "row";
  copyBtn.style.alignItems = "center";
  copyBtn.style.gap = "12px";

  const copyImg = document.createElement("img");
  copyImg.src = browserObj.runtime.getURL('public/copy.svg');
  // copyImg.src = copyIcon;
  copyImg.alt = "Copy icon";
  copyImg.style.width = "16px";
  copyImg.style.height = "16px";
  copyImg.style.verticalAlign = "middle";

  const copyBtnSub = document.createElement("span");
  copyBtnSub.textContent = "Copy password";
  copyBtnSub.style.fontSize = "14px";
  copyBtnSub.style.marginLeft = "4px";
  copyBtnSub.style.verticalAlign = "middle";
  
  copyBtn.appendChild(copyImg);
  copyBtn.appendChild(copyBtnSub);

  secondBox.appendChild(copyBtn);


  const thirdBox = document.createElement("div");
  thirdBox.style.display = "flex";
  thirdBox.style.flexDirection = "row";
  thirdBox.style.alignItems = "center";
  thirdBox.style.justifyContent = "center"
  thirdBox.style.gap = "12px";

  const thirdBoxSubText = document.createElement("span");
  thirdBoxSubText.textContent = "Years required to crack password: ";
  thirdBoxSubText.style.fontSize = "12px";
  thirdBoxSubText.style.color = "#aaa";

  const thirdBoxYears = document.createElement("span");
  thirdBoxYears.textContent = timeToCrack;
  thirdBoxYears.style.fontSize = "12px";
  thirdBoxYears.style.color = "#aaa";
  thirdBoxYears.style.flexDirection = "column";
  thirdBoxYears.id = "ultra-passwords-years-required";

  thirdBox.appendChild(thirdBoxSubText);
  thirdBox.appendChild(thirdBoxYears);

  
  const fourthBox = document.createElement("div");
  fourthBox.style.display = "flex";
  fourthBox.style.flexDirection = "row";
  fourthBox.style.alignItems = "center";
  fourthBox.style.justifyContent = "center"
  fourthBox.style.gap = "12px";

  const possibleCombinations = switchInput.checked ? (86 ** 50).toLocaleString() : (110 ** 50).toLocaleString();  // number of characters to the power of the length of the password

  const fourthBoxText = document.createElement("p");
  fourthBoxText.textContent = `Possible combinations:\n${possibleCombinations}`;
  fourthBoxText.style.fontSize = "12px";
  fourthBoxText.style.color = "#aaa";
  fourthBoxText.style.textWrap = "wrap";
  fourthBoxText.style.whiteSpace = "pre-wrap";
  fourthBoxText.style.wordBreak = "break-all";
  fourthBoxText.id = "ultra-passwords-possible-combinations";

  fourthBox.appendChild(fourthBoxText);

  copyBtn.title = "Copy password";
  copyBtn.style.cursor = "pointer";

  copyBtn.addEventListener("click", (e) => {
    navigator.clipboard.writeText(document.getElementById("ultra-passwords-text").textContent).then(() => {
        copyBtn.textContent = "✅ Password Copied to Clipboard";
        setTimeout(() => {
          copyBtn.textContent = "";
          copyBtn.appendChild(copyImg);
          copyBtn.appendChild(copyBtnSub);
        }, 3500);
    });
  });

  // Fill password on text click
  textDiv.addEventListener("click", () => {
    navigator.clipboard.writeText(document.getElementById("ultra-passwords-text").textContent).then(() => {
      copyBtn.textContent = "✅ Password Copied to Clipboard";
      setTimeout(() => {
          copyBtn.textContent = "";
          copyBtn.appendChild(copyImg);
          copyBtn.appendChild(copyBtnSub);
        }, 3500);
    });

  });

  const horizontalLine = document.createElement("hr");
  horizontalLine.style.margin = "0";
  horizontalLine.style.border = "1.px solid #ccc";

  // Append children and position box
  box.appendChild(titleContainer);
  box.appendChild(description);
  box.appendChild(horizontalLine);

  textDiv.appendChild(text);
  box.appendChild(textDiv);
  box.appendChild(horizontalLine);
  box.appendChild(secondBox);
  box.appendChild(thirdBox);
  box.appendChild(fourthBox);

  extensionContainer.innerHTML = ''; // clear previous
  extensionContainer.appendChild(box);
 
};

// Initial load
// attachListeners();
document.addEventListener('DOMContentLoaded', async () => {
  const output = document.getElementById('ultra-passwords-output');
  if (!output) {
    console.log('No output container found', output);
    return
  };
  await showPasswordSuggestion()
});
// // // MODULES // // //


function randomInt(min, max) {
  const range = max - min;
  const byteArray = new Uint32Array(1);
  window.crypto.getRandomValues(byteArray);
  return min + (byteArray[0] % range);
}

function generatePassword(length = 50) {
  const vowels = 'aeiouAEIOUγδεζηκμξπσυψω';
  const consonants = 'bcdfghjklmnpqrstvwxyzBCDFGHJKLMNPQRSTVWXYZЖЦЧИЌЯЮГЭДЁ';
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
};

function generatePasswordLatin(length = 50) {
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
};

async function hashPassword() {
  const password = generatePassword();
  const salt = crypto.getRandomValues(new Uint8Array(16));
  
  // Import the password as a key
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(password),
    'PBKDF2',
    false,
    ['deriveBits', 'deriveKey']
  );
  
  // Use deriveBits directly
  const bits = await crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      salt: salt,
      iterations: 100000,
      hash: 'SHA-256'
    },
    key,
    256 // Number of bits to derive
  );
  
  // Convert to hex string
  const keyArray = Array.from(new Uint8Array(bits));
  return keyArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

async function estimateCrackTime(text) { 
    const ultraPassword = text;
    // console.log(hashedPassword);
    /*
    Amount of possible combinations:
    110 ** n    -->  110 is the sum of characters in the alphabet, special symbols and digits

    Assuming 50 characters in the password, the number of possible combinations is:
    (110 ** 50).toLocaleString() => 1,173,908,528,796,953,200,000,000,000,000,000,000,000,000,000,000,000,000,000,000,000,000,000,000,000,000,000,000,000,000,000,000,000,000


    A reasonable estimate of the cracking time for a password of length n is:
    n / 10 ** 11

    If someone tried to crack a 25-character password using 95 possible characters (including uppercase, lowercase, numbers, and symbols), and it was hashed with bcrypt using 10 salt rounds, here's what the cracking estimate looks like:

    Total possible combinations: ≈ 2.77 × 10⁷⁶

    Average guesses needed: ≈ 1.39 × 10⁴⁹

    Effective guessing speed (with bcrypt cost 10 @ 1000 guesses/sec): ≈ 0.98 hashes/sec

    Estimated time to crack (average case):

        Seconds: ≈ 1.42 × 10⁴⁹

        Years: ≈ 4.5 × 10⁴¹ years


        */

    // console.log(hashedPassword.length);
    const crackTimeInSeconds = ((95 ** ultraPassword.length) / (10 ** 11));
    // console.log(crackTime);
    
    // 1 year = 60 × 60 × 24 × 365.25 = 31,557,600 seconds
    
    const crackTimeInYears = crackTimeInSeconds / Number(31557600);

    // const crackTimeBcrypt = Number(4.5 * (10 ** 41))
    return crackTimeInYears //.toLocaleString();  // Returns amount of years 

};

async function describeHugeNumberShort(text) {
    const num = await estimateCrackTime(text);
    // const num = Number(4.5 * (10 ** 41));
    const TRILLION = 1e12;
    const match = num.toExponential().match(/e\+?(\d+)/);
    const exponent = match ? parseInt(match[1]) : 0;

    const trillions = Math.floor(exponent / 12);
    const base = num / Math.pow(10, exponent % 12);

    if (trillions <= 3) {
        return `${base.toFixed(0)} ${Array(trillions).fill("trillion").join(" ")} years`;
    } else {
        return `${base.toFixed(0)} ${"trillion ".repeat(2)}... (${trillions}×) years`;
    }
}