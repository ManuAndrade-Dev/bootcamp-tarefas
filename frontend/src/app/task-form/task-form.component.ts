import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Tarefa } from '../models/tarefa';
import { TaskService } from '../services/task.service';

@Component({
  selector: 'app-task-form',
  templateUrl: './task-form.component.html',
  styleUrls: ['./task-form.component.css']
})
export class TaskFormComponent implements OnInit {
  tarefa: Tarefa = {
    titulo: '',
    descricao: '',
    status: 'Pendente'
  };
  mensagem = '';
  editando = false;

  constructor(
    private route: ActivatedRoute,
    public router: Router,
    private taskService: TaskService
  ) { }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.editando = true;
      this.taskService.getTarefa(Number(id)).subscribe({
        next: tarefa => this.tarefa = tarefa,
        error: () => this.mensagem = 'Erro ao carregar a tarefa.'
      });
    }
  }

  salvar(): void {
    if (!this.tarefa.titulo.trim()) {
      this.mensagem = 'O título é obrigatório.';
      return;
    }

    if (this.editando && this.tarefa.id) {
      this.taskService.updateTarefa(this.tarefa).subscribe({
        next: () => this.router.navigate(['/']),
        error: () => this.mensagem = 'Erro ao atualizar a tarefa.'
      });
    } else {
      this.taskService.createTarefa(this.tarefa).subscribe({
        next: () => this.router.navigate(['/']),
        error: () => this.mensagem = 'Erro ao criar a tarefa.'
      });
    }
  }
}
