import { Component, OnInit, ViewChild, ElementRef, inject, Inject } from '@angular/core';
import { Header } from "../header/header";
import { Carrera } from '../../models/carrera';
import { CarreraService } from '../../services/carrera';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, Validators, FormBuilder } from '@angular/forms';

@Component({
  selector: 'app-carrera',
  standalone: true,
  imports: [Header, CommonModule, ReactiveFormsModule],
  templateUrl: './carrera.html',
  styleUrl: './carrera.css',
})
export class CarreraComponent implements OnInit {
  private fb = inject(FormBuilder);

  carreras: Carrera[] = [];
  tituloModal = "Nueva Carrera";
   form = this.fb.group({
    codigo: ['', [Validators.required, Validators.maxLength(6)]],
    nombre: ['',[Validators.required, Validators.minLength(3)]]
  });
  @ViewChild('modal') modalRef!: ElementRef<HTMLDivElement>;
  private bsModal: any;
  editId: number | null = null;
  constructor(private carreraService: CarreraService){}
 
  ngOnInit(): void {
    this.listar();
  }

  listar(){
    this.carreraService.getAll().subscribe(response => this.carreras = response);
  }
  abrirEditar(car: Carrera){
  this.tituloModal = 'Editar Carrera';
  this.editId = car.id!;
  this.form.patchValue({
    codigo: car.codigo,
    nombre: car.nombre
  });
  this.showModal();
}
  eliminar(id:number){
    if(confirm('¿Eliminar Carrera?')){
      this.carreraService.delete(id).subscribe(()=>this.listar());
    }
  }
  guardar(){
  if (this.form.invalid) return;

  const dto: Carrera = {
    id: this.editId || undefined,
    codigo: this.form.value.codigo!,
    nombre: this.form.value.nombre!
  };

  const obs = this.editId
    ? this.carreraService.update(this.editId, dto)
    : this.carreraService.create(dto);

  obs.subscribe({
    next: _ => {
      this.hideModal();
      this.listar();
    }
  });
}

  abrirNuevo(){
    this.tituloModal = "Nueva Carrera"
    this.editId = null;
    this.form.reset({nombre: ''});
    this.showModal();
  }
  private showModal(){
    const m = this.modalRef.nativeElement;
    // @ts-ignore – Bootstrap global (bundle script en angular.json)
    this.bsModal = new bootstrap.Modal(m);
    this.bsModal.show();
  }
  private hideModal(){
    if(this,this.bsModal){
      this.bsModal.hide();
    }
  } 
}