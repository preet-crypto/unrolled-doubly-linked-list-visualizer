/**
 * Unrolled Doubly Linked List (UDLL) Data Structure & Step-by-Step Trace Engine
 *
 * Each node holds an array of fixed maximum capacity K, an occupied element count (`size`),
 * and bidirectional pointers (`prev` and `next`).
 *
 * Minimum occupancy policy (for lists with >= 2 nodes):
 *   minOccupancy = Math.ceil(K / 2)
 * When a node overflows (inserting into a full node of size K):
 *   Split point = Math.ceil(K / 2) elements remain in the left node,
 *   and the remaining elements move to a newly allocated right node.
 * When a deletion causes a node's size to fall below minOccupancy:
 *   1. Check an adjacent node (prefer next, otherwise prev).
 *   2. If combined size <= K: MERGE the two nodes into one and update pointers.
 *   3. Else (combined size > K): REDISTRIBUTE elements from the neighbor to restore minOccupancy.
 */

export class UDLLNode {
  constructor(id, capacity) {
    this.id = id;
    this.capacity = capacity;
    this.elements = new Array(capacity).fill(null);
    this.size = 0;
    this.prev = null;
    this.next = null;
  }

  getValues() {
    return this.elements.slice(0, this.size);
  }
}

export class UnrolledDoublyLinkedList {
  constructor(capacity = 4) {
    if (!Number.isInteger(capacity) || capacity < 2 || capacity > 12) {
      throw new Error('Node capacity K must be an integer between 2 and 12.');
    }
    this.capacity = capacity;
    this.head = null;
    this.tail = null;
    this.nodeCount = 0;
    this.totalElements = 0;
    this._nextNodeSeq = 1;
  }

  get minOccupancy() {
    return Math.ceil(this.capacity / 2);
  }

  _allocateNodeId() {
    const id = `N${this._nextNodeSeq}`;
    this._nextNodeSeq += 1;
    return id;
  }

  /**
   * Produces an immutable plain-JS snapshot of the entire list for UI rendering & step history.
   */
  snapshot() {
    const nodes = [];
    let curr = this.head;
    let index = 0;
    let globalOffset = 0;

    while (curr) {
      nodes.push({
        id: curr.id,
        nodeNumber: index + 1,
        capacity: curr.capacity,
        size: curr.size,
        elements: [...curr.elements],
        values: curr.getValues(),
        prevId: curr.prev ? curr.prev.id : null,
        nextId: curr.next ? curr.next.id : null,
        isHead: curr === this.head,
        isTail: curr === this.tail,
        globalStartIndex: globalOffset,
      });
      globalOffset += curr.size;
      curr = curr.next;
      index += 1;
    }

    return {
      capacity: this.capacity,
      minOccupancy: this.minOccupancy,
      nodeCount: this.nodeCount,
      totalElements: this.totalElements,
      nodes,
      flatValues: this.toArray(),
    };
  }

  toArray() {
    const result = [];
    let curr = this.head;
    while (curr) {
      for (let i = 0; i < curr.size; i += 1) {
        result.push(curr.elements[i]);
      }
      curr = curr.next;
    }
    return result;
  }

  /**
   * Backward traversal from tail to head using `prev` pointers.
   */
  toArrayReverse() {
    const result = [];
    let curr = this.tail;
    while (curr) {
      for (let i = curr.size - 1; i >= 0; i -= 1) {
        result.push(curr.elements[i]);
      }
      curr = curr.prev;
    }
    return result;
  }

  /**
   * Verifies structural and pointer invariants after mutations.
   */
  verifyIntegrity() {
    if (this.nodeCount === 0) {
      if (this.head !== null || this.tail !== null || this.totalElements !== 0) {
        return { valid: false, reason: 'Empty list has non-null head/tail or non-zero elements.' };
      }
      return { valid: true, reason: 'Empty list invariant valid.' };
    }

    if (!this.head || !this.tail) {
      return { valid: false, reason: 'Non-empty list missing head or tail.' };
    }
    if (this.head.prev !== null) {
      return { valid: false, reason: 'head.prev must be null.' };
    }
    if (this.tail.next !== null) {
      return { valid: false, reason: 'tail.next must be null.' };
    }

    const visited = new Set();
    let curr = this.head;
    let countedNodes = 0;
    let countedElements = 0;

    while (curr) {
      if (visited.has(curr)) {
        return { valid: false, reason: 'Cycle detected in next pointers.' };
      }
      visited.add(curr);
      countedNodes += 1;

      if (curr.capacity !== this.capacity) {
        return { valid: false, reason: `Node ${curr.id} capacity mismatch.` };
      }
      if (curr.size < 1 || curr.size > this.capacity) {
        return { valid: false, reason: `Node ${curr.id} has invalid size ${curr.size}.` };
      }
      if (curr.elements.length !== this.capacity) {
        return { valid: false, reason: `Node ${curr.id} array length !== K.` };
      }
      for (let i = 0; i < this.capacity; i += 1) {
        if (i < curr.size && typeof curr.elements[i] !== 'number') {
          return { valid: false, reason: `Node ${curr.id} slot ${i} should hold an integer.` };
        }
        if (i >= curr.size && curr.elements[i] !== null) {
          return { valid: false, reason: `Node ${curr.id} empty slot ${i} should be null.` };
        }
      }

      if (curr.next) {
        if (curr.next.prev !== curr) {
          return { valid: false, reason: `Broken bidirectional link between ${curr.id} and ${curr.next.id}.` };
        }
      } else if (curr !== this.tail) {
        return { valid: false, reason: `Node ${curr.id} has next=null but is not tail.` };
      }

      countedElements += curr.size;
      curr = curr.next;
    }

    if (countedNodes !== this.nodeCount) {
      return { valid: false, reason: `Node count mismatch: expected ${this.nodeCount}, got ${countedNodes}.` };
    }
    if (countedElements !== this.totalElements) {
      return { valid: false, reason: `Element count mismatch: expected ${this.totalElements}, got ${countedElements}.` };
    }

    return { valid: true, reason: `All ${countedNodes} nodes and bidirectional pointers verified.` };
  }

