import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { InputIconModule } from 'primeng/inputicon';
import { InputTextModule } from 'primeng/inputtext';
import { InputTextareaModule } from 'primeng/inputtextarea';
import { CheckboxModule } from 'primeng/checkbox';
const modules = [
  FormsModule,
  ReactiveFormsModule,
  InputTextModule,
  InputIconModule,
  InputTextareaModule,
  CheckboxModule,
];

@NgModule({
  imports: [modules],
  exports: [modules],
})
export class CrudModule {}
