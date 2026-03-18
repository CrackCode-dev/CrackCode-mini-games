// ==============================================
// PROGRAMMING WORDS DATABASE
// ==============================================
// Words organized by length (difficulty)
// Each word has multiple hints for progressive reveal

// ===================
// 3-LETTER WORDS (EASY - 3×4 grid)
// ===================
export const WORDS_3 = [
  { word: 'API', hints: ['Application interface', 'REST or GraphQL', 'Backend endpoint', 'Web service access', 'Data exchange', 'Integration point'], category: 'Web' },
  { word: 'CSS', hints: ['Styles webpages', 'Cascading styles', 'Colors and layouts', 'Selectors and rules', 'Web design language', 'HTML companion'], category: 'Web' },
  { word: 'SQL', hints: ['Database language', 'Query data', 'SELECT FROM WHERE', 'Relational databases', 'Structured queries', 'Tables and joins'], category: 'Database' },
  { word: 'GIT', hints: ['Version control', 'Code repository', 'Commit and push', 'Branch and merge', 'Linus created it', 'GitHub uses this'], category: 'Tools' },
  { word: 'DOM', hints: ['Document Object Model', 'HTML tree structure', 'Browser parses HTML', 'JavaScript manipulates', 'Web page elements', 'Node tree'], category: 'Web' },
  { word: 'IDE', hints: ['Code editor plus tools', 'VS Code is one', 'Integrated development', 'Debug and compile', 'Developer workspace', 'Programming environment'], category: 'Tools' },
  { word: 'OOP', hints: ['Object-oriented', 'Classes and objects', 'Inheritance paradigm', 'Encapsulation', 'Programming style', 'Java uses this'], category: 'Concepts' },
  { word: 'RAM', hints: ['Temporary memory', 'Volatile storage', 'Fast access', 'Computer memory', 'Measured in GB', 'Running programs use'], category: 'Hardware' },
  { word: 'CPU', hints: ['Processor', 'Computer brain', 'Executes instructions', 'Intel or AMD', 'Measured in GHz', 'Central processing'], category: 'Hardware' },
  { word: 'URL', hints: ['Web address', 'https://...', 'Link to page', 'Browser bar', 'Uniform resource', 'Website location'], category: 'Web' },
  { word: 'XML', hints: ['Data markup', 'Extensible markup', 'Tag-based format', 'Before JSON', 'Config files', 'Structured data'], category: 'Data' },
  { word: 'PHP', hints: ['Server scripting', 'WordPress uses', 'Web backend', 'Hypertext preprocessor', 'Dynamic pages', 'LAMP stack'], category: 'Language' },
  { word: 'BUG', hints: ['Code error', 'Needs debugging', 'Software defect', 'Unexpected behavior', 'Programmer mistake', 'Fix this issue'], category: 'Debug' },
  { word: 'LOG', hints: ['Record events', 'Debug output', 'console.___', 'Error tracking', 'System messages', 'Audit trail'], category: 'Debug' },
  { word: 'VAR', hints: ['Variable keyword', 'Old JavaScript', 'Declare data', 'Function scoped', 'Replaced by let', 'Store values'], category: 'JavaScript' },
  { word: 'LET', hints: ['Block scoped var', 'ES6 keyword', 'Declare variable', 'Can reassign', 'Modern JavaScript', 'Not const'], category: 'JavaScript' },
  { word: 'MAP', hints: ['Transform array', 'Key-value store', 'Iterate and return', 'Collection type', 'Functional method', 'Creates new array'], category: 'Data Structures' },
  { word: 'SET', hints: ['Unique values', 'No duplicates', 'Collection type', 'ES6 data structure', 'Has/add/delete', 'Distinct items'], category: 'Data Structures' },
  { word: 'INT', hints: ['Integer type', 'Whole number', 'No decimals', 'Number type', 'Data type', '32 or 64 bit'], category: 'Types' },
  { word: 'SRC', hints: ['Source attribute', 'Image or script', 'File location', 'HTML attribute', 'Where to load', 'Resource path'], category: 'HTML' },
  { word: 'DIV', hints: ['HTML container', 'Block element', 'Division tag', 'Layout building', 'Generic container', 'Most common tag'], category: 'HTML' },
  { word: 'TAG', hints: ['HTML element', 'Opening/closing', 'Markup syntax', 'Angle brackets', 'Document structure', 'Element wrapper'], category: 'HTML' },
  { word: 'NPM', hints: ['Node packages', 'Package manager', 'Install libraries', 'JavaScript registry', 'node_modules', 'Dependencies'], category: 'Tools' },
  { word: 'SSH', hints: ['Secure shell', 'Remote access', 'Encrypted connection', 'Server login', 'Port 22', 'Terminal protocol'], category: 'Networking' },
  { word: 'TCP', hints: ['Network protocol', 'Reliable transfer', 'Connection-based', 'IP layer above', 'HTTP uses this', 'Packet delivery'], category: 'Networking' },
];

