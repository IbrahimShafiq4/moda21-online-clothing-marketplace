import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { NavbarComponent } from './navbar/navbar.component';
import { FooterComponent } from './footer/footer.component';

@Component({
  selector: 'app-client-layout',
  standalone: true,
  imports: [RouterModule, NavbarComponent, FooterComponent],
  template: `
    <div class="mx-auto container px-4">
      <app-navbar></app-navbar>
      <router-outlet></router-outlet>
    </div>
    <app-footer></app-footer>
  `,
})
export class ClientLayoutComponent {}
