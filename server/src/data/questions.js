// Interview question bank. `keywords` use "a|b" to list accepted alternatives for one idea;
// the first alternative is the label shown to the user in feedback.
const q = (slug, category, difficulty, question, answer, keywords, tips) => ({
  slug,
  category,
  difficulty,
  question,
  answer,
  keywords,
  tips,
});

const STAR_KEYWORDS = [
  'situation|context|background',
  'task|goal|responsibility|objective',
  'action|i decided|i took|steps',
  'result|outcome|impact',
  'learned|lesson|takeaway',
];

const STAR_TIP =
  'Use the STAR structure: Situation, Task, Action, Result. Keep it to about 90 seconds, focus on what YOU did, and add a measurable result or lesson.';

const questions = [
  // ---------------------------------------------------------------- JavaScript
  q(
    'js-closure',
    'JavaScript',
    'medium',
    'What is a closure in JavaScript?',
    'A closure is a function that remembers the variables from the scope where it was created, even after the outer function has finished running. Because of lexical scoping, the inner function keeps access to those outer variables. Closures are used for private state, factories, callbacks and memoization.',
    ['function', 'lexical scope|outer scope|enclosing scope|where it was created', 'variable', 'remember|retain|access|keep', 'finished|returned|after', 'private|callback|memoization'],
    'Give a tiny example, such as a counter function that keeps its count private.'
  ),
  q(
    'js-var-let-const',
    'JavaScript',
    'easy',
    'What is the difference between var, let and const?',
    'var is function scoped, can be redeclared and is hoisted with the value undefined. let and const are block scoped and sit in the temporal dead zone until declared. let can be reassigned, const cannot be reassigned, although an object held by const can still be mutated.',
    ['var', 'let', 'const', 'function scope|function scoped', 'block scope|block scoped', 'hoist', 'reassign'],
    'Mention the temporal dead zone and that const does not make an object immutable.'
  ),
  q(
    'js-event-loop',
    'JavaScript',
    'hard',
    'Explain the JavaScript event loop.',
    'JavaScript runs on a single thread with a call stack. Async work such as timers and network calls is handled by the browser or Node APIs. When done, callbacks are queued. The event loop moves a callback from the queue onto the call stack only when the stack is empty. Microtasks such as promise callbacks run before macrotasks such as setTimeout.',
    ['single thread|single-threaded', 'call stack|stack', 'queue', 'event loop', 'microtask|promise', 'macrotask|settimeout|timer', 'callback', 'asynchronous|async|non-blocking'],
    'Walk through the order of console.log, setTimeout and a promise to show you understand microtasks.'
  ),
  q(
    'js-equality',
    'JavaScript',
    'easy',
    'What is the difference between == and === in JavaScript?',
    '== is loose equality and converts the types of both sides before comparing, so 0 == "0" is true. === is strict equality and compares both value and type without conversion, so 0 === "0" is false. Prefer === to avoid surprising type coercion bugs.',
    ['loose', 'strict', 'type', 'coercion|conversion|convert', 'value', 'prefer|avoid|bugs'],
    'Give one surprising coercion example and say you default to ===.'
  ),
  q(
    'js-async-await',
    'JavaScript',
    'medium',
    'What are promises and how does async/await relate to them?',
    'A promise represents a value that will be available later and is pending, fulfilled or rejected. You chain then and catch to handle the result. async/await is syntax built on promises: an async function always returns a promise and await pauses it until the promise settles, which makes asynchronous code read like synchronous code. Errors are handled with try/catch.',
    ['promise', 'pending', 'fulfilled|resolved', 'rejected|reject', 'then', 'async', 'await', 'try catch|try/catch|catch|error'],
    'Mention Promise.all for running tasks in parallel.'
  ),
  q(
    'js-this',
    'JavaScript',
    'medium',
    'How does the "this" keyword work in JavaScript?',
    'The value of this depends on how a function is called, not where it is written. In a method call it is the object before the dot. In a plain function call it is undefined in strict mode or the global object otherwise. call, apply and bind set it explicitly. Arrow functions have no own this and use the one from the surrounding scope.',
    ['call', 'depends|how a function is called', 'method|object', 'arrow', 'bind', 'apply', 'global|undefined|strict'],
    'Mention that arrow functions are why callbacks inside class methods often work without bind.'
  ),

  // --------------------------------------------------------------------- React
  q(
    'react-virtual-dom',
    'React',
    'easy',
    'What is the virtual DOM and why does React use it?',
    'The virtual DOM is a lightweight JavaScript copy of the real DOM. When state changes React builds a new virtual tree, compares it with the previous one using a diffing algorithm, and applies only the minimum necessary changes to the real DOM. This process is called reconciliation and avoids expensive full re-renders of the page.',
    ['virtual dom', 'real dom|actual dom', 'diff|compare', 'reconciliation', 'minimal|minimum|only the changes|efficient', 'state'],
    'Say that it is an optimisation strategy, not magic, and mention keys help reconciliation.'
  ),
  q(
    'react-useeffect',
    'React',
    'medium',
    'How does useEffect work and what is the dependency array for?',
    'useEffect runs side effects such as fetching data, subscriptions or timers after React renders. The dependency array controls when it re-runs: an empty array runs once after mount, listed values re-run it when they change, and omitting the array runs it after every render. The function can return a cleanup that runs before the next effect and on unmount.',
    ['side effect', 'render', 'dependency|dependencies|array', 'mount', 'cleanup|clean up', 'unmount', 'fetch|subscription|timer'],
    'Mention cleaning up timers and subscriptions to avoid memory leaks and stale data.'
  ),
  q(
    'react-state-props',
    'React',
    'easy',
    'What is the difference between state and props?',
    'Props are read-only inputs passed from a parent component to a child, used to configure it. State is data owned and managed inside a component that can change over time using setState or the useState hook, and changing it triggers a re-render. Data flows down through props and changes flow up through callbacks.',
    ['props', 'state', 'read-only|readonly|immutable', 'parent', 'child', 'usestate|setstate', 're-render|rerender|render'],
    'Mention one-way data flow and lifting state up.'
  ),
  q(
    'react-keys',
    'React',
    'easy',
    'Why do list items need a key prop in React?',
    'Keys give each list item a stable identity so React can match items between renders. With correct keys, React can reorder, add or remove only the items that changed instead of re-rendering the whole list or mixing up component state. Use a stable unique id such as a database id, not the array index when the list can change.',
    ['key', 'identity|identify|unique', 'stable', 'list', 'reorder|add|remove', 'index', 're-render|rerender|reconciliation'],
    'Explain why using the index as a key breaks on reordered or filtered lists.'
  ),
  q(
    'react-memo-callback',
    'React',
    'medium',
    'What do useMemo and useCallback do, and when should you use them?',
    'useMemo caches the result of an expensive calculation and useCallback caches a function reference between renders, recomputing only when their dependencies change. They help avoid expensive recalculation and unnecessary re-renders of memoized children such as React.memo components. They should be used after measuring a real performance problem, since they add overhead.',
    ['usememo', 'usecallback', 'cache|memoize|memoization', 'dependencies|dependency', 'expensive', 'react.memo|memo|re-render|rerender', 'measure|premature|profile'],
    'Say you avoid premature optimisation and profile first.'
  ),
  q(
    'react-controlled',
    'React',
    'medium',
    'What is the difference between controlled and uncontrolled components?',
    'In a controlled component, form input values live in React state and every change updates that state through an onChange handler, so React is the single source of truth. An uncontrolled component lets the DOM keep the value and you read it when needed using a ref. Controlled inputs make validation and conditional logic easier; uncontrolled are simpler for basic forms.',
    ['controlled', 'uncontrolled', 'state', 'onchange|handler', 'ref', 'dom', 'source of truth|single source'],
    'Mention libraries like React Hook Form that reduce re-renders by using uncontrolled inputs.'
  ),

  // ------------------------------------------------------------------- Node.js
  q(
    'node-event-driven',
    'Node.js',
    'easy',
    'Why is Node.js described as event-driven and non-blocking?',
    'Node runs JavaScript on a single thread and uses an event loop. Instead of waiting for slow operations such as file or network I/O, it hands them to the system and continues running other code, then runs a callback when the result is ready. This lets one process handle many concurrent connections efficiently, but CPU-heavy work can block it.',
    ['single thread|single-threaded', 'event loop', 'non-blocking|nonblocking|asynchronous', 'i/o|io|file|network', 'callback', 'concurrent|many connections|scalable', 'cpu'],
    'Mention that Node is great for I/O-heavy apps and weak for heavy CPU work unless you use worker threads.'
  ),
  q(
    'node-middleware',
    'Node.js',
    'easy',
    'What is middleware in Express?',
    'Middleware is a function that runs between the incoming request and the final route handler. It receives the request, the response and a next function, and can read or change them, end the response, or call next to pass control onward. Common examples are logging, parsing JSON, authentication, CORS and error handling.',
    ['function', 'request', 'response', 'next', 'authentication|auth', 'logging|logger', 'error handling|error', 'order'],
    'Mention that order matters and that error middleware takes four arguments.'
  ),
  q(
    'node-jwt-auth',
    'Node.js',
    'medium',
    'How does JWT authentication work?',
    'After a user logs in with valid credentials, the server signs a JSON Web Token containing the user id and an expiry with a secret key and sends it to the client. The client sends it in the Authorization header on later requests. The server verifies the signature and expiry without storing a session, then loads the user. Passwords should be hashed and tokens kept short-lived.',
    ['login|credentials', 'token', 'sign|signed|signature', 'secret', 'authorization header|header|bearer', 'verify', 'expiry|expire|expiration', 'stateless|no session|session', 'hash|bcrypt'],
    'Mention where you store the token and the trade-offs between localStorage and httpOnly cookies.'
  ),
  q(
    'node-async-errors',
    'Node.js',
    'medium',
    'How do you handle errors in async Express routes?',
    'Wrap async handlers in try/catch or a small asyncHandler wrapper so rejected promises are passed to next. Then a single central error-handling middleware with four arguments formats a consistent JSON response and status code. Use custom error classes for known cases, never leak stack traces in production, and handle unhandled rejections at process level.',
    ['try catch|try/catch|catch', 'async', 'next', 'middleware', 'central|centralized|single', 'status code|status', 'unhandled|rejection', 'stack trace|production'],
    'Mention operational errors vs programmer errors.'
  ),
  q(
    'node-streams',
    'Node.js',
    'medium',
    'What are streams in Node.js and why are they useful?',
    'Streams let you process data piece by piece as it arrives instead of loading it all into memory. There are readable, writable, duplex and transform streams. They are useful for large files, uploads, downloads and network data because they use little memory and start sending output early. pipe connects streams and handles backpressure.',
    ['chunk|piece|piece by piece', 'memory', 'readable', 'writable', 'transform|duplex', 'pipe', 'backpressure', 'large file|large|file'],
    'Use an example like streaming a large file download instead of reading it fully with readFile.'
  ),
  q(
    'node-cpu-blocking',
    'Node.js',
    'hard',
    'How do you avoid blocking the event loop with CPU-heavy work?',
    'Since Node has one main thread, heavy computation blocks every other request. Move it off the main thread using worker threads, a child process, or a separate job queue and worker service such as BullMQ. You can also break work into smaller chunks, use native or async libraries, or cache results. Scaling with the cluster module adds more processes.',
    ['single thread|main thread|one thread', 'block', 'worker thread|worker', 'child process', 'queue|job', 'cluster', 'chunk|break|split', 'cache'],
    'Mention how you would detect the problem, for example event loop lag monitoring.'
  ),

  // ----------------------------------------------------------------- Databases
  q(
    'db-sql-nosql',
    'Databases',
    'easy',
    'What are the differences between SQL and NoSQL databases?',
    'SQL databases store data in tables with a fixed schema and use relationships and joins, with strong ACID guarantees. NoSQL databases such as MongoDB store flexible documents, key-value pairs, graphs or wide columns, and usually scale horizontally more easily. Choose SQL for structured relational data and transactions, and NoSQL for flexible or fast-changing data at large scale.',
    ['table', 'schema', 'join|relationship|relational', 'acid|transaction', 'document|key-value|flexible', 'horizontal|scale', 'mongodb'],
    'Avoid saying one is better; explain when you would choose each.'
  ),
  q(
    'db-indexes',
    'Databases',
    'medium',
    'What is a database index and what are its trade-offs?',
    'An index is a separate data structure, usually a B-tree, that lets the database find rows without scanning the whole table, which makes reads and sorting much faster. The trade-off is that indexes use extra storage and slow down writes because they must be updated on every insert, update and delete. Index columns used often in filters, joins and sorting.',
    ['data structure|b-tree|tree', 'scan|full scan|table scan', 'faster|speed|performance', 'read|query', 'write|insert|update', 'storage|space', 'filter|where|join|sort'],
    'Mention compound indexes and checking query plans with EXPLAIN.'
  ),
  q(
    'db-acid',
    'Databases',
    'medium',
    'What does ACID mean in databases?',
    'ACID describes reliable transactions. Atomicity means all steps happen or none do. Consistency means a transaction moves the database from one valid state to another and respects rules. Isolation means concurrent transactions do not interfere with each other. Durability means that once committed, data survives crashes.',
    ['atomicity|atomic', 'consistency|consistent', 'isolation|isolated', 'durability|durable', 'transaction', 'commit', 'crash'],
    'Use a bank transfer as the example.'
  ),
  q(
    'db-normalization',
    'Databases',
    'medium',
    'What is normalization and when might you denormalize?',
    'Normalization organizes data into separate related tables to reduce duplication and update anomalies, for example splitting customers and orders. It keeps data consistent and saves space. Denormalization deliberately duplicates some data to avoid expensive joins and speed up reads, which is common in read-heavy systems and in document databases, at the cost of more complex updates.',
    ['duplicate|duplication|redundancy', 'table', 'anomal|inconsisten|consistency', 'join', 'denormalize|denormalization', 'read', 'trade-off|tradeoff|cost'],
    'Say it is a trade-off between write consistency and read performance.'
  ),
  q(
    'db-mongo-aggregation',
    'Databases',
    'medium',
    'What is the MongoDB aggregation pipeline?',
    'The aggregation pipeline processes documents through a sequence of stages, where each stage transforms the output of the previous one. Common stages are $match to filter, $group to compute totals or averages, $sort, $project to shape fields, $lookup to join collections and $limit. It is used for reports and analytics directly in the database.',
    ['stage', 'pipeline', '$match|match|filter', '$group|group', '$sort|sort', '$project|project', '$lookup|lookup|join', 'analytics|report'],
    'Give a small example such as grouping orders by user and summing the total.'
  ),
  q(
    'db-joins',
    'Databases',
    'easy',
    'What are the different types of SQL joins?',
    'A join combines rows from two tables using a related column. INNER JOIN returns only rows that match in both tables. LEFT JOIN returns all rows from the left table plus matches from the right, with nulls where there is no match. RIGHT JOIN is the reverse, and FULL OUTER JOIN returns all rows from both tables.',
    ['inner join|inner', 'left join|left', 'right join|right', 'full outer|full', 'match', 'null', 'column|key|foreign key'],
    'Use two simple tables such as users and orders to explain left versus inner.'
  ),

  // ------------------------------------------------------------------ HTML/CSS
  q(
    'css-box-model',
    'HTML & CSS',
    'easy',
    'Explain the CSS box model.',
    'Every element is a rectangular box made of content, padding, border and margin, from the inside out. Padding is space inside the border, and margin is space outside it. By default width covers only the content, but box-sizing: border-box makes width include padding and border, which makes layouts easier to predict.',
    ['content', 'padding', 'border', 'margin', 'box-sizing|border-box', 'width'],
    'Mention that you usually set box-sizing: border-box globally.'
  ),
  q(
    'css-flex-grid',
    'HTML & CSS',
    'medium',
    'When would you use Flexbox and when would you use CSS Grid?',
    'Flexbox is one-dimensional and lays items out in a single row or column, good for navbars, toolbars and centring content. Grid is two-dimensional and controls rows and columns together, good for page layouts and card galleries. They work well together: grid for the overall layout and flexbox for components inside it.',
    ['flexbox|flex', 'grid', 'one-dimensional|one dimension|row or column|single row', 'two-dimensional|two dimension|rows and columns', 'layout', 'together|combine'],
    'Say that the choice is content-out (flex) versus layout-in (grid).'
  ),
  q(
    'css-specificity',
    'HTML & CSS',
    'medium',
    'How does CSS specificity work?',
    'When several rules target the same element, the browser uses specificity to decide which wins. Inline styles beat IDs, IDs beat classes, attributes and pseudo-classes, and those beat element selectors. If specificity is equal, the rule that appears later wins. !important overrides normal rules and should be avoided.',
    ['specificity', 'inline', 'id', 'class', 'element', 'later|order|cascade', 'important'],
    'Mention keeping selectors low-specificity and flat to avoid override wars.'
  ),
  q(
    'html-semantic',
    'HTML & CSS',
    'easy',
    'What is semantic HTML and why does it matter?',
    'Semantic HTML uses elements that describe their meaning, such as header, nav, main, article, section and footer, instead of generic div tags. It improves accessibility because screen readers understand the structure, helps SEO, and makes code easier to read and maintain.',
    ['semantic', 'header|nav|main|article|section|footer', 'div', 'accessibility|screen reader', 'seo|search engine', 'readable|maintain|maintainable'],
    'Link it to accessibility and mention landmarks for screen readers.'
  ),
  q(
    'css-position',
    'HTML & CSS',
    'medium',
    'Explain the CSS position values: static, relative, absolute, fixed and sticky.',
    'static is the default normal flow. relative keeps the element in flow but lets you offset it and makes it a reference for absolute children. absolute removes it from the flow and positions it relative to the nearest positioned ancestor. fixed positions it relative to the viewport and it stays during scroll. sticky switches between relative and fixed depending on scroll position.',
    ['static', 'relative', 'absolute', 'fixed', 'sticky', 'viewport', 'ancestor|parent', 'flow'],
    'Mention the classic pattern of a relative parent with an absolute child.'
  ),
  q(
    'css-responsive',
    'HTML & CSS',
    'easy',
    'How do you build a responsive layout?',
    'Use a mobile-first approach with the viewport meta tag, flexible units such as percentages, rem and fr instead of fixed pixels, and flexible layouts with flexbox or grid. Use media queries to adapt styles at breakpoints, and make images scale with max-width: 100%. Test on real devices and different screen sizes.',
    ['mobile-first|mobile first', 'viewport', 'media quer', 'flexbox|grid|flexible', 'rem|percent|relative unit|fr', 'breakpoint', 'image|max-width', 'test'],
    'Describe how you pick breakpoints from content, not device names.'
  ),

  // -------------------------------------------------------- Data structures/DSA
  q(
    'dsa-array-linkedlist',
    'Data Structures',
    'easy',
    'What is the difference between an array and a linked list?',
    'An array stores elements in contiguous memory, so access by index is O(1), but inserting or deleting in the middle is O(n) because elements must shift. A linked list stores nodes connected by pointers, so inserting or deleting at a known node is O(1), but access by position is O(n) and it uses extra memory for pointers.',
    ['contiguous|continuous', 'index', 'o(1)|constant', 'o(n)|linear', 'node', 'pointer|reference', 'insert|insertion', 'delete|deletion', 'memory'],
    'Compare access, insertion and memory in a quick table-like answer.'
  ),
  q(
    'dsa-big-o',
    'Data Structures',
    'easy',
    'What is Big-O notation and why does it matter?',
    'Big-O describes how an algorithm running time or memory use grows as the input size grows, focusing on the worst case and ignoring constants. Examples are O(1) constant, O(log n) logarithmic like binary search, O(n) linear, O(n log n) for efficient sorting and O(n squared) for nested loops. It helps compare solutions and pick one that scales.',
    ['growth|grows|scale', 'input size|input', 'worst case|upper bound', 'constant', 'linear', 'logarithmic|log n', 'quadratic|n squared|nested loop', 'time|space|memory'],
    'Give two or three examples and mention both time and space complexity.'
  ),
  q(
    'dsa-hash-table',
    'Data Structures',
    'medium',
    'How does a hash table work?',
    'A hash table stores key-value pairs. A hash function converts the key into an index in an underlying array, giving average O(1) insert, lookup and delete. Different keys can produce the same index, which is a collision, handled by chaining with linked lists or by open addressing. A good hash function and resizing keep operations fast; the worst case is O(n).',
    ['key', 'value', 'hash function|hash', 'index|array|bucket', 'o(1)|constant', 'collision', 'chaining|open addressing', 'resize|load factor', 'worst case|o(n)'],
    'Mention that JavaScript Map and objects are hash table based.'
  ),
  q(
    'dsa-stack-queue',
    'Data Structures',
    'easy',
    'What is the difference between a stack and a queue?',
    'A stack is last in, first out: you push and pop from the same end, like a pile of plates. It is used for undo, recursion and the call stack, and for matching brackets. A queue is first in, first out: you enqueue at the back and dequeue from the front, like a line of people. It is used for task scheduling, buffers and breadth-first search.',
    ['stack', 'queue', 'lifo|last in first out|last in, first out', 'fifo|first in first out|first in, first out', 'push', 'pop', 'enqueue|dequeue', 'undo|recursion|call stack|bfs|breadth|schedul'],
    'Give one real-world use for each.'
  ),
  q(
    'dsa-binary-search',
    'Data Structures',
    'medium',
    'How does binary search work and what is its complexity?',
    'Binary search finds a value in a sorted array by repeatedly comparing the target with the middle element and discarding half of the remaining range: go left if the target is smaller and right if larger. It takes O(log n) time and O(1) space when done iteratively. It only works on sorted data.',
    ['sorted', 'middle|mid', 'half', 'compare', 'left|right', 'o(log n)|log n|logarithmic', 'o(1)|iterative'],
    'Mention off-by-one pitfalls and calculating mid as low + (high - low) / 2.'
  ),
  q(
    'dsa-bfs-dfs',
    'Data Structures',
    'medium',
    'What is the difference between BFS and DFS?',
    'Breadth-first search explores a graph level by level using a queue, so it finds the shortest path in an unweighted graph. Depth-first search goes as deep as possible along one branch before backtracking, using a stack or recursion, and is useful for cycle detection, topological sorting and exploring all paths. Both take O(V + E) time.',
    ['breadth', 'depth', 'queue', 'stack|recursion', 'level', 'shortest path', 'backtrack|deep', 'o(v + e)|v + e|vertices and edges|linear', 'graph|tree'],
    'State when you would pick each, for example BFS for shortest path in unweighted graphs.'
  ),

  // ------------------------------------------------------------- System design
  q(
    'sd-load-balancer',
    'System Design',
    'easy',
    'What is a load balancer and why is it used?',
    'A load balancer sits in front of several servers and distributes incoming requests among them using algorithms like round robin, least connections or hashing. It improves availability and throughput, removes a single point of failure through health checks that stop sending traffic to unhealthy servers, and lets you scale horizontally by adding servers.',
    ['distribute|spread|balance', 'server', 'round robin|least connection|algorithm', 'availability|reliability', 'health check', 'single point of failure', 'horizontal|scale|scaling'],
    'Mention layer 4 versus layer 7 balancing if you want to stand out.'
  ),
  q(
    'sd-caching',
    'System Design',
    'medium',
    'How does caching improve performance, and what are common caching strategies?',
    'Caching stores frequently used data in fast memory such as Redis or a CDN so repeated requests avoid slower databases or computations, reducing latency and load. Common strategies are cache-aside, write-through and write-back. The hard parts are expiry with TTL, eviction policies like LRU, and cache invalidation so users do not see stale data.',
    ['cache|caching', 'redis|memory|cdn', 'latency|faster|performance', 'database', 'cache-aside|write-through|write-back|strategy', 'ttl|expiry|expire', 'lru|eviction', 'invalidation|stale'],
    'Always mention invalidation and staleness; interviewers listen for it.'
  ),
  q(
    'sd-scaling',
    'System Design',
    'easy',
    'What is the difference between horizontal and vertical scaling?',
    'Vertical scaling means adding more power such as CPU, RAM or disk to a single machine; it is simple but has a hardware limit and is a single point of failure. Horizontal scaling means adding more machines and spreading the load, usually behind a load balancer. It scales further and improves availability but needs stateless services and more complexity.',
    ['vertical', 'horizontal', 'cpu|ram|more power|bigger machine', 'more machines|more servers|add servers|instances', 'limit', 'load balancer', 'stateless|complexity|availability'],
    'Say that most large systems scale horizontally and keep services stateless.'
  ),
  q(
    'sd-url-shortener',
    'System Design',
    'hard',
    'How would you design a URL shortener?',
    'Clarify requirements first: shorten a link, redirect quickly, and handle high read traffic. Generate a unique short code, for example a base62 encoding of an auto-increment id or a random key checked for collisions, and store the mapping in a database. Redirects read from a cache such as Redis for speed. Add expiry, analytics, rate limiting, and scale with replicas, sharding and a load balancer.',
    ['requirement', 'unique|short code|key', 'base62|hash|encode|encoding', 'database|store|mapping', 'cache|redis', 'redirect', 'collision', 'scale|shard|replica|load balancer', 'rate limit|analytics|expiry'],
    'Start with requirements and estimates, then draw the API, data model and scaling plan.'
  ),
  q(
    'sd-rate-limiting',
    'System Design',
    'medium',
    'What is rate limiting and how can it be implemented?',
    'Rate limiting restricts how many requests a client can make in a time window, protecting services from abuse, overload and brute-force attacks. Common algorithms are fixed window, sliding window, token bucket and leaky bucket. It is usually implemented at an API gateway or middleware with counters in a fast store like Redis, returning HTTP 429 Too Many Requests.',
    ['limit', 'requests', 'window|time window', 'abuse|overload|brute|protect', 'token bucket|leaky bucket|sliding window|fixed window', 'redis|counter', '429|too many requests', 'gateway|middleware'],
    'Describe the token bucket algorithm in two sentences.'
  ),
  q(
    'sd-cap',
    'System Design',
    'hard',
    'Explain the CAP theorem.',
    'The CAP theorem says that during a network partition a distributed data store must choose between consistency and availability. Consistency means every read sees the latest write, availability means every request gets a response, and partition tolerance means the system keeps working despite network failures. Since partitions are unavoidable, the real choice is CP or AP.',
    ['consistency', 'availability', 'partition', 'distributed', 'network', 'cp|ap|choose|trade-off|tradeoff', 'latest write|latest'],
    'Mention that it only applies during a partition, and give a CP and an AP example.'
  ),

  // --------------------------------------------------------------- Behavioral
  q(
    'beh-about-yourself',
    'Behavioral',
    'easy',
    'Tell me about yourself.',
    'Give a short professional summary in three parts: who you are now (your background and skills), what you have done (projects, internship or education with one proof point), and why you are excited about this role and company. Keep it to one to two minutes and relevant to the job rather than your whole life story.',
    ['background|education|experience', 'skill', 'project|internship|work', 'role|position|job', 'company|team', 'goal|passion|excited|interested'],
    'Use present, past, future. End by linking your interests to the role.'
  ),
  q(
    'beh-strengths-weakness',
    'Behavioral',
    'easy',
    'What are your strengths and weaknesses?',
    'Pick two or three strengths that match the job and support each with a short example. For a weakness, choose a real but non-critical one, show self-awareness, and explain concrete steps you are taking to improve and the progress so far. Avoid clichés like "I work too hard".',
    ['strength', 'example', 'weakness', 'improve|improving|improvement', 'self-aware|aware|honest', 'steps|working on|learning', 'relevant|job|role'],
    'Show growth: a weakness plus what you are doing about it.'
  ),
  q(
    'beh-conflict',
    'Behavioral',
    'medium',
    'Tell me about a time you had a conflict with a teammate. How did you handle it?',
    'Describe the situation briefly and neutrally, your responsibility, then the actions: you listened to their view, stayed respectful, focused on the shared goal, and agreed on a compromise or asked a lead to help. End with the result and what you learned about communication.',
    STAR_KEYWORDS.concat(['listen|listened|understand', 'respect|calm|communicat']),
    STAR_TIP
  ),
  q(
    'beh-failure',
    'Behavioral',
    'medium',
    'Tell me about a time you failed or made a mistake.',
    'Choose a genuine mistake of modest size. Explain the situation, what went wrong and your part in it without blaming others, the actions you took to fix it and prevent it from happening again, and the lesson you learned. Interviewers look for ownership and growth, not perfection.',
    STAR_KEYWORDS.concat(['ownership|responsib|my mistake|i should', 'prevent|process|improve']),
    STAR_TIP
  ),
  q(
    'beh-why-hire',
    'Behavioral',
    'easy',
    'Why should we hire you?',
    'Connect your skills to the needs of the role. Name two or three relevant strengths with proof such as projects or results, show you learn fast and work well in a team, and explain why you are interested in this company specifically. Be confident and specific without exaggerating or comparing yourself to other candidates.',
    ['skill', 'role|job|position', 'project|result|experience|proof', 'learn', 'team', 'company', 'value|contribute|contribution'],
    'Reread the job description and mirror its top three needs.'
  ),
  q(
    'beh-pressure',
    'Behavioral',
    'medium',
    'Describe a time you worked under a tight deadline or pressure.',
    'Set the scene: the deadline and what was at stake. Explain your task, how you prioritised, broke the work into steps, communicated with the team or stakeholders, and asked for help when needed. Finish with the outcome, such as delivering on time with quality, and what you would do again or differently.',
    STAR_KEYWORDS.concat(['prioriti', 'communicat|stakeholder|team']),
    STAR_TIP
  ),
];

module.exports = questions;
