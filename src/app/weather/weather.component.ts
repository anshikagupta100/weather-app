import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WeatherService } from '../services/weather.service';

@Component({
  selector: 'app-weather',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './weather.component.html',
  styleUrls: ['./weather.component.css']
})
export class WeatherComponent {

  city = '';
  weatherData: any;
  errorMessage = '';

  constructor(private weatherService: WeatherService) {}

  getWeather() {
    if (!this.city.trim()) {
      this.errorMessage = 'Please enter a location';
      return;
    }

    this.weatherService.getWeather(this.city).subscribe({
      next: (data) => {
        this.weatherData = data;
        this.errorMessage = '';
      },
      error: () => {
        this.weatherData = null;
        this.errorMessage = 'Location not found';
      }
    });
  }
}
