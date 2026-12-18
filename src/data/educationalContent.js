export const ALGORITHMS_DATA = [
  {
    id: 'insert',
    title: 'INSERT(value)',
    complexity: 'O(1) amortized (O(K) on split)',
    summary:
      'Inserts an integer at the end of the list while preserving insertion order. When the tail node is full (size == K), it splits into two balanced nodes.',
    steps: [
      'If the list is empty (head == NULL), allocate Node 1, place value at elements[0], set size = 1, and point head and tail to Node 1.',
      'Otherwise inspect the tail node. If tail.size < K, store value at tail.elements[tail.size], increment tail.size, and finish in O(1).',
      'If tail.size == K (overflow), create a temporary sequence of all K elements + value (length K + 1).',
      'Choose splitPoint = ceil(K / 2). Keep the first splitPoint elements in the current tail node.',
      'Allocate a new node, move the remaining elements into it, and update prev / next and tail pointers.',
    ],
    pseudocode: `function INSERT(list, value):
  if list.head == NULL:
    node = new UDLLNode(K)
    node.elements[0] = value
    node.size = 1
    list.head = list.tail = node
    return

  if list.tail.size < K:
    list.tail.elements[list.tail.size] = value
    list.tail.size += 1
  else:
    // Tail node is full -> Split
    combined = list.tail.elements[0..K-1] + [value]
    splitPoint = ceil(K / 2)
    list.tail.elements[0..splitPoint-1] = combined[0..splitPoint-1]
    list.tail.size = splitPoint

    newNode = new UDLLNode(K)
    newNode.elements = combined[splitPoint..K]
    newNode.size = (K + 1) - splitPoint
    list.tail.next = newNode
    newNode.prev = list.tail
    list.tail = newNode`,
  },
  {
    id: 'delete',
    title: 'DELETE(value)',
    complexity: 'O(N/K + K)',
    summary:
      'Locates the first matching occurrence of value, removes it, shifts trailing elements left inside that node, and rebalances via Merge or Redistribution if size drops below ceil(K / 2).',
    steps: [
      'Traverse nodes from head to find the first occurrence of value.',
      'If not found, return failure without altering the list.',
      'Remove the element at local index i and shift elements[i+1 .. size-1] one position left; decrement size.',
      'If this was the only node and size == 0, deallocate it and set head = tail = NULL.',
      'If nodeCount > 1 and node.size < ceil(K / 2), inspect an adjacent neighbor (next, or prev if tail).',
      'If node.size + neighbor.size <= K, MERGE both nodes into one and relink pointers. Otherwise REDISTRIBUTE elements from the neighbor so both satisfy minimum occupancy.',
    ],
    pseudocode: `function DELETE(list, value):
  node = list.head
  while node != NULL:
    idx = findIndexInNode(node, value)
    if idx != -1: break
    node = node.next
  if node == NULL: return NOT_FOUND

  shiftLeft(node.elements, idx, node.size)
  node.size -= 1

  if list.nodeCount == 1 and node.size == 0:
    list.head = list.tail = NULL
    return SUCCESS

  minOcc = ceil(K / 2)
  if list.nodeCount > 1 and node.size < minOcc:
    neighbor = (node.next != NULL) ? node.next : node.prev
    if node.size + neighbor.size <= K:
      MERGE(list, node, neighbor)
    else:
      REDISTRIBUTE(node, neighbor, minOcc)
  return SUCCESS`,
  },
  {
    id: 'search',
    title: 'SEARCH(value)',
    complexity: 'O(N)',
    summary:
      'Scans each node sequentially from head to tail, returning the zero-based global position of the first match or -1 if absent. Cache-friendly contiguous scanning makes it faster in practice than standard linked lists.',
    steps: [
      'Initialize globalIndex = 0 and curr = head.',
      'For each node curr, scan elements[0 .. curr.size - 1] linearly.',
      'If elements[i] == value, immediately return globalIndex.',
      'Otherwise increment globalIndex for each non-matching slot and follow curr = curr.next.',
      'If curr reaches NULL, return -1.',
    ],
    pseudocode: `function SEARCH(list, value):
  curr = list.head
  globalIndex = 0
  while curr != NULL:
    for i = 0 to curr.size - 1:
      if curr.elements[i] == value:
        return globalIndex
      globalIndex += 1
    curr = curr.next
  return -1`,
  },
  {
    id: 'get',
    title: 'GET(index)',
    complexity: 'O(N / K)',
    summary:
      'Retrieves the element at a zero-based global index by jumping entire nodes of size up to K in one step, then performing O(1) array indexing inside the target node.',
    steps: [
      'Validate bounds: if index < 0 or index >= totalElements, return invalid index error.',
      'Start at curr = head with remaining = index.',
      'While remaining >= curr.size, subtract curr.size from remaining and advance curr = curr.next.',
      'Once remaining < curr.size, return curr.elements[remaining] directly in O(1).',
    ],
    pseudocode: `function GET(list, index):
  if index < 0 or index >= list.totalElements:
    return INVALID_INDEX
  curr = list.head
  remaining = index
  while curr != NULL:
    if remaining < curr.size:
      return curr.elements[remaining]
    remaining -= curr.size
    curr = curr.next`,
  },
  {
    id: 'split-merge',
    title: 'Node Split, Merge & Redistribution',
    complexity: 'O(K) local array work',
    summary:
      'The three structural balancing mechanisms that keep every node at least half-full (except when there is only one node), guaranteeing bounded pointer overhead.',
    steps: [
      'NODE SPLITTING: Triggered on overflow (size == K during insertion). Splits K+1 elements into ceil(K/2) in the original node and floor(K/2)+1 in the new node.',
      'NODE MERGING: Triggered on underflow (size < ceil(K/2) after deletion) when node.size + neighbor.size <= K. Combines both arrays into the left node and bypasses the right node.',
      'REDISTRIBUTION: Triggered on underflow when node.size + neighbor.size > K. Borrows element(s) from the adjacent node (front of next, or end of prev) to preserve insertion order.',
    ],
    pseudocode: `function MERGE(list, left, right):
  append right.elements[0..right.size-1] to left.elements
  left.size += right.size
  left.next = right.next
  if right.next != NULL:
    right.next.prev = left
  else:
    list.tail = left

function REDISTRIBUTE(node, neighbor, minOcc):
  while node.size < minOcc:
    if neighbor == node.next:
      move neighbor.elements[0] to end of node
      shift neighbor left
    else:
      move neighbor.elements[neighbor.size-1] to front of node`,
  },
];

