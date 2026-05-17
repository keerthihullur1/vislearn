// =============================================
// CPU SCHEDULING ALGORITHMS
// Each function returns a gantt chart array
// and calculated times for each process
// =============================================

// FCFS — First Come First Served
// Processes run in the order they arrive
export function fcfs(processes) {
  const procs = [...processes].sort((a, b) => a.arrival - b.arrival);
  const gantt = [];
  let time = 0;

  procs.forEach((p) => {
    // If CPU is idle before this process arrives
    if (time < p.arrival) {
      gantt.push({ pid: "IDLE", start: time, end: p.arrival });
      time = p.arrival;
    }
    gantt.push({
      pid: p.pid,
      start: time,
      end: time + p.burst,
      color: p.color,
    });
    time += p.burst;
  });

  return calculateTimes(processes, gantt);
}

// SJF — Shortest Job First (Non-Preemptive)
// Among all arrived processes, pick the one with shortest burst
export function sjf(processes) {
  const procs = processes.map((p) => ({
    ...p,
    remaining: p.burst,
    done: false,
  }));
  const gantt = [];
  let time = 0;
  let completed = 0;

  while (completed < procs.length) {
    // Get all processes that have arrived and are not done
    const available = procs.filter((p) => p.arrival <= time && !p.done);

    if (available.length === 0) {
      // CPU is idle
      const nextArrival = Math.min(
        ...procs.filter((p) => !p.done).map((p) => p.arrival),
      );
      gantt.push({ pid: "IDLE", start: time, end: nextArrival });
      time = nextArrival;
      continue;
    }

    // Pick process with shortest burst time
    available.sort((a, b) => a.burst - b.burst);
    const current = available[0];

    gantt.push({
      pid: current.pid,
      start: time,
      end: time + current.burst,
      color: current.color,
    });
    time += current.burst;
    current.done = true;
    completed++;
  }

  return calculateTimes(processes, gantt);
}

// ROUND ROBIN — Each process gets a fixed time quantum
export function roundRobin(processes, quantum = 2) {
  const procs = processes.map((p) => ({ ...p, remaining: p.burst }));
  const gantt = [];
  let time = 0;
  const queue = [];
  let index = 0;

  // Add first process
  procs.sort((a, b) => a.arrival - b.arrival);

  while (true) {
    // Add newly arrived processes to queue
    while (index < procs.length && procs[index].arrival <= time) {
      queue.push(procs[index]);
      index++;
    }

    if (queue.length === 0) {
      if (index >= procs.length) break;
      // CPU idle
      gantt.push({ pid: "IDLE", start: time, end: procs[index].arrival });
      time = procs[index].arrival;
      continue;
    }

    const current = queue.shift();
    const runTime = Math.min(quantum, current.remaining);

    gantt.push({
      pid: current.pid,
      start: time,
      end: time + runTime,
      color: current.color,
    });
    time += runTime;
    current.remaining -= runTime;

    // Add any new arrivals during this run
    while (index < procs.length && procs[index].arrival <= time) {
      queue.push(procs[index]);
      index++;
    }

    // If not done put back in queue
    if (current.remaining > 0) queue.push(current);
  }

  return calculateTimes(processes, gantt);
}

// Calculate waiting time and turnaround time for each process
function calculateTimes(processes, gantt) {
  const result = processes.map((p) => {
    const lastSlot = [...gantt].reverse().find((g) => g.pid === p.pid);
    const completionTime = lastSlot ? lastSlot.end : 0;
    const turnaround = completionTime - p.arrival;
    const waiting = turnaround - p.burst;
    return { ...p, completionTime, turnaround, waiting };
  });

  const avgWaiting = result.reduce((s, p) => s + p.waiting, 0) / result.length;
  const avgTurnaround =
    result.reduce((s, p) => s + p.turnaround, 0) / result.length;

  return { gantt, result, avgWaiting, avgTurnaround };
}

// Default processes to show on load
export const DEFAULT_PROCESSES = [
  { pid: "P1", arrival: 0, burst: 5, color: "#4f9ef8" },
  { pid: "P2", arrival: 1, burst: 3, color: "#7b6ef8" },
  { pid: "P3", arrival: 2, burst: 8, color: "#4ff8b8" },
  { pid: "P4", arrival: 3, burst: 2, color: "#f87b4f" },
];

// Explanation for each algorithm
export const ALGO_INFO = {
  FCFS: {
    name: "First Come First Served",
    desc: "The simplest scheduling algorithm. Processes are executed in the exact order they arrive. Like a real queue — first in, first out.",
    analogy:
      "Think of it like a line at a ticket counter. Whoever arrives first gets served first, no matter how long their transaction takes.",
    pros: "Simple to implement, fair in order",
    cons: "Long processes can block short ones (convoy effect)",
  },
  SJF: {
    name: "Shortest Job First",
    desc: "Among all available processes, the one with the shortest burst time runs first. Minimizes average waiting time.",
    analogy:
      "Like a cashier choosing the customer with the fewest items from those already waiting.",
    pros: "Minimum average waiting time",
    cons: "Long processes may starve if short ones keep arriving",
  },
  RR: {
    name: "Round Robin",
    desc: "Each process gets a fixed time slice (quantum). If not finished, it goes back to the end of the queue. Fair and widely used.",
    analogy:
      "Like a teacher giving each student exactly 2 minutes to speak, then moving to the next student in a circle.",
    pros: "Fair — no process waits too long",
    cons: "Too small quantum = high overhead, too large = behaves like FCFS",
  },
};
