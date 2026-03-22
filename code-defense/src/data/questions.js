// QUESTIONS DATABASE
// Collection of coding and IT questions
// Each question has a category, difficulty, and multiple choice answers

export const QUESTIONS = [
  // JAVASCRIPT QUESTIONS
  {
    id: 1,
    category: 'JavaScript',
    difficulty: 'easy',
    question: 'What keyword is used to declare a variable in JavaScript?',
    options: ['var', 'int', 'string', 'dim'],
    correctIndex: 0,
  },
  {
    id: 2,
    category: 'JavaScript',
    difficulty: 'easy',
    question: 'Which symbol is used for single-line comments in JavaScript?',
    options: ['//', '/*', '#', '--'],
    correctIndex: 0,
  },
  {
    id: 3,
    category: 'JavaScript',
    difficulty: 'easy',
    question: 'What does "===" mean in JavaScript?',
    options: ['Strict equality', 'Assignment', 'Not equal', 'Greater than'],
    correctIndex: 0,
  },
  {
    id: 4,
    category: 'JavaScript',
    difficulty: 'medium',
    question: 'What is the output of: typeof []',
    options: ['"object"', '"array"', '"list"', '"undefined"'],
    correctIndex: 0,
  },
  {
    id: 5,
    category: 'JavaScript',
    difficulty: 'medium',
    question: 'Which method adds an element to the end of an array?',
    options: ['push()', 'pop()', 'shift()', 'unshift()'],
    correctIndex: 0,
  },
  {
    id: 6,
    category: 'JavaScript',
    difficulty: 'medium',
    question: 'What is a closure in JavaScript?',
    options: [
      'A function with access to outer scope',
      'A way to close the browser',
      'A type of loop',
      'A CSS property'
    ],
    correctIndex: 0,
  },
  {
    id: 7,
    category: 'JavaScript',
    difficulty: 'hard',
    question: 'What does the "this" keyword refer to in an arrow function?',
    options: [
      'Lexical scope (parent)',
      'The function itself',
      'Global object always',
      'undefined always'
    ],
    correctIndex: 0,
  },
  {
    id: 8,
    category: 'JavaScript',
    difficulty: 'easy',
    question: 'Which is NOT a JavaScript data type?',
    options: ['float', 'string', 'boolean', 'number'],
    correctIndex: 0,
  },
  {
    id: 9,
    category: 'JavaScript',
    difficulty: 'medium',
    question: 'What does JSON stand for?',
    options: [
      'JavaScript Object Notation',
      'Java Standard Object Notation',
      'JavaScript Online Notation',
      'Java Source Object Name'
    ],
    correctIndex: 0,
  },
  {
    id: 10,
    category: 'JavaScript',
    difficulty: 'hard',
    question: 'What is event bubbling?',
    options: [
      'Events propagate from child to parent',
      'Events propagate from parent to child',
      'Events stop at the target',
      'A JavaScript error'
    ],
    correctIndex: 0,
  },
  
  // PYTHON QUESTIONS
  {
    id: 11,
    category: 'Python',
    difficulty: 'easy',
    question: 'What is the correct file extension for Python files?',
    options: ['.py', '.python', '.pt', '.pyt'],
    correctIndex: 0,
  },
  {
    id: 12,
    category: 'Python',
    difficulty: 'easy',
    question: 'Which keyword is used to define a function in Python?',
    options: ['def', 'function', 'fun', 'define'],
    correctIndex: 0,
  },
  {
    id: 13,
    category: 'Python',
    difficulty: 'easy',
    question: 'What does len() do in Python?',
    options: [
      'Returns the length',
      'Makes text longer',
      'Lends memory',
      'Loops elements'
    ],
    correctIndex: 0,
  },
  {
    id: 14,
    category: 'Python',
    difficulty: 'medium',
    question: 'What is a Python dictionary?',
    options: [
      'Key-value pairs',
      'A list of words',
      'A type of loop',
      'A string method'
    ],
    correctIndex: 0,
  },
  {
    id: 15,
    category: 'Python',
    difficulty: 'medium',
    question: 'What does "pip" stand for?',
    options: [
      'Pip Installs Packages',
      'Python Install Program',
      'Package Installer Python',
      'Python Index Package'
    ],
    correctIndex: 0,
  },
  {
    id: 16,
    category: 'Python',
    difficulty: 'medium',
    question: 'Which is the correct way to create a list in Python?',
    options: ['[1, 2, 3]', '{1, 2, 3}', '(1, 2, 3)', '<1, 2, 3>'],
    correctIndex: 0,
  },
  {
    id: 17,
    category: 'Python',
    difficulty: 'hard',
    question: 'What is a Python decorator?',
    options: [
      'A function that modifies another function',
      'A way to style output',
      'A type of class',
      'A loop construct'
    ],
    correctIndex: 0,
  },
  {
    id: 18,
    category: 'Python',
    difficulty: 'easy',
    question: 'How do you print "Hello" in Python 3?',
    options: ['print("Hello")', 'echo "Hello"', 'printf("Hello")', 'console.log("Hello")'],
    correctIndex: 0,
  },
  
  // HTML/CSS QUESTIONS
  {
    id: 19,
    category: 'HTML/CSS',
    difficulty: 'easy',
    question: 'What does HTML stand for?',
    options: [
      'HyperText Markup Language',
      'High Tech Modern Language',
      'HyperText Machine Language',
      'Home Tool Markup Language'
    ],
    correctIndex: 0,
  },
  {
    id: 20,
    category: 'HTML/CSS',
    difficulty: 'easy',
    question: 'Which tag is used for the largest heading?',
    options: ['<h1>', '<heading>', '<head>', '<h6>'],
    correctIndex: 0,
  },
  {
    id: 21,
    category: 'HTML/CSS',
    difficulty: 'easy',
    question: 'What CSS property changes text color?',
    options: ['color', 'text-color', 'font-color', 'foreground'],
    correctIndex: 0,
  },
  {
    id: 22,
    category: 'HTML/CSS',
    difficulty: 'medium',
    question: 'What does CSS stand for?',
    options: [
      'Cascading Style Sheets',
      'Computer Style Sheets',
      'Creative Style System',
      'Colorful Style Sheets'
    ],
    correctIndex: 0,
  },
  {
    id: 23,
    category: 'HTML/CSS',
    difficulty: 'medium',
    question: 'Which CSS property is used for flexbox?',
    options: ['display: flex', 'flex: true', 'flexbox: on', 'layout: flex'],
    correctIndex: 0,
  },
  {
    id: 24,
    category: 'HTML/CSS',
    difficulty: 'medium',
    question: 'What is the box model in CSS?',
    options: [
      'Content, padding, border, margin',
      'Header, body, footer',
      'A 3D rendering technique',
      'A responsive design pattern'
    ],
    correctIndex: 0,
  },
  {
    id: 25,
    category: 'HTML/CSS',
    difficulty: 'hard',
    question: 'What is CSS specificity?',
    options: [
      'How CSS determines which rules apply',
      'How specific colors are defined',
      'The speed of CSS rendering',
      'A CSS validation tool'
    ],
    correctIndex: 0,
  },
  
  // SQL QUESTIONS
  {
    id: 26,
    category: 'SQL',
    difficulty: 'easy',
    question: 'What does SQL stand for?',
    options: [
      'Structured Query Language',
      'Simple Query Language',
      'Standard Question Language',
      'System Query Logic'
    ],
    correctIndex: 0,
  },
  {
    id: 27,
    category: 'SQL',
    difficulty: 'easy',
    question: 'Which SQL statement retrieves data?',
    options: ['SELECT', 'GET', 'FETCH', 'RETRIEVE'],
    correctIndex: 0,
  },
  {
    id: 28,
    category: 'SQL',
    difficulty: 'medium',
    question: 'What does JOIN do in SQL?',
    options: [
      'Combines rows from tables',
      'Adds a new column',
      'Deletes duplicate rows',
      'Creates a backup'
    ],
    correctIndex: 0,
  },
  {
    id: 29,
    category: 'SQL',
    difficulty: 'medium',
    question: 'What is a PRIMARY KEY?',
    options: [
      'Unique identifier for rows',
      'The first column',
      'A password field',
      'The most important data'
    ],
    correctIndex: 0,
  },
  {
    id: 30,
    category: 'SQL',
    difficulty: 'hard',
    question: 'What is database normalization?',
    options: [
      'Organizing data to reduce redundancy',
      'Making the database faster',
      'Adding more tables',
      'Encrypting the data'
    ],
    correctIndex: 0,
  },
  
  // GENERAL IT QUESTIONS
  {
    id: 31,
    category: 'General IT',
    difficulty: 'easy',
    question: 'What does CPU stand for?',
    options: [
      'Central Processing Unit',
      'Computer Personal Unit',
      'Central Program Utility',
      'Computer Processing Unit'
    ],
    correctIndex: 0,
  },
  {
    id: 32,
    category: 'General IT',
    difficulty: 'easy',
    question: 'What is RAM?',
    options: [
      'Random Access Memory',
      'Read Access Memory',
      'Run Application Memory',
      'Random Application Module'
    ],
    correctIndex: 0,
  },
  {
    id: 33,
    category: 'General IT',
    difficulty: 'easy',
    question: 'What does "debugging" mean?',
    options: [
      'Finding and fixing errors',
      'Removing insects from hardware',
      'Installing antivirus',
      'Deleting files'
    ],
    correctIndex: 0,
  },
  {
    id: 34,
    category: 'General IT',
    difficulty: 'medium',
    question: 'What is an API?',
    options: [
      'Application Programming Interface',
      'Advanced Program Integration',
      'Automated Process Interface',
      'Application Process Integration'
    ],
    correctIndex: 0,
  },
  {
    id: 35,
    category: 'General IT',
    difficulty: 'medium',
    question: 'What is version control?',
    options: [
      'Tracking changes to code',
      'Checking software versions',
      'Controlling user access',
      'Managing file sizes'
    ],
    correctIndex: 0,
  },
  {
    id: 36,
    category: 'General IT',
    difficulty: 'hard',
    question: 'What is containerization?',
    options: [
      'Packaging apps with dependencies',
      'Storing files in folders',
      'Compressing data',
      'Creating virtual machines'
    ],
    correctIndex: 0,
  },
  
  // NETWORKING QUESTIONS
  {
    id: 37,
    category: 'Networking',
    difficulty: 'easy',
    question: 'What does IP stand for?',
    options: [
      'Internet Protocol',
      'Internal Program',
      'Internet Provider',
      'Input Process'
    ],
    correctIndex: 0,
  },
  {
    id: 38,
    category: 'Networking',
    difficulty: 'easy',
    question: 'What is HTTP?',
    options: [
      'HyperText Transfer Protocol',
      'High Tech Transfer Process',
      'HyperText Transmission Protocol',
      'Home Transfer Text Protocol'
    ],
    correctIndex: 0,
  },
  {
    id: 39,
    category: 'Networking',
    difficulty: 'medium',
    question: 'What port does HTTPS typically use?',
    options: ['443', '80', '21', '22'],
    correctIndex: 0,
  },
  {
    id: 40,
    category: 'Networking',
    difficulty: 'medium',
    question: 'What does DNS do?',
    options: [
      'Translates domain names to IPs',
      'Deletes network settings',
      'Downloads network software',
      'Detects network security'
    ],
    correctIndex: 0,
  },
  {
    id: 41,
    category: 'Networking',
    difficulty: 'hard',
    question: 'What is a subnet mask?',
    options: [
      'Defines network boundaries',
      'Hides the network',
      'Encrypts data',
      'Speeds up the network'
    ],
    correctIndex: 0,
  },
  
  // DATA STRUCTURES
  {
    id: 42,
    category: 'Data Structures',
    difficulty: 'easy',
    question: 'What is an array?',
    options: [
      'Collection of elements',
      'A type of function',
      'A database table',
      'A network protocol'
    ],
    correctIndex: 0,
  },
  {
    id: 43,
    category: 'Data Structures',
    difficulty: 'medium',
    question: 'What is LIFO?',
    options: [
      'Last In First Out (Stack)',
      'Last In First Open',
      'List In File Out',
      'Load In First Out'
    ],
    correctIndex: 0,
  },
  {
    id: 44,
    category: 'Data Structures',
    difficulty: 'medium',
    question: 'What is a linked list?',
    options: [
      'Nodes connected by pointers',
      'A list of links',
      'An array with links',
      'A type of URL'
    ],
    correctIndex: 0,
  },
  {
    id: 45,
    category: 'Data Structures',
    difficulty: 'hard',
    question: 'What is the time complexity of binary search?',
    options: ['O(log n)', 'O(n)', 'O(n²)', 'O(1)'],
    correctIndex: 0,
  },
  
  // ALGORITHMS
  {
    id: 46,
    category: 'Algorithms',
    difficulty: 'easy',
    question: 'What is sorting?',
    options: [
      'Arranging data in order',
      'Finding data',
      'Deleting data',
      'Copying data'
    ],
    correctIndex: 0,
  },
  {
    id: 47,
    category: 'Algorithms',
    difficulty: 'medium',
    question: 'What is recursion?',
    options: [
      'A function calling itself',
      'Repeating a loop',
      'A type of variable',
      'An error type'
    ],
    correctIndex: 0,
  },
  {
    id: 48,
    category: 'Algorithms',
    difficulty: 'medium',
    question: 'What is Big O notation?',
    options: [
      'Describes algorithm efficiency',
      'A programming language',
      'A database query',
      'A sorting method'
    ],
    correctIndex: 0,
  },
  {
    id: 49,
    category: 'Algorithms',
    difficulty: 'hard',
    question: 'What is dynamic programming?',
    options: [
      'Solving problems by breaking into subproblems',
      'Programming while running',
      'Changing code at runtime',
      'A type of animation'
    ],
    correctIndex: 0,
  },
  {
    id: 50,
    category: 'Algorithms',
    difficulty: 'hard',
    question: 'What is memoization?',
    options: [
      'Caching computed results',
      'Memorizing code',
      'Creating documentation',
      'A type of loop'
    ],
    correctIndex: 0,
  },
];

