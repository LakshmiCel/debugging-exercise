import axios from "axios";

export const API_URL = "http://localhost:5000/todos";

export interface Todo {
  id: number;
  title: string;
  isCompleted: boolean;
}

export const fetchTodos = async (): Promise<any> => {
  try {
    const response = await axios.get(API_URL);
  return response?.data;
  } catch (error) {
    console.log("Error at fetching todos");
  }
};

export const createTodo = async (title: string) => {
  try {
    const response = await axios.post(API_URL, { title });
  return response.data;
  } catch (error) {
    console.log("Error at creating Todo");
  }
};

export const toggleTodo = async (id: number) => {
  try {
    const response = await axios.patch(`${API_URL}/${id}`);
  return response.data;
  } catch (error) {
    console.log("Error at togglling Todo");
  }
};

export const searchTodosApi = async (query: string) => {
  try {
    const response = await axios.get(`${API_URL}/search?q=${query}`);
  return response.data;
  } catch (error) {
    console.log("Error at searching TodosApi");
  }
};

export const getStats = async () => {
  try {
    const response = await axios.get(`${API_URL}/stats`);
  return response.data;
  } catch (error) {
    console.log("Error at getStats");
  }
};

export const clearCompletedApi = async (completedIds: number[]) => {
  try {
    const response = await axios.post(`${API_URL}/clear-completed`, { ids: completedIds });
  return response.data;
  } catch (error) {
    console.log("Error at clear Completed API");
  }
};

export const deleteTodo = async (id: number) => {
  try {
    const response = await axios.delete(`${API_URL}/${id}`);
  return response.data;
  } catch (error) {
   console.log("Error at deleting todo");
  }
};
