import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Contact } from './pages/contact/contact';
import { Products } from './pages/products/products';
import { Services } from './pages/services/services';

export const routes: Routes = [
    {
        path: '',
        component: Home,
        title: 'Página principal'
    },
    {
        path: 'contacto',
        component: Contact,
        title: 'Contacto'
    },
    {
        path: 'productos',
        component: Products,
        title: 'Productos'
    },
    {
        path: 'servicios',
        component: Services,
        title: 'Servicio'
    },  
];
