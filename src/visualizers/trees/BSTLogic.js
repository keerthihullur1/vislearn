// BST Node — each node has a value, left child, right child
export class BSTNode {
  constructor(val) {
    this.val = val;
    this.left = null;
    this.right = null;
  }
}

// INSERT a value into the BST
export function insertNode(root, val) {
  if (!root) return new BSTNode(val);
  if (val < root.val) {
    root.left = insertNode(root.left, val);
  } else if (val > root.val) {
    root.right = insertNode(root.right, val);
  }
  return root;
}

// SEARCH and return the path taken
export function searchNode(root, val) {
  const path = [];
  let current = root;
  while (current) {
    path.push(current.val);
    if (val === current.val) return { found: true, path };
    if (val < current.val) current = current.left;
    else current = current.right;
  }
  return { found: false, path };
}

// DELETE a value from the BST
export function deleteNode(root, val) {
  if (!root) return null;
  if (val < root.val) {
    root.left = deleteNode(root.left, val);
  } else if (val > root.val) {
    root.right = deleteNode(root.right, val);
  } else {
    if (!root.left) return root.right;
    if (!root.right) return root.left;
    let minNode = root.right;
    while (minNode.left) minNode = minNode.left;
    root.val = minNode.val;
    root.right = deleteNode(root.right, minNode.val);
  }
  return root;
}

// Calculate position of every node for drawing
// Returns a flat list of nodes with x, y coordinates
export function calculatePositions(root) {
  const positions = {};
  const nodeSize = 36;
  const levelHeight = 90;

  function assignPositions(node, depth, left, right) {
    if (!node) return;
    const x = (left + right) / 2;
    const y = depth * levelHeight + 60;
    positions[node.val] = { x, y, node };
    assignPositions(node.left, depth + 1, left, x);
    assignPositions(node.right, depth + 1, x, right);
  }

  assignPositions(root, 0, 0, 700);
  return positions;
}

// Build initial tree with some values
export function buildInitialTree() {
  let root = null;
  for (const val of [50, 30, 70, 20, 40, 60, 80]) {
    root = insertNode(root, val);
  }
  return root;
}
