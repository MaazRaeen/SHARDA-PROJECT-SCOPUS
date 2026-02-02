import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ShardaAuthor, ApiResponse, ConsolidatedPaper } from '../models/paper.model';

@Injectable({
  providedIn: 'root'
})
export class PaperService {
  // Base API URL - change if backend runs on different port
  private readonly API_URL = 'http://localhost:3000/api/papers';

  constructor(private http: HttpClient) {}

  /**
   * Upload a CSV file for processing
   * @param file - The CSV file to upload
   * @returns Observable with upload response
   */
  uploadCSV(file: File): Observable<ApiResponse<any>> {
    const formData = new FormData();
    formData.append('file', file);

    return this.http.post<ApiResponse<any>>(`${this.API_URL}/upload`, formData);
  }

  /**
   * Get all Sharda authors with optional filters
   * @param department - Filter by department (optional)
   * @param search - Search author names (optional)
   * @returns Observable with array of Sharda authors
   */
  getShardaAuthors(department?: string, search?: string): Observable<ApiResponse<ShardaAuthor[]>> {
    let url = `${this.API_URL}?`;
    if (department && department !== 'All') {
      url += `department=${encodeURIComponent(department)}&`;
    }
    if (search) {
      url += `search=${encodeURIComponent(search)}`;
    }
    // Remove trailing & or ?
    url = url.replace(/[?&]$/, '');
    
    return this.http.get<ApiResponse<ShardaAuthor[]>>(url);
  }

  /**
   * Get consolidated papers with up to 3 authors per paper
   * @param department - Filter by department (optional)
   * @param year - Filter by year (optional)
   * @param paperType - Filter by paper type (optional)
   * @param search - Search in paper title (optional)
   * @returns Observable with array of consolidated papers
   */
  getConsolidatedPapers(filters?: {
    department?: string;
    year?: string;
    paperType?: string;
    search?: string;
  }): Observable<ApiResponse<ConsolidatedPaper[]>> {
    let url = `${this.API_URL}/consolidated?`;
    if (filters) {
      if (filters.department && filters.department !== 'All') {
        url += `department=${encodeURIComponent(filters.department)}&`;
      }
      if (filters.year) {
        url += `year=${encodeURIComponent(filters.year)}&`;
      }
      if (filters.paperType && filters.paperType !== 'All') {
        url += `paperType=${encodeURIComponent(filters.paperType)}&`;
      }
      if (filters.search) {
        url += `search=${encodeURIComponent(filters.search)}&`;
      }
    }
    // Remove trailing & or ?
    url = url.replace(/[?&]$/, '');

    return this.http.get<ApiResponse<ConsolidatedPaper[]>>(url);
  }

  /**
   * Get list of unique departments
   * @returns Observable with array of department names
   */
  getDepartments(): Observable<ApiResponse<string[]>> {
    return this.http.get<ApiResponse<string[]>>(`${this.API_URL}/departments`);
  }

  /**
   * Download authors as CSV file (legacy)
   * Triggers a browser download
   */
  downloadCSV(): void {
    window.open(`${this.API_URL}/download`, '_blank');
  }

  /**
   * Download consolidated papers as CSV file
   * Triggers a browser download with Author 1, 2, 3 columns
   */
  downloadConsolidatedCSV(): void {
    window.open(`${this.API_URL}/download/consolidated`, '_blank');
  }

  /**
   * Clear all authors from the database
   * @returns Observable with success response
   */
  clearAuthors(): Observable<ApiResponse<void>> {
    return this.http.delete<ApiResponse<void>>(`${this.API_URL}`);
  }

  /**
   * Search papers by query string
   * Returns first 10 matched papers for the popup
   * @param query - The search query
   * @returns Observable with array of matched papers
   */
  searchPapers(query: string): Observable<ApiResponse<ConsolidatedPaper[]>> {
    return this.http.get<ApiResponse<ConsolidatedPaper[]>>(`${this.API_URL}/search?q=${encodeURIComponent(query)}`);
  }
}
