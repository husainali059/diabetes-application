import { Component, EventEmitter, Output, OnInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../../services/auth.service';
import { AvatarComponent } from '../avatar/avatar.component';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, AvatarComponent],
  template: `
    <header class="header">
      <div class="header-content">
        <div class="header-left">
          <button 
            class="hamburger-menu" 
            (click)="toggleSidebar()"
            aria-label="Toggle sidebar menu"
          >
            <i class="fas fa-bars"></i>
          </button>
          
          <div class="logo-section">
            <div class="logo">
              <i class="fas fa-heartbeat"></i>
              <span class="logo-text">Mini Prevcare</span>
            </div>
          </div>
        </div>
        
        <div class="header-actions">
          <div class="search-container">
            <i class="fas fa-search search-icon"></i>
            <input 
              type="text" 
              placeholder="Search patients, doctors, appointments..." 
              class="search-input"
            >
          </div>
          
          <div class="notification-badge">
            <i class="fas fa-bell"></i>
            <span class="badge">3</span>
          </div>
          
          <div class="user-profile" (click)="toggleUserMenu($event)">
            <app-avatar
              [firstName]="getFirstName(currentDoctor?.name)"
              [lastName]="getLastName(currentDoctor?.name)"
              [imageUrl]="currentDoctor?.avatarUrl"
              [size]="32"
              class="profile-avatar">
            </app-avatar>
            <span class="profile-name">{{ currentDoctor?.name || 'Doctor' }}</span>
            <i class="fas fa-chevron-down" [class.rotated]="showUserMenu"></i>
            <div class="user-menu" [class.show]="showUserMenu">
              <div class="menu-item" (click)="navigateToProfile()">
                <i class="fas fa-user"></i>
                <span>Profile</span>
              </div>
              <div class="menu-item" (click)="navigateToSettings()">
                <i class="fas fa-cog"></i>
                <span>Settings</span>
              </div>
              <div class="menu-divider"></div>
              <div class="menu-item logout" (click)="logout()">
                <i class="fas fa-sign-out-alt"></i>
                <span>Logout</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  `,
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {
  getFirstName(name: string | undefined): string {
    if (!name) return '';
    return name.split(' ')[0] || '';
  }

  getLastName(name: string | undefined): string {
    if (!name) return '';
    const parts = name.split(' ');
    return parts.length > 1 ? parts[parts.length - 1] : '';
  }
  @Output() sidebarToggle = new EventEmitter<void>();
  
  currentDoctor: any = null;
  showUserMenu = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    this.authService.currentDoctor$.subscribe(doctor => {
      this.currentDoctor = doctor;
    });
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: Event) {
    const target = event.target as HTMLElement;
    if (!target.closest('.user-profile')) {
      this.showUserMenu = false;
    }
  }

  toggleSidebar() {
    this.sidebarToggle.emit();
  }

  toggleUserMenu(event: Event) {
    event.stopPropagation();
    this.showUserMenu = !this.showUserMenu;
  }

  navigateToProfile() {
    // TODO: Navigate to profile page
    console.log('Navigate to profile');
    this.showUserMenu = false;
  }

  navigateToSettings() {
    // TODO: Navigate to settings page
    console.log('Navigate to settings');
    this.showUserMenu = false;
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
    this.showUserMenu = false;
  }
}
