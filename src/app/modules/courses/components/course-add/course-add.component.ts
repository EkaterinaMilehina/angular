import { Component } from '@angular/core';

@Component({
  selector: 'course-add',
  templateUrl: './course-add.component.html',
  styleUrls: ['./course-add.component.scss']
})
export class CourseAddComponent {
  title = '';
  description = '';
  duration = 0;
  date: Date | null = null;

  onCancel(): void { console.log('Cancel'); }
  onSave(): void { console.log({ title: this.title, description: this.description, duration: this.duration, date: this.date }); }
}


