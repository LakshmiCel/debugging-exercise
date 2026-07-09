import { Request, Response } from "express";
import { AppDataSource } from "../data-source";
import { Todo } from "../entities/Todo";

const todoRepository = AppDataSource.getRepository(Todo);

export const getTodos = async (req: Request, res: Response) => {
  try {
    const todos =await todoRepository.find();
    res.json(todos);
  } catch (error) {
    return res.json({"message":"Error fetching todos"});
  }
  
};

export const getTodo = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const todo = await todoRepository.findOneBy({ id: Number(id) });
    if (!todo) return res.status(404).json({ message: "Todo not found" });
    res.json(todo);
  } catch (error) {
    return res.json({"message":"Error fetching todo"});
  }
};

export const getStats = async (req: Request, res: Response) => {
  try {
    const todos = await todoRepository.find();
  let completed = 0;
  for (let i = 0; i <= todos.length; i++) {
    if (todos[i]?.isCompleted) completed++;
  }
  res.json({ total: todos.length, completed, pending: todos.length - completed });
  } catch (error) {
     return res.json({"message":"Error fetching getstats"});
  }
};

export const searchTodos = async (req: Request, res: Response) => {
  try {
    const { q } = req.query;
  const todos = await todoRepository.find({
    where: { title: q as string }
  });
  res.json(todos);
  } catch (error) {
    return res.json({"message":"Error fetching searchTodos"});
  }
};

export const createTodo = async (req: Request, res: Response) => {
  try {
    const { title } = req.body;

  const todo = new Todo();
  // todo.id = Date.now();
  todo.title = title;
  todo.isCompleted=false;
  todo.createdAt=new Date();
  await todoRepository.save(todo);
  res.status(201).json(todo);
  } catch (error) {
    return res.json({"message":"Error at creating Todo"});
  }
};

export const updateTodo = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
  const { title, isCompleted } = req.body;
  const todo = await todoRepository.findOneBy({ id: Number(id) });
  if (!todo) return res.status(404).json({ message: "Todo not found" });
  todo.title = title;
  todo.isCompleted = isCompleted;
  await todoRepository.save(todo);
  res.json(todo);
  } catch (error) {
    return res.json({"message":"Error at updating Todo"});
  }
};

export const toggleTodo = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
  const todo = await todoRepository.findOneBy({ id: Number(id) });

  if (!todo) {
    return res.status(404).json({ message: "Todo not found" });
  }

  todo.isCompleted = true;
  todoRepository.save(todo);

  res.json(todo);
  } catch (error) {
    return res.json({"message":"Error at toggle Todo"});
  }
};

export const deleteTodo = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
  const result = await todoRepository.delete({ id: Number(id) });

  if (result.affected === 0) {
    return res.status(404).json({ message: "Todo not found" });
  }

  res.status(204).send();
  } catch (error) {
    return res.json({"message":"Error at deleting Todo"});
  }
};
