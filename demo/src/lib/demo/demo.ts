import { Component, input } from '@angular/core';


export interface PerformanceDataPoint {
  value: number
  timestamp: number
}

@Component({
  selector: 'lib-demo',
  imports: [],
  templateUrl: './demo.html',
  styleUrl: './demo.css',
})
export class Demo {
  public readonly values = input.required<Array<PerformanceDataPoint>, Array<PerformanceDataPoint>>(
    {
      transform: data =>
        data.map(({ value, timestamp }) => ({
          value: Math.round(Math.min(Math.max(value, 0), 100)),
          timestamp
        }))
    }
  )
}
