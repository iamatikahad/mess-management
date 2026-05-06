import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'

export const exportToPDF = (data, title) => {
  const doc = new jsPDF()
  doc.text(title, 14, 16)
  autoTable(doc, { body: data.map(row => Object.values(row)), head: [Object.keys(data[0])] })
  doc.save(`${title}.pdf`)
}