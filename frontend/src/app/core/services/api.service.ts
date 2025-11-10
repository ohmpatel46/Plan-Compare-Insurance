import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Plan } from '../../shared/models/plan.model';
import { Drug } from '../../shared/models/drug.model';
import { ComparisonRequest, ComparisonResponse } from '../../shared/models/comparison.model';
import { UploadResponse } from '../../shared/models/upload.model';

/**
 * API service for backend communication.
 * Base URL: http://localhost:8080/api
 */
@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private readonly baseUrl = 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}

  /**
   * Get all available plans
   */
  getPlans(): Observable<Plan[]> {
    return this.http.get<Plan[]>(`${this.baseUrl}/plans`);
  }

  /**
   * Get plan by ID
   */
  getPlanById(id: number): Observable<Plan> {
    return this.http.get<Plan>(`${this.baseUrl}/plans/${id}`);
  }

  /**
   * Get all drugs
   */
  getDrugs(): Observable<Drug[]> {
    return this.http.get<Drug[]>(`${this.baseUrl}/drugs`);
  }

  /**
   * Upload utilization CSV file
   */
  uploadUtilization(file: File, employerName: string): Observable<UploadResponse> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('employerName', employerName);
    return this.http.post<UploadResponse>(`${this.baseUrl}/utilization/upload`, formData);
  }

  /**
   * Get utilization data for an employer
   */
  getUtilization(employerId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/utilization/employer/${employerId}`);
  }

  /**
   * Compare plans
   */
  comparePlans(request: ComparisonRequest): Observable<ComparisonResponse> {
    return this.http.post<ComparisonResponse>(`${this.baseUrl}/reports/compare`, request);
  }
}