  _makeStep({
    stepNumber,
    operation,
    title,
    explanation,
    activeNodeId = null,
    nodeStates = {},
    elementHighlights = {},
    changesMade = 'None',
    pointerUpdates = [],
    transitionType = 'normal',
    snapshotOverride = null,
  }) {
    return {
      stepNumber,
      operation,
      title,
      explanation,
      activeNodeId,
      nodeStates,
      elementHighlights,
      changesMade,
      pointerUpdates,
      transitionType,
      snapshot: snapshotOverride || this.snapshot(),
    };
  }

  /**
   * A. INSERT(value)
   * Appends integer `value` preserving insertion order, splitting the tail node when full.
   */
  insert(value) {
    if (!Number.isInteger(value)) {
      return {
        success: false,
        operation: `INSERT(${value})`,
        message: 'Value must be a valid integer.',
        steps: [],
      };
    }

    const opName = `INSERT(${value})`;
    const initialSnapshot = this.snapshot();
    const steps = [];
    let stepNum = 1;

    steps.push(
      this._makeStep({
        stepNumber: stepNum++,
        operation: opName,
        title: 'Initial Structure',
        explanation:
          this.nodeCount === 0
            ? `List is currently empty. Preparing to insert ${value} by allocating the first node (capacity K = ${this.capacity}).`
            : `Starting ${opName}. Insertion preserves order, so we inspect the tail node (${this.tail.id}) to see if space is available.`,
        activeNodeId: this.tail ? this.tail.id : null,
        nodeStates: this.tail ? { [this.tail.id]: 'selected' } : {},
        changesMade: 'Inspecting list tail',
        pointerUpdates: [],
        snapshotOverride: initialSnapshot,
      })
    );

    // Case 1: Empty list -> allocate head/tail node
    if (this.head === null) {
      const newNode = new UDLLNode(this._allocateNodeId(), this.capacity);
      newNode.elements[0] = value;
      newNode.size = 1;
      this.head = newNode;
      this.tail = newNode;
      this.nodeCount = 1;
      this.totalElements = 1;

      const finalSnapshot = this.snapshot();
      steps.push(
        this._makeStep({
          stepNumber: stepNum++,
          operation: opName,
          title: `Allocate ${newNode.id} & Insert ${value}`,
          explanation: `Because the list was empty, we created Node 1 (${newNode.id}), placed ${value} at slot 0, and set both head and tail pointers to ${newNode.id}.`,
          activeNodeId: newNode.id,
          nodeStates: { [newNode.id]: 'selected' },
          elementHighlights: { [`${newNode.id}:0`]: 'inserted' },
          changesMade: `Created ${newNode.id} with [${value}] (size 1/${this.capacity})`,
          pointerUpdates: [`head -> ${newNode.id}`, `tail -> ${newNode.id}`, `${newNode.id}.prev -> NULL`, `${newNode.id}.next -> NULL`],
          transitionType: 'create',
          snapshotOverride: finalSnapshot,
        })
      );

      return {
        success: true,
        operation: opName,
        message: `Element ${value} inserted into Node 1 (${newNode.id}). Updated head → ${newNode.id} and tail → ${newNode.id}.`,
        value,
        beforeSnapshot: initialSnapshot,
        afterSnapshot: finalSnapshot,
        steps,
      };
    }

    // Case 2: Tail node has empty space (size < capacity)
    const targetNode = this.tail;
    if (targetNode.size < this.capacity) {
      const insertSlot = targetNode.size;
      targetNode.elements[insertSlot] = value;
      targetNode.size += 1;
      this.totalElements += 1;

      const finalSnapshot = this.snapshot();
      steps.push(
        this._makeStep({
          stepNumber: stepNum++,
          operation: opName,
          title: `Insert ${value} into ${targetNode.id}`,
          explanation: `Tail node ${targetNode.id} had ${targetNode.size - 1}/${this.capacity} occupied slots, so ${value} fits directly at array index ${insertSlot} without allocating a new node. This O(1) array write avoids extra pointer overhead!`,
          activeNodeId: targetNode.id,
          nodeStates: { [targetNode.id]: 'selected' },
          elementHighlights: { [`${targetNode.id}:${insertSlot}`]: 'inserted' },
          changesMade: `Appended ${value} at ${targetNode.id}[${insertSlot}] (size ${targetNode.size}/${this.capacity})`,
          pointerUpdates: ['No pointer changes needed'],
          snapshotOverride: finalSnapshot,
        })
      );

      return {
        success: true,
        operation: opName,
        message: `Element ${value} inserted into Node ${finalSnapshot.nodeCount} (${targetNode.id}) at slot ${insertSlot}.`,
        value,
        beforeSnapshot: initialSnapshot,
        afterSnapshot: finalSnapshot,
        steps,
      };
    }

    // Case 3: Tail node is full (size === capacity) -> SPLIT!
    steps.push(
      this._makeStep({
        stepNumber: stepNum++,
        operation: opName,
        title: `Overflow Detected in ${targetNode.id}`,
        explanation: `Tail node ${targetNode.id} is already full (${targetNode.size}/${this.capacity}). Adding ${value} would exceed capacity K = ${this.capacity}, so we must split ${targetNode.id} into two balanced nodes.`,
        activeNodeId: targetNode.id,
        nodeStates: { [targetNode.id]: 'splitting' },
        elementHighlights: Object.fromEntries(
          Array.from({ length: targetNode.size }, (_, idx) => [`${targetNode.id}:${idx}`, 'examining'])
        ),
        changesMade: `Detected overflow (${this.capacity} + 1 > ${this.capacity})`,
        pointerUpdates: [],
        transitionType: 'split',
        snapshotOverride: initialSnapshot,
      })
    );

    const combined = [...targetNode.getValues(), value];
    const splitPoint = Math.ceil(this.capacity / 2);
    const leftValues = combined.slice(0, splitPoint);
    const rightValues = combined.slice(splitPoint);

    // Update targetNode with leftValues
    targetNode.elements.fill(null);
    leftValues.forEach((v, idx) => {
      targetNode.elements[idx] = v;
    });
    targetNode.size = leftValues.length;

    // Create newNode with rightValues
    const newNode = new UDLLNode(this._allocateNodeId(), this.capacity);
    rightValues.forEach((v, idx) => {
      newNode.elements[idx] = v;
    });
    newNode.size = rightValues.length;

    // Link pointers
    targetNode.next = newNode;
    newNode.prev = targetNode;
    newNode.next = null;
    this.tail = newNode;
    this.nodeCount += 1;
    this.totalElements += 1;

    const finalSnapshot = this.snapshot();
    const insertedSlotInNew = rightValues.length - 1;
    const splitHighlights = {};
    for (let i = 0; i < rightValues.length; i += 1) {
      splitHighlights[`${newNode.id}:${i}`] = i === insertedSlotInNew ? 'inserted' : 'moving';
    }

    steps.push(
      this._makeStep({
        stepNumber: stepNum++,
        operation: opName,
        title: `Split ${targetNode.id} → ${targetNode.id} & ${newNode.id}`,
        explanation: `Kept the first ${splitPoint} elements [${leftValues.join(', ')}] in ${targetNode.id} (satisfying minimum occupancy ⌈K/2⌉ = ${this.minOccupancy}) and moved [${rightValues.join(', ')}] (including ${value}) into new node ${newNode.id}. Updated bidirectional links so ${targetNode.id}.next = ${newNode.id} and ${newNode.id}.prev = ${targetNode.id}.`,
        activeNodeId: newNode.id,
        nodeStates: {
          [targetNode.id]: 'splitting',
          [newNode.id]: 'splitting',
        },
        elementHighlights: splitHighlights,
        changesMade: `Split into ${targetNode.id} [${leftValues.join(', ')}] and ${newNode.id} [${rightValues.join(', ')}]`,
        pointerUpdates: [
          `${targetNode.id}.next -> ${newNode.id}`,
          `${newNode.id}.prev -> ${targetNode.id}`,
          `${newNode.id}.next -> NULL`,
          `tail -> ${newNode.id}`,
        ],
        transitionType: 'split',
        snapshotOverride: finalSnapshot,
      })
    );

    return {
      success: true,
      operation: opName,
      message: `Node ${targetNode.id} reached capacity K = ${this.capacity}. Created ${newNode.id} by splitting while inserting ${value}; updated ${targetNode.id}.next → ${newNode.id} and ${newNode.id}.prev → ${targetNode.id}.`,
      value,
      beforeSnapshot: initialSnapshot,
      afterSnapshot: finalSnapshot,
      steps,
    };
  }

