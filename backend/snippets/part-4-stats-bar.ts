import { Component, input } from '@angular/core';
import { JOB_STATUSES, JobStatus } from '../job';

@Component({
  imports: [],
  selector: 'app-stats-bar',
  template: `
    <div class="stats mb-4 w-full bg-base-200 shadow">
      @for (status of statuses; track status) {
        <div class="stat">
          <div class="stat-title capitalize">{{ status }}</div>
          <div class="stat-value" [attr.data-testid]="'count-' + status">
            {{ counts()[status] }}
          </div>
        </div>
      }
    </div>
  `,
})
export class StatsBar {
  readonly counts = input.required<Record<JobStatus, number>>();

  protected readonly statuses = JOB_STATUSES;
}
