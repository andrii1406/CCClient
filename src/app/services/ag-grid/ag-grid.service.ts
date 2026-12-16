import { Injectable } from '@angular/core';
import {GridApi} from "ag-grid-community";

@Injectable()
export class AgGridService<Model> {

  private _lastSelectedRow!: Model
  private _lastSelectedRowIndex: number | null = -1
  private _lastSelectedGridApi: GridApi<Model> | null = null
  private _rowData!: Model[]


  constructor() {}

  get lastSelectedRow(): Model {
    return this._lastSelectedRow;
  }

  set lastSelectedRow(value: Model) {
    this._lastSelectedRow = value;
  }

  get lastSelectedRowIndex(): number | null {
    return this._lastSelectedRowIndex;
  }

  set lastSelectedRowIndex(value: number | null) {
    this._lastSelectedRowIndex = value;
  }

  get lastSelectedGridApi(): GridApi<Model> | null {
    return this._lastSelectedGridApi;
  }

  set lastSelectedGridApi(value: GridApi<Model> | null){
    this._lastSelectedGridApi = value;
  }

  get rowData(): Model[] {
    return this._rowData;
  }

  set rowData(value: Model[]) {
    this._rowData = value;
  }

  //установить фокус в ячейку грида
  FocusCell(api: GridApi<Model> | null, row: number | undefined | null, col: string) {
    if (api === null) {
      return;
    }

    const rowCount = api.getDisplayedRowCount();

    if (rowCount === 0 || row === undefined || row === null) {
      return;
    }

    let rowInd = row;

    if (rowInd < 0) rowInd = 0;
    if (rowInd >= rowCount) rowInd = rowCount - 1;

    api.ensureIndexVisible(rowInd);
    api.setFocusedCell(rowInd, col);
  }

  //выделить всю строку по выбранной ячейке
  SelectRow(api: GridApi<Model>, rowIndex: number | null) {
    api.forEachNode((node) => {
      if (node.rowIndex === rowIndex) {
        //выделить строку
        node.setSelected(true)

        //запомнить объект Model выбранной строки
        this.rememberLastSelectedEntity(api)
      }
    })
  }

  //получить объект выбранной строки грида
  onSelectionChangedOrCellClicked(api: GridApi<Model>, rowData: Model[]) {
    //запомнить объект Model выбранной строки
    //this.rememberLastSelectedEntity(api)

    //запомнить api выбранного грида
    this._lastSelectedGridApi = api

    //запомнить указатель на массив с данными, кот. выводятся в грид
    this._rowData = rowData

    //запомнить номер последней выбранной строки последнего выбранного грида
    this._lastSelectedGridApi.forEachNode(rowNode => {
      if (rowNode.data === this._lastSelectedRow)
        this._lastSelectedRowIndex = rowNode.rowIndex
    })
  }

  //запомнить объект Model выбранной строки
  rememberLastSelectedEntity(api: GridApi<Model>) {
    //получить Model[] выбранных строк
    const selectedRows = api.getSelectedRows()
    this._lastSelectedRow = selectedRows[0]
  }

  //сделать ширину колонок по содержимому
  autoSizeAll(api: GridApi<Model>, skipHeader: boolean) {
    const allColumnIds: string[] = [];

    api.getColumns()?.forEach((column) => {
      allColumnIds.push(column.getColId());
    });

    api.autoSizeColumns(allColumnIds, skipHeader);
  }

}
