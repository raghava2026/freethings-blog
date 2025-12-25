import { saveAs } from 'file-saver';
import * as XLSX from 'xlsx';

class ExportUtil {
  /**
   * Export posts data to Excel file
   * @param {Array} posts - Array of post objects
   * @param {string} filename - Name of the file to save
   */
  static exportToExcel(posts, filename = 'posts.xlsx') {
    // Prepare data for Excel
    const excelData = posts.map(post => ({
      Title: post.title || '',
      Description: post.description || '',
      Author: post.username || '',
      Categories: post.categories ? post.categories.join(', ') : '',
      'Created Date': post.createdDate ? new Date(post.createdDate).toLocaleDateString() : '',
      'Updated Date': post.updatedDate ? new Date(post.updatedDate).toLocaleDateString() : ''
    }));

    // Create worksheet
    const worksheet = XLSX.utils.json_to_sheet(excelData);
    
    // Create workbook
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Posts');
    
    // Save the file
    const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
    const blob = new Blob([excelBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    saveAs(blob, filename);
  }
}

export default ExportUtil;