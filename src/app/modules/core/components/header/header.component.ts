import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { AuthService } from '../../../auth/services/auth.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {
  user$: Observable<string | null> = this.auth.getUserInfo$();

  constructor(public auth: AuthService) {}

  onLogout(): void {
    this.auth.logout();
  }
}