  /**
   * B. DELETE(value)
   * Finds first matching occurrence, removes it, shifts elements, and merges or redistributes if under minOccupancy.
   */
  delete(value) {
    if (!Number.isInteger(value)) {
      return {
        success: false,
        operation: `DELETE(${value})`,
        message: 'Value must be a valid integer.',
        steps: [],
      };
    }

    const opName = `DELETE(${value})`;
    const initialSnapshot = this.snapshot();
    const steps = [];
    let stepNum = 1;

    if (this.head === null) {
      steps.push(
        this._makeStep({
          stepNumber: stepNum++,
          operation: opName,
          title: 'Empty List Check',
          explanation: `Cannot delete ${value} because the list is currently empty (0 nodes).`,
          changesMade: 'No changes (list empty)',
          snapshotOverride: initialSnapshot,
        })
      );
      return {
        success: false,
        operation: opName,
        message: `Value ${value} not found — list is empty.`,
        beforeSnapshot: initialSnapshot,
        afterSnapshot: initialSnapshot,
        steps,
      };
    }

    steps.push(
      this._makeStep({
        stepNumber: stepNum++,
        operation: opName,
        title: 'Initial Structure',
        explanation: `Starting ${opName}. Traversing nodes from head (${this.head.id}) to locate the first occurrence of ${value}.`,
        activeNodeId: this.head.id,
        nodeStates: { [this.head.id]: 'selected' },
        changesMade: `Searching for ${value}`,
        snapshotOverride: initialSnapshot,
      })
    );

    // Search for the first occurrence
    let curr = this.head;
    let foundNode = null;
    let foundSlot = -1;
    let globalIndex = 0;

    while (curr) {
      const nodeSnap = this.snapshot();
      let matchedHere = false;

      for (let i = 0; i < curr.size; i += 1) {
        if (curr.elements[i] === value) {
          foundNode = curr;
          foundSlot = i;
          matchedHere = true;
          break;
        }
        globalIndex += 1;
      }

      if (matchedHere) {
        steps.push(
          this._makeStep({
            stepNumber: stepNum++,
            operation: opName,
            title: `Found ${value} in ${curr.id}`,
            explanation: `Located first occurrence of ${value} in ${curr.id} at slot ${foundSlot} (global index ${globalIndex}).`,
            activeNodeId: curr.id,
            nodeStates: { [curr.id]: 'selected' },
            elementHighlights: { [`${curr.id}:${foundSlot}`]: 'deleted' },
            changesMade: `Target ${value} marked for removal`,
            snapshotOverride: nodeSnap,
          })
        );
        break;
      } else {
        steps.push(
          this._makeStep({
            stepNumber: stepNum++,
            operation: opName,
            title: `Scan ${curr.id} (No Match)`,
            explanation: `Checked all ${curr.size} element(s) [${curr.getValues().join(', ')}] in ${curr.id}. ${value} not found here; moving ${curr.next ? `to ${curr.next.id}` : 'past tail'}.`,
            activeNodeId: curr.id,
            nodeStates: { [curr.id]: 'selected' },
            elementHighlights: Object.fromEntries(
              Array.from({ length: curr.size }, (_, idx) => [`${curr.id}:${idx}`, 'examining'])
            ),
            changesMade: `${curr.id} scanned`,
            snapshotOverride: nodeSnap,
          })
        );
      }

      curr = curr.next;
    }

    if (!foundNode) {
      return {
        success: false,
        operation: opName,
        message: `Value ${value} was not found in the list.`,
        beforeSnapshot: initialSnapshot,
        afterSnapshot: initialSnapshot,
        steps,
      };
    }

    // Remove and shift elements left
    for (let i = foundSlot; i < foundNode.size - 1; i += 1) {
      foundNode.elements[i] = foundNode.elements[i + 1];
    }
    foundNode.elements[foundNode.size - 1] = null;
    foundNode.size -= 1;
    this.totalElements -= 1;

    // Case A: Single node in list became completely empty
    if (this.nodeCount === 1 && foundNode.size === 0) {
      const removedId = foundNode.id;
      this.head = null;
      this.tail = null;
      this.nodeCount = 0;

      const finalSnapshot = this.snapshot();
      steps.push(
        this._makeStep({
          stepNumber: stepNum++,
          operation: opName,
          title: `Remove Empty Node ${removedId}`,
          explanation: `${removedId} was the only node and became empty after deleting ${value}. Deallocated ${removedId} and reset head and tail to NULL.`,
          changesMade: `Removed ${value} and freed empty node ${removedId}`,
          pointerUpdates: ['head -> NULL', 'tail -> NULL'],
          transitionType: 'remove',
          snapshotOverride: finalSnapshot,
        })
      );

      return {
        success: true,
        operation: opName,
        message: `Deleted ${value}. List is now empty.`,
        beforeSnapshot: initialSnapshot,
        afterSnapshot: finalSnapshot,
        steps,
      };
    }

    // Record step immediately after removal & shift (before any merge/redistribution)
    const afterShiftSnapshot = this.snapshot();
    const needsBalance = this.nodeCount > 1 && foundNode.size < this.minOccupancy;

    steps.push(
      this._makeStep({
        stepNumber: stepNum++,
        operation: opName,
        title: `Remove ${value} & Shift Elements`,
        explanation: needsBalance
          ? `Removed ${value} from ${foundNode.id} and shifted remaining elements left. Now ${foundNode.id} has ${foundNode.size} element(s), which is below minimum occupancy ⌈K/2⌉ = ${this.minOccupancy}. We must check an adjacent node to merge or redistribute.`
          : `Removed ${value} from ${foundNode.id} and shifted remaining elements left. ${foundNode.id} now has ${foundNode.size}/${this.capacity} elements (${this.nodeCount === 1 ? 'only node' : `>= min occupancy ${this.minOccupancy}`}), so no merge or redistribution is needed.`,
        activeNodeId: foundNode.id,
        nodeStates: { [foundNode.id]: 'selected' },
        elementHighlights: Object.fromEntries(
          Array.from({ length: foundNode.size }, (_, idx) => [`${foundNode.id}:${idx}`, 'moving'])
        ),
        changesMade: `Removed ${value}; ${foundNode.id} = [${foundNode.getValues().join(', ')}] (size ${foundNode.size})`,
        pointerUpdates: needsBalance ? [] : ['No pointer updates needed'],
        snapshotOverride: afterShiftSnapshot,
      })
    );

    if (!needsBalance) {
      return {
        success: true,
        operation: opName,
        message: `Element ${value} deleted successfully from ${foundNode.id} at global index ${globalIndex}.`,
        beforeSnapshot: initialSnapshot,
        afterSnapshot: afterShiftSnapshot,
        steps,
      };
    }

    // Rebalance with adjacent neighbor (prefer next, else prev)
    const useNext = foundNode.next !== null;
    const neighbor = useNext ? foundNode.next : foundNode.prev;
    const combinedSize = foundNode.size + neighbor.size;

    if (combinedSize <= this.capacity) {
      // MERGE!
      const leftNode = useNext ? foundNode : neighbor;
      const rightNode = useNext ? neighbor : foundNode;
      const leftValues = leftNode.getValues();
      const rightValues = rightNode.getValues();

      steps.push(
        this._makeStep({
          stepNumber: stepNum++,
          operation: opName,
          title: `Can Merge ${leftNode.id} & ${rightNode.id}`,
          explanation: `${foundNode.id} (size ${foundNode.size}) + adjacent ${neighbor.id} (size ${neighbor.size}) = ${combinedSize} ≤ K (${this.capacity}). Because both fit into one node, we merge ${rightNode.id} into ${leftNode.id} to eliminate wasted space.`,
          activeNodeId: leftNode.id,
          nodeStates: {
            [leftNode.id]: 'merging',
            [rightNode.id]: 'merging',
          },
          elementHighlights: {
            ...Object.fromEntries(leftValues.map((_, i) => [`${leftNode.id}:${i}`, 'examining'])),
            ...Object.fromEntries(rightValues.map((_, i) => [`${rightNode.id}:${i}`, 'moving'])),
          },
          changesMade: `Preparing merge: ${leftNode.size} + ${rightNode.size} = ${combinedSize} ≤ ${this.capacity}`,
          transitionType: 'merge',
          snapshotOverride: afterShiftSnapshot,
        })
      );

      // Copy rightNode elements into leftNode
      const startIdx = leftNode.size;
      for (let i = 0; i < rightNode.size; i += 1) {
        leftNode.elements[startIdx + i] = rightNode.elements[i];
      }
      leftNode.size = combinedSize;

      // Bypass rightNode
      const afterRight = rightNode.next;
      leftNode.next = afterRight;
      if (afterRight) {
        afterRight.prev = leftNode;
      } else {
        this.tail = leftNode;
      }
      this.nodeCount -= 1;

      const mergedSnapshot = this.snapshot();
      const pointerUpdates = [
        `${leftNode.id}.next -> ${afterRight ? afterRight.id : 'NULL'}`,
        afterRight ? `${afterRight.id}.prev -> ${leftNode.id}` : `tail -> ${leftNode.id}`,
        `Freed node ${rightNode.id}`,
      ];

      steps.push(
        this._makeStep({
          stepNumber: stepNum++,
          operation: opName,
          title: `Merged ${leftNode.id} & ${rightNode.id} into ${leftNode.id}`,
          explanation: `Moved [${rightValues.join(', ')}] from ${rightNode.id} into ${leftNode.id}, giving [${leftNode.getValues().join(', ')}] (${leftNode.size}/${this.capacity}). Updated doubly linked pointers to bypass ${rightNode.id}.`,
          activeNodeId: leftNode.id,
          nodeStates: { [leftNode.id]: 'merging' },
          elementHighlights: Object.fromEntries(
            rightValues.map((_, idx) => [`${leftNode.id}:${startIdx + idx}`, 'inserted'])
          ),
          changesMade: `Merged into ${leftNode.id} [${leftNode.getValues().join(', ')}]; removed ${rightNode.id}`,
          pointerUpdates,
          transitionType: 'merge',
          snapshotOverride: mergedSnapshot,
        })
      );

      return {
        success: true,
        operation: opName,
        message: `Element ${value} deleted; nodes ${leftNode.id} and ${rightNode.id} merged into ${leftNode.id} because combined occupancy (${combinedSize}) fits within capacity K = ${this.capacity}. Updated ${leftNode.id}.next → ${afterRight ? afterRight.id : 'NULL'}.`,
        beforeSnapshot: initialSnapshot,
        afterSnapshot: mergedSnapshot,
        steps,
      };
    }

    // REDISTRIBUTE! (combinedSize > K)
    const needed = this.minOccupancy - foundNode.size;
    const movedValues = [];

    if (useNext) {
      // Move `needed` elements from front of `neighbor` (right) to end of `foundNode` (left)
      for (let m = 0; m < needed; m += 1) {
        const val = neighbor.elements[0];
        movedValues.push(val);
        foundNode.elements[foundNode.size] = val;
        foundNode.size += 1;

        for (let i = 0; i < neighbor.size - 1; i += 1) {
          neighbor.elements[i] = neighbor.elements[i + 1];
        }
        neighbor.elements[neighbor.size - 1] = null;
        neighbor.size -= 1;
      }
    } else {
      // Move `needed` elements from end of `neighbor` (left) to front of `foundNode` (right)
      for (let m = 0; m < needed; m += 1) {
        const val = neighbor.elements[neighbor.size - 1];
        movedValues.unshift(val);
        neighbor.elements[neighbor.size - 1] = null;
        neighbor.size -= 1;

        for (let i = foundNode.size; i > 0; i -= 1) {
          foundNode.elements[i] = foundNode.elements[i - 1];
        }
        foundNode.elements[0] = val;
        foundNode.size += 1;
      }
    }

    const redistributedSnapshot = this.snapshot();
    const highlights = {};
    if (useNext) {
      for (let i = foundNode.size - needed; i < foundNode.size; i += 1) {
        highlights[`${foundNode.id}:${i}`] = 'inserted';
      }
    } else {
      for (let i = 0; i < needed; i += 1) {
        highlights[`${foundNode.id}:${i}`] = 'inserted';
      }
    }

    steps.push(
      this._makeStep({
        stepNumber: stepNum++,
        operation: opName,
        title: `Redistribute Between ${neighbor.id} & ${foundNode.id}`,
        explanation: `Combined count (${combinedSize}) > K (${this.capacity}), so merging isn't possible. Instead, we borrowed [${movedValues.join(', ')}] from ${neighbor.id} into ${foundNode.id} while preserving insertion order. Both nodes now satisfy minimum occupancy (≥ ${this.minOccupancy}).`,
        activeNodeId: foundNode.id,
        nodeStates: {
          [foundNode.id]: 'redistributing',
          [neighbor.id]: 'redistributing',
        },
        elementHighlights: highlights,
        changesMade: `Moved [${movedValues.join(', ')}] from ${neighbor.id} to ${foundNode.id}`,
        pointerUpdates: ['Pointers preserved (both nodes remain linked)'],
        transitionType: 'redistribute',
        snapshotOverride: redistributedSnapshot,
      })
    );

    return {
      success: true,
      operation: opName,
      message: `Element ${value} deleted; redistributed [${movedValues.join(', ')}] from ${neighbor.id} to ${foundNode.id} to maintain minimum occupancy (${this.minOccupancy}).`,
      beforeSnapshot: initialSnapshot,
      afterSnapshot: redistributedSnapshot,
      steps,
    };
  }

