export const INITIAL_DECISIONS = [
  {
    id: "dec-1",
    title: "Where should I study?",
    selectedOptionId: "opt-1",
    options: [
      { id: "opt-1", text: "Library", votes: 3 },
      { id: "opt-2", text: "Home", votes: 2 },
      { id: "opt-3", text: "Cafe", votes: 1 },
    ],
  },
  {
    id: "dec-2",
    title: "Which laptop should I buy?",
    selectedOptionId: null,
    options: [
      { id: "opt-4", text: "MacBook Air M3", votes: 0 },
      { id: "opt-5", text: "ThinkPad X1", votes: 0 },
    ],
  },
];

export function getOptionPercentage(votes, totalVotes) {
  if (totalVotes === 0) return 0;
  return Math.round((votes / totalVotes) * 100);
}