import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { WeatherService } from './services/weather.service';
import { WeatherChartComponent } from './components/weather-chart/weather-chart.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    FormsModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatProgressSpinnerModule,
    MatIconModule,
    MatSelectModule,
    WeatherChartComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  city: string = '';
  cities: string[] = [
    'London', 'New York', 'Tokyo', 'Paris', 'Berlin', 'Moscow',
    'Dubai', 'Singapore', 'Sydney', 'Toronto', 'Rome', 'Madrid',
    'Beijing', 'Mumbai', 'Istanbul', 'Seoul', 'Bangkok', 'Cairo'
  ];
  currentWeather: any;
  forecast: any[] = [];
  loading = false;
  error: string = '';

  constructor(private weatherService: WeatherService) {}

  onCityChange() {
    if (!this.city) return;
    this.getWeatherData();
  }

  private getWeatherData() {
    
    this.loading = true;
    this.error = '';
    
    this.weatherService.getWeather(this.city).subscribe({
      next: (data) => {
        this.currentWeather = data;
        this.getForecast();
      },
      error: (err) => {
        this.error = 'City not found';
        this.loading = false;
        this.currentWeather = null;
        this.forecast = [];
      }
    });
  }

  private getForecast() {
    this.weatherService.getForecast(this.city).subscribe({
      next: (data) => {
        console.log('Forecast data received:', data);
        this.forecast = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading forecast:', err);
        this.error = 'Error loading forecast';
        this.loading = false;
      }
    });
  }

  getWeatherIcon(icon: string): string {
    return `https://openweathermap.org/img/wn/${icon}@2x.png`;
  }
}
