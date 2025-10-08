import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterModule],
  template: `<router-outlet></router-outlet>`
})
export class AppComponent { 
  
  ngOnInit(){
    console.log('1. checker for dark mode');
    console.log('2. if user is logged in, make a request to get user details');
  }
}
