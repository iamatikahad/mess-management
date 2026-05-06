import { useState } from 'react'
import api from '../services/api'
import toast from 'react-hot-toast'

export default function BarcodeScanner() {
  const [barcode, setBarcode] = useState('')
  const [product, setProduct] = useState(null)

  const scan = async () => {
    try {
      const res = await api.post('/barcode/scan', { barcode })
      setProduct(res.data)
      toast.success('Scanned')
    } catch (err) { toast.error('Error') }
  }

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded shadow max-w-md mx-auto">
      <h2 className="text-xl font-bold mb-4">Barcode Scanner</h2>
      <input type="text" placeholder="Enter barcode number" className="w-full p-2 border rounded mb-4" value={barcode} onChange={e=>setBarcode(e.target.value)} />
      <button onClick={scan} className="bg-blue-500 text-white px-4 py-2 rounded w-full">Scan</button>
      {product && <div className="mt-4"><p>Product: {product.name || 'Unknown'}</p><p>Message: {product.message}</p></div>}
    </div>
  )
}