import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import { User } from './pages/user/user';
import { DataBinding } from './pages/data-binding/data-binding';
import { ControlFlow } from './pages/control-flow/control-flow';
import { DynamicCssClass } from './pages/dynamic-css-class/dynamic-css-class';
import { EmployeeComponent } from './pages/employee/employee';
import { Signal } from './pages/signal/signal';
import { TemplateForm } from './pages/template-form/template-form';
import { ReactiveForm } from './pages/reactive-form/reactive-form';
import { ReactiveForm1 } from './pages/reactive-form1/reactive-form1';
import { Signup } from './pages/signup/signup';
import { Notfound } from './pages/notfound/notfound';
import { Photos } from './pages/photos/photos';
import { Customers } from './pages/customers/customers';

export const routes: Routes = [
    {
        path:'',
        redirectTo:"dataBinding",
        pathMatch:"full"
    },
    {
        path:"user-page",
        component:User
    },
    {
        path:"dataBinding",
        component:DataBinding
    },
    {
        path:"controlFlow",
        component:ControlFlow
    },
    {
        path:"dynamicCss",
        component:DynamicCssClass
    },
    {
        path:"employee",
        component:EmployeeComponent
    },
    {
        path:"signal",
        component:Signal
    },
    {
        path:"templateForm",
        component:TemplateForm
    },
    {
        path:"reactiveForm",
        component:ReactiveForm
    },
    {
        path:"reactiveForm1",
        component:ReactiveForm1
    },
    {
        path:"signup",
        component:Signup
    },
    {
      path:"photos",
      component:Photos  
    },
    {
      path:"customers",
      component:Customers
    },
    //wildcard route
    {
        path:"**",
        component:Notfound
    } 
];
