import { Entity, PrimaryColumn, Column } from "typeorm";

@Entity()
export class Todo {
  @PrimaryColumn()
  id!: number;

  @Column()
  title!: string;

  @Column()
  isCompleted!: boolean;

  @Column()
  createdAt!: Date;
}