  /**
   * C. SEARCH(value)
   * Traverses nodes linearly, returning zero-based global position or -1 if not found.
   */
  search(value) {
    if (!Number.isInteger(value)) {
      return {
        success: false,
        index: -1,
        operation: `SEARCH(${value})`,
        message: 'Value must be a valid integer.',
        steps: [],
      };
    }

    const opName = `SEARCH(${value})`;
    const currentSnapshot = this.snapshot();
    const steps = [];
    let stepNum = 1;

    if (this.head === null) {
      steps.push(
        this._makeStep({
          stepNumber: stepNum++,
          operation: opName,
          title: 'Empty List',
          explanation: `List is empty. ${value} is not present, returning -1.`,
          changesMade: 'Search returned -1',
          transitionType: 'search',
          snapshotOverride: currentSnapshot,
        })
      );
      return {
        success: false,
        index: -1,
        operation: opName,
        message: `Value ${value} not found (returned -1).`,
        beforeSnapshot: currentSnapshot,
        afterSnapshot: currentSnapshot,
        steps,
      };
    }

    let curr = this.head;
    let globalIndex = 0;

    while (curr) {
      let foundAtLocal = -1;
      for (let i = 0; i < curr.size; i += 1) {
        if (curr.elements[i] === value) {
          foundAtLocal = i;
          break;
        }
        globalIndex += 1;
      }

      if (foundAtLocal !== -1) {
        steps.push(
          this._makeStep({
            stepNumber: stepNum++,
            operation: opName,
            title: `Match Found in ${curr.id} at Position ${globalIndex}`,
            explanation: `Visited ${curr.id}, scanned its contiguous array slots, and matched ${value} at local slot ${foundAtLocal} (zero-based global index ${globalIndex}).`,
            activeNodeId: curr.id,
            nodeStates: { [curr.id]: 'found' },
            elementHighlights: { [`${curr.id}:${foundAtLocal}`]: 'found' },
            changesMade: `Found ${value} at global position ${globalIndex}`,
            pointerUpdates: ['Read-only traversal'],
            transitionType: 'search',
            snapshotOverride: currentSnapshot,
          })
        );
        return {
          success: true,
          index: globalIndex,
          nodeId: curr.id,
          localIndex: foundAtLocal,
          operation: opName,
          message: `Found ${value} at global position ${globalIndex} (Node ${curr.id}, slot ${foundAtLocal}).`,
          beforeSnapshot: currentSnapshot,
          afterSnapshot: currentSnapshot,
          steps,
        };
      }

      steps.push(
        this._makeStep({
          stepNumber: stepNum++,
          operation: opName,
          title: `Inspect ${curr.id} (Not Here)`,
          explanation: `Checked all ${curr.size} element(s) [${curr.getValues().join(', ')}] in ${curr.id} in cache-friendly sequential memory. ${value} did not match; ${curr.next ? `following next pointer to ${curr.next.id}` : 'reached NULL tail'}.`,
          activeNodeId: curr.id,
          nodeStates: { [curr.id]: 'selected' },
          elementHighlights: Object.fromEntries(
            Array.from({ length: curr.size }, (_, idx) => [`${curr.id}:${idx}`, 'examining'])
          ),
          changesMade: `Scanned ${curr.id}; moving ${curr.next ? `to ${curr.next.id}` : 'to end'}`,
          pointerUpdates: curr.next ? [`Follow ${curr.id}.next -> ${curr.next.id}`] : ['End of list (NULL)'],
          transitionType: 'search',
          snapshotOverride: currentSnapshot,
        })
      );

      curr = curr.next;
    }

    steps.push(
      this._makeStep({
        stepNumber: stepNum++,
        operation: opName,
        title: `${value} Not Found (-1)`,
        explanation: `Traversed all ${this.nodeCount} node(s) (${this.totalElements} elements) without finding ${value}. Returning -1.`,
        changesMade: 'Search returned -1',
        transitionType: 'search',
        snapshotOverride: currentSnapshot,
      })
    );

    return {
      success: false,
      index: -1,
      operation: opName,
      message: `Value ${value} not found (returned -1).`,
      beforeSnapshot: currentSnapshot,
      afterSnapshot: currentSnapshot,
      steps,
    };
  }

