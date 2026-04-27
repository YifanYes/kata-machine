# Kata Machine

This is my personal usage of [ThePrimeagen](https://twitch.tv/ThePrimeagen)'s [kata-machine](https://github.com/ThePrimeagen/kata-machine) repo, which I'm using to follow along with [The Last Algorithms Course You'll Need](https://frontendmasters.com/courses/algorithms/) on Frontend Masters (free to watch).

---

## About the Course

**[The Last Algorithms Course You'll Need](https://frontendmasters.com/courses/algorithms/)** by ThePrimeagen — a free course on Frontend Masters covering core data structures and algorithms with a frontend-friendly bent.

## About the Kata Machine

The kata machine generates fresh "day" folders so you can re-implement the same algorithms and data structures repeatedly, building muscle memory.

---

## Supported Algorithms

- Insertion sort
- Merge sort
- QuickSort
- Prim's MST (Adjacency List)
- Dijkstra's Shortest Path (Adjacency List)

## Supported Data Structures

- Singly linked list
- Doubly linked list
- Queue
- Stack
- Graph with Adjacency List
- Graph with Adjacency Matrix (untested)

---

## Getting Started

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/en/) and yarn installed:

```bash
npm install --global yarn
```

### Install

Clone the repo and install dependencies:

```bash
yarn install
```

### Configure

Edit `ligma.config.js` to choose which katas to generate:

```javascript
module.exports = {
    dsa: [
        "InsertionSort",
        "MergeSort",
        "Queue",
        "Stack",
        "QuickSort",
        "DijkstraList",
        "PrimsList",
    ],
}
```

### Generate a Day

```bash
yarn generate
```

This progressively creates folders:

```
src/day1
src/day2
...
```

`yarn generate` also updates `tsconfig.json` and `jest.config` so tspaths point at the latest `day` folder — no need to update anything between sessions.

### Testing

```bash
yarn test
```

---

## Credits

- Original repo: [ThePrimeagen/kata-machine](https://github.com/ThePrimeagen/kata-machine)
- Course: [The Last Algorithms Course You'll Need](https://frontendmasters.com/courses/algorithms/) (free on Frontend Masters)
