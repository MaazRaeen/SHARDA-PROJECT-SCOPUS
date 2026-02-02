import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { PaperService } from '../../services/paper.service';
import { ConsolidatedPaper, ConsolidatedAuthor, ApiResponse } from '../../models/paper.model';
import { Subscription } from 'rxjs';
import { debounceTime, distinctUntilChanged, Subject } from 'rxjs';

@Component({
  selector: 'app-paper-list',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './paper-list.component.html',
  styleUrl: './paper-list.component.css'
})
export class PaperListComponent implements OnInit, OnDestroy {
  // Papers data (consolidated with up to 3 authors)
  papers: ConsolidatedPaper[] = [];

  // Filter options
  departments: string[] = [];
  years: number[] = [];
  paperTypes: string[] = [];

  // Selected filters
  selectedDepartment = 'All';
  selectedYear = '';
  selectedPaperType = 'All';
  searchQuery = '';

  // Loading and error states
  isLoading = false;
  errorMessage = '';

  // Search results popup
  showSearchPopup = false;
  matchedPaper: ConsolidatedPaper | null = null;

  // Paper details popup
  showPaperDetails = false;
  selectedPaper: ConsolidatedPaper | null = null;

  // Department popup
  showDeptPopup = false;
  deptMatchedPapers: ConsolidatedPaper[] = [];
  selectedSchoolName = '';
  selectedMatchedDept = '';

  // Sharda Schools list with keyword mappings for department matching
  shardaSchools = [
    'Sharda School of Engineering & Technology',
    'Sharda School of Business Studies',
    'Sharda School of Basic Sciences & Research',
    'Sharda School of Allied Health Sciences',
    'Sharda School of Humanities & Social Sciences',
    'Sharda School of Design, Architecture & Planning',
    'Sharda School of Media, Film & Entertainment',
    'Sharda School of Law',
    'Sharda School of Dental Sciences',
    'Sharda School of Medical Sciences & Research',
    'Sharda School of Pharmacy',
    'Sharda School of Education',
    'Sharda School of Agricultural Sciences',
    'Sharda School of Nursing Science & Research'
  ];

  // Keyword mappings for each school to match departments
  schoolKeywordsMap: { [school: string]: string[] } = {
    'Sharda School of Engineering & Technology': ['engineering', 'technology', 'cse', 'it', 'ece', 'eee', 'mechanical', 'civil', 'computer'],
    'Sharda School of Business Studies': ['business', 'management', 'mba', 'bba', 'commerce', 'finance', 'marketing'],
    'Sharda School of Basic Sciences & Research': ['physics', 'chemistry', 'maths', 'mathematics', 'biology', 'biotechnology', 'science'],
    'Sharda School of Allied Health Sciences': ['allied', 'health', 'lab', 'nutrition', 'paramedical', 'medical lab'],
    'Sharda School of Humanities & Social Sciences': ['humanities', 'social', 'psychology', 'sociology', 'english', 'language', 'arts'],
    'Sharda School of Design, Architecture & Planning': ['design', 'architecture', 'planning', 'interior'],
    'Sharda School of Media, Film & Entertainment': ['media', 'film', 'entertainment', 'journalism', 'communication', 'mass'],
    'Sharda School of Law': ['law', 'legal', 'llb', 'llm'],
    'Sharda School of Dental Sciences': ['dental', 'dentistry', 'oral'],
    'Sharda School of Medical Sciences & Research': ['medical', 'medicine', 'clinical', 'mbbs'],
    'Sharda School of Pharmacy': ['pharmacy', 'pharmaceutical'],
    'Sharda School of Education': ['education', 'teaching', 'pedagogy', 'b.ed', 'm.ed'],
    'Sharda School of Agricultural Sciences': ['agriculture', 'agricultural', 'farm'],
    'Sharda School of Nursing Science & Research': ['nursing']
  };

  // Subscription management
  private subscription: Subscription | null = null;
  private searchSubject = new Subject<string>();

  constructor(private paperService: PaperService) {}

  ngOnInit(): void {
    this.loadPapers();

    // Setup search debounce
    this.searchSubject.pipe(
      debounceTime(300),
      distinctUntilChanged()
    ).subscribe(() => {
      this.loadPapers();
    });
  }

  ngOnDestroy(): void {
    // Clean up subscriptions
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
    this.searchSubject.complete();
  }

