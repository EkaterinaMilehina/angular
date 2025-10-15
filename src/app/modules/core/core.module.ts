import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BreadcrumbModule } from 'primeng/breadcrumb';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { LogoComponent } from './components/logo/logo.component';
import { SharedModule } from '../shared/shared.module';

@NgModule({
  declarations: [HeaderComponent, FooterComponent, LogoComponent],
  imports: [CommonModule, BreadcrumbModule, SharedModule],
  exports: [HeaderComponent, FooterComponent, LogoComponent]
})
export class CoreModule {}
