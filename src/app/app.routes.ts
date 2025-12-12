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
import { Login } from './pages/login/login';
import { Layout } from './pages/layout/layout';
import { authGuard } from './guard/auth-guard';

export const routes: Routes = [
    {
        path:'',
        redirectTo:"login",
        pathMatch:"full"
    },
    {
        path:"login",
        component:Login
    },
    {
        path:'',
        component:Layout,
        children:[
           {
        path:"user-page",
        component:User,
        canActivate:[authGuard]
    },
    {
        path:"dataBinding",
        component:DataBinding,
        canActivate:[authGuard]
    },
    {
        path:"controlFlow",
        component:ControlFlow,
        canActivate:[authGuard]
    },
    {
        path:"dynamicCss",
        component:DynamicCssClass,
        canActivate:[authGuard]
    },
    {
        path:"employee",
        component:EmployeeComponent,
        canActivate:[authGuard]
    },
    {
        path:"signal",
        component:Signal,
        canActivate:[authGuard]
    },
    {
        path:"templateForm",
        component:TemplateForm,
        canActivate:[authGuard]
    },
    {
        path:"reactiveForm",
        component:ReactiveForm,
        canActivate:[authGuard]
    },
    {
        path:"reactiveForm1",
        component:ReactiveForm1,
        canActivate:[authGuard]
    },
    {
        path:"signup",
        component:Signup,
        canActivate:[authGuard]
    },
    {
      path:"photos",
      component:Photos,
      canActivate:[authGuard]  
    },
    {
      path:"customers",
      component:Customers,
      canActivate:[authGuard]
    },
        ]
    },
    //wildcard route
    {
        path:"**",
        component:Notfound
    } 
    
];