  /**
   * Load consolidated papers from the server with filters
   * Always loads ALL papers - department filtering is done in popup only
   */
  loadPapers(): void {
    this.isLoading = true;
    this.errorMessage = '';

    const filters: {
      year?: string;
      paperType?: string;
      search?: string;
    } = {};

    // Note: We do NOT filter by department here
    // Department filtering is done in the popup only
    // This ensures we always show ALL Sharda University papers in the main table
    
    if (this.selectedYear) {
      filters.year = this.selectedYear;
    }
    if (this.selectedPaperType && this.selectedPaperType !== 'All') {
      filters.paperType = this.selectedPaperType;
    }
    if (this.searchQuery.trim()) {
      filters.search = this.searchQuery.trim();
    }

    this.subscription = this.paperService.getConsolidatedPapers(filters).subscribe({
      next: (response) => {
        this.isLoading = false;
        if (response.success && response.data) {
          this.papers = response.data;

          // Scroll to first match after data loads
          this.scrollToFirstMatch();

          // Load filter options from response (only once when no filters applied)
          if (response.filters) {
            if (this.years.length === 0) {
              this.years = response.filters.years;
            }
            if (this.paperTypes.length === 0) {
              this.paperTypes = response.filters.paperTypes;
            }
          }
        } else {
          this.errorMessage = response.error || 'Failed to load papers';
        }
      },
      error: (error) => {
        this.isLoading = false;
        this.errorMessage = error.error?.message || 'Failed to load papers';
      }
    });
  }

  /**
   * Handle filter changes
   */
  onFilterChange(): void {
    this.loadPapers();
  }

  /**
   * Handle search input with debounce and show results in popup
   */
  onSearchInput(): void {
    // Call performSearch for popup results
    this.performSearch();
  }

