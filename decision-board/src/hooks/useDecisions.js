import { useState, useEffect } from "react";
import { INITIAL_DECISIONS } from "../utils/calculations";

const STORAGE_KEY = "decision_board_data_v1";

export function useDecisions() {
  const [decisions, setDecisions] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : INITIAL_DECISIONS;
    } catch {
      return INITIAL_DECISIONS;
    }
  });

  const [activeId, setActiveId] = useState(() => decisions[0]?.id || null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(decisions));
    } catch (err) {
      console.error("Failed to save to localStorage:", err);
    }
  }, [decisions]);

  const activeDecision = decisions.find((d) => d.id === activeId) || null;

  const addDecision = (title) => {
    const trimmed = title.trim();
    if (!trimmed) return;

    const newDecision = {
      id: crypto.randomUUID(),
      title: trimmed,
      selectedOptionId: null,
      options: [],
    };

    setDecisions((prev) => [newDecision, ...prev]);
    setActiveId(newDecision.id);
  };

  const deleteDecision = (id) => {
    const updated = decisions.filter((d) => d.id !== id);

    setDecisions(updated);

    if (activeId === id) {
      setActiveId(updated[0]?.id || null);
    }
  };

  const addOption = (decisionId, text) => {
    const newOption = {
      id: crypto.randomUUID(),
      text: text.trim(),
      votes: 0,
    };

    setDecisions((prev) =>
      prev.map((d) =>
        d.id === decisionId ? { ...d, options: [...d.options, newOption] } : d,
      ),
    );
  };

  const selectOption = (decisionId, optionId) => {
    setDecisions((prev) =>
      prev.map((p) => {
        if (p.id !== decisionId) return p;

        if (p.selectedOptionId === optionId) {
          return p;
        }

        const updatedOptions = p.options.map((opt) => {
          if (opt.id === p.selectedOptionId) {
            return { ...opt, votes: Math.max(0, opt.votes - 1) };
          }
          if (opt.id === optionId) {
            return { ...opt, votes: opt.votes + 1 };
          }
          return opt;
        });

        return {
          ...p,
          selectedOptionId: optionId,
          options: updatedOptions,
        };
      }),
    );
  };

  return {
    decisions,
    activeDecision,
    activeId,
    setActiveId,
    addDecision,
    deleteDecision,
    addOption,
    selectOption,
  };
}
