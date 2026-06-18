import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component, OnInit, inject } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { BehaviorSubject, Observable, combineLatest } from 'rxjs';
import { map, shareReplay } from 'rxjs/operators';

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

export interface PortfolioMetrics {
  totalVolume: number;
  totalValue: number;
  totalPnL: number;
  meanReadinessScore: number;
}

export type NavigationWorkspaceView = 'EXECUTIVE_SUMMARY' | 'LIVE_ENGINE'| 'crm_dashboard';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent implements OnInit {
  private http = inject(HttpClient);
  private sanitizer = inject(DomSanitizer);
  private selectedPropertyIdSubject = new BehaviorSubject<string>('');

  currentView$ = new BehaviorSubject<NavigationWorkspaceView>('EXECUTIVE_SUMMARY');
  propertyAssetCatalog$!: Observable<PropertyAsset[]>;
  selectedProperty$!: Observable<PropertyAsset | undefined>;
  macroAnalyticsMetrics$!: Observable<PortfolioMetrics>;
  mapEmbedUrl$!: Observable<SafeResourceUrl>;

  ngOnInit() {
     this.propertyAssetCatalog$ = this.http.get<PropertyDataPayload>('assets/mockData.json').pipe(
       map((data) => data.properties),
      shareReplay(1),
    );

    this.selectedProperty$ = combineLatest([
      this.selectedPropertyIdSubject,
      this.propertyAssetCatalog$,
    ]).pipe(
      map(([selectedId, assets]) => assets.find((asset) => asset.id === selectedId) || assets[0]),
      shareReplay(1),
    );

    this.macroAnalyticsMetrics$ = this.propertyAssetCatalog$.pipe(
      map((assets) => ({
        totalVolume: assets.reduce((sum, asset) => sum + asset.internalVolumeM3, 0),
        totalValue: assets.reduce((sum, asset) => sum + asset.commercialRateValue, 0),
        totalPnL: assets.reduce((sum, asset) => sum + asset.transactionPnLValue, 0),
        meanReadinessScore:
          assets.reduce((sum, asset) => sum + asset.readinessScore, 0) / assets.length,
      })),
      shareReplay(1),
    );

    this.mapEmbedUrl$ = this.selectedProperty$.pipe(
      map((property) => {
        if (!property) {
          return this.sanitizer.bypassSecurityTrustResourceUrl('');
        }

        const url = `https://www.openstreetmap.org/export/embed.html?bbox=${property.coordinates.lng - 0.01},${property.coordinates.lat - 0.01},${property.coordinates.lng + 0.01},${property.coordinates.lat + 0.01}&layer=mapnik&marker=${property.coordinates.lat},${property.coordinates.lng}`;
        return this.sanitizer.bypassSecurityTrustResourceUrl(url);
      }),
      shareReplay(1),
    );

    this.selectedPropertyIdSubject.next('');
  }

  setWorkspaceView(view: NavigationWorkspaceView) {
    this.currentView$.next(view);
  }

  selectPropertyAsset(id: string) {
    this.selectedPropertyIdSubject.next(id);
  }

  getScoreColor(score: number): string {
    if (score >= 80) return '#178c84';
    if (score >= 60) return '#c98922';
    return '#d6604d';
  }
}