import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MemberService } from '../../services/member.service';
import { EventService } from '../../services/event.service';
import { BaseChartDirective } from 'ng2-charts';
import { ChartData, ChartOptions } from 'chart.js';
import e, { response } from 'express';

@Component({
  selector: 'app-dashboard',
  imports: [MatButtonModule, MatCardModule, BaseChartDirective],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Dashboard implements OnInit {
  pieChartType: 'pie' = 'pie';
  lineChartType: 'line' = 'line';
  doughnutChartType: 'doughnut' = 'doughnut';
  memberEventsChartType: 'line' = 'line';
  eventDescPieChartType: 'pie' = 'pie';

  eventDescPieChartData: ChartData<'pie', number[], string> = {
    labels: [],
    datasets: [
      {
        data: [],
        backgroundColor: [
          '#0b2a5b',
          '#2f80ed',
          '#56ccf2',
          '#9b51e0',
          '#f2994a',
          '#eb5757',
        ],
      },
    ],
  };

  eventDescPieChartOptions: ChartOptions<'pie'> = {
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom',
      },
    },
  };

  memberEventsChartData: ChartData<'line', number[], string> = {
    labels: [],
    datasets: [
      {
        data: [],
        label: 'Number of Events per Member',
        borderColor: '#56ccf2',
        backgroundColor: 'rgba(86, 204, 242, 0.2)',
        fill: true,
        tension: 0.35,
      },
    ],
  };

  memberEventsChartOptions: ChartOptions<'line'> = {
    responsive: true,
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 1,
        },
      },
    },
  };

  pieChartData: ChartData<'pie', number[], string> = {
    labels: ['Members', 'Events', 'Tools', 'Articles'],
    datasets: [
      {
        data: [0, 0, 0, 0],
        backgroundColor: ['#0b2a5b', '#2f80ed', '#56ccf2', '#9b51e0'],
      },
    ],
  };

  lineChartData: ChartData<'line', number[], string> = {
    labels: ['Members', 'Events', 'Tools', 'Articles'],
    datasets: [
      {
        data: [0, 0, 0, 0],
        label: 'Dashboard stats',
        borderColor: '#0b2a5b',
        backgroundColor: 'rgba(11, 42, 91, 0.18)',
        fill: true,
        tension: 0.35,
      },
    ],
  };

  doughnutChartData: ChartData<'doughnut', number[], string> = {
    labels: [],
    datasets: [
      {
        data: [],
        backgroundColor: [
          '#0b2a5b',
          '#2f80ed',
          '#56ccf2',
          '#9b51e0',
          '#f2994a',
          '#eb5757',
          '#27ae60',
          '#6fcf97',
        ],
      },
    ],
  };

  pieChartOptions: ChartOptions<'pie'> = {
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom',
      },
    },
  };

  lineChartOptions: ChartOptions<'line'> = {
    responsive: true,
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          precision: 0,
        },
      },
    },
    plugins: {
      legend: {
        display: true,
      },
    },
  };

  doughnutChartOptions: ChartOptions<'doughnut'> = {
    responsive: true,
    plugins: {
      legend: {
        position: 'right',
      },
    },
  };

  NbEvents = 0;
  NbTools = 0;
  NbArticles = 0;
  NbMembers = 0;
  allEvents: any[] = [];
  allMembers: any[] = [];

  constructor(
    private ms: MemberService,
    private es: EventService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.ms.GetallMembers().subscribe((members) => {
      this.NbMembers = members.length;
      this.allMembers = members;
      this.refreshCharts();
      this.cdr.markForCheck();
    });

    this.es.getAllEvents().subscribe((events) => {
      this.NbEvents = events.length;
      this.allEvents = events;
      this.refreshCharts();
      this.cdr.markForCheck();
    });
  }

  private refreshCharts(): void {
    const summary = [this.NbMembers, this.NbEvents, this.NbTools, this.NbArticles];

    this.pieChartData = {
      ...this.pieChartData,
      datasets: [
        {
          ...this.pieChartData.datasets[0],
          data: summary,
        },
      ],
    };

    this.lineChartData = {
      ...this.lineChartData,
      datasets: [
        {
          ...this.lineChartData.datasets[0],
          data: summary,
        },
      ],
    };

    // Build doughnut chart data by event description
    const eventsByDescription = this.groupEventsByDescription();
    const labels = Object.keys(eventsByDescription);
    const data = labels.map((desc) => eventsByDescription[desc]);

    this.doughnutChartData = {
      labels,
      datasets: [
        {
          data,
          backgroundColor: [
            '#0b2a5b',
            '#2f80ed',
            '#56ccf2',
            '#9b51e0',
            '#f2994a',
            '#eb5757',
            '#27ae60',
            '#6fcf97',
          ],
        },
      ],
    };

    this.updateMemberEventsChart();
    this.updateEventDescPieChart();
  }

  private groupEventsByDescription(): { [key: string]: number } {
    const grouped: { [key: string]: number } = {};

    this.allEvents.forEach((event) => {
      const desc = event.image|| 'Unknown';
      grouped[desc] = (grouped[desc] || 0) + 1;
    });

    return grouped;
  }

  // Line chart implementation (Members and their Event count)
    /*
  const names=response.map(event=>event.name);
  this.chartLabels=names;
  const count2=response.map(event=>event.tab_Events).length;
  this.chartData=[{data:count2}];

  */
  private updateMemberEventsChart(): void {
    if (this.allMembers.length > 0) {
      const names = this.allMembers.map(member => member.name || 'Unknown');
      const count2 = this.allMembers.map(member => member.tab_Events ? member.tab_Events.length : 0);
      
      this.memberEventsChartData = {
        labels: names,
        datasets: [
          {
            data: count2,
            label: 'Number of Events per Member',
            borderColor: '#56ccf2',
            backgroundColor: 'rgba(86, 204, 242, 0.2)',
            fill: true,
            tension: 0.35,
          }
        ]
      };
    }
  }

  // Pie chart implementation (Events by Description)
  private updateEventDescPieChart(): void {
    if (this.allEvents.length > 0) {
      const allDescriptions = this.allEvents.map(event => event.description || 'Unknown');
      const uniqueDescriptions = Array.from(new Set(allDescriptions));
      
      const counts = uniqueDescriptions.map(desc => 
        allDescriptions.filter(d => d === desc).length
      );
      
      this.eventDescPieChartData = {
        labels: uniqueDescriptions,
        datasets: [
          {
            data: counts,
            backgroundColor: [
              '#0b2a5b',
              '#2f80ed',
              '#56ccf2',
              '#9b51e0',
              '#f2994a',
              '#eb5757',
              '#27ae60',
              '#6fcf97',
            ],
          }
        ]
      };
    }
  }
}
