import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { BehaviorSubject, Observable, combineLatest } from 'rxjs';
import { map, shareReplay } from 'rxjs/operators';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

export interface PropertyCompliance {
  landRegistryVerified: boolean;
  epcValid: boolean;
  lawSocietyDisclosed: boolean;
  claddingSignOff: boolean;
}

export interface PropertyCoordinates {
  lat: number;
  lng: number;
}

export interface PropertyAsset {
  id: string;
  name: string;
  postcode: string;
  internalVolumeM3: number;
  transactionPnLValue: number;
  commercialRateValue: number;
  ntselatGrade: string;
  readinessScore: number;
  coordinates: PropertyCoordinates;
  compliance: PropertyCompliance;
}

export interface PropertyDataPayload {
  properties: PropertyAsset[];
}

export type NavigationWorkspaceView = 'EXECUTIVE_SUMMARY' | 'LIVE_ENGINE';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  template: `
    <div class="app-container">
      <!-- Premium Strategic Global Header Row Layout -->
      <header class="global-navigation-bar">
        
          <h1 class="brand-header-text">PROP_READY OS</h1>
          <span class="brand-tagline-subtext">PropVerify Intelligence Engine</span>
        </div>

        <div class="navigation-interactive-controls">
          <div class="custom-dropdown-container">
            <button class="dropdown-trigger-button" (click)="toggleWorkspaceDropdown()">
              Workspace Navigation Mode
              <span class="dropdown-arrow-icon">▼</span>
            </button>
            <div class="dropdown-menu-overlay" *ngIf="isDropdownOpen$ | async">
              <div class="dropdown-menu-item" 
                   [class.active-item]="(currentView$ | async) === 'EXECUTIVE_SUMMARY'"
                   (click)="setWorkspaceView('EXECUTIVE_SUMMARY')">
                Strategic Executive Summary Briefing
              </div>
              <div class="dropdown-menu-item" 
                   [class.active-item]="(currentView$ | async) === 'LIVE_ENGINE'"
                   (click)="setWorkspaceView('LIVE_ENGINE')">
                Live Readiness Core Engine System
              </div>
            </div>
          </div>
        </div>
      </header>

      <!-- Main Workspace Routing Container Swap Engine -->
      <main class="primary-workspace-view-viewport">
        
        <!-- VIEW A: STRATEGIC EXECUTIVE SUMMARY BRIEFING LAYOUT -->
        <ng-container *ngIf="(currentView$ | async) === 'EXECUTIVE_SUMMARY'">
          <section class="executive-summary-layout-grid animate-fade-in">
            <div class="corporate-overview-card-container">
              <h2 class="section-title text-accent-neon">Founding Corporate Strategy & Market Fit</h2>
              <p class="corporate-narrative-paragraph">
                <strong>PropReady OS</strong> (PropVerify Intelligence), directed under the leadership of Founder & CEO 
                <strong>Venkata Sivaramakrishna Chowdary Raavi</strong>, resolves the critical structural inefficiency 
                crippling the United Kingdom's residential real estate transactional workflow.
              </p>
              
              <div class="problem-solution-matrix-grid">
                <div class="matrix-node-item node-problem">
                  <h3>The UK Conveyancing Workflow Gap</h3>
                  <p>Average transaction durations languish at 120 days. Over 33% of home sales collapse completely due to late-stage discovery of structural, environmental, and restrictive legal property defects.</p>
                </div>
                <div class="matrix-node-item node-solution">
                  <h3>The PropTech Innovation Core</h3>
                  <p>Shifting operational paradigms from reactive post-offer legal investigation to proactive, automated pre-listing audit diagnostics. Aggregates data upfront to mitigate vendor risk early.</p>
                </div>
              </div>
            </div>

            <!-- Platform Operational Aggregation Metrics Matrix -->
            <div class="operational-analytics-summary-card" *ngIf="macroAnalyticsMetrics$ | async as analytics">
              <h2 class="section-title text-accent-neon">Platform Portfolio Diagnostic Totals</h2>
              <div class="macro-analytics-values-grid">
                <div class="analytics-metric-tile">
                  <span class="metric-label">Total Monitored Volumetric Mass</span>
                  <span class="metric-value">{{ analytics.totalVolume | number }} m³</span>
                </div>
                <div class="analytics-metric-tile">
                  <span class="metric-label">Net Projected Portfolio Value</span>
                  <span class="metric-value">£{{ analytics.totalValue | number }}</span>
                </div>
                <div class="analytics-metric-tile">
                  <span class="metric-label">Transactional Pipeline P&L Impact</span>
                  <span class="metric-value" [class.negative-pnl]="analytics.totalPnL < 0">
                    £{{ analytics.totalPnL | number }}
                  </span>
                </div>
                <div class="analytics-metric-tile">
                  <span class="metric-label">Mean Risk Readiness Index Score</span>
                  <span class="metric-value text-neon-cyan">{{ analytics.meanReadinessScore | number:'1.1-1' }}%</span>
                </div>
              </div>
            </div>
          </section>
        </ng-container>

        <!-- VIEW B: LIVE READINESS CORE ENGINE WORKSPACE LAYOUT -->
        <ng-container *ngIf="(currentView$ | async) === 'LIVE_ENGINE'">
          <section class="live-engine-layout-workspace animate-fade-in" *ngIf="selectedProperty$ | async as activeProperty">
            
            <!-- Horizontal High-Fidelity Performance KPI Banner Element Layout -->
            <div class="horizontal-kpi-performance-banner">
              <div class="kpi-banner-node-module">
                <span class="kpi-node-label">Property Internal Volume</span>
                <span class="kpi-node-value">{{ activeProperty.internalVolumeM3 }} m³</span>
              </div>
              <div class="kpi-banner-node-module">
                <span class="kpi-node-label">Transaction P&L Value</span>
                <span class="kpi-node-value" [class.negative-pnl]="activeProperty.transactionPnLValue < 0">
                  £{{ activeProperty.transactionPnLValue | number }}
                </span>
              </div>
              <div class="kpi-banner-node-module">
                <span class="kpi-node-label">Commercial Rate Value</span>
                <span class="kpi-node-value">£{{ activeProperty.commercialRateValue | number }}</span>
              </div>
              <div class="kpi-banner-node-module">
                <span class="kpi-node-label">NTSELAT Commercial Grade</span>
                <span class="kpi-node-value grade-badge">{{ activeProperty.ntselatGrade }}</span>
              </div>
            </div>

            <!-- Deep Interface Sub-Layout Split Workspace Engine Configuration -->
            <div class="interface-sub-layout-split-grid">
              
              <!-- Component Left Node Column: 10-Unit Property Asset List Sidebar Selection Menu -->
              <aside class="property-selection-sidebar-panel">
                <h3 class="panel-header-title">Postcode Directory Registry: AB12 3CD</h3>
                <div class="scrolling-asset-list-viewport">
                  <div class="asset-list-card-item" 
                       *ngIf="propertyAssetCatalog$ | async as assets">
                    <div class="individual-asset-row-card"
                         *ngFor="let asset of assets"
                         [class.selected-active-card]="asset.id === activeProperty.id"
                         (click)="selectPropertyAsset(asset.id)">
                      
                        <span class="asset-title-text">{{ asset.name }}</span>
                        <span class="asset-postcode-tag">{{ asset.postcode }}</span>
                      </div>
                      <div class="card-readiness-badge" 
                           [style.border-color]="getScoreColor(asset.readinessScore)">
                        {{ asset.readinessScore }}%
                      </div>
                    </div>
                  </div>
                </div>
              </aside>

              <!-- Component Center Node Column: OpenStreetMap Embedded Viewport Geolocation Display Canvas Canvas -->
              <div class="map-viewport-canvas-container">
                <h3 class="panel-header-title">Spatial GIS Verification Framework Layout</h3>
                <div class="embedded-map-frame-wrapper">
                  <iframe 
                    width="100%" 
                    height="100%" 
                    frameborder="0" 
                    scrolling="no" 
                    marginheight="0" 
                    marginwidth="0" 
                    [src]="mapEmbedUrl$ | async">
                  </iframe>
                </div>
              </div>

              <!-- Component Right Node Column: Dynamic Comprehensive Compliance Evaluation Check Rows & SVG Micro-Animation Gauge -->
              <div class="compliance-metrics-evaluation-panel">
                <h3 class="panel-header-title">Audit Diagnostic Analytics Matrix</h3>
                
                <!-- Dynamic SVG Circle Ring Micro-Animation Gauge Module -->
                <div class="gauge-engine-visualization-wrapper">
                </div>
              </div>
            </div>
          </section>
        </ng-container>
      </main>
    </div>
  `,
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  private http = inject(HttpClient);
  private sanitizer = inject(DomSanitizer);
  private selectedPropertyIdSubject = new BehaviorSubject<string>('');

  isDropdownOpen$ = new BehaviorSubject<boolean>(false);
  currentView$ = new BehaviorSubject<NavigationWorkspaceView>('EXECUTIVE_SUMMARY');
  propertyAssetCatalog$!: Observable<PropertyAsset[]>;
  selectedProperty$!: Observable<PropertyAsset | undefined>;
  macroAnalyticsMetrics$!: Observable<any>;
  mapEmbedUrl$!: Observable<SafeResourceUrl>;

  ngOnInit() {
    this.propertyAssetCatalog$ = this.http.get<PropertyDataPayload>('assets/properties.json').pipe(
      map(data => data.properties),
      shareReplay(1)
    );

    this.selectedProperty$ = combineLatest([
      this.selectedPropertyIdSubject,
      this.propertyAssetCatalog$
    ]).pipe(
      map(([selectedId, assets]) =>
        assets.find(asset => asset.id === selectedId) || assets[0]
      ),
      shareReplay(1)
    );

    this.macroAnalyticsMetrics$ = this.propertyAssetCatalog$.pipe(
      map(assets => ({
        totalVolume: assets.reduce((sum, a) => sum + a.internalVolumeM3, 0),
        totalValue: assets.reduce((sum, a) => sum + a.commercialRateValue, 0),
        totalPnL: assets.reduce((sum, a) => sum + a.transactionPnLValue, 0),
        meanReadinessScore: assets.reduce((sum, a) => sum + a.readinessScore, 0) / assets.length
      })),
      shareReplay(1)
    );

    this.mapEmbedUrl$ = this.selectedProperty$.pipe(
      map(property => {
        if (!property) return this.sanitizer.bypassSecurityTrustResourceUrl('');
        const url = `https://www.openstreetmap.org/export/embed.html?bbox=${property.coordinates.lng - 0.01},${property.coordinates.lat - 0.01},${property.coordinates.lng + 0.01},${property.coordinates.lat + 0.01}&layer=mapnik&marker=${property.coordinates.lat},${property.coordinates.lng}`;
        return this.sanitizer.bypassSecurityTrustResourceUrl(url);
      }),
      shareReplay(1)
    );

    this.selectedPropertyIdSubject.next('');
  }

  toggleWorkspaceDropdown() {
    this.isDropdownOpen$.next(!this.isDropdownOpen$.value);
  }

  setWorkspaceView(view: NavigationWorkspaceView) {
    this.currentView$.next(view);
    this.isDropdownOpen$.next(false);
  }

  selectPropertyAsset(id: string) {
    this.selectedPropertyIdSubject.next(id);
  }

  getScoreColor(score: number): string {
    if (score >= 80) return '#00ff00';
    if (score >= 60) return '#ffff00';
    if (score >= 40) return '#ff8800';
    return '#ff0000';
  }
}
