import { Component, input, output } from '@angular/core';

@Component({
  selector: 'frisbii-search-bar',
  imports: [],
  templateUrl: './search-bar.html',
  styleUrl: './search-bar.scss',
})
export class SearchBar {
  protected readonly placeHolder = input<string>('Search ...');
  protected readonly value = output<string>();

  // handlers
  onInputValueChange(value: string) {
    this.value.emit(value);
  }
}
