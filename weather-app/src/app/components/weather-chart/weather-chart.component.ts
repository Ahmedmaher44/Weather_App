import { Component, OnInit, Input, OnChanges, SimpleChanges } from '@angular/core';
import { Chart, ChartConfiguration, ChartType } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';
import { NgFor } from '@angular/common';
import { MatCard, MatCardContent, MatCardHeader, MatCardTitle } from '@angular/material/card';
import { WeatherService } from '../../services/weather.service';
import { ViewChild } from '@angular/core';

@Component({
  selector: 'app-weather-chart',
  standalone: true,
  imports: [BaseChartDirective, NgFor, MatCard, MatCardContent, MatCardHeader, MatCardTitle],
  template: `
    <mat-card>
      <mat-card-header>
        <mat-card-title>Weather Trends</mat-card-title>
      </mat-card-header>
      <mat-card-content>
        <canvas baseChart
          [data]="lineChartData"
          [options]="lineChartOptions"
          [type]="lineChartType">
        </canvas>
      </mat-card-content>
    </mat-card>
  `,
  styles: [`
    :host {
      display: block;
      margin: 20px;
    }
    mat-card {
      max-width: 800px;
      margin: auto;
    }
  `]
})
export class WeatherChartComponent implements OnInit, OnChanges {
  @Input() forecast: any[] = [];
  @ViewChild(BaseChartDirective) chart?: BaseChartDirective;

  public lineChartData: ChartConfiguration['data'] = {
    datasets: [
      {
        data: [],
        label: 'Temperature °C',
        backgroundColor: 'rgba(255,0,0,0.1)',
        borderColor: 'red',
        pointBackgroundColor: 'red',
        fill: true,
      },
      {
        data: [],
        label: 'Humidity %',
        backgroundColor: 'rgba(0,0,255,0.1)',
        borderColor: 'blue',
        pointBackgroundColor: 'blue',
        fill: true,
      }
    ],
    labels: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
  };

  public lineChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    elements: {
      line: {
        tension: 0.4
      }
    },
    scales: {
      y: {
        beginAtZero: true
      }
    },
    plugins: {
      legend: { display: true },
    }
  };

  public lineChartType: ChartType = 'line';

  constructor(private weatherService: WeatherService) {}

  ngOnInit() {
    // Register the required chart elements
    import('chart.js').then(module => {
      module.Chart.register(
        module.CategoryScale,
        module.LinearScale,
        module.PointElement,
        module.LineElement,
        module.Title,
        module.Tooltip,
        module.Legend,
        module.Filler
      );
    });
  }

  ngOnChanges(changes: SimpleChanges) {
    console.log('WeatherChartComponent - ngOnChanges called');
    console.log('Forecast data received in chart component:', this.forecast);
    if (changes['forecast'] && changes['forecast'].currentValue) {
      console.log('Forecast data from changes:', changes['forecast'].currentValue);
      this.updateChartData(changes['forecast'].currentValue);
    } else {
      console.warn('No valid forecast data in changes object');
    }
  }

  private updateChartData(forecastData: any[]) {
    if (!forecastData || forecastData.length === 0) {
      console.warn('No forecast data available to update chart');
      return;
    }

    try {
      const temperatures = forecastData.map(item => item.main.temp);
      const humidity = forecastData.map(item => item.main.humidity);
      const labels = forecastData.map(item => {
        const date = new Date(item.dt * 1000);
        return date.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
      });

      this.lineChartData.labels = labels;
      this.lineChartData.datasets[0].data = temperatures;
      this.lineChartData.datasets[1].data = humidity;

      // Need to create a new object reference for Angular change detection
      this.lineChartData = { ...this.lineChartData };

      // Use setTimeout to ensure the chart update happens after Angular change detection
      setTimeout(() => {
        if (this.chart) {
          this.chart.update();
        } else {
          console.warn('Chart instance is not available');
        }
      }, 0);
    } catch (error) {
      console.error('Error updating chart data:', error);
    }
  }

  private loadWeatherData(city: string) {
    this.weatherService.getForecast(city).subscribe(data => {
      const temperatures = data.map((item: any) => item.main.temp);
      const humidity = data.map((item: any) => item.main.humidity);
      const labels = data.map((item: any) => new Date(item.dt * 1000).toLocaleDateString());

      this.lineChartData.labels = labels;
      this.lineChartData.datasets[0].data = temperatures;
      this.lineChartData.datasets[1].data = humidity;

      this.chart?.update();
    });
  }
}
