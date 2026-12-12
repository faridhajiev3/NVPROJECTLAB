
import { FiPlus, FiX } from "react-icons/fi";

function Sidebar({
  decisions,
  activeId,
  onSelect,
  onOpenNewModal,
  isOpen,
  onClose,
}) {
  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/40 md:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-30 flex w-72 flex-col bg-[#0F1E4A] text-white transition-transform duration-200 md:static md:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-5 py-5">
          <span className="text-xs font-semibold tracking-wider text-blue-200/70 uppercase">
            My Decisions
          </span>

          <button
            onClick={onClose}
            className="rounded-lg p-1 text-blue-200 hover:bg-white/10 md:hidden"
            aria-label="Close menu"
          >
            <FiX size={20} />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3">
          {decisions.map((decision) => (
            <button
              key={decision.id}
              onClick={() => {
                onSelect(decision.id);
                onClose();
              }}
              className={`w-full rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                decision.id === activeId
                  ? "bg-white/15 text-white"
                  : "text-blue-100/75 hover:bg-white/10 hover:text-white"
              }`}
            >
              <span className="line-clamp-1">{decision.title}</span>
            </button>
          ))}
        </nav>

        <div className="border-t border-white/10 p-4">
          <button
            onClick={() => {
              onOpenNewModal();
              onClose();
            }}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-white/10 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-white/20"
          >
            <FiPlus size={16} />
            New decision
          </button>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
