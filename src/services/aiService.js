// Smart Offline AI — No API key needed, works forever for free

const KNOWLEDGE_BASE = {
  "bubble sort": {
    what: `Bubble Sort is the simplest sorting algorithm. It repeatedly compares two neighboring elements and swaps them if they are in the wrong order. After each full pass, the largest unsorted element "bubbles up" to its correct position — just like air bubbles rising to the top of water.`,
    example: `Real world analogy: Imagine you have a row of students sorted by height. You walk along the row, and whenever you find a taller student standing before a shorter one, you swap them. You keep doing this until no more swaps are needed.`,
    complexity: `Time Complexity: Best case O(n) when already sorted. Average and worst case O(n²) because of nested loops. Space complexity is O(1) — it sorts in place without extra memory.`,
    why: `Bubble Sort is taught first because it is the easiest to understand and visualize. In real industry you would use faster algorithms like Merge Sort or Quick Sort, but Bubble Sort teaches the core concept of comparison and swapping.`,
    code: `Python code:\nfor i in range(n):\n  for j in range(n-i-1):\n    if arr[j] > arr[j+1]:\n      arr[j], arr[j+1] = arr[j+1], arr[j]`,
    improve: `To make Bubble Sort better, add a flag that stops early if no swaps happened in a full pass. This makes the best case O(n) instead of always running all loops.`,
  },

  "binary search tree": {
    what: `A Binary Search Tree is a tree where every node follows one simple rule: all values in the left subtree are smaller than the node, and all values in the right subtree are larger. This rule makes searching very fast because at each node you eliminate half the remaining possibilities.`,
    example: `Real world analogy: Think of a dictionary. When you search for a word, you open the middle, see if your word comes before or after, then look in only that half. A BST does exactly this — at each node it asks "go left or go right?" and eliminates half the tree each time.`,
    complexity: `Time Complexity: Search, Insert, and Delete are all O(log n) on a balanced tree. In the worst case if the tree becomes a straight line, it degrades to O(n). Space complexity is O(n) for storing n nodes.`,
    why: `BSTs are used in databases, file systems, and anywhere you need fast search. They are the foundation for more advanced trees like AVL Trees and Red-Black Trees which keep themselves balanced automatically.`,
    code: `Python insert:\ndef insert(root, val):\n  if not root: return Node(val)\n  if val < root.val: root.left = insert(root.left, val)\n  else: root.right = insert(root.right, val)\n  return root`,
    improve: `A regular BST can become unbalanced and slow. AVL Trees and Red-Black Trees solve this by automatically rotating nodes to keep the tree balanced after every insert or delete.`,
  },

  "cpu scheduling": {
    what: `CPU Scheduling decides which process runs on the CPU at any given time. Since multiple processes compete for the CPU, the OS uses scheduling algorithms to decide the order — balancing fairness, speed, and efficiency.`,
    example: `Real world analogy: A hospital emergency room uses scheduling. Critical patients get seen first (Priority Scheduling). A normal clinic serves patients in order of arrival (FCFS). A teacher giving each student exactly 2 minutes to ask questions is Round Robin scheduling.`,
    complexity: `FCFS is simplest but causes convoy effect. SJF minimizes average waiting time but can starve long processes. Round Robin is fairest — no process waits too long, but has overhead from context switching.`,
    why: `CPU Scheduling directly affects how responsive and fast a computer feels. Poor scheduling means some programs freeze while others run. Good scheduling is why you can play music, browse the web, and run programs all at the same time.`,
    code: `FCFS simply sorts by arrival time:\nprocesses.sort(key=lambda p: p.arrival_time)\nfor process in processes:\n    run(process)`,
    improve: `Modern operating systems use Multilevel Queue Scheduling combining multiple algorithms — real-time tasks get highest priority, interactive tasks get Round Robin, and background tasks get FCFS.`,
  },

  fcfs: {
    what: `First Come First Served is the simplest CPU scheduling algorithm. Processes are executed in the exact order they arrive in the ready queue. Like a real queue — whoever arrives first gets served first, no matter how long they take.`,
    example: `Real world analogy: A single checkout line at a grocery store. The first customer in line gets served first regardless of how many items they have. If someone with 100 items is first, everyone behind them waits — this is called the convoy effect.`,
    complexity: `FCFS has zero overhead — no complex calculations needed. But average waiting time can be very high if a long process arrives first. Best case when shortest job arrives first. Worst case when longest job arrives first.`,
    why: `FCFS is used in simple batch processing systems where all jobs are equal priority and response time does not matter much. It is never used for interactive systems because it can make short tasks wait a very long time.`,
    code: `Sort by arrival time and run in order:\nprocesses.sort(key=lambda p: p.arrival)\ntime = 0\nfor p in processes:\n    time = max(time, p.arrival)\n    p.start = time\n    time += p.burst`,
    improve: `The main problem with FCFS is the convoy effect. SJF solves this by always picking the shortest available job next, dramatically reducing average waiting time.`,
  },

  sjf: {
    what: `Shortest Job First picks the process with the smallest burst time from all currently available processes. It is proven to give the minimum average waiting time among all non-preemptive scheduling algorithms.`,
    example: `Real world analogy: A smart cashier at a grocery store who, when multiple people are waiting, calls forward the customer with the fewest items first. Everyone gets done faster on average — though the person with the full cart might wait a long time.`,
    complexity: `SJF gives optimal average waiting time. But it requires knowing burst times in advance which is difficult in practice. Long processes can starve if short processes keep arriving — they may never get CPU time.`,
    why: `SJF is theoretically optimal for minimizing average waiting time. In practice operating systems estimate burst time using past behavior. It is used in batch systems where job lengths are known in advance.`,
    code: `Pick shortest available process:\navailable = [p for p in processes if p.arrival <= time]\navailable.sort(key=lambda p: p.burst)\nnext_process = available[0]`,
    improve: `Preemptive SJF called SRTF — Shortest Remaining Time First — can interrupt a running process if a new shorter one arrives. This gives even better average waiting time but more context switches.`,
  },

  "round robin": {
    what: `Round Robin gives each process a fixed time slice called quantum. When a process uses its quantum it goes back to the end of the queue. This continues until all processes finish. It is the fairest scheduling algorithm — no process waits too long.`,
    example: `Real world analogy: A teacher in a classroom gives each student exactly 2 minutes to present. After 2 minutes the student sits down and the next one goes. If a student is not done they wait for their next turn. Every student gets equal attention.`,
    complexity: `Performance depends heavily on quantum size. Too small means too many context switches and overhead. Too large means it behaves like FCFS. The ideal quantum is slightly larger than the typical interaction time.`,
    why: `Round Robin is used in all modern interactive operating systems including Windows, Linux and Mac. It ensures the system stays responsive — no single program can freeze everything else by hogging the CPU.`,
    code: `Give each process a time slice:\nwhile queue:\n    process = queue.pop(0)\n    run(process, min(quantum, process.remaining))\n    process.remaining -= quantum\n    if process.remaining > 0:\n        queue.append(process)`,
    improve: `The main challenge is choosing the right quantum. Too small wastes time on switching. Too large hurts response time. Modern systems use dynamic quantum — adjusting based on system load and process behavior.`,
  },

  sorting: {
    what: `Sorting means arranging elements in a specific order — usually ascending or descending. It is one of the most fundamental operations in computer science. Almost every application needs sorting — search results, leaderboards, file systems, databases.`,
    example: `Real world analogy: Sorting your bookshelf alphabetically. Or arranging playing cards in your hand from lowest to highest. The algorithm is the strategy you use — do you pick one card at a time, or do you repeatedly swap neighbors?`,
    complexity: `Different algorithms have different speeds. Bubble Sort and Insertion Sort are O(n²) — slow for large data. Merge Sort and Quick Sort are O(n log n) — much faster. The best possible comparison sort is O(n log n).`,
    why: `Sorted data makes everything faster. Searching a sorted list takes O(log n) instead of O(n). Databases use sorting to process queries faster. Operating systems sort processes by priority. It is everywhere.`,
    code: `Python has built-in sorting:\narr.sort()  # sorts in place\nsorted(arr)  # returns new sorted list\n# Both use Timsort which is O(n log n)`,
    improve: `For very large datasets use external sorting — sort chunks that fit in memory then merge them. For specific data like integers in a range, Counting Sort runs in O(n) — faster than any comparison sort.`,
  },

  default: {
    what: `This is a fundamental concept in computer science and engineering. It forms the building block for many advanced topics and real world systems.`,
    example: `Real world analogy: Think of how this concept applies to everyday situations — organizing files, managing traffic, routing packages. The same logic that solves everyday problems is what computer science algorithms formalize and optimize.`,
    complexity: `The efficiency of algorithms is measured in Big O notation. O(1) is instant, O(log n) is very fast, O(n) is linear, O(n²) is slow for large inputs. Always aim for the lowest complexity possible.`,
    why: `Understanding core CS concepts helps you write faster code, design better systems, and solve problems that seem impossible at first. Every great software product is built on these fundamentals.`,
    code: `Always start with the simplest solution first:\n1. Make it work\n2. Make it correct\n3. Make it fast\nDo not optimize prematurely.`,
    improve: `To go deeper on any topic: practice implementing it from scratch, then solve related problems on LeetCode or HackerRank, then study how real systems use it in production.`,
  },
};