export const COMPLEXITY_DATA = [
  {
    operation: 'INSERT(value)',
    timeBest: 'O(1)',
    timeAvg: 'O(1) amortized',
    timeWorst: 'O(K)',
    space: 'O(1) aux',
    explanation:
      'Most insertions simply append to the tail array in O(1). Only when the tail reaches capacity K does a split copy ceil(K/2) elements in O(K).',
  },
  {
    operation: 'DELETE(value)',
    timeBest: 'O(1)',
    timeAvg: 'O(N/K + K)',
    timeWorst: 'O(N/K + K)',
    space: 'O(1) aux',
    explanation:
      'Takes O(N/K) node hops to find the element, O(K) to shift remaining slots, and at most O(K) to merge or redistribute with an immediate neighbor.',
  },
  {
    operation: 'SEARCH(value)',
    timeBest: 'O(1)',
    timeAvg: 'O(N)',
    timeWorst: 'O(N)',
    space: 'O(1) aux',
    explanation:
      'Must inspect up to N elements linearly, but scans contiguous arrays inside each node—dramatically improving CPU L1/L2 cache hit rates over standard linked lists.',
  },
  {
    operation: 'GET(index)',
    timeBest: 'O(1)',
    timeAvg: 'O(N / K) fixed K · O(N / K + K) variable K',
    timeWorst: 'O(N / K) fixed K · O(N / K + K) variable K',
    space: 'O(1) aux',
    explanation:
      'Skips entire blocks of up to K elements per pointer hop (N/K hops). Under a fixed-capacity K assumption (K = constant), local indexing inside the target node is O(1), simplifying to O(N / K). When K is treated as a variable parameter (e.g., scanning or locating within a variable-capacity block), the total bound is written as O(N / K + K).',
  },
  {
    operation: 'DISPLAY() / Traversal',
    timeBest: 'O(N)',
    timeAvg: 'O(N)',
    timeWorst: 'O(N)',
    space: 'O(1) aux',
    explanation:
      'Visits all ceil(N/K) nodes and outputs every stored element sequentially in forward (or backward via prev) order.',
  },
];

