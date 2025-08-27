// import { generatePassword } from './generator.js';
// import bcrypt from "bcryptjs";

// export async function hashPassword() {
//     const password = generatePassword();
//     const hashedAndSaltedPassword = await bcrypt.hash(password, 10);
//     // const isValid = await bcrypt.compare(password, hashedAndSaltedPassword);
//     // console.log("hashedAndSaltedPassword", hashedAndSaltedPassword);
//     // console.log("isValid", isValid);
//     return hashedAndSaltedPassword;
// }



// // // 
// export async function hashPassword() {
//   const password = generatePassword();
//   const salt = crypto.getRandomValues(new Uint8Array(16));
//   const key = await crypto.subtle.importKey(
//     'raw',
//     new TextEncoder().encode(password),
//     'PBKDF2',
//     false,
//     ['deriveBits', 'deriveKey']
//   );
  
//   const derivedKey = await crypto.subtle.deriveKey(
//     {
//       name: 'PBKDF2',
//       salt: salt,
//       iterations: 100000,
//       hash: 'SHA-256'
//     },
//     key,
//     { name: 'AES-GCM', length: 256 },
//     false,
//     ['encrypt']
//   );
  
//   const hashBuffer = await crypto.subtle.digest('SHA-256', derivedKey);
//   const hashArray = Array.from(new Uint8Array(hashBuffer));
//   return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
// };

// export async function estimateCrackTime() { 
//     // const hashedPassword = await hashPassword();
//     // console.log(hashedPassword);
//     /*
//     Amount of possible combinations:
//     95 ** n    --  95 is the sum of characters in the alphabet, special symbols and digits

//     Assuming 25 characters in the password, the number of possible combinations is:
//     (95 ** 25).toLocaleString() => 27,738,957,312,183,410,000,000,000,000,000,000,000,000,000,000,000


//     A reasonable estimate of the cracking time for a password of length n is:
//     n / 10 ** 11

//     If someone tried to crack a 25-character password using 95 possible characters (including uppercase, lowercase, numbers, and symbols), and it was hashed with bcrypt using 10 salt rounds, here's what the cracking estimate looks like:

//     Total possible combinations: ≈ 2.77 × 10⁷⁶

//     Average guesses needed: ≈ 1.39 × 10⁴⁹

//     Effective guessing speed (with bcrypt cost 10 @ 1000 guesses/sec): ≈ 0.98 hashes/sec

//     Estimated time to crack (average case):

//         Seconds: ≈ 1.42 × 10⁴⁹

//         Years: ≈ 4.5 × 10⁴¹ years


//         */

//     // console.log(hashedPassword.length);
//     // const crackTimeInSeconds = ((95 ** hashedPassword.length) / (10 ** 11));
//     // console.log(crackTime);
    
//     // 1 year = 60 × 60 × 24 × 365.25 = 31,557,600 seconds
    
//     // const crackTimeInYears = crackTimeInSeconds / Number(31557600);

//     const crackTimeBcrypt = Number(4.5 * (10 ** 41))
//     return crackTimeBcrypt //.toLocaleString();  // Returns amount of years 

// };

// export async function describeHugeNumberShort() {
//     // const num = await estimateCrackTime();
//     const num = Number(4.5 * (10 ** 41));
//     const TRILLION = 1e12;
//     const match = num.toExponential().match(/e\+?(\d+)/);
//     const exponent = match ? parseInt(match[1]) : 0;

//     const trillions = Math.floor(exponent / 12);
//     const base = num / Math.pow(10, exponent % 12);

//     if (trillions <= 3) {
//         return `${base.toFixed(0)} ${Array(trillions).fill("trillion").join(" ")} years`;
//     } else {
//         return `${base.toFixed(0)} ${"trillion ".repeat(2)}... (${trillions}×) years`;
//     }
// }