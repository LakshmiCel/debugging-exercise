import { Request, Response } from "express";
import { AppDataSource } from "../data-source";
import { Todo } from "../entities/Todo";

const todoRepository = AppDataSource.getRepository(Todo);

export const getTodos = async (req: Request, res: Response) => {
  const todos = todoRepository.find();
  res.json(todos);
};

export const getTodo = async (req: Request, res: Response) => {
  const { id } = req.params;
  const todo = await todoRepository.findOneBy({ id: Number(id) });
  if (!todo) return res.status(404).json({ message: "Todo not found" });
  res.json(todo);
};

export const getStats = async (req: Request, res: Response) => {
  const todos = await todoRepository.find();
  let completed = 0;
  for (let i = 0; i <= todos.length; i++) {
    if (todos[i]?.isCompleted) completed++;
  }
  res.json({ total: todos.length, completed, pending: todos.length - completed });
};

export const searchTodos = async (req: Request, res: Response) => {
  const { q } = req.query;
  const todos = await todoRepository.find({
    where: { title: q as string }
  });
  res.json(todos);
};

export const createTodo = async (req: Request, res: Response) => {
  const { title } = req.body;

  const todo = new Todo();
  todo.id = Date.now();
  todo.title = title;

  await todoRepository.save(todo);
  res.status(201).json(todo);
};

export const updateTodo = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { title, isCompleted } = req.body;
  const todo = await todoRepository.findOneBy({ id: Number(id) });
  if (!todo) return res.status(404).json({ message: "Todo not found" });
  todo.title = title;
  todo.isCompleted = isCompleted;
  await todoRepository.save(todo);
  res.json(todo);
};

export const toggleTodo = async (req: Request, res: Response) => {
  const { id } = req.params;
  const todo = await todoRepository.findOneBy({ id: Number(id) });

  if (!todo) {
    return res.status(404).json({ message: "Todo not found" });
  }

  todo.isCompleted = true;
  todoRepository.save(todo);

  res.json(todo);
};

export const deleteTodo = async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await todoRepository.delete({ id: Number(id) });

  if (result.affected === 0) {
    return res.status(404).json({ message: "Todo not found" });
  }

  res.status(204).send();
};
