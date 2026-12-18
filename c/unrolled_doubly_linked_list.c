#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>

typedef struct UDLLNode {
    int *elements;
    int size;
    int capacity;
    struct UDLLNode *prev;
    struct UDLLNode *next;
} UDLLNode;

typedef struct UnrolledDoublyLinkedList {
    UDLLNode *head;
    UDLLNode *tail;
    int capacity;
    int nodeCount;
    int totalElements;
} UnrolledDoublyLinkedList;

static int minOccupancy(const UnrolledDoublyLinkedList *list) {
    return (list->capacity + 1) / 2; /* ceil(K / 2) */
}

static UDLLNode *createNode(int capacity) {
    UDLLNode *node = (UDLLNode *)malloc(sizeof(UDLLNode));
    if (!node) return NULL;
    node->elements = (int *)calloc((size_t)capacity, sizeof(int));
    if (!node->elements) {
        free(node);
        return NULL;
    }
    node->size = 0;
    node->capacity = capacity;
    node->prev = NULL;
    node->next = NULL;
    return node;
}

UnrolledDoublyLinkedList *createList(int capacity) {
    if (capacity < 2 || capacity > 12) return NULL;
    UnrolledDoublyLinkedList *list = (UnrolledDoublyLinkedList *)malloc(sizeof(UnrolledDoublyLinkedList));
    if (!list) return NULL;
    list->head = NULL;
    list->tail = NULL;
    list->capacity = capacity;
    list->nodeCount = 0;
    list->totalElements = 0;
    return list;
}

void freeList(UnrolledDoublyLinkedList *list) {
    if (!list) return;
    UDLLNode *curr = list->head;
    while (curr) {
        UDLLNode *next = curr->next;
        free(curr->elements);
        free(curr);
        curr = next;
    }
    free(list);
}

bool insertValue(UnrolledDoublyLinkedList *list, int value) {
    if (!list) return false;

    if (list->head == NULL) {
        UDLLNode *node = createNode(list->capacity);
        if (!node) return false;
        node->elements[0] = value;
        node->size = 1;
        list->head = list->tail = node;
        list->nodeCount = 1;
        list->totalElements = 1;
        return true;
    }

    UDLLNode *tail = list->tail;
    if (tail->size < list->capacity) {
        tail->elements[tail->size++] = value;
        list->totalElements++;
        return true;
    }

    /* Tail node is full -> split at ceil(K / 2) */
    int k = list->capacity;
    int splitPoint = (k + 1) / 2;
    int *combined = (int *)malloc((size_t)(k + 1) * sizeof(int));
    if (!combined) return false;

    for (int i = 0; i < k; i++) combined[i] = tail->elements[i];
    combined[k] = value;

    UDLLNode *newNode = createNode(k);
    if (!newNode) {
        free(combined);
        return false;
    }

    for (int i = 0; i < splitPoint; i++) tail->elements[i] = combined[i];
    tail->size = splitPoint;

    int rightCount = (k + 1) - splitPoint;
    for (int i = 0; i < rightCount; i++) newNode->elements[i] = combined[splitPoint + i];
    newNode->size = rightCount;

    free(combined);

    tail->next = newNode;
    newNode->prev = tail;
    list->tail = newNode;
    list->nodeCount++;
    list->totalElements++;
    return true;
}

bool deleteValue(UnrolledDoublyLinkedList *list, int value) {
    if (!list || !list->head) return false;

    UDLLNode *curr = list->head;
    int foundIdx = -1;
    while (curr) {
        for (int i = 0; i < curr->size; i++) {
            if (curr->elements[i] == value) {
                foundIdx = i;
                break;
            }
        }
        if (foundIdx != -1) break;
        curr = curr->next;
    }

    if (!curr) return false;

    for (int i = foundIdx; i < curr->size - 1; i++) {
        curr->elements[i] = curr->elements[i + 1];
    }
    curr->size--;
    list->totalElements--;

    if (list->nodeCount == 1 && curr->size == 0) {
        free(curr->elements);
        free(curr);
        list->head = list->tail = NULL;
        list->nodeCount = 0;
        return true;
    }

    int minOcc = minOccupancy(list);
    if (list->nodeCount > 1 && curr->size < minOcc) {
        bool useNext = (curr->next != NULL);
        UDLLNode *neighbor = useNext ? curr->next : curr->prev;
        int combinedSize = curr->size + neighbor->size;

        if (combinedSize <= list->capacity) {
            /* Merge */
            UDLLNode *left = useNext ? curr : neighbor;
            UDLLNode *right = useNext ? neighbor : curr;

            for (int i = 0; i < right->size; i++) {
                left->elements[left->size++] = right->elements[i];
            }

            left->next = right->next;
            if (right->next) {
                right->next->prev = left;
            } else {
                list->tail = left;
            }

            free(right->elements);
            free(right);
            list->nodeCount--;
        } else {
            /* Redistribute */
            int needed = minOcc - curr->size;
            if (useNext) {
                for (int m = 0; m < needed; m++) {
                    curr->elements[curr->size++] = neighbor->elements[0];
                    for (int i = 0; i < neighbor->size - 1; i++) {
                        neighbor->elements[i] = neighbor->elements[i + 1];
                    }
                    neighbor->size--;
                }
            } else {
                for (int m = 0; m < needed; m++) {
                    int borrowed = neighbor->elements[--neighbor->size];
                    for (int i = curr->size; i > 0; i--) {
                        curr->elements[i] = curr->elements[i - 1];
                    }
                    curr->elements[0] = borrowed;
                    curr->size++;
                }
            }
        }
    }
    return true;
}

int searchValue(const UnrolledDoublyLinkedList *list, int value) {
    if (!list) return -1;
    UDLLNode *curr = list->head;
    int globalIdx = 0;
    while (curr) {
        for (int i = 0; i < curr->size; i++) {
            if (curr->elements[i] == value) return globalIdx;
            globalIdx++;
        }
        curr = curr->next;
    }
    return -1;
}

bool getAtIndex(const UnrolledDoublyLinkedList *list, int index, int *outValue) {
    if (!list || !outValue || index < 0 || index >= list->totalElements) return false;
    UDLLNode *curr = list->head;
    int remaining = index;
    while (curr) {
        if (remaining < curr->size) {
            *outValue = curr->elements[remaining];
            return true;
        }
        remaining -= curr->size;
        curr = curr->next;
    }
    return false;
}

void displayList(const UnrolledDoublyLinkedList *list) {
    if (!list || !list->head) {
        printf("NULL\n");
        return;
    }
    printf("NULL <- ");
    UDLLNode *curr = list->head;
    while (curr) {
        printf("[");
        for (int i = 0; i < curr->size; i++) {
            printf("%d%s", curr->elements[i], (i < curr->size - 1) ? " | " : "");
        }
        printf("]");
        if (curr->next) printf(" <-> ");
        curr = curr->next;
    }
    printf(" -> NULL\n");
}

int main(void) {
    UnrolledDoublyLinkedList *list = createList(4);
    int sample[] = {10, 20, 30, 40, 50, 60};
    for (int i = 0; i < 6; i++) insertValue(list, sample[i]);

    printf("After inserting 10..60 (K=4):\n");
    displayList(list);
    printf("SEARCH(30) = %d\n", searchValue(list, 30));

    int val = 0;
    if (getAtIndex(list, 2, &val)) {
        printf("GET(2) = %d\n", val);
    }

    deleteValue(list, 20);
    printf("After DELETE(20) (redistribution):\n");
    displayList(list);

    freeList(list);
    return 0;
}