  /**
   * D. GET(index)
   * Retrieves element at zero-based global index by skipping node sizes directly.
   */
  get(index) {
    if (!Number.isInteger(index)) {
      return {
        success: false,
        value: null,
        operation: `GET(${index})`,
        message: 'Index must be a valid integer.',
        steps: [],
      };
    }

    const opName = `GET(${index})`;
    const currentSnapshot = this.snapshot();
    const steps = [];
    let stepNum = 1;

    if (index < 0 || index >= this.totalElements) {
      steps.push(
        this._makeStep({
          stepNumber: stepNum++,
          operation: opName,
          title: 'Invalid Index Bounds Check',
          explanation:
            this.totalElements === 0
              ? `Index ${index} is out of bounds because the list is empty (0 elements).`
              : `Index ${index} is out of bounds. Valid indices range from 0 to ${this.totalElements - 1}.`,
          changesMade: 'Bounds check failed',
          transitionType: 'get',
          snapshotOverride: currentSnapshot,
        })
      );

      return {
        success: false,
        value: null,
        operation: opName,
        message:
          this.totalElements === 0
            ? `Invalid index ${index}: list is empty.`
            : `Invalid index ${index}: valid range is 0 to ${this.totalElements - 1}.`,
        beforeSnapshot: currentSnapshot,
        afterSnapshot: currentSnapshot,
        steps,
      };
    }

    let curr = this.head;
    let remaining = index;

    while (curr) {
      if (remaining < curr.size) {
        const value = curr.elements[remaining];
        steps.push(
          this._makeStep({
            stepNumber: stepNum++,
            operation: opName,
            title: `Retrieve ${value} from ${curr.id}[${remaining}]`,
            explanation: `Remaining offset ${remaining} < ${curr.id}.size (${curr.size}), so the target element resides in ${curr.id} at array slot ${remaining}. Direct O(1) array indexing returns ${value}!`,
            activeNodeId: curr.id,
            nodeStates: { [curr.id]: 'found' },
            elementHighlights: { [`${curr.id}:${remaining}`]: 'found' },
            changesMade: `Accessed ${curr.id}[${remaining}] = ${value}`,
            pointerUpdates: ['Read-only access'],
            transitionType: 'get',
            snapshotOverride: currentSnapshot,
          })
        );

        return {
          success: true,
          value,
          index,
          nodeId: curr.id,
          localIndex: remaining,
          operation: opName,
          message: `Element at index ${index} is ${value} (Node ${curr.id}, slot ${remaining}).`,
          beforeSnapshot: currentSnapshot,
          afterSnapshot: currentSnapshot,
          steps,
        };
      }

      steps.push(
        this._makeStep({
          stepNumber: stepNum++,
          operation: opName,
          title: `Skip ${curr.id} (Size ${curr.size})`,
          explanation: `Target offset ${remaining} ≥ ${curr.id}.size (${curr.size}), so we don't even need to inspect ${curr.id}'s elements individually! Subtracting ${curr.size} leaves offset ${remaining - curr.size}, advancing to ${curr.next.id}.`,
          activeNodeId: curr.id,
          nodeStates: { [curr.id]: 'selected' },
          changesMade: `Skipped ${curr.id}; remaining offset = ${remaining - curr.size}`,
          pointerUpdates: [`Follow ${curr.id}.next -> ${curr.next.id}`],
          transitionType: 'get',
          snapshotOverride: currentSnapshot,
        })
      );

      remaining -= curr.size;
      curr = curr.next;
    }

    return {
      success: false,
      value: null,
      operation: opName,
      message: `Index ${index} not found.`,
      beforeSnapshot: currentSnapshot,
      afterSnapshot: currentSnapshot,
      steps,
    };
  }