// ===================
// 4-LETTER WORDS (MEDIUM - 4×6 grid)
// ===================
export const WORDS_4 = [
  { word: 'CODE', hints: ['What programmers write', 'Instructions for computers', 'Source ___', 'Software text', 'Write and run', 'Programming output'], category: 'General' },
  { word: 'LOOP', hints: ['Repeats actions', 'for and while', 'Iteration construct', 'Cycle through', 'Until condition', 'Break to exit'], category: 'Control Flow' },
  { word: 'FUNC', hints: ['Short for function', 'Reusable code block', 'Called with ()', 'Returns value', 'Define once use many', 'Method shorthand'], category: 'Functions' },
  { word: 'DATA', hints: ['Information stored', 'Variables hold this', '___ structure', 'Input/output', 'Processed info', 'Bytes of info'], category: 'General' },
  { word: 'NULL', hints: ['Represents nothing', 'Absence of value', 'Not undefined', 'Empty reference', 'No object', 'Intentional empty'], category: 'Values' },
  { word: 'TRUE', hints: ['Boolean value', 'Opposite of false', 'Condition passed', '1 in binary', 'Truthy value', 'Affirmative'], category: 'Boolean' },
  { word: 'TYPE', hints: ['String, number, etc.', 'Data classification', '___ checking', 'Variable kind', 'typeof returns', 'TypeScript uses'], category: 'Types' },
  { word: 'VOID', hints: ['Returns nothing', 'Empty type', 'No return value', 'Function returns', 'C/Java keyword', 'Undefined return'], category: 'Types' },
  { word: 'CHAR', hints: ['Single character', 'Letter type', 'One symbol', 'String element', 'ASCII value', 'Character type'], category: 'Types' },
  { word: 'BYTE', hints: ['8 bits', 'Small data unit', 'Memory measure', '256 values', 'Data storage', 'Binary octet'], category: 'Memory' },
  { word: 'HEAP', hints: ['Memory area', 'Dynamic allocation', 'Not the stack', 'Objects stored', 'Garbage collected', 'Reference memory'], category: 'Memory' },
  { word: 'SORT', hints: ['Arrange in order', 'Array method', 'Bubble, Quick, Merge', 'Ascending/descending', 'Organize data', 'Algorithm type'], category: 'Algorithms' },
  { word: 'PUSH', hints: ['Add to array end', 'Stack operation', 'Opposite of pop', 'Insert element', 'Append item', 'Array method'], category: 'Arrays' },
  { word: 'CALL', hints: ['Invoke a function', 'Execute method', 'Function ___', 'Run code block', 'Trigger action', 'Method invocation'], category: 'Functions' },
  { word: 'BASH', hints: ['Shell scripting', 'Terminal language', 'Unix command line', 'Linux shell', 'Script files .sh', 'Command interpreter'], category: 'Shell' },
  { word: 'NODE', hints: ['JavaScript runtime', 'Tree element', 'Linked list part', 'Server-side JS', 'V8 engine', 'DOM element'], category: 'Runtime' },
  { word: 'TREE', hints: ['Hierarchical structure', 'Has root and leaves', 'Binary ___', 'Parent-child', 'Graph without cycles', 'DOM structure'], category: 'Data Structures' },
  { word: 'HASH', hints: ['Key-value mapping', '___ table', 'Unique identifier', 'Dictionary key', 'Checksum', 'Object property'], category: 'Data Structures' },
  { word: 'PORT', hints: ['Network endpoint', '80, 443, 3000', 'URL component', 'Service address', 'Socket binding', 'Listen on ___'], category: 'Networking' },
  { word: 'HTTP', hints: ['Web protocol', 'Request/Response', 'HyperText Transfer', 'GET POST PUT', 'Status codes', 'Web communication'], category: 'Networking' },
  { word: 'JSON', hints: ['Data format', 'JavaScript Object Notation', 'API responses', 'Key-value pairs', 'Parse and stringify', 'Config files'], category: 'Data Format' },
  { word: 'ENUM', hints: ['Named constants', 'Enumeration', 'Fixed set of values', 'TypeScript type', 'Defined options', 'Status values'], category: 'Types' },
  { word: 'MATH', hints: ['Number operations', 'JavaScript object', '.random(), .floor()', 'Calculations', 'Built-in methods', 'PI and E'], category: 'Built-in' },
  { word: 'KEYS', hints: ['Object properties', 'Object.___', 'Map identifiers', 'Dictionary access', 'Property names', 'Iterate over'], category: 'Objects' },
  { word: 'ELSE', hints: ['if/___', 'Alternative branch', 'Fallback condition', 'Otherwise do', 'Conditional block', 'When false'], category: 'Control Flow' },
  { word: 'AJAX', hints: ['Async requests', 'XMLHttpRequest', 'Dynamic loading', 'No page refresh', 'Fetch predecessor', 'Web technique'], category: 'Web' },
  { word: 'HTML', hints: ['Markup language', 'Web structure', 'Tags and elements', 'Document skeleton', 'Browser renders', 'HyperText Markup'], category: 'Web' },
  { word: 'SCSS', hints: ['CSS preprocessor', 'Sass syntax', 'Variables in styles', 'Nested rules', 'Compiled to CSS', 'Better styling'], category: 'CSS' },
  { word: 'REFS', hints: ['React references', 'DOM access', 'useRef hook', 'Direct element', 'Bypass virtual DOM', 'Imperative code'], category: 'React' },
  { word: 'JEST', hints: ['Testing framework', 'Facebook created', 'Unit tests', 'JavaScript testing', 'Expect and matchers', 'Test runner'], category: 'Testing' },
];

