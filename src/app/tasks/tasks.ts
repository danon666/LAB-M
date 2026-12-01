import { Component, OnInit } from '@angular/core';
import {Task} from '../task';
import { Tasks as TasksService } from '../tasks';
import { FormsModule } from '@angular/forms';
import { forkJoin,Observable } from 'rxjs';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import {MatDatepicker, MatDatepickerInput, MatDatepickerToggle} from '@angular/material/datepicker';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { provideNativeDateAdapter } from '@angular/material/core';
import { DatePipe } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
@Component({
  selector: 'app-tasks',
  imports: [FormsModule, MatButtonModule, MatCheckboxModule, MatFormFieldModule, MatInputModule, MatDatepickerModule,MatDatepickerInput, MatDatepickerToggle, MatDatepicker,DatePipe,MatCardModule],
  providers: [provideNativeDateAdapter()],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css',
})
export class Tasks implements OnInit{
  tasks: Task[] = [];
  newTask: Task = {};
  isProcessing = false;
  constructor(private tasksService: TasksService) {
  }

  ngOnInit(): void {
    this.tasksService.index().subscribe((tasks: Task[]) =>{
      this.tasks = tasks;
      }
    );
  }
  canAddTask(): boolean {
    return !!this.newTask.title && this.newTask.title.trim().length > 0;
  }

  canArchiveCompleted(): boolean {
    return this.tasks.some(task => task.completed);
  }


  addTask(): void {

    if (!this.canAddTask()) {
      return;
    }



    this.newTask.completed = false;
    this.newTask.archived = false;

    this.isProcessing = true;


    this.tasks.unshift(this.newTask);

    this.tasksService.post(this.newTask).subscribe((task: Task) => {
      this.newTask = {};
      this.isProcessing = false;
      this.ngOnInit();
    });
  }
  handleChange(task: Task): void {
    this.tasksService.put(task).subscribe();
  }

  archiveCompleted(): void {
    const observables: Observable<any>[] = [];
    for (const task of this.tasks) {
      if (!task.completed) {
        continue;
      }

      task.archived = true;
      observables.push(this.tasksService.put(task));
    }

    forkJoin(observables).subscribe(() => {
      this.ngOnInit();
    });
  }


}
