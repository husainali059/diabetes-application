import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-avatar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div 
      class="avatar" 
      [style.background-color]="!imageUrl ? backgroundColor : 'transparent'"
      [style.width.px]="size"
      [style.height.px]="size"
      [style.font-size.px]="size * 0.4">
      @if (imageUrl) {
        <img 
          [src]="imageUrl" 
          [alt]="altText"
          class="avatar-image">
      } @else {
        <span class="initials">{{ initials }}</span>
      }
    </div>
  `,
  styles: [`
    .avatar {
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 50%;
      color: white;
      font-weight: 500;
      overflow: hidden;
    }

    .avatar-image {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .initials {
      text-transform: uppercase;
      line-height: 1;
    }
  `]
})
export class AvatarComponent {
  @Input() firstName: string = '';
  @Input() lastName: string = '';
  @Input() imageUrl?: string;
  @Input() size: number = 40;

  private colors = [
    '#2563eb', // blue
    '#059669', // green
    '#dc2626', // red
    '#7c3aed', // purple
    '#ea580c', // orange
    '#0891b2', // cyan
    '#be185d', // pink
  ];

  get initials(): string {
    const first = this.firstName?.charAt(0) || '';
    const last = this.lastName?.charAt(0) || '';
    return first + last;
  }

  get altText(): string {
    return `${this.firstName} ${this.lastName}'s avatar`;
  }

  get backgroundColor(): string {
    // Generate a consistent color based on the name
    const combinedName = this.firstName + this.lastName;
    const index = Math.abs(
      combinedName.split('')
        .reduce((acc, char) => acc + char.charCodeAt(0), 0)
    ) % this.colors.length;
    
    return this.colors[index];
  }
}
