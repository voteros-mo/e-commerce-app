import { Component, inject } from "@angular/core";
import { ErrorStore } from "./error.store";
import { CommonModule } from "@angular/common";


@Component({
  selector: 'app-error-display',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (errorStore.hasError()) {
      <div class="error-banner" role="alert">
        <div class="error-content">
          <span class="error-icon">⚠️</span>
          <span class="error-message">{{ errorStore.message() }}</span>
          <button 
            class="error-close" 
            (click)="errorStore.clearError()"
            aria-label="Cerrar error">
            ✕
          </button>
        </div>
      </div>
    }
  `,
  styles: [`
    .error-banner {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      background-color: #fee;
      border-bottom: 1px solid #fcc;
      padding: 12px;
      z-index: 1000;
      animation: slideDown 0.3s ease-out;
    }
    
    .error-content {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      max-width: 1200px;
      margin: 0 auto;
    }
    
    .error-icon {
      font-size: 18px;
    }
    
    .error-message {
      color: #c53030;
      font-weight: 500;
      flex: 1;
      text-align: center;
    }
    
    .error-close {
      background: none;
      border: none;
      color: #c53030;
      cursor: pointer;
      font-size: 16px;
      padding: 4px;
      border-radius: 4px;
    }
    
    .error-close:hover {
      background-color: #fed7d7;
    }
    
    @keyframes slideDown {
      from { transform: translateY(-100%); }
      to { transform: translateY(0); }
    }
  `]
})
export class ErrorDisplayComponent {
  protected errorStore = inject(ErrorStore);
}