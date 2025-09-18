# WeatherApp

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 19.2.0.

## Features

### Current Weather Display
- Real-time weather information for selected cities
- Detailed current conditions including temperature, feels like, humidity, wind speed, pressure, and visibility
- Dynamic weather icons that match current conditions
- High and low temperature indicators
- UV index estimation based on humidity levels

### 5-Day Weather Forecast
- Extended 5-day weather prediction
- Daily temperature forecasts with high and low values
- Weather condition descriptions and corresponding icons
- Date formatting for easy reading

### Interactive Weather Charts
- Temperature and humidity trend visualization
- Line chart displaying temperature in degrees Celsius
- Line chart displaying humidity percentage
- Color-coded data series for easy differentiation
- Responsive design that adapts to different screen sizes

### User Interface
- Clean, modern material design
- Responsive layout that works on desktop and mobile devices
- City selection dropdown for quick location switching
- Intuitive navigation with clearly labeled sections
- Loading indicators during data fetching

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Technologies Used

- **Angular**: Frontend framework for building the application
- **Angular Material**: UI component library for consistent design
- **Chart.js**: JavaScript charting library for weather data visualization
- **OpenWeatherMap API**: Data source for weather information

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
