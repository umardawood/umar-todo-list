
export default function TodoForm({
  newTodo,
  setNewTodo,
  handleKeyPress,
  addTodo
}) {
  return (
    <div className="flex flex-col sm:flex-row gap-2 mb-6">
      <input
        type="text"
        name="search"
        value={newTodo}
        onChange={(e) => setNewTodo(e.target.value)}
        onKeyPress={handleKeyPress}
        placeholder="Enter a new todo..."
        className="grow px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-primary transition"
      />
      <button
        onClick={addTodo}
        className="shrink-0 px-7 py-3 rounded-lg bg-[#264cf3] text-white hover:bg-[#0d2db9] transition-all duration-300 ease-in-out cursor-pointer"
      >
        ADD
      </button>
    </div>
  )
}