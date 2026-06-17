import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="ocean-wrapper">
      
      <!-- Premium Multi-Page Dynamic Header -->
      <header class="main-header">
        <div style="display: flex; align-items: center; gap: 20px;">
          <div style="position: relative;">
            <button class="menu-trigger" (click)="toggleMenu()">☰ Menu</button>
            <div class="menu-overlay" *ngIf="isMenuOpen">
              <button class="menu-item" [class.active]="activeTab === 'executive-summary'" (click)="navigateTo('executive-summary')">📋 Executive Summary</button>
              <button class="menu-item" [class.active]="activeTab === 'readiness-core'" (click)="navigateTo('readiness-core')">⚡ Readiness Core Engine</button>
            </div>
          </div>
          <h1 class="red-heading">PropVerify Intelligence</h1>
        </div>
      </header>

      <!-- PANELS INTERFACE ROUTING ENGINE -->
      <!-- VIEW A: STRATEGIC BUSINESS BRIEFING PITCH -->
      <div *ngIf="activeTab === 'executive-summary'" style="max-width: 1200px; margin: 40px auto; padding: 0 24px;">
        <div class="base-card">
          <h2 style="font-size: 24px; color: #fff; margin-bottom: 16px; margin-top: 0;">Business Overview & Pitch Deck Insights</h2>
          <p style="color: #94a3b8; line-height: 1.6; margin: 0;">
            PROPREADY OS is an AI-driven, end-to-end property readiness and transaction orchestration platform tailored specifically for the UK residential real estate sector. It mitigates the critical "Workflow Gap" in conveyancing, reducing transaction collapse loops and speeding up completion timelines by auditing documentation at the pre-listing phase.
          </p>
          <button style="background-color: #EF4444; color: #fff; border: none; padding: 12px 24px; border-radius: 8px; font-weight: bold; margin-top: 24px; cursor: pointer;" (click)="navigateTo('readiness-core')">Launch Diagnostic OS →</button>
        </div>
      </div>

      <!-- VIEW B: LIVE ANALYTICS COMPUTATION WORKSPACE -->
      <div *ngIf="activeTab === 'readiness-core'">
        <div style="max-width: 1200px; margin: 24px auto 0 auto; padding: 0 24px;">
          <h3 style="font-size: 18px; font-weight: 900; color: #fff; margin: 0;">Postcode Registry Area: <span style="color: #ec4899;">{{ mockData.postcode }}</span></h3>
        </div>

        <!-- 4 Row Metric KPI Real Estate Banners -->
        <section class="kpi-grid">
          <div class="kpi-card" style="border: 2px solid #06B6D4;">
            <span style="font-size: 11px; color: #94a3b8; text-transform: uppercase; font-weight: bold;">Internal Volume</span>
            <div style="font-size: 22px; font-weight: 900; margin-top: 4px;">{{ activeProperty?.kpis?.volume }}</div>
          </div>
          <div class="kpi-card" style="border: 2px solid #10B981;">
            <span style="font-size: 11px; color: #94a3b8; text-transform: uppercase; font-weight: bold;">Transaction P&L</span>
            <div style="font-size: 22px; font-weight: 900; margin-top: 4px; color: #10B981;">{{ activeProperty?.kpis?.pandl }}</div>
          </div>
          <div class="kpi-card" style="border: 2px solid #F59E0B;">
            <span style="font-size: 11px; color: #94a3b8; text-transform: uppercase; font-weight: bold;">Commercial Rate</span>
            <div style="font-size: 22px; font-weight: 900; margin-top: 4px;">{{ activeProperty?.kpis?.commercialRate }}</div>
          </div>
          <div class="kpi-card" style="border: 2px solid #EC4899;">
            <span style="font-size: 11px; color: #94a3b8; text-transform: uppercase; font-weight: bold;">NTSELAT Grade</span>
            <div style="font-size: 22px; font-weight: 900; margin-top: 4px;">{{ activeProperty?.kpis?.ntselatGrade }}</div>
          </div>
        </section>

        <!-- Main Content Interactive Columns Split Split Split -->
        <div class="layout-grid">
          <div style="display: flex; flex-direction: column; gap: 24px; grid-column: span 2;">
            
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
              <!-- 10 Connected Scroller Directories -->
              <div class="base-card">
                <h4 style="font-size: 12px; color: #94a3b8; margin: 0 0 12px 0; text-transform: uppercase; font-weight: bold;">10 Connected Units</h4>
                <div style="height: 200px; overflow-y: scroll; padding-right: 4px;">
                  <button 
                    *ngFor="let p of safeProperties; let idx = index"
                    class="unit-button"
                    [class.selected]="selectedPropertyId === p.id"
                    (click)="selectProperty(p.id)"
                  >
                    🏡 Unit {{ idx + 1 }} ({{ p.type }})
                  </button>
                </div>
              </div>

              <!-- Map Embed Module Frame Canvas -->
              <div class="base-card">
                <h4 style="font-size: 12px; color: #94a3b8; margin: 0 0 12px 0; text-transform: uppercase; font-weight: bold;">Geospatial Context Map</h4>
                <div style="height: 200px; border-radius: 8px; overflow: hidden;">
                  <iframe title="Map Feed" width="100%" height="100%" [src]="mapEmbedUrl" style="border: none; filter: invert(90%) hue-rotate(180deg);"></iframe>
                </div>
              </div>
            </div>

            <!-- Requirement Verification Checklist Node Rows -->
            <div class="base-card" *ngIf="activeProperty">
              <h2 style="font-size: 16px; font-weight: bold; margin-bottom: 16px; margin-top: 0;">{{ activeProperty.address }}</h2>
              <div style="display: flex; flex-direction: column; gap: 10px;">
                <div 
                  *ngFor="let metric of activeProperty.metrics"
                  class="check-row"
                  [class.checked]="metric.checked"
                  (click)="toggleMetric(metric.id)"
                >
                  <input type="checkbox" [checked]="metric.checked" style="cursor: pointer;" onclick="return false;" />
                  <span style="font-size: 13px; margin-left: 8px;">{{ metric.label }} (<strong>{{ metric.category }}</strong>)</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Right hand column: Medium Sized Pie Chart Circular Score Ring -->
          <div style="grid-column: span 1;">
            <div class="base-card" style="text-align: center;">
              <h3 style="font-size: 12px; color: #94a3b8; margin-top: 0; margin-bottom: 20px; text-transform: uppercase; font-weight: bold;">Diagnostics Engine</h3>
              <div style="position: relative; width: 130px; height: 130px; margin: 0 auto;">
                <svg style="transform: rotate(-90deg); width: 100%; height: 100%;" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="40" stroke="#021627" strokeWidth="12" fill="transparent" />
                  <circle 
                    cx="50" cy="50" r="40" 
                    [attr.stroke]="readinessScore === 100 ? '#10B981' : '#06B6D4'" 
                    strokeWidth="12" 
                    fill="transparent" 
                    strokeDasharray="251.3" 
                    [attr.stroke-dashoffset]="251.3 - (251.3 * readinessScore) / 100"
                    strokeLinecap="round" 
                    style="transition: stroke-dashoffset 0.5s cubic-bezier(0.4, 0, 0.2, 1);"
                  />
                </svg>
                <div style="position: absolute; top: 0; left: 0; right: 0; bottom: 0; display: flex; align-items: center; justify-content: center;">
                  <span style="font-size: 26px; font-weight: 900; color: #fff;">{{ readinessScore }}%</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  `,
  styles: [`
    .ocean-wrapper {
      min-height: 100vh; color: #f8fafc; font-family: system-ui, sans-serif;
      background-color: #031B2F; background-image: linear-gradient(to bottom, #021627, #031B2F, #010c14);
      padding-bottom: 40px;
    }
    .main-header {
      background-color: rgba(2, 22, 39, 0.95); border-bottom: 1px solid rgba(6, 182, 212, 0.2);
      padding: 20px 32px; display: flex; justify-content: space-between; align-items: center;
      position: sticky; top: 0; z-index: 1000; backdrop-filter: blur(12px);
    }
    .menu-trigger {
      padding: 8px 16px; border-radius: 8px; font-size: 13px; font-weight: bold;
      background-color: rgba(6, 182, 212, 0.1); border: 1px solid rgba(6, 182, 212, 0.3); color: #67e8f9; cursor: pointer;
    }
    .menu-overlay {
      position: absolute; top: 65px; left: 32px; background-color: #061321;
      border: 1px solid rgba(6, 182, 212, 0.25); border-radius: 12px; width: 280px;
      padding: 12px; box-shadow: 0 20px 25px -5px rgba(0,0,0,0.5); z-index: 2000;
    }
    .menu-item {
      width: 100%; text-align: left; padding: 12px 16px; background-color: transparent;
      color: #cbd5e1; border: none; border-radius: 6px; font-size: 13px; font-weight: bold;
      cursor: pointer; display: block; margin-bottom: 4px;
    }
    .menu-item.active { background-color: rgba(6, 182, 212, 0.15); color: #22d3ee; }
    .red-heading { color: #EF4444; margin: 0; font-size: 26px; font-weight: 900; letter-spacing: -0.025em; }
    .kpi-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px; max-width: 1200px; margin: 32px auto; padding: 0 24px; }
    .kpi-card { background-color: #0b243a; padding: 16px; border-radius: 12px; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1); }
    .layout-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; max-width: 1200px; margin: 0 auto; padding: 0 24px; }
    .base-card { background-color: #041726; border: 1px solid rgba(14, 116, 144, 0.12); border-radius: 18px; padding: 24px; }
    .unit-button { width: 100%; text-align: left; padding: 12px 14px; border: 1px solid rgba(148, 163, 184, 0.16); border-radius: 12px; background-color: transparent; color: #e2e8f0; cursor: pointer; margin-bottom: 8px; }
    .unit-button.selected { background-color: rgba(16, 185, 129, 0.16); border-color: #10B981; }
    .check-row { display: flex; align-items: center; padding: 12px 14px; border-radius: 12px; background-color: rgba(15, 38, 62, 0.85); cursor: pointer; }
    .check-row.checked { border: 1px solid #10B981; }
  `],
})
export class AppComponent implements OnInit {
  private sanitizer = inject(DomSanitizer);

  isMenuOpen = false;
  activeTab = 'executive-summary';
  selectedPropertyId = 1;
  mockData = { postcode: 'SW1A 1AA' };
  readinessScore = 72;
  mapEmbedUrl = this.sanitizer.bypassSecurityTrustResourceUrl('https://www.openstreetmap.org/export/embed.html?bbox=-0.15,51.49,-0.1,51.52&layer=mapnik');

  properties = Array.from({ length: 10 }).map((_, index) => ({
    id: index + 1,
    type: index % 2 === 0 ? 'Terrace' : 'Flat',
    address: `Unit ${index + 1}, 10 Example Street, London`,
    kpis: {
      volume: `${(100 + index * 14).toLocaleString()} docs`,
      pandl: `£${(12000 + index * 850).toLocaleString()}`,
      commercialRate: `${(3.2 + index * 0.1).toFixed(1)}%`,
      ntselatGrade: ['A', 'B', 'C', 'D'][index % 4],
    },
    metrics: [
      { id: 1, label: 'Title Deeds Verified', category: 'Legal', checked: index % 2 === 0 },
      { id: 2, label: 'Energy Performance Cert Ready', category: 'Compliance', checked: index % 3 === 0 },
      { id: 3, label: 'Survey Notes Completed', category: 'Technical', checked: index % 4 === 0 },
      { id: 4, label: 'Local Search Ordered', category: 'Process', checked: index % 5 === 0 },
    ],
  }));

  get safeProperties() {
    return this.properties;
  }

  get activeProperty() {
    return this.properties.find((p) => p.id === this.selectedPropertyId) ?? this.properties[0];
  }

  ngOnInit() {
    this.updateReadinessScore();
  }

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  navigateTo(tab: string) {
    this.activeTab = tab;
    this.isMenuOpen = false;
  }

  selectProperty(id: number) {
    this.selectedPropertyId = id;
    this.updateReadinessScore();
  }

  toggleMetric(metricId: number) {
    const property = this.activeProperty;
    const metric = property?.metrics.find((m) => m.id === metricId);
    if (!metric) {
      return;
    }
    metric.checked = !metric.checked;
    this.updateReadinessScore();
  }

  updateReadinessScore() {
    const property = this.activeProperty;
    if (!property || !property.metrics?.length) {
      this.readinessScore = 0;
      return;
    }
    const checkedCount = property.metrics.filter((m) => m.checked).length;
    this.readinessScore = Math.round((checkedCount / property.metrics.length) * 100);
  }
}