  /**
   * Scroll to the first matched paper after search results load
   */
  scrollToFirstMatch(): void {
    // Wait for the table to render
    setTimeout(() => {
      const firstMatchRow = document.querySelector('.paper-row.match');
      if (firstMatchRow) {
        firstMatchRow.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }

      // If no explicit match class, scroll to first row
      const firstRow = document.querySelector('.paper-row');
      if (firstRow) {
        firstRow.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 100);
  }

  /**
   * Clear filters (except department which is for popup only)
   */
  clearFilters(): void {
    this.selectedYear = '';
    this.selectedPaperType = 'All';
    this.searchQuery = '';
    // Note: We do NOT reset selectedDepartment here
    // Department selection is handled separately for the popup
    this.loadPapers();
  }

  /**
   * Check if any filters are active (excluding department since it's for popup only)
   */
  hasActiveFilters(): boolean {
    return this.selectedYear !== '' ||
           this.selectedPaperType !== 'All' ||
           this.searchQuery.trim() !== '';
  }

  /**
   * Get total number of authors across all papers
   */
  getTotalAuthors(): number {
    return this.papers.reduce((total, paper) => total + (paper.authorCount || 0), 0);
  }

  /**
   * Download consolidated papers as CSV
   */
  downloadCSV(): void {
    this.paperService.downloadConsolidatedCSV();
  }

  /**
   * Clear all papers from the database
   */
  clearAll(): void {
    if (confirm('Are you sure you want to delete all papers?')) {
      this.isLoading = true;

      this.subscription = this.paperService.clearAuthors().subscribe({
        next: (response) => {
          if (response.success) {
            this.papers = [];
            this.departments = [];
            this.years = [];
            this.paperTypes = [];
            alert('All papers have been cleared');
          }
          this.isLoading = false;
        },
        error: (error) => {
          this.isLoading = false;
          this.errorMessage = error.error?.message || 'Failed to clear papers';
        }
      });
    }
  }

  /**
   * Navigate to upload page
   */
  goToUpload(): void {
    // Navigate using window for simplicity
    window.location.href = '/upload';
  }

  /**
   * Perform live search and show matched paper in popup
   */
  performSearch(): void {
    if (!this.searchQuery.trim()) {
      this.showSearchPopup = false;
      this.matchedPaper = null;
      return;
    }

    this.isLoading = true;

    this.subscription = this.paperService.searchPapers(this.searchQuery.trim()).subscribe({
      next: (response) => {
        this.isLoading = false;
        if (response.success && response.data && response.data.length > 0) {
          // Show only the first matched paper
          this.matchedPaper = response.data[0];
          this.showSearchPopup = true;
          console.log('Found matched paper:', this.matchedPaper?.paperTitle);
        } else {
          this.showSearchPopup = false;
          this.matchedPaper = null;
          console.log('No papers found for query:', this.searchQuery);
        }
      },
      error: (error) => {
        this.isLoading = false;
        this.errorMessage = error.error?.message || 'Search failed';
        this.showSearchPopup = false;
        console.error('Search error:', error);
      }
    });
  }

  /**
   * Close the search results popup
   */
  closeSearchPopup(): void {
    this.showSearchPopup = false;
  }

  /**
   * Open paper details popup
   * @param paper - The paper to show details for
   */
  openPaperDetails(paper: ConsolidatedPaper): void {
    this.selectedPaper = paper;
    this.showPaperDetails = true;
  }

  /**
   * Close paper details popup
   */
  closePaperDetails(): void {
    this.showPaperDetails = false;
    this.selectedPaper = null;
  }

  /**
   * Go to a specific paper in the table

   * @param paper - The paper to navigate to
   */
  goToPaper(paper: ConsolidatedPaper): void {
    // Set the paper title as search query and close popup
    this.searchQuery = paper.paperTitle || '';
    this.showSearchPopup = false;
    // Reload papers with the search query
    this.loadPapers();
  }

  /**
   * Clear search and close popup
   */
  clearSearch(): void {
    this.searchQuery = '';
    this.showSearchPopup = false;
    this.matchedPaper = null;
    this.loadPapers();
  }

  /**
   * Highlight matched text in a string
   * @param text - The text to search in
   * @returns HTML string with matched text highlighted
   */
  highlightMatch(text: string): string {
    if (!this.searchQuery.trim() || !text) {
      return text || '';
    }
    const regex = new RegExp(`(${this.escapeRegExp(this.searchQuery.trim())})`, 'gi');
    return text.replace(regex, '<span class="highlighted">$1</span>');
  }

  /**
   * Escape special regex characters
   */
  private escapeRegExp(string: string): string {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  /**
   * Check if a department matches a school's keywords
   * Uses word boundary matching for more accurate results
   * @param department - The department name to check
   * @param keywords - Array of keywords to match against
   * @returns true if department matches any keyword
   */
  private departmentMatchesKeywords(department: string, keywords: string[]): boolean {
    if (!department || !keywords || keywords.length === 0) return false;
    
    const deptLower = department.toLowerCase();
    
    // Check each keyword - must appear as a standalone word or with word boundaries
    return keywords.some(keyword => {
      const keywordLower = keyword.toLowerCase();
      
      // Exact word boundary match - keyword must appear as a separate word
      const regex = new RegExp(`\\b${keywordLower}\\b`, 'i');
      if (regex.test(deptLower)) {
        return true;
      }
      
      // Special handling for multi-word keywords like "medical lab"
      if (keywordLower.includes(' ')) {
        const parts = keywordLower.split(' ');
        return parts.every(part => deptLower.includes(part));
      }
      
      // Fallback: check if keyword is contained in department name
      return deptLower.includes(keywordLower);
    });
  }

  /**
   * Handle department/school selection from dropdown
   * Opens popup with all papers matching the selected school/department
   * Main table always shows ALL papers - only popup is filtered
   */
  onSchoolSelect(): void {
    // Reset selection to All - show all papers in main table
    if (this.selectedDepartment === 'All') {
      this.showDeptPopup = false;
      this.deptMatchedPapers = [];
      this.selectedSchoolName = '';
      this.selectedMatchedDept = '';
      // Just clear the popup state - main table already shows all papers
      return;
    }

    // Check if it's a Sharda School
    const isShardaSchool = this.shardaSchools.includes(this.selectedDepartment);
    
    if (isShardaSchool) {
      // It's a Sharda School - match by keywords from all loaded papers
      this.selectedSchoolName = this.selectedDepartment;
      const keywords = this.schoolKeywordsMap[this.selectedDepartment] || [];
      
      console.log(`Selected School: ${this.selectedSchoolName}`);
      console.log(`Keywords to match: ${JSON.stringify(keywords)}`);
      console.log(`Total papers loaded: ${this.papers.length}`);
      
      // Filter papers from ALL loaded data (not just filtered ones)
      this.deptMatchedPapers = this.papers.filter(paper => {
        const authors = [paper.author1, paper.author2, paper.author3];
        const matches = authors.filter(a => 
          a?.department && this.departmentMatchesKeywords(a.department, keywords)
        );
        
        if (matches.length > 0) {
          console.log(`Paper matched: ${paper.paperTitle?.substring(0, 50)}... - Authors: ${matches.map(m => m?.department).join(', ')}`);
        }
        
        return matches.length > 0;
      });

      console.log(`Total matched papers: ${this.deptMatchedPapers.length}`);

      // Get the first matched department name for display
      const matchedAuthor = this.deptMatchedPapers.length > 0 
        ? [this.deptMatchedPapers[0].author1, this.deptMatchedPapers[0].author2, this.deptMatchedPapers[0].author3]
            .find(a => a?.department && this.departmentMatchesKeywords(a.department, keywords))
        : null;
      this.selectedMatchedDept = matchedAuthor?.department || this.selectedDepartment;
      
    } else {
      // It's a regular department (from database) - filter by exact match
      this.selectedSchoolName = this.selectedDepartment;
      this.selectedMatchedDept = this.selectedDepartment;
      
      this.deptMatchedPapers = this.papers.filter(paper => {
        const authors = [paper.author1, paper.author2, paper.author3];
        return authors.some(author => 
          author?.department === this.selectedDepartment
        );
      });
    }

    // Show the popup with matched papers
    this.showDeptPopup = true;
    console.log(`School: ${this.selectedSchoolName}, Matched papers: ${this.deptMatchedPapers.length}`);
  }

  /**
   * Get additional authors beyond the first 3
   * @param paper - The paper to get additional authors for
   * @returns Array of additional authors (from index 3 onwards)
   */
  getAdditionalAuthors(paper: ConsolidatedPaper): ConsolidatedAuthor[] {
    if (!paper.authors || paper.authors.length <= 3) {
      return [];
    }
    return paper.authors.slice(3);
  }

  /**
   * Close the department popup and reset dropdown to All
   */
  closeDeptPopup(): void {
    this.showDeptPopup = false;
    this.deptMatchedPapers = [];
    this.selectedSchoolName = '';
    this.selectedMatchedDept = '';
    this.selectedDepartment = 'All';
  }
}

