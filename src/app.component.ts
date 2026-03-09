import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { GridModule, PageService } from '@syncfusion/ej2-angular-grids';
import {
  EditService,
  ToolbarService,
  FilterService,
  SelectionService,
} from '@syncfusion/ej2-angular-grids';

import { Component, OnInit, ViewChild } from '@angular/core';
import { data } from './datasource';
import {
  GridComponent,
  RowSelectingEventArgs,
  SelectionSettingsModel,
} from '@syncfusion/ej2-angular-grids';
import { CommonModule } from '@angular/common';

@Component({
  imports: [GridModule, CommonModule],

  providers: [EditService, ToolbarService, PageService, FilterService],
  standalone: true,
  selector: 'app-root',
  template: `
  <div style="height: 2600px; display: flex; flex-direction: column; justify-content: end; align-items: end;">


  <ejs-grid #grid *ngIf="showGrid" [dataSource]="data" allowPaging="true" 
      (rowSelecting)="rowselecting($event)" [selectionSettings]="selectionOptions" > 
        <e-columns>
          <e-column type="checkbox" field="Verified" width="100"></e-column>
          <e-column field="OrderID" headerText="Order ID" width="120" textAlign="Right">
          </e-column>
          <e-column field="CustomerID" headerText="Customer Name" width="150"></e-column>
          <e-column field="OrderDate" headerText="Order Date" width="130" format="yMd" 
          textAlign="Right"></e-column>
          <e-column field="Freight" headerText="Freight" width="120" format="C2" 
          textAlign="Right"></e-column>
          <e-column field="ShippedDate" headerText="Shipped Date" width="130" 
          format="yMd" textAlign="Right"></e-column>
          <e-column field="ShipCountry" headerText="Ship Country" width="150">
          </e-column>
        </e-columns>
      </ejs-grid>
</div>
  `,
})
export class AppComponent implements OnInit {
  public data?: object[];
  public selectionOptions?: SelectionSettingsModel;
  public columnSelection = false;
  public showGrid = false;
  @ViewChild('grid') grid?: GridComponent;

  ngOnInit(): void {
    setTimeout(() => {
      this.showGrid = true;
    }, 3500);
    this.data = data;
    this.selectionOptions = {
      mode: 'Both',
      checkboxOnly: true,
      enableSimpleMultiRowSelection: false,
      persistSelection: true,
    };
  }
  rowselecting(args: RowSelectingEventArgs): void {
    if (args.target && args.target.classList.contains('e-icons'))
      (this.grid as GridComponent).clearSelection();
  }
}