  /**
   * E. DISPLAY()
   * Formats all nodes and sequential elements for inspection and copy/output.
   */
  display() {
    const currentSnapshot = this.snapshot();
    const formattedNodes = currentSnapshot.nodes.map(
      (n) => `Node ${n.nodeNumber} (${n.id}): [${n.values.join(', ')}]`
    );
    const linkedNotation =
      currentSnapshot.nodes.length === 0
        ? 'NULL'
        : `NULL ← ${currentSnapshot.nodes.map((n) => `[${n.values.join(' | ')}]`).join(' ⇄ ')} → NULL`;

    const steps = [
      this._makeStep({
        stepNumber: 1,
        operation: 'DISPLAY()',
        title: 'Traverse Full Doubly Linked List',
        explanation:
          currentSnapshot.nodes.length === 0
            ? 'The list is empty (head = NULL, tail = NULL).'
            : `Traversed ${currentSnapshot.nodeCount} node(s) from head (${this.head.id}) to tail (${this.tail.id}) containing ${currentSnapshot.totalElements} sequential element(s): [${currentSnapshot.flatValues.join(', ')}].`,
        activeNodeId: this.head ? this.head.id : null,
        nodeStates: Object.fromEntries(currentSnapshot.nodes.map((n) => [n.id, 'selected'])),
        changesMade: `${currentSnapshot.totalElements} element(s) across ${currentSnapshot.nodeCount} node(s)`,
        pointerUpdates: ['Read-only full traversal'],
        transitionType: 'display',
        snapshotOverride: currentSnapshot,
      }),
    ];

    return {
      success: true,
      operation: 'DISPLAY()',
      message:
        currentSnapshot.nodes.length === 0
          ? 'List is empty: NULL'
          : `${linkedNotation}`,
      formattedNodes,
      linkedNotation,
      flatValues: currentSnapshot.flatValues,
      beforeSnapshot: currentSnapshot,
      afterSnapshot: currentSnapshot,
      steps,
    };
  }

