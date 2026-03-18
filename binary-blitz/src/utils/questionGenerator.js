import { GAME_CONFIG } from '../constants/gameConfig';
import { convert, formatNumber } from './conversions';


 //Generate a random integer between min and max (inclusive)

const getRandomInt = (min, max) => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};


 //Pick a random item from an array
 
const pickRandom = (array) => {
  return array[Math.floor(Math.random() * array.length)];
};

/*
 Generate a new question based on difficulty settings
{string} difficultyKey - 'EASY', 'MEDIUM', 'HARD', or 'EXTREME'
{Object|null} lastQuestion - Previous question to avoid repeats
{Object} - Question object with all details
 */
export const generateQuestion = (difficultyKey = 'MEDIUM', lastQuestion = null) => {
  // Get difficulty settings
  const difficulty = GAME_CONFIG.DIFFICULTY[difficultyKey];
  const { minValue, maxValue } = difficulty;
  
  // Pick a random conversion type
  let conversionType;
  do {
    conversionType = pickRandom(GAME_CONFIG.CONVERSION_TYPES);
  } while (
    // Avoid same conversion type twice in a row
    lastQuestion && 
    conversionType.from === lastQuestion.fromType && 
    conversionType.to === lastQuestion.toType
  );
  
  // Generate a random decimal number within difficulty range
  let decimalValue;
  do {
    decimalValue = getRandomInt(minValue, maxValue);
  } while (
    // Avoid same number twice in a row
    lastQuestion && decimalValue === lastQuestion.decimalValue
  );
  
  // Convert to the "from" format
  const displayValue = convert(decimalValue, 'DEC', conversionType.from);
  
  // Calculate the correct answer
  const correctAnswer = convert(decimalValue, 'DEC', conversionType.to);
  
  // Create the question object
  const question = {
    // Unique ID for React keys
    id: Date.now() + Math.random(),
    
    // The decimal value (for reference)
    decimalValue,
    
    // What the player sees
    displayValue,
    
    // Formatted display value (with spaces for readability)
    formattedDisplay: formatNumber(displayValue, conversionType.from),
    
    // Conversion direction
    fromType: conversionType.from,
    toType: conversionType.to,
    
    // Human-readable label
    label: conversionType.label,
    
    // The correct answer
    correctAnswer,
    
    // Timestamp for analytics
    createdAt: Date.now()
  };
  
  return question;
};

/*
 Check if a user's answer is correct
{string} userAnswer - What the user typed
{Object} question - The question object
{boolean} - True if correct
 */
export const checkAnswer = (userAnswer, question) => {
  // Clean both answers: remove spaces, convert to uppercase
  const cleaned = userAnswer.replace(/\s/g, '').toUpperCase();
  const correct = question.correctAnswer.toUpperCase();
  
  // Direct match
  if (cleaned === correct) return true;
  
  // For binary, allow leading zeros to be omitted
  // Example: "1010" should match "001010"
  if (question.toType === 'BIN') {
    return parseInt(cleaned, 2) === parseInt(correct, 2);
  }
  
  // For hex, allow leading zeros to be omitted
  if (question.toType === 'HEX') {
    return parseInt(cleaned, 16) === parseInt(correct, 16);
  }
  
  // For decimal, parse and compare numbers
  if (question.toType === 'DEC') {
    return parseInt(cleaned, 10) === parseInt(correct, 10);
  }
  
  return false;
};
/*
 Gnerate multiple choice options for a question
 
question - The question object
optionCount - Number of options to generate (default 4)
returns - Array of option strings
 */
export const generateOptions = (question, optionCount = 4) => {
  const options = [question.correctAnswer];
  const { decimalValue, toType } = question;
  
  // Generate wrong answers that are close to the correct one
  while (options.length < optionCount) {
    // Create a nearby value (+-1 to +-10)
    const offset = getRandomInt(1, 10) * (Math.random() > 0.5 ? 1 : -1);
    const wrongDecimal = Math.max(0, decimalValue + offset);
    const wrongAnswer = convert(wrongDecimal, 'DEC', toType);
    
    // Add if not already in options
    if (!options.includes(wrongAnswer)) {
      options.push(wrongAnswer);
    }
  }
  
  // Shuffle options so correct answer isn't always first
  return shuffleArray(options);
};

/*
Shuffle an array using Fisher-Yates algorithm
array - Array to shuffle
returns Array - Shuffled array
 */
const shuffleArray = (array) => {
  const shuffled = [...array];
  
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  
  return shuffled;
};

/*
Get statistics about a question (for display)
question - The question object
returns - Stats object
 */
export const getQuestionStats = (question) => {
  const { correctAnswer, toType } = question;
  
  return {
    // Number of digits/characters in answer
    answerLength: correctAnswer.length,
    
    // Bit count (for educational display)
    bitCount: question.decimalValue.toString(2).length,
    
    // Hex digit count
    hexDigitCount: question.decimalValue.toString(16).length,
    
    // Difficulty hint
    difficulty: correctAnswer.length <= 4 ? 'Easy' : 
                correctAnswer.length <= 8 ? 'Medium' : 'Hard'
  };
};

export default {
  generateQuestion,
  checkAnswer,
  generateOptions,
  getQuestionStats
};
