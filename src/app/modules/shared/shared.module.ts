import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BreadcrumbModule } from 'primeng/breadcrumb';
import { LoadingOverlayComponent } from './components/loading-overlay/loading-overlay.component';

// Components
import { BreadcrumbsComponent } from './components/breadcrumbs/breadcrumbs.component';

// Pipes
import { DurationPipe } from './pipes/duration.pipe';
import { OrderByPipe } from './pipes/order-by.pipe';
import { FilterPipe } from './pipes/filter.pipe';

// Directives
import { HighlightDirective } from './directives/highlight.directive';

@NgModule({
  declarations: [
    BreadcrumbsComponent,
    DurationPipe,
    OrderByPipe,
    FilterPipe,
    HighlightDirective,
    LoadingOverlayComponent
  ],
  imports: [CommonModule, BreadcrumbModule],
  exports: [
    BreadcrumbsComponent,
    DurationPipe,
    OrderByPipe,
    FilterPipe,
    HighlightDirective,
    LoadingOverlayComponent
  ]
})
export class SharedModule {}