export const COMPARISON_ROWS = [
  {
    criterion: 'Elements per Node / Block',
    array: 'All N elements in 1 contiguous block',
    ll: '1 element per node (SLL / DLL)',
    ull: 'Up to K elements per node',
    udll: 'Up to K elements per node (array)',
  },
  {
    criterion: 'Pointers per Node',
    array: '0 pointers (index-based)',
    ll: '1 (next) for SLL · 2 (prev, next) for DLL',
    ull: '1 (next) shared by K items',
    udll: '2 (prev, next) shared by K items',
  },
  {
    criterion: 'Pointer Memory Overhead',
    array: 'None (0 bytes)',
    ll: 'High (1–2 pointers per element)',
    ull: 'Low (~1/K pointers per element)',
    udll: 'Low (~2/K pointers per element)',
  },
  {
    criterion: 'CPU Cache Locality',
    array: 'Highest (100% contiguous)',
    ll: 'Poor (scattered heap nodes)',
    ull: 'High (contiguous array per node)',
    udll: 'High (contiguous array per node)',
  },
  {
    criterion: 'Traversal Direction',
    array: 'Bidirectional (index ± 1)',
    ll: 'Forward (SLL) · Bidirectional (DLL)',
    ull: 'Forward only (next)',
    udll: 'Bidirectional (Forward & Backward)',
  },
  {
    criterion: 'GET(index) Time',
    array: 'O(1) direct indexing',
    ll: 'O(N) linear pointer hops',
    ull: 'O(N / K) fixed K · O(N / K + K) variable K',
    udll: 'O(N / K) fixed K · O(N / K + K) variable K',
  },
  {
    criterion: 'Dynamic Resizing / Balancing',
    array: 'Expensive O(N) full reallocation',
    ll: 'O(1) single-node relink',
    ull: 'Split on overflow; Merge / Redistribute',
    udll: 'Split on overflow; Merge / Redistribute (both directions)',
  },
  {
    criterion: 'Implementation Complexity',
    array: 'Simple (static) / Moderate (dynamic)',
    ll: 'Simple (SLL) / Moderate (DLL)',
    ull: 'Moderate–Advanced',
    udll: 'Advanced (bidirectional pointers + array balancing)',
  },
];

export const ABOUT_PROJECT_DATA = {
  title: 'Unrolled Doubly Linked List',
  subject: 'Data Structures and Applications',
  objective:
    'To implement an efficient linked data structure in which each node stores multiple integer elements, reducing pointer overhead and improving memory locality.',
  problemStatement:
    'Conventional Singly and Doubly Linked Lists allocate a separate heap node and one or two memory pointers for every single data item. For large collections of integers, pointer overhead can exceed the size of the data itself and cause frequent CPU cache misses during traversal.',
  objectives: [
    'Store up to K integer values inside each doubly linked node to amortize pointer memory overhead by a factor of K.',
    'Support full bidirectional traversal using prev and next node pointers.',
    'Implement dynamic node splitting on overflow and node merging or element redistribution on underflow.',
    'Provide an interactive, step-by-step visualization engine suitable for both self-study and live faculty demonstrations.',
  ],
  features: [
    'Complete JavaScript implementation of INSERT, DELETE, SEARCH, GET, and DISPLAY with runtime pointer integrity verification.',
    'Dual workspace modes: Learning Mode (animated step-by-step reasoning) and Demonstration Mode (fast, clean faculty showcase).',
    'Dynamic capacity K adjustment (2–12), sample demonstration presets, and random data generation.',
    'Responsive multi-device UI across desktop, tablet, and mobile with Light, Dark, and Eye Comfort themes.',
  ],
  applications: [
    'Text editors & rope-like buffer management where characters/lines are stored in linked chunks.',
    'B-Tree leaf node chaining and database page/block storage engines.',
    'Cache-conscious sequence containers (similar to C++ std::deque or tiered lists).',
    'Memory allocators and high-throughput event queues needing fewer allocations.',
  ],
  advantages: [
    'Significantly lower pointer memory overhead compared to standard Doubly Linked Lists.',
    'Superior spatial cache locality because elements within a node occupy contiguous memory.',
    'Faster index lookup GET(index) in O(N/K) time by skipping whole blocks.',
    'Supports efficient backward and forward traversal via prev and next pointers.',
  ],
  limitations: [
    'More complex insertion/deletion logic due to array shifting, splitting, merging, and redistribution.',
    'Each node may retain unused empty array slots (internal fragmentation up to ~50% in worst case).',
    'Choosing K too small loses cache benefits; choosing K too large increases array shifting cost.',
  ],
  conclusion:
    'The Unrolled Doubly Linked List bridges the gap between contiguous arrays and linked structures. By storing small fixed-capacity arrays inside doubly linked nodes and enforcing a balanced occupancy policy (ceil(K/2)), it achieves high cache efficiency, low pointer overhead, and reliable O(N/K) indexed navigation.',
};