// ===================
// 5-LETTER WORDS (HARD - 5×6 grid)
// ===================
export const WORDS_5 = [
  { word: 'ARRAY', hints: ['Ordered collection', 'List of items', 'Indexed elements', 'Zero-based', 'Square brackets', 'Multiple values'], category: 'Data Structures' },
  { word: 'CLASS', hints: ['OOP blueprint', 'Object template', 'Has constructor', 'Methods inside', 'Instantiate objects', 'ES6 syntax'], category: 'OOP' },
  { word: 'CONST', hints: ['Cannot reassign', 'Immutable binding', 'Not var or let', 'Block scoped', 'Must initialize', 'Constant value'], category: 'Variables' },
  { word: 'ASYNC', hints: ['Non-blocking', 'Promise-based', 'Paired with await', 'ES2017 feature', 'Concurrent code', 'Returns promise'], category: 'Async' },
  { word: 'AWAIT', hints: ['Pause for promise', 'Used in async', 'Wait for result', 'Unwrap promise', 'Synchronous look', 'Error with try'], category: 'Async' },
  { word: 'REACT', hints: ['Facebook library', 'Component-based UI', 'JSX syntax', 'Virtual DOM', 'Hooks and state', 'Frontend framework'], category: 'Framework' },
  { word: 'FETCH', hints: ['HTTP requests', 'API calls', 'Get data from URL', 'Returns promise', 'Modern AJAX', 'Browser API'], category: 'API' },
  { word: 'STACK', hints: ['LIFO structure', 'Push and pop', 'Call ___', 'Last in first out', 'Undo operations', 'Function calls'], category: 'Data Structures' },
  { word: 'QUEUE', hints: ['FIFO structure', 'First in first out', 'Enqueue/Dequeue', 'Task scheduling', 'Message ___', 'Line waiting'], category: 'Data Structures' },
  { word: 'INDEX', hints: ['Array position', 'Starts at 0', 'Element location', 'Access by number', 'Database speed', 'Position marker'], category: 'Arrays' },
  { word: 'PROPS', hints: ['React component input', 'Passed from parent', 'Read-only data', 'Component arguments', 'Immutable', 'Properties'], category: 'React' },
  { word: 'STATE', hints: ['Component data', 'useState hook', 'Triggers re-render', 'Mutable in React', 'Local data', 'Changes over time'], category: 'React' },
  { word: 'HOOKS', hints: ['React functions', 'use___ pattern', 'Functional components', 'State in functions', 'useEffect', 'Composable logic'], category: 'React' },
  { word: 'SCOPE', hints: ['Variable visibility', 'Local or global', 'Closure creates', 'Block or function', 'Where accessible', 'Lexical context'], category: 'Variables' },
  { word: 'PARSE', hints: ['Analyze string', 'JSON.___', 'Convert format', 'String to object', 'Read structure', 'Extract meaning'], category: 'String' },
  { word: 'REGEX', hints: ['Pattern matching', 'Regular expression', 'Text search', 'Validation patterns', '/pattern/', 'String matching'], category: 'String' },
  { word: 'THROW', hints: ['Raise error', 'Exception handling', 'try/catch uses', 'Error object', 'Stop execution', 'Signal problem'], category: 'Errors' },
  { word: 'CATCH', hints: ['Handle errors', 'try/___ block', 'Promise method', 'Error recovery', 'Exception handler', 'Graceful failure'], category: 'Errors' },
  { word: 'BREAK', hints: ['Exit loop', 'Stop iteration', 'Switch statement', 'End early', 'Jump out', 'Loop control'], category: 'Control Flow' },
  { word: 'WHILE', hints: ['Loop type', 'Condition-based', 'Repeats until false', 'Unknown iterations', 'Check then run', 'Loop keyword'], category: 'Control Flow' },
  { word: 'PRINT', hints: ['Output text', 'console.log()', 'Display result', 'Debug tool', 'Show values', 'Terminal output'], category: 'Output' },
  { word: 'INPUT', hints: ['User data entry', 'Form element', 'Read from user', 'Keyboard data', 'Interactive', 'HTML element'], category: 'Input' },
  { word: 'FLOAT', hints: ['Decimal number', 'Not integer', '3.14 type', 'Floating point', 'Precision issues', 'Real numbers'], category: 'Types' },
  { word: 'QUERY', hints: ['Database request', 'SQL command', 'Ask for data', 'Search filter', 'URL parameters', 'Data retrieval'], category: 'Database' },
  { word: 'TABLE', hints: ['Database structure', 'Rows and columns', 'SQL stores data', 'Grid format', 'HTML element', 'Data organization'], category: 'Database' },
  { word: 'MERGE', hints: ['Combine arrays', 'Git operation', 'Join together', 'Branch combine', 'Concatenate', 'Unify data'], category: 'Git' },
  { word: 'CLONE', hints: ['Copy object', 'Git download', 'Duplicate', 'Deep or shallow', 'Repository copy', 'Exact replica'], category: 'Git' },
  { word: 'PROXY', hints: ['Middleman server', 'Object wrapper', 'Intercept requests', 'ES6 feature', 'Meta programming', 'Request forwarding'], category: 'Networking' },
  { word: 'EVENT', hints: ['User action', 'Click, keypress', 'Listener handles', 'DOM interaction', 'Bubbling/capture', 'Trigger response'], category: 'DOM' },
  { word: 'YIELD', hints: ['Generator pause', 'Produce value', 'Iterator control', 'Lazy evaluation', 'Step by step', 'Function* uses'], category: 'Generators' },
];

