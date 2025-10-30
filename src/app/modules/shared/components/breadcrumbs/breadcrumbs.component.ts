import { Component, OnDestroy, OnInit } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs/operators';
import { CoursesService } from '../../../courses/services/courses.service';

@Component({
  selector: 'app-breadcrumbs',
  templateUrl: './breadcrumbs.component.html',
  styleUrls: ['./breadcrumbs.component.scss'],
})
export class BreadcrumbsComponent implements OnInit, OnDestroy {
  home: MenuItem = { icon: 'pi pi-home', label: ' Курсы', url: '/courses' };
  currentTitle?: string;
  private sub: any;

  constructor(private router: Router, private route: ActivatedRoute, private courses: CoursesService) {}

  ngOnInit(): void {
    this.updateFromRoute();
    this.sub = this.router.events.pipe(filter(e => e instanceof NavigationEnd)).subscribe(() => this.updateFromRoute());
  }
  ngOnDestroy(): void { this.sub?.unsubscribe?.(); }

  private updateFromRoute(): void {
    let r: ActivatedRoute | null = this.route;
    while (r && r.firstChild) r = r.firstChild;
    const id = r?.snapshot.paramMap.get('id');
    if (id) {
      this.courses.getById(+id).subscribe({
        next: (course) => {
          this.currentTitle = course.title;
        },
        error: (error) => {
          console.error('Ошибка:', error);
          this.currentTitle = undefined;
        }
      });
    } else {
      this.currentTitle = undefined;
    }
  }

  get items() { return this.currentTitle ? [{ label: this.currentTitle }] : []; }
}
