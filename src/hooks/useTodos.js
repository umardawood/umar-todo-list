import { useState, useEffect } from "react";
import axios from "axios";

const API_URL = "https://apimocker.com/todos";

export default function useTodos() {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetchTodos(currentPage);
  }, [currentPage]);

  const fetchTodos = async (page = 1) => {
    try {
      setLoading(true);
      setError("");
      const response = await axios.get(`${API_URL}?page=${page}`);
      setTodos(response.data.data || []);
      if (response.data.pagination) {
        setTotalPages(response.data.pagination.totalPages || 0);
      }
    } catch (error) {
      setError("Error fetching todos. Please try again.", error);
    } finally {
      setLoading(false);
    }
  };

  const addTodo = async () => {
    if (newTodo.trim() === "") return;

    try {
      const response = await axios.post(API_URL, {
        title: newTodo,
        description: "Added from React app",
        completed: false,
        userId: 1,
      });

      const addedTodo = response.data.data || response.data;
      if (!addedTodo.id) {
        addedTodo.id = `temp-${Date.now()}`;
      }
      setTodos([addedTodo, ...todos]);
      setNewTodo("");
    } catch (error) {
      setError("Error adding todo. Please try again.", error);
    }
  };

  const deleteTodo = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setTodos(todos.filter((todo) => todo.id !== id));
    } catch (error) {
      setError("Error deleting todo. Please try again.", error);
    }
  };

  const goToPreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const goToNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  return {
    // State
    todos,
    newTodo,
    loading,
    error,
    currentPage,
    totalPages,

    // Setters
    setNewTodo,

    // Actions
    addTodo,
    deleteTodo,
    goToPreviousPage,
    goToNextPage,
    fetchTodos
  }
}