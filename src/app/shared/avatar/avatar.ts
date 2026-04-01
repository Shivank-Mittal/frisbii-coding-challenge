import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'frisbii-avatar',
  imports: [],
  templateUrl: './avatar.html',
  styleUrl: './avatar.scss',
})
export class Avatar {
  name = input.required<string>();

  initials = computed(() => {
    const resolvedName = this.name().trim();
    const parts = resolvedName.split(/\s+/).filter(Boolean).slice(0, 2);
    return parts.map((part) => part.charAt(0).toUpperCase()).join('');
  });
}
