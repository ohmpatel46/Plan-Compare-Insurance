import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';

// Material modules
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatCheckboxModule } from '@angular/material/checkbox';

import { UploadPageComponent } from './pages/upload-page/upload-page.component';
import { SelectPageComponent } from './pages/select-page/select-page.component';
import { ResultsPageComponent } from './pages/results-page/results-page.component';
import { ResultsTableComponent } from './components/results-table/results-table.component';
import { SummaryCardsComponent } from './components/summary-cards/summary-cards.component';
import { DrugDetailsComponent } from './components/drug-details/drug-details.component';
import { NavigationStepperComponent } from './components/navigation-stepper/navigation-stepper.component';
import { DrugHeatmapComponent } from './components/drug-heatmap/drug-heatmap.component';
import { CostCoverageScatterComponent } from './components/cost-coverage-scatter/cost-coverage-scatter.component';

const routes: Routes = [
  {
    path: '',
    component: UploadPageComponent
  },
  {
    path: 'select',
    component: SelectPageComponent
  },
  {
    path: 'results',
    component: ResultsPageComponent
  }
];

@NgModule({
  declarations: [
    UploadPageComponent,
    SelectPageComponent,
    ResultsPageComponent,
    ResultsTableComponent,
    SummaryCardsComponent,
    DrugDetailsComponent,
    NavigationStepperComponent,
    DrugHeatmapComponent,
    CostCoverageScatterComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule.forChild(routes),
    // Material modules
    MatCardModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatChipsModule,
    MatIconModule,
    MatTableModule,
    MatProgressSpinnerModule,
    MatSnackBarModule,
    MatExpansionModule,
    MatTooltipModule,
    MatCheckboxModule
  ]
})
export class PlanCompareModule { }

