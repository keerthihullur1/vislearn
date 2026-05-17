// This file generates every step of bubble sort BEFORE animating
// We record all steps first, then play them back like a video

export function generateBubbleSortSteps(inputArray) {
  const steps = [];
  const arr = [...inputArray]; // copy so we don't change original
  const n = arr.length;

  // Record the starting state
  steps.push({
    array: [...arr],
    comparing: [],
    swapped: [],
    sorted: [],
    explanation: `Starting Bubble Sort with ${n} elements. We will compare neighbors and push larger values to the right.`,
    codeLine: 1,
  });

  const sortedIndices = [];

  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      // Step: highlight the two bars being compared
      steps.push({
        array: [...arr],
        comparing: [j, j + 1],
        swapped: [],
        sorted: [...sortedIndices],
        explanation: `Pass ${i + 1}: Comparing position ${j} (value: ${arr[j]}) and position ${j + 1} (value: ${arr[j + 1]}). Is ${arr[j]} greater than ${arr[j + 1]}?`,
        codeLine: 4,
      });

      if (arr[j] > arr[j + 1]) {
        // Swap them
        let temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;

        // Step: show the swap happening
        steps.push({
          array: [...arr],
          comparing: [],
          swapped: [j, j + 1],
          sorted: [...sortedIndices],
          explanation: `Yes! ${arr[j + 1]} > ${arr[j]}, so we SWAP them. The larger value moves one step to the right — like a bubble rising.`,
          codeLine: 5,
        });
      } else {
        // Step: no swap needed
        steps.push({
          array: [...arr],
          comparing: [],
          swapped: [],
          sorted: [...sortedIndices],
          explanation: `No swap needed. ${arr[j]} is already less than or equal to ${arr[j + 1]}. Move to next pair.`,
          codeLine: 4,
        });
      }
    }

    // After each full pass, the last unsorted element is now sorted
    sortedIndices.push(n - 1 - i);
    steps.push({
      array: [...arr],
      comparing: [],
      swapped: [],
      sorted: [...sortedIndices],
      explanation: `Pass ${i + 1} complete! The value ${arr[n - 1 - i]} has bubbled to its correct position. ${n - 1 - i} elements sorted so far.`,
      codeLine: 3,
    });
  }

  // Mark all as sorted at the end
  sortedIndices.push(0);
  steps.push({
    array: [...arr],
    comparing: [],
    swapped: [],
    sorted: arr.map((_, i) => i),
    explanation: `Sorting complete! All ${n} elements are now in order. Bubble Sort finished in ${steps.length} steps.`,
    codeLine: 7,
  });

  return steps;
}

// Starting array for the visualizer
export const DEFAULT_ARRAY = [64, 34, 25, 12, 22, 11, 90, 45];

// Code lines shown in the code panel
export const BUBBLE_SORT_CODE = [
  { num: 1, code: "def bubble_sort(arr):" },
  { num: 2, code: "    n = len(arr)" },
  { num: 3, code: "    for i in range(n):" },
  { num: 4, code: "        for j in range(0, n-i-1):" },
  { num: 5, code: "            if arr[j] > arr[j+1]:" },
  { num: 6, code: "                arr[j], arr[j+1] = arr[j+1], arr[j]" },
  { num: 7, code: "    return arr" },
];
