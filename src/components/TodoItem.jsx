
export default function TodoItem({
  todo,
  deleteTodo
}) {
  return (
    <div
      className={`p-5 rounded-xl shadow-sm hover:shadow-lg transition-shadow ${ 
        todo.completed ? "bg-[#f0fff0]" : "bg-white"
        }`}
    >
      <div className="flex items-center justify-between mb-2 gap-2">
        <h3
          className={`text-xl font-semibold ${
            todo.completed ? "line-through text-gray-400" : "text-gray-800"
          }`}
        >
          {todo.title}
        </h3>
        <button
          onClick={() => deleteTodo(todo.id)}
          className="text-sm px-3 py-1.25 bg-[#ff0000] cursor-pointer text-white rounded-lg hover:bg-red-600 transition-all"
        >
          Delete
        </button>
      </div>
      <p className="text-gray mb-3">{todo.description}</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-sm">
        {/* ID */}
        <div>
          <span className="text-gray font-semibold">ID: </span>
          <span className="text-gray-700">{todo.id}</span>
        </div>

        <div>
          <span className="text-gray font-semibold">User ID: </span>
          <span className="text-gray-700">{todo.userId}</span>
        </div>

        <div>
          <span className="text-gray font-semibold">Username: </span>
          <span className="text-gray-700">{todo.user?.username || "N/A"}</span>
        </div>

        <div>
          <span className="text-gray font-semibold">Status: </span>
          <span
            className={`font-semibold
              ${todo.completed ? "text-[#008000]" : "text-[#FFA500]"}
            `}
          >
            {todo.completed ? "✓ Completed" : "○ Pending"}
          </span>
        </div>

        <div>
          <span className="text-gray font-semibold">Created: </span>
          <span className="text-gray-700">
            {todo.createdAt ? new Date(todo.createdAt).toLocaleDateString() : "N/A"}
          </span>
        </div>

        <div>
          <span className="text-gray font-semibold">Updated: </span>
          <span className="text-gray-700">
            {todo.updatedAt ? new Date(todo.updatedAt).toLocaleDateString() : "N/A"}
          </span>
        </div>
      </div>
    </div>
  )
}