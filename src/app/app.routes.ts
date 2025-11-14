import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { CarreraComponent } from './components/carrera/carrera';
import { EstudianteComponent } from './components/estudiante/estudiante';

export const routes: Routes = [
    {path:'',component:Home},
    {path:'carreras',component:CarreraComponent},
    {path:'estudiantes',component:EstudianteComponent},
    {path:'**',redirectTo:''}
];
