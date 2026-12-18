import { describe, it, expect } from 'vitest';
import { UnrolledDoublyLinkedList } from './UnrolledDoublyLinkedList';

describe('UnrolledDoublyLinkedList DSA Engine', () => {
  it('handles empty list operations safely', () => {
    const list = new UnrolledDoublyLinkedList(4);
    expect(list.verifyIntegrity().valid).toBe(true);
    expect(list.search(10).index).toBe(-1);
    expect(list.get(0).success).toBe(false);
    expect(list.delete(10).success).toBe(false);
    expect(list.display().linkedNotation).toBe('NULL');
    expect(list.verifyIntegrity().valid).toBe(true);
  });

  it('handles single element insert, search, get, and delete', () => {
    const list = new UnrolledDoublyLinkedList(4);
    expect(list.insert(42).success).toBe(true);
    expect(list.verifyIntegrity().valid).toBe(true);
    expect(list.search(42).index).toBe(0);
    expect(list.get(0).value).toBe(42);
    expect(list.get(1).success).toBe(false);
    expect(list.get(-1).success).toBe(false);

    const delRes = list.delete(42);
    expect(delRes.success).toBe(true);
    expect(list.nodeCount).toBe(0);
    expect(list.totalElements).toBe(0);
    expect(list.verifyIntegrity().valid).toBe(true);
  });

  it('matches Section 12 Sample Demonstration (K=4, insert 10..60, search 30, get 2)', () => {
    const list = new UnrolledDoublyLinkedList(4);
    [10, 20, 30, 40, 50, 60].forEach((v) => {
      const res = list.insert(v);
      expect(res.success).toBe(true);
      expect(list.verifyIntegrity().valid).toBe(true);
    });

    const snap = list.snapshot();
    expect(snap.nodeCount).toBe(2);
    expect(snap.nodes[0].values).toEqual([10, 20]);
    expect(snap.nodes[1].values).toEqual([30, 40, 50, 60]);

    const searchRes = list.search(30);
    expect(searchRes.success).toBe(true);
    expect(searchRes.index).toBe(2);

    const getRes = list.get(2);
    expect(getRes.success).toBe(true);
    expect(getRes.value).toBe(30);
  });

  it('matches Section 12 Deletion Example (K=4, insert 10..50, delete 20 -> merge to [10,30,40,50])', () => {
    const list = new UnrolledDoublyLinkedList(4);
    [10, 20, 30, 40, 50].forEach((v) => list.insert(v));

    expect(list.snapshot().nodes.map((n) => n.values)).toEqual([
      [10, 20],
      [30, 40, 50],
    ]);

    const delRes = list.delete(20);
    expect(delRes.success).toBe(true);
    expect(list.verifyIntegrity().valid).toBe(true);

    const snap = list.snapshot();
    expect(snap.nodeCount).toBe(1);
    expect(snap.nodes[0].values).toEqual([10, 30, 40, 50]);
  });

  it('performs redistribution when combined elements exceed K', () => {
    const list = new UnrolledDoublyLinkedList(4);
    [10, 20, 30, 40, 50, 60].forEach((v) => list.insert(v));
    // Node 1: [10, 20], Node 2: [30, 40, 50, 60]
    const delRes = list.delete(20);
    expect(delRes.success).toBe(true);
    expect(list.verifyIntegrity().valid).toBe(true);

    // Node 1 dropped to [10] (size 1 < 2). Neighbor Node 2 has 4. 1+4 = 5 > 4 -> redistribute 30 to Node 1!
    const snap = list.snapshot();
    expect(snap.nodeCount).toBe(2);
    expect(snap.nodes[0].values).toEqual([10, 30]);
    expect(snap.nodes[1].values).toEqual([40, 50, 60]);
    expect(delRes.steps.some((s) => s.transitionType === 'redistribute')).toBe(true);
  });

  it('performs redistribution from previous node when tail drops below minOccupancy', () => {
    const list = new UnrolledDoublyLinkedList(4);
    [10, 20, 30, 40, 50, 60, 70, 80, 90].forEach((v) => list.insert(v));
    // Let's verify structure and delete from tail until tail triggers prev-neighbor rebalance
    expect(list.verifyIntegrity().valid).toBe(true);
    // N1: [10, 20], N2: [30, 40], N3: [50, 60], N4: [70, 80, 90]
    // Delete 70 and 80 from tail -> N4 has [90] (1 < 2), N3 has [50, 60] -> merges into [50, 60, 90]
    list.delete(70);
    expect(list.verifyIntegrity().valid).toBe(true);
    list.delete(80);
    expect(list.verifyIntegrity().valid).toBe(true);
    expect(list.toArray()).toEqual([10, 20, 30, 40, 50, 60, 90]);
  });

  it('handles duplicate values and preserves insertion order', () => {
    const list = new UnrolledDoublyLinkedList(3);
    [5, 2, 5, 8, 5, 1].forEach((v) => {
      list.insert(v);
      expect(list.verifyIntegrity().valid).toBe(true);
    });
    expect(list.toArray()).toEqual([5, 2, 5, 8, 5, 1]);
    // Search finds first occurrence at index 0
    expect(list.search(5).index).toBe(0);
    // Delete removes first occurrence
    list.delete(5);
    expect(list.toArray()).toEqual([2, 5, 8, 5, 1]);
    expect(list.search(5).index).toBe(1);
    expect(list.verifyIntegrity().valid).toBe(true);
  });

  it('supports different values of K (2, 3, 5, 6) and setCapacityPreserveOrder', () => {
    for (const k of [2, 3, 5, 6]) {
      const list = new UnrolledDoublyLinkedList(k);
      for (let i = 1; i <= 15; i += 1) {
        list.insert(i * 10);
        expect(list.verifyIntegrity().valid).toBe(true);
      }
      expect(list.toArray()).toEqual(Array.from({ length: 15 }, (_, i) => (i + 1) * 10));

      for (let i = 1; i <= 15; i += 2) {
        list.delete(i * 10);
        expect(list.verifyIntegrity().valid).toBe(true);
      }
      expect(list.toArray()).toEqual([20, 40, 60, 80, 100, 120, 140]);
    }

    const list = new UnrolledDoublyLinkedList(4);
    [1, 2, 3, 4, 5, 6, 7].forEach((v) => list.insert(v));
    list.setCapacityPreserveOrder(3);
    expect(list.capacity).toBe(3);
    expect(list.toArray()).toEqual([1, 2, 3, 4, 5, 6, 7]);
    expect(list.verifyIntegrity().valid).toBe(true);
  });

  it('handles missing values and invalid indexes gracefully', () => {
    const list = new UnrolledDoublyLinkedList(4);
    [10, 20, 30].forEach((v) => list.insert(v));
    expect(list.search(999).index).toBe(-1);
    expect(list.delete(999).success).toBe(false);
    expect(list.get(-5).success).toBe(false);
    expect(list.get(3).success).toBe(false);
    expect(list.get(1.5).success).toBe(false);
  });

  it('handles deleting first, last, and all elements followed by reset and re-insertion', () => {
    const list = new UnrolledDoublyLinkedList(4);
    [10, 20, 30, 40, 50, 60].forEach((v) => list.insert(v));
    // Delete first (10) -> triggers redistribution from N2
    expect(list.delete(10).success).toBe(true);
    expect(list.verifyIntegrity().valid).toBe(true);
    // Delete last (60)
    expect(list.delete(60).success).toBe(true);
    expect(list.verifyIntegrity().valid).toBe(true);
    expect(list.toArray()).toEqual([20, 30, 40, 50]);

    // Delete all remaining elements one by one
    [20, 30, 40, 50].forEach((v) => {
      expect(list.delete(v).success).toBe(true);
      expect(list.verifyIntegrity().valid).toBe(true);
    });
    expect(list.nodeCount).toBe(0);
    expect(list.totalElements).toBe(0);
    expect(list.head).toBeNull();
    expect(list.tail).toBeNull();

    // Insert after full deletion, then reset and insert again
    list.insert(99);
    expect(list.toArray()).toEqual([99]);
    expect(list.toArrayReverse()).toEqual([99]);
    list.reset(3);
    expect(list.nodeCount).toBe(0);
    expect(list.totalElements).toBe(0);
    expect(list.verifyIntegrity().valid).toBe(true);
    [1, 2, 3, 4].forEach((v) => list.insert(v));
    expect(list.toArray()).toEqual([1, 2, 3, 4]);
    expect(list.toArrayReverse()).toEqual([4, 3, 2, 1]);
    expect(list.nodeCount).toBe(2);
    expect(list.verifyIntegrity().valid).toBe(true);
  });

  it('supports forward and backward traversal across even and odd capacities', () => {
    for (const k of [2, 3, 4, 5, 6, 7]) {
      const list = new UnrolledDoublyLinkedList(k);
      const inputs = [15, 25, 35, 45, 55, 65, 75, 85, 95];
      inputs.forEach((v) => {
        list.insert(v);
        expect(list.verifyIntegrity().valid).toBe(true);
      });
      expect(list.toArray()).toEqual(inputs);
      expect(list.toArrayReverse()).toEqual([...inputs].reverse());

      list.delete(35);
      list.delete(75);
      expect(list.verifyIntegrity().valid).toBe(true);
      const expected = [15, 25, 45, 55, 65, 85, 95];
      expect(list.toArray()).toEqual(expected);
      expect(list.toArrayReverse()).toEqual([...expected].reverse());
    }
  });
});
