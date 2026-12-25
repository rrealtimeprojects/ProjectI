import { Component } from '@angular/core';
import { Sidenav } from './sidenav/sidenav';
import { Header } from './header/header';





@Component({
  standalone: true,
  imports: [Sidenav, Header],
  selector: 'app-project-i',
  styleUrl: './project-i.scss',
  templateUrl: './project-i.html',
})
export class ProjectI {
  isSidebarCollapsed = false;
  isMobileSidebarOpen = false;

  get isNavigationExpanded(): boolean {
    if (typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches) {
      return this.isMobileSidebarOpen;
    }

    return !this.isSidebarCollapsed;
  }

  onSidebarToggle() {
    if (typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches) {
      this.isMobileSidebarOpen = !this.isMobileSidebarOpen;
      return;
    }

    this.isSidebarCollapsed = !this.isSidebarCollapsed;
  }

  closeMobileSidebar() {
    this.isMobileSidebarOpen = false;
  }

}
