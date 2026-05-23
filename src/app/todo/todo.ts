import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

export interface ITaskList {
  id: number;
  task: string;
}

@Component({
  selector: 'app-todo',
  imports: [FormsModule, CommonModule],
  templateUrl: './todo.html',
  styleUrl: './todo.css',
})
export class TODO implements OnInit {

  newTask: string = "";
  nextId: number = 1;
  editTask: number | null = null;
  taskList: ITaskList[] = [];

  ngOnInit(): void {
    const data = localStorage.getItem('taskData');
    if (data) {
      this.taskList = JSON.parse(data);
    }

    // next ID set karo
    this.nextId = this.taskList.length
      ? Math.max(...this.taskList.map(t => t.id)) + 1
      : 1;
  }

  onAdd() {
    if (this.newTask.trim() === "") return;

    // UPDATE MODE
    if (this.editTask !== null) {
      const index = this.taskList.findIndex(t => t.id === this.editTask);

      if (index !== -1) {
        this.taskList[index].task = this.newTask;
      }

      this.editTask = null;
    }
    // ADD MODE
    else {
      this.taskList.push({
        id: this.nextId,
        task: this.newTask
      });
      this.nextId++;
    }

    this.newTask = "";
    localStorage.setItem('taskData', JSON.stringify(this.taskList));
  }

  onUpdate(task: ITaskList) {
    this.newTask = task.task;
    this.editTask = task.id;
  }

  onDelete(id: number) {
    this.taskList = this.taskList.filter(t => t.id !== id);
    localStorage.setItem('taskData', JSON.stringify(this.taskList));
  }

  onCancelEdit() {
    this.newTask = "";
    this.editTask = null;
  }
}