// ===================

/**
 * Get a random question
 * @param {string|null} category - Optional category filter
 * @param {string|null} difficulty - Optional difficulty filter
 * @param {Array} excludeIds - Question IDs to exclude
 * @returns {Object} - Random question
 */
export const getRandomQuestion = (category = null, difficulty = null, excludeIds = []) => {
  let filtered = [...QUESTIONS];
  
  // Filter by category if specified
  if (category) {
    filtered = filtered.filter(q => q.category === category);
  }
  
  // Filter by difficulty if specified
  if (difficulty) {
    filtered = filtered.filter(q => q.difficulty === difficulty);
  }
  
  // Exclude already used questions
  filtered = filtered.filter(q => !excludeIds.includes(q.id));
  
  // If no questions left, reset exclusions
  if (filtered.length === 0) {
    filtered = category 
      ? QUESTIONS.filter(q => q.category === category)
      : [...QUESTIONS];
  }
  
  // Return random question
  return filtered[Math.floor(Math.random() * filtered.length)];
};

/**
 * Shuffle answer options (keeping track of correct answer)
 * @param {Object} question - Question object
 * @returns {Object} - Question with shuffled options
 */
export const shuffleOptions = (question) => {
  const correctAnswer = question.options[question.correctIndex];
  
  // Create shuffled options
  const shuffled = [...question.options].sort(() => Math.random() - 0.5);
  
  // Find new index of correct answer
  const newCorrectIndex = shuffled.indexOf(correctAnswer);
  
  return {
    ...question,
    options: shuffled,
    correctIndex: newCorrectIndex,
  };
};

export default QUESTIONS;
