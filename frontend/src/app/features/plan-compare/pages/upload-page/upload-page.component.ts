import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../../../../core/services/api.service';
import { MatSnackBar } from '@angular/material/snack-bar';

/**
 * Upload page component for CSV utilization data.
 */
@Component({
  selector: 'app-upload-page',
  templateUrl: './upload-page.component.html',
  styleUrls: ['./upload-page.component.scss']
})
export class UploadPageComponent {
  uploadForm: FormGroup;
  selectedFile: File | null = null;
  isUploading = false;

  constructor(
    private fb: FormBuilder,
    private apiService: ApiService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {
    this.uploadForm = this.fb.group({
      employerName: ['', [Validators.required]],
      file: [null, [Validators.required]]
    });
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedFile = input.files[0];
      this.uploadForm.patchValue({ file: this.selectedFile });
    }
  }

  onSubmit(): void {
    if (this.uploadForm.valid && this.selectedFile) {
      this.isUploading = true;
      const employerName = this.uploadForm.get('employerName')?.value;

      this.apiService.uploadUtilization(this.selectedFile, employerName).subscribe({
        next: (response) => {
          this.snackBar.open(`Utilization data uploaded successfully! ${response.recordCount} records processed.`, 'Close', {
            duration: 3000,
            panelClass: ['success-snackbar']
          });
          // Store employer name and ID in session for next step
          sessionStorage.setItem('employerName', employerName);
          sessionStorage.setItem('employerId', response.employerId.toString());
          this.router.navigate(['/select']);
        },
        error: (error) => {
          console.error('Upload error:', error);
          this.isUploading = false;
        },
        complete: () => {
          this.isUploading = false;
        }
      });
    }
  }
}

