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
    return response.data;
  } catch (error) {
    console.log(error);
  }
};

export const createTodo = async (title: string) => {
  try {
    const response = await axios.post(API_URL,{ title });
  return response.data;
  } catch (error) {
    console.log(error);
  }
};

export const toggleTodo = async (id: number) => {
  const response = await axios.patch(`${API_URL}/${id}`);
  return response.data;
};

export const searchTodosApi = async (query: string) => {
  const response = await axios.get(`${API_URL}/search?q=${query}`);
  return response.data;
};

export const getStats = async () => {
  try {
    const response = await axios.get(`${API_URL}/stats`);
    // console.log(response.data);
  return response.data;
  } catch (error) {
    console.log(error);
  }
};

export const clearCompletedApi = async (completedIds: number[]) => {
  const response = await axios.post(`${API_URL}/clear-completed`, { ids: completedIds });
  return response.data;
};

export const deleteTodo = async (id: number) => {
  const response = await axios.delete(`${API_URL}/${id}`);
  return response.data;
};