  /**
   * Resets the list (optionally changing capacity K).
   */
  reset(newCapacity = this.capacity) {
    if (!Number.isInteger(newCapacity) || newCapacity < 2 || newCapacity > 12) {
      throw new Error('Node capacity K must be an integer between 2 and 12.');
    }
    this.capacity = newCapacity;
    this.head = null;
    this.tail = null;
    this.nodeCount = 0;
    this.totalElements = 0;
    this._nextNodeSeq = 1;
    return this.snapshot();
  }

  /**
   * Re-chunks existing elements into a new capacity K while preserving exact insertion order.
   */
  setCapacityPreserveOrder(newCapacity) {
    if (!Number.isInteger(newCapacity) || newCapacity < 2 || newCapacity > 12) {
      throw new Error('Node capacity K must be an integer between 2 and 12.');
    }
    const existing = this.toArray();
    this.reset(newCapacity);
    existing.forEach((val) => {
      this.insert(val);
    });
    return this.snapshot();
  }

  /**
   * Deep-clones the list state so Learning Mode playback or Mode switching never mutates history.
   */
  clone() {
    const copy = new UnrolledDoublyLinkedList(this.capacity);
    copy._nextNodeSeq = this._nextNodeSeq;
    let curr = this.head;
    while (curr) {
      const clonedNode = new UDLLNode(curr.id, curr.capacity);
      clonedNode.elements = [...curr.elements];
      clonedNode.size = curr.size;
      if (!copy.head) {
        copy.head = clonedNode;
        copy.tail = clonedNode;
      } else {
        copy.tail.next = clonedNode;
        clonedNode.prev = copy.tail;
        copy.tail = clonedNode;
      }
      copy.nodeCount += 1;
      copy.totalElements += clonedNode.size;
      curr = curr.next;
    }
    return copy;
  }
}
