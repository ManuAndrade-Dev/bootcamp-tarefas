import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Tarefa } from '../models/tarefa';
import { TaskService } from '../services/task.service';

@Component({
  selector: 'app-task-list',
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.css']
})
export class TaskListComponent implements OnInit {
  tarefas: Tarefa[] = [];
  filtro = 'Todas';
  mensagem = '';

  constructor(private taskService: TaskService, private router: Router) { }

  ngOnInit(): void {
    this.carregarTarefas();
  }

  carregarTarefas(): void {
    this.taskService.getTarefas().subscribe({
      next: data => this.tarefas = data,
      error: () => this.mensagem = 'Erro ao carregar tarefas.'
    });
  }

  filtrarTarefas(): Tarefa[] {
    if (this.filtro === 'Todas') {
      return this.tarefas;
    }
    return this.tarefas.filter(t => t.status === this.filtro);
  }

  editar(id?: number): void {
    if (id) {
      this.router.navigate(['/editar', id]);
    }
  }

  excluir(id?: number): void {
    if (!id) {
      return;
    }
    this.taskService.deleteTarefa(id).subscribe({
      next: () => {
        this.mensagem = 'Tarefa excluída com sucesso.';
        this.carregarTarefas();
      },
      error: () => this.mensagem = 'Erro ao excluir tarefa.'
    });
  }
}
