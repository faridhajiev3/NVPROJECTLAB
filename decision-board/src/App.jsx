
import { useState } from "react";
import "./App.css";
import Sidebar from "./components/Sidebar";
import { FiMenu } from "react-icons/fi";
import { useDecisions } from "./hooks/useDecisions";
import NewDecisionModal from "./components/NewDecisionModal";
import DecisionBoard from "./components/DecisionBoard";

function App() {
  const {
    decisions,
    activeDecision,
    activeId,
    setActiveId,
    addDecision,
    deleteDecision,
    addOption,
    selectOption,
  } = useDecisions();

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-slate-100">
      <Sidebar
        decisions={decisions}
        activeId={activeId}
        onSelect={setActiveId}
        onOpenNewModal={() => setIsModalOpen(true)}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <main className="flex flex-1 flex-col">
        <header className="flex items-center gap-3 border-b border-slate-200 bg-white px-4 py-3 md:hidden">
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="rounded-lg p-1.5 text-slate-700 hover:bg-slate-100"
            aria-label="Open menu"
          >
            <FiMenu size={20} />
          </button>

          <span className="font-semibold text-slate-800">
            My Decisions
          </span>
        </header>

        <div className="flex flex-1 items-start justify-center p-4 md:p-10">
          {activeDecision && (
            <DecisionBoard
              decision={activeDecision}
              onDelete={deleteDecision}
              onAddOption={addOption}
              onSelectOption={selectOption}
            />
          )}
        </div>
      </main>

      <NewDecisionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={addDecision}
      />
    </div>
  );
}

export default App;
