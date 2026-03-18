
// Functions to convert between decimal, binary, and hexadecimal


/*
JavaScript's toString(2) converts to base 2 (binary)
We use toUpperCase() for consistency
decimal - The decimal number to convert
string type - Binary representation
 */
export const decimalToBinary = (decimal) => {
  // toString(2) converts to binary (base 2)
  return decimal.toString(2).toUpperCase();
};

/*
 Convert a decimal number to hexadecimal string

 JavaScript's toString(16) converts to base 16 (hexadecimal)
 toUpperCase() makes letters A-F uppercase

 */
export const decimalToHex = (decimal) => {
  // toString(16) converts to hexadecimal (base 16)
  return decimal.toString(16).toUpperCase();
};

/**
 Convert a binary string to decimal number

 parseInt(string, 2) parses a base-2 string

 */
export const binaryToDecimal = (binary) => {
  // parseInt with radix 2 converts from binary
  return parseInt(binary, 2);
};

/*
 Convert a binary string to hexadecimal string

 How it works:
 First convert binary to decimal
 Then convert decimal to hex

 */
export const binaryToHex = (binary) => {
  // Chain conversions: binary to decimal to hex
  const decimal = binaryToDecimal(binary);
  return decimalToHex(decimal);
};

/*
 Convert a hexadecimal string to decimal number

parseInt(string, 16) parses a base-16 string
{string} hex - The hexadecimal string to convert

 */
export const hexToDecimal = (hex) => {
  // parseInt with radix 16 converts from hexadecimal
  return parseInt(hex, 16);
};

/**
 Convert a hexadecimal string to binary string

First convert hex to decimal
Then convert decimal to binary
{string} hex - The hexadecimal string to convert
 */
export const hexToBinary = (hex) => {
  // Chain conversions: hex to decimal to binary
  const decimal = hexToDecimal(hex);
  return decimalToBinary(decimal);
};

/*
Format a number in a specific base for display

Binary: groups of 4 bits (1010 1100)
Hex: groups of 2 characters (FF A0)
Decimal: thousands separator (1,000,000)

{string|number} value - The value to format
{string} type - 'BIN', 'HEX', or 'DEC'
{string} - Formatted string
 */
export const formatNumber = (value, type) => {
  const str = String(value).toUpperCase();
  
  switch (type) {
    case 'BIN':
      // Group binary digits in sets of 4 from the right
      // Example: "11111111" becomes "1111 1111"
      return str.replace(/(.{4})/g, '$1 ').trim();
      
    case 'HEX':
      // Group hex digits in sets of 2 from the right
      // Example: "FFAA00" becomes "FF AA 00"
      if (str.length > 2) {
        return str.replace(/(.{2})/g, '$1 ').trim();
      }
      return str;
      
    case 'DEC':
      // Add thousand separators
      // Example: "1000000" becomes "1,000,000"
      return Number(value).toLocaleString();
      
    default:
      return str;
  }
};

/*
Validate if a string is a valid number in the specified base

@param {string} value - The string to validate
 @param {string} type - 'BIN', 'HEX', or 'DEC'
 @returns {boolean} - True if valid
 */
export const isValidNumber = (value, type) => {
  // Remove spaces that might be in formatted input
  const cleaned = value.replace(/\s/g, '').toUpperCase();
  
  if (cleaned === '') return false;
  
  switch (type) {
    case 'BIN':
      // Binary only contains 0 and 1
      return /^[01]+$/.test(cleaned);
      
    case 'HEX':
      // Hex contains 0-9 and A-F
      return /^[0-9A-F]+$/.test(cleaned);
      
    case 'DEC':
      // Decimal only contains digits
      return /^\d+$/.test(cleaned);
      
    default:
      return false;
  }
};

/*
 * Convert a number from one base to another

{string|number} value - The value to convert
{string} fromType - Source type: 'BIN', 'HEX', or 'DEC'
{string} toType - Target type: 'BIN', 'HEX', or 'DEC'
{string} - Converted value
 */
export const convert = (value, fromType, toType) => {
  // Clean the input (remove spaces, uppercase)
  const cleaned = String(value).replace(/\s/g, '').toUpperCase();
  
  // First, convert to decimal as intermediate step
  let decimal;
  
  switch (fromType) {
    case 'BIN':
      decimal = binaryToDecimal(cleaned);
      break;
    case 'HEX':
      decimal = hexToDecimal(cleaned);
      break;
    case 'DEC':
      decimal = parseInt(cleaned, 10);
      break;
    default:
      throw new Error(`Unknown source type: ${fromType}`);
  }
  
  // Then convert from decimal to target
  switch (toType) {
    case 'BIN':
      return decimalToBinary(decimal);
    case 'HEX':
      return decimalToHex(decimal);
    case 'DEC':
      return String(decimal);
    default:
      throw new Error(`Unknown target type: ${toType}`);
  }
};

/*
 Get a hint for the conversion.Returns a partial answer to help struggling players
{string} answer - The full answer
{string} type - The answer type
{string} - Hint string with some characters revealed
 */
export const getHint = (answer, type) => {
  const len = answer.length;
  
  // Show first character and replace rest with underscores
  if (len <= 2) {
    return answer[0] + '_';
  }
  
  // For longer answers, show first and last character
  return answer[0] + '_'.repeat(len - 2) + answer[len - 1];
};

// Export all functions as a bundle for convenience
export default {
  decimalToBinary,
  decimalToHex,
  binaryToDecimal,
  binaryToHex,
  hexToDecimal,
  hexToBinary,
  formatNumber,
  isValidNumber,
  convert,
  getHint
};
