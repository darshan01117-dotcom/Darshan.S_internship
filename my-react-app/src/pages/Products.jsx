import { ArrowDownUp, PackagePlus } from 'lucide-react'
import PageHeading from '../components/layout/PageHeading.jsx'
import { Button } from '../components/ui/button.jsx'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '../components/ui/card.jsx'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../components/ui/table.jsx'

const products = [
  { name: 'Wireless Headphones', sku: 'WH-2049', category: 'Electronics', price: '$129.00', stock: 84, status: 'In stock', initials: 'WH', color: 'bg-indigo-100 text-indigo-700' },
  { name: 'Everyday Backpack', sku: 'EB-1128', category: 'Accessories', price: '$74.50', stock: 32, status: 'In stock', initials: 'EB', color: 'bg-amber-100 text-amber-700' },
  { name: 'Ceramic Coffee Set', sku: 'CC-0813', category: 'Home & Living', price: '$48.00', stock: 0, status: 'Out of stock', initials: 'CC', color: 'bg-rose-100 text-rose-700' },
  { name: 'Classic Analog Watch', sku: 'AW-3194', category: 'Accessories', price: '$189.00', stock: 12, status: 'Low stock', initials: 'AW', color: 'bg-emerald-100 text-emerald-700' },
  { name: 'Desk Lamp', sku: 'DL-5501', category: 'Home & Living', price: '$56.00', stock: 56, status: 'In stock', initials: 'DL', color: 'bg-blue-100 text-blue-700' },
]

function Products({ search = '', onNotify }) {
  const query = search.trim().toLowerCase()
  const filteredProducts = products.filter((product) =>
    `${product.name} ${product.sku} ${product.category} ${product.status}`
      .toLowerCase()
      .includes(query),
  )

  return (
    <>
      <PageHeading
        title="Products"
        description="Keep your catalog and inventory up to date."
      >
        <Button
          className="gap-2 bg-blue-600 text-white hover:bg-blue-700"
          onClick={() =>
            onNotify?.('Product creation is not connected to a backend yet.')
          }
        >
          <PackagePlus className="size-4" />
          Add product
        </Button>
      </PageHeading>

      <Card className="border-0 bg-white shadow-sm ring-1 ring-slate-200/80">
        <CardHeader className="grid-cols-[1fr_auto] items-center justify-between gap-4 border-b border-slate-100">
          <div>
            <CardTitle className="text-base font-semibold text-slate-900">
              Product catalog
            </CardTitle>
            <p className="mt-1 text-sm text-slate-500">
              Inventory and pricing overview
            </p>
          </div>
          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
            {filteredProducts.length} products
          </span>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-slate-50/70 hover:bg-slate-50/70">
                <TableHead className="pl-5">
                  <span className="inline-flex items-center gap-1.5">
                    Product
                    <ArrowDownUp className="size-3.5 text-slate-400" />
                  </span>
                </TableHead>
                <TableHead>SKU</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Stock</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredProducts.map((product) => (
                <TableRow key={product.sku}>
                  <TableCell className="pl-5">
                    <div className="flex items-center gap-3">
                      <span className={`grid size-9 shrink-0 place-items-center rounded-lg text-xs font-semibold ${product.color}`}>
                        {product.initials}
                      </span>
                      <span className="font-medium text-slate-800">{product.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="font-mono text-xs text-slate-500">{product.sku}</TableCell>
                  <TableCell className="text-slate-600">{product.category}</TableCell>
                  <TableCell className="font-medium text-slate-800">{product.price}</TableCell>
                  <TableCell className="text-slate-600">{product.stock}</TableCell>
                  <TableCell>
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                        product.status === 'In stock'
                          ? 'bg-emerald-50 text-emerald-700'
                          : product.status === 'Low stock'
                            ? 'bg-amber-50 text-amber-700'
                            : 'bg-rose-50 text-rose-700'
                      }`}
                    >
                      {product.status}
                    </span>
                  </TableCell>
                </TableRow>
              ))}
              {filteredProducts.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} className="h-28 text-center text-slate-500">
                    No products match “{search}”.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  )
}

export default Products