// Find best matching topic from knowledge base
function findTopic(userMessage, topic) {
  const text = (userMessage + " " + topic).toLowerCase();

  if (text.includes("bubble")) return "bubble sort";
  if (text.includes("binary search tree") || text.includes("bst"))
    return "binary search tree";
  if (text.includes("round robin")) return "round robin";
  if (text.includes("fcfs") || text.includes("first come")) return "fcfs";
  if (text.includes("sjf") || text.includes("shortest job")) return "sjf";
  if (text.includes("cpu") || text.includes("schedul")) return "cpu scheduling";
  if (text.includes("sort")) return "sorting";
  return "default";
}

// Find best answer type from user question
function findAnswerType(userMessage) {
  const text = userMessage.toLowerCase();

  if (
    text.includes("what is") ||
    text.includes("explain") ||
    text.includes("simply") ||
    text.includes("define")
  )
    return "what";
  if (
    text.includes("example") ||
    text.includes("analogy") ||
    text.includes("real world") ||
    text.includes("like")
  )
    return "example";
  if (
    text.includes("complexity") ||
    text.includes("time") ||
    text.includes("big o") ||
    text.includes("fast") ||
    text.includes("slow")
  )
    return "complexity";
  if (
    text.includes("why") ||
    text.includes("important") ||
    text.includes("use") ||
    text.includes("purpose")
  )
    return "why";
  if (
    text.includes("code") ||
    text.includes("implement") ||
    text.includes("write") ||
    text.includes("python") ||
    text.includes("program")
  )
    return "code";
  if (
    text.includes("improve") ||
    text.includes("better") ||
    text.includes("optimize") ||
    text.includes("advance")
  )
    return "improve";
  return "what";
}

// Main function — called from AiTutor component
export async function askAI(messages, topic, currentStep) {
  // Get the last user message
  const lastUserMessage =
    messages.filter((m) => m.role === "user").slice(-1)[0]?.content || "";

  // Small delay to feel natural
  await new Promise((resolve) => setTimeout(resolve, 600));

  // Find matching topic and answer type
  const matchedTopic = findTopic(lastUserMessage, topic);
  const answerType = findAnswerType(lastUserMessage);

  const knowledge = KNOWLEDGE_BASE[matchedTopic] || KNOWLEDGE_BASE["default"];
  const answer = knowledge[answerType] || knowledge["what"];

  // Add a contextual intro based on current step
  const stepContext =
    currentStep && currentStep.length > 10
      ? `\n\n📍 Looking at your current step: this is exactly where ${matchedTopic} gets interesting!`
      : "";

  return answer + stepContext;
}