// ===================
// 6-LETTER WORDS (EXPERT - 6×6 grid)
// ===================
export const WORDS_6 = [
  { word: 'STRING', hints: ['Text data type', 'Characters sequence', 'Quoted value', 'Immutable in JS', 'Methods aplenty', 'Concatenate with +'], category: 'Types' },
  { word: 'OBJECT', hints: ['Key-value pairs', 'Curly braces syntax', 'Reference type', 'Properties', 'Methods inside', 'Everything is one'], category: 'Types' },
  { word: 'RETURN', hints: ['Function output', 'Exit with value', 'Ends execution', 'Send back data', 'Required in many', 'Method result'], category: 'Functions' },
  { word: 'IMPORT', hints: ['Load module', 'ES6 syntax', 'Bring in code', 'From path', 'Dependencies', 'External code'], category: 'Modules' },
  { word: 'EXPORT', hints: ['Share module', 'Make available', 'Default or named', 'Module output', 'Public interface', 'Expose code'], category: 'Modules' },
  { word: 'SWITCH', hints: ['Multiple cases', 'Alternative to if/else', 'Match value', 'Case statements', 'Break needed', 'Pattern matching'], category: 'Control Flow' },
  { word: 'FILTER', hints: ['Array method', 'Keep matching items', 'Returns new array', 'Callback function', 'Remove unwanted', 'Select elements'], category: 'Arrays' },
  { word: 'REDUCE', hints: ['Array to single value', 'Accumulator pattern', 'Powerful array method', 'Callback with acc', 'Sum or transform', 'Fold operation'], category: 'Arrays' },
  { word: 'SPLICE', hints: ['Modify array', 'Remove/add items', 'Mutates original', 'Index and count', 'In-place change', 'Powerful but risky'], category: 'Arrays' },
  { word: 'CONCAT', hints: ['Join arrays', 'Combine strings', 'Merge together', 'Non-mutating', 'Spread alternative', 'Chain items'], category: 'Arrays' },
  { word: 'STATIC', hints: ['Class method', 'No instance needed', 'Belongs to class', 'Utility methods', 'Not on prototype', 'Direct access'], category: 'OOP' },
  { word: 'PUBLIC', hints: ['Access modifier', 'Anyone can access', 'Not private', 'Default in JS', 'External visibility', 'Open access'], category: 'OOP' },
  { word: 'LAMBDA', hints: ['Anonymous function', 'Arrow function', 'Inline function', 'No name', 'Callback style', 'Functional programming'], category: 'Functions' },
  { word: 'CURSOR', hints: ['Database pointer', 'Mouse position', 'Text indicator', 'Iteration tool', 'Position marker', 'Blinking line'], category: 'Database' },
  { word: 'SCHEMA', hints: ['Database structure', 'Data blueprint', 'Table definition', 'Validation rules', 'Shape of data', 'Type definition'], category: 'Database' },
  { word: 'DOCKER', hints: ['Containerization', 'Deploy apps', 'Virtual environment', 'Images and containers', 'DevOps tool', 'Isolated runtime'], category: 'DevOps' },
  { word: 'SERVER', hints: ['Backend system', 'Handles requests', 'Serves clients', 'Listens on port', 'API host', 'Remote computer'], category: 'Backend' },
  { word: 'CLIENT', hints: ['Frontend/Browser', 'Makes requests', 'User interface', 'Consumer', 'Sends requests', 'User-facing'], category: 'Frontend' },
  { word: 'RENDER', hints: ['Display UI', 'React method', 'Draw to screen', 'Generate output', 'Show components', 'Paint DOM'], category: 'React' },
  { word: 'ROUTER', hints: ['Navigation handler', 'URL mapping', 'React Router', 'Path matching', 'Page switching', 'Route definitions'], category: 'Routing' },
  { word: 'SYMBOL', hints: ['Unique identifier', 'ES6 primitive', 'Immutable type', 'Property keys', 'Well-known symbols', 'Guaranteed unique'], category: 'Types' },
  { word: 'BUFFER', hints: ['Temporary storage', 'Binary data', 'Node.js class', 'Raw bytes', 'Stream chunks', 'Memory area'], category: 'Memory' },
  { word: 'STREAM', hints: ['Data flow', 'Continuous data', 'Read/write chunks', 'Pipe together', 'Memory efficient', 'Real-time data'], category: 'I/O' },
  { word: 'THREAD', hints: ['Execution unit', 'Parallel processing', 'Worker ___', 'Concurrent', 'CPU utilization', 'Background task'], category: 'Concurrency' },
  { word: 'COMMIT', hints: ['Git save', 'Record changes', 'Version control', 'Snapshot', 'Message required', 'Save point'], category: 'Git' },
  { word: 'BRANCH', hints: ['Git divergence', 'Separate line', 'Feature ___', 'Parallel work', 'Main or dev', 'Code path'], category: 'Git' },
  { word: 'DEPLOY', hints: ['Ship to production', 'Release code', 'Go live', 'Push to server', 'Make available', 'Launch app'], category: 'DevOps' },
  { word: 'BUNDLE', hints: ['Webpack output', 'Combined files', 'Package code', 'Single file', 'Optimized', 'Build artifact'], category: 'Build' },
  { word: 'ESLINT', hints: ['Code linter', 'Find errors', 'Style checker', 'Static analysis', 'Enforce rules', 'Code quality'], category: 'Tools' },
  { word: 'SOCKET', hints: ['Real-time connection', 'Two-way comm', 'WebSocket', 'Persistent link', 'Bidirectional', 'Live updates'], category: 'Networking' },
];

// ===================
// HELPER FUNCTIONS
// ===================

/**
 * Get words array by difficulty (word length)
 */
export const getWordsByLength = (length) => {
  switch (length) {
    case 3: return WORDS_3;
    case 4: return WORDS_4;
    case 5: return WORDS_5;
    case 6: return WORDS_6;
    default: return WORDS_4;
  }
};

/**
 * Get a random word for the game
 */
export const getRandomWord = (length) => {
  const words = getWordsByLength(length);
  return words[Math.floor(Math.random() * words.length)];
};

/**
 * Get all words as a Set for validation (uppercase)
 */
export const getValidWordsSet = (length) => {
  const words = getWordsByLength(length);
  return new Set(words.map(w => w.word.toUpperCase()));
};

/**
 * Check if a word is valid (exists in word list)
 */
export const isValidWord = (word, length) => {
  const validWords = getValidWordsSet(length);
  return validWords.has(word.toUpperCase());
};

export default {
  WORDS_3,
  WORDS_4,
  WORDS_5,
  WORDS_6,
  getWordsByLength,
  getRandomWord,
  getValidWordsSet,
  isValidWord,
};
