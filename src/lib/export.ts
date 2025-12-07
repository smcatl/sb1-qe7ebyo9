import { utils } from 'xlsx';
import * as XLSX_STYLE from 'xlsx-js-style';
import jsPDF from 'jspdf';
import 'jspdf-autotable';

interface ExportData {
  headers: string[];
  rows: any[];
}

const defaultStyles = {
  header: {
    fill: { fgColor: { rgb: '1A1A1A' } },
    font: { color: { rgb: 'FFFFFF' }, bold: true },
    alignment: { horizontal: 'left' }
  },
  cell: {
    fill: { fgColor: { rgb: '2A2A2A' } },
    font: { color: { rgb: 'FFFFFF' } },
    alignment: { horizontal: 'left' }
  },
  alternateCell: {
    fill: { fgColor: { rgb: '3A3A3A' } },
    font: { color: { rgb: 'FFFFFF' } },
    alignment: { horizontal: 'left' }
  }
};

const formatValue = (value: any): string => {
  if (value === null || value === undefined || value === '') return '-';
  if (typeof value === 'object') {
    if (value instanceof Date) {
      return value.toLocaleString();
    }
    return JSON.stringify(value);
  }
  return String(value);
};

export const exportHelpers = {
  prepareData: (data: any[]): ExportData => {
    if (!data.length) return { headers: [], rows: [] };

    // Get all unique keys from all objects
    const allKeys = Array.from(
      new Set(
        data.reduce((keys: string[], item) => {
          return keys.concat(Object.keys(item));
        }, [])
      )
    );

    // Format headers
    const headers = allKeys;

    // Format rows
    const rows = data.map(item => 
      allKeys.map(key => formatValue(item[key]))
    );

    return { headers, rows };
  },

  toCSV: (data: any[]) => {
    const { headers, rows } = exportHelpers.prepareData(data);
    
    // Create worksheet
    const ws = utils.aoa_to_sheet([headers, ...rows]);
    const wb = utils.book_new();
    utils.book_append_sheet(wb, ws, 'Data');
    
    // Generate CSV
    const csvContent = utils.sheet_to_csv(ws);
    
    // Create blob and download
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'export.csv';
    link.click();
  },

  toExcel: (data: any[]) => {
    const { headers, rows } = exportHelpers.prepareData(data);
    
    // Create workbook with styling
    const wb = XLSX_STYLE.utils.book_new();
    const ws = XLSX_STYLE.utils.aoa_to_sheet([headers, ...rows]);

    // Set column widths
    const colWidths = headers.map(header => ({ wch: Math.max(header.length, 15) }));
    ws['!cols'] = colWidths;

    // Apply styles to headers
    headers.forEach((_, index) => {
      const address = XLSX_STYLE.utils.encode_cell({ r: 0, c: index });
      ws[address].s = defaultStyles.header;
    });

    // Apply styles to data cells
    rows.forEach((row, rowIndex) => {
      row.forEach((_, colIndex) => {
        const address = XLSX_STYLE.utils.encode_cell({ 
          r: rowIndex + 1, 
          c: colIndex 
        });
        ws[address].s = (rowIndex + 1) % 2 === 0 ? 
          defaultStyles.cell : 
          defaultStyles.alternateCell;
      });
    });

    XLSX_STYLE.utils.book_append_sheet(wb, ws, 'Data');
    XLSX_STYLE.writeFile(wb, 'export.xlsx');
  },

  toPDF: (data: any[]) => {
    const { headers, rows } = exportHelpers.prepareData(data);
    const doc = new jsPDF();

    // Calculate optimal column widths
    const columnWidths = headers.map(header => ({
      width: Math.min(
        Math.max(
          header.length * 5,
          ...rows.map(row => String(row[headers.indexOf(header)]).length * 4)
        ),
        50
      )
    }));

    // Define styles
    const styles = {
      headStyles: {
        fillColor: [26, 26, 26],
        textColor: [255, 255, 255],
        fontStyle: 'bold',
        halign: 'left'
      },
      bodyStyles: {
        textColor: [0, 0, 0],
        halign: 'left'
      },
      alternateRowStyles: {
        fillColor: [240, 240, 240]
      },
      theme: 'grid',
      margin: { top: 25 }
    };

    // Add title
    doc.setFontSize(16);
    doc.setTextColor(26, 26, 26);
    doc.text('Export Data', 14, 15);

    // Add table
    (doc as any).autoTable({
      head: [headers],
      body: rows,
      startY: 25,
      ...styles,
      columnStyles: columnWidths.reduce((acc, col, index) => {
        acc[index] = col;
        return acc;
      }, {} as any),
      didDrawPage: (data: any) => {
        // Add page number
        doc.setFontSize(10);
        doc.text(
          `Page ${data.pageNumber}`,
          doc.internal.pageSize.width - 20,
          doc.internal.pageSize.height - 10
        );
      }
    });

    // Save PDF
    doc.save('export.pdf');
  }
};