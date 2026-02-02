import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScopusService } from '../../services/scopus.service';
import { ConsolidatedPaper, ScopusSearchParams } from '../../models/paper.model';

@Component({
  selector: 'app-scopus-table',
  imports: [CommonModule],
  templateUrl: './scopus-table.component.html',
  styleUrl: './scopus-table.component.css'
})
export class ScopusTableComponent implements OnInit {
  // Data properties
  papers: ConsolidatedPaper[] = [];
  totalResults: number = 0;

  // UI states
  isLoading: boolean = false;
  errorMessage: string = '';

  constructor(private scopusService: ScopusService) {}

  ngOnInit(): void {
    this.loadPapers();
  }

  /**
   * Load papers from Scopus API
   */
  private loadPapers(): void {
    this.isLoading = true;
    this.errorMessage = '';

    // Set the API key
    this.scopusService.setApiKey('d8ab3936159de21771c14450d6a64aae');

    const params: ScopusSearchParams = {
      query: 'affil(Sharda University)',
      maxResults: 100
    };

    // Use searchPapersWithDepartments to get department data from database
    this.scopusService.searchPapersWithDepartments(params).subscribe({
      next: (response) => {
        this.isLoading = false;
        if (response.success && response.data) {
          this.papers = response.data;
          this.totalResults = response.total || response.data.length;
          
          // Log to verify department data is being fetched
          if (this.papers.length > 0 && this.papers[0].authors.length > 0) {
            console.log('First paper first author:', this.papers[0].authors[0]);
          }
        } else {
          this.errorMessage = response.error || 'Failed to fetch papers from Scopus';
        }
      },
      error: (error) => {
        this.isLoading = false;
        this.errorMessage = error.error?.message || error.message || 'Failed to fetch papers from Scopus';
        console.error('Scopus API error:', error);
      }
    });
  }

  /**
   * Refresh data from API
   */
  refreshData(): void {
    this.loadPapers();
  }
}
