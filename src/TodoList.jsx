import TodoForm from "./components/TodoForm";
import TodoItem from "./components/TodoItem";
import TodoPagination from "./components/TodoPagination";
import useTodos from "./hooks/useTodos";

const API_URL = "https://apimocker.com/todos";

export default function TodoList() {
  const {
    todos,
    newTodo,
    loading,
    error,
    currentPage,
    totalPages,
    setNewTodo,
    addTodo,
    deleteTodo,
    goToPreviousPage,
    goToNextPage,
  } = useTodos();

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      addTodo();
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10">
      <div className="w-full max-w-xl mx-auto px-8">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
          Todo List
        </h1>
        <TodoForm
          newTodo={newTodo}
          setNewTodo={setNewTodo}
          addTodo={addTodo}
          handleKeyPress={handleKeyPress}
        />

        {error && (
          <p className="text-center text-red-500 mb-4">{error}</p>
        )}

        {loading && (
          <div className="flex items-center justify-center fixed inset-0 bg-[#ccc]">
            <p className="text-2xl font-bold text-center text-gray-500">Loading todos...</p>
          </div>
        )}

        <div className="space-y-4">
          <h3>Total Todos: <b>{todos.length}</b></h3>
          {todos.map((todo) => (
            <TodoItem 
              todo={todo}
              deleteTodo={deleteTodo}
            />
          ))}
        </div>

        {!loading && todos.length === 0 && (
          <p className="text-center text-gray-500">No todos yet. Add one above!</p>
        )}

        {!loading && totalPages > 0 && (
          <TodoPagination 
            currentPage={currentPage}
            totalPages={totalPages}
            goToPreviousPage={goToPreviousPage}
            goToNextPage={goToNextPage}
          />
        )}
      </div>
    </div>
  );
}
