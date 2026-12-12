
import { FiTrash2, FiCheck } from "react-icons/fi";
import { getOptionPercentage } from "../utils/calculations";
import AddOptionForm from "./AddOptionForm";

function DecisionBoard({
  decision,
  onDelete,
  onAddOption,
  onSelectOption,
}) {
  const totalVotes = decision.options.reduce(
    (sum, opt) => sum + opt.votes,
    0
  );

  const selectedOption = decision.options.find(
    (opt) => opt.id === decision.selectedOptionId
  );

  return (
    <div className="w-full max-w-xl rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200/70">
      
      <div className="flex items-start justify-between gap-3">
        <h1 className="text-xl font-bold text-slate-900 md:text-2xl">
          {decision.title}
        </h1>

        <button
          onClick={() => onDelete(decision.id)}
          className="flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium text-red-600 transition hover:bg-red-50"
        >
          <FiTrash2 size={15} />
          Delete
        </button>
      </div>

      <p className="mt-1 text-xs text-slate-500">
        {decision.options.length} options · last choice:{" "}
        <span className="font-medium text-slate-700">
          {selectedOption ? selectedOption.text : "None"}
        </span>
      </p>

      <div className="mt-5 space-y-2">
        {decision.options.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-200 py-8 text-center text-sm text-slate-400">
            Hələ seçim yoxdur. Aşağıdan ilk seçimi əlavə edin.
          </div>
        ) : (
          decision.options.map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => onSelectOption(decision.id, option.id)}
              className={`w-full rounded-xl p-3 text-left transition-colors ${
                option.id === decision.selectedOptionId
                  ? "bg-blue-50/70 ring-1 ring-blue-500/30"
                  : "hover:bg-slate-50"
              }`}
            >
              <div className="mb-2 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span
                    className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                      option.id === decision.selectedOptionId
                        ? "border-slate-900 bg-slate-900"
                        : "border-slate-400 bg-white"
                    }`}
                  >
                    {option.id === decision.selectedOptionId && (
                      <span className="h-1.5 w-1.5 rounded-full bg-white" />
                    )}
                  </span>

                  <span className="text-sm text-slate-700">
                    {option.text}
                  </span>
                </div>

                <span className="text-sm font-semibold text-slate-900">
                  {getOptionPercentage(option.votes, totalVotes)}%
                </span>
              </div>

              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    option.id === decision.selectedOptionId
                      ? "bg-blue-600"
                      : "bg-blue-400"
                  }`}
                  style={{
                    width: `${getOptionPercentage(option.votes, totalVotes)}%`,
                  }}
                />
              </div>
            </button>
          ))
        )}
      </div>

      <AddOptionForm
        existingOptions={decision.options}
        onAdd={(text) => onAddOption(decision.id, text)}
      />

      {selectedOption && (
        <div className="mt-5 flex items-center gap-2 rounded-xl bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
          <FiCheck size={17} className="shrink-0" />
          <span>
            Result: <strong>{selectedOption.text}</strong> is your choice
          </span>
        </div>
      )}
    </div>
  );
}

export default DecisionBoard;
