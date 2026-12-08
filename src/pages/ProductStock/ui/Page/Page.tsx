import PageWrapper from "@/components/PageWrapper";
import { FC, useState } from "react";
import { useTranslation } from "react-i18next";
import { mockProducts } from "@/lib/MockData";
import { Edit2, Trash2 } from "lucide-react";

const ProductsStock: FC = () => {
  const { t } = useTranslation();
  const [products] = useState(
    mockProducts.map((p) => ({
      ...p,
      // Stable sample stock per product (no jumping numbers between visits).
      stock: ((Number(p.id) * 37) % 90) + 5,
    })),
  );

  return (
    <PageWrapper>
      <div className="p-6">
        <h1 className="mb-6 text-2xl font-bold">
          {t("productStock.title", "Product Stock")}
        </h1>

        <div className="overflow-x-auto rounded-lg bg-white shadow">
          <table className="w-full text-left text-sm text-gray-500 rtl:text-right">
            <thead className="bg-[#FCFDFD] text-xs font-semibold text-gray-700">
              <tr>
                <th scope="col" className="p-4">
                  Product Name
                </th>
                <th scope="col" className="p-4">
                  Category
                </th>
                <th scope="col" className="p-4">
                  Price
                </th>
                <th scope="col" className="p-4">
                  Stock Level
                </th>
                <th scope="col" className="p-4 text-center">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr
                  key={product.id}
                  className="border-t bg-white hover:bg-gray-50"
                >
                  <td className="flex items-center whitespace-nowrap p-4 font-medium text-gray-900">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="me-3 h-10 w-10 rounded-full object-cover"
                    />
                    {product.name}
                  </td>
                  <td className="p-4">Electronics</td>
                  <td className="p-4">${product.price}</td>
                  <td className="p-4">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        product.stock > 20
                          ? "bg-green-100 text-green-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {product.stock} in stock
                    </span>
                  </td>
                  <td className="flex items-center justify-center gap-3 p-4 text-center">
                    <button className="text-blue-600 hover:text-blue-900">
                      <Edit2 className="h-4 w-4" />
                    </button>
                    <button className="text-red-600 hover:text-red-900">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </PageWrapper>
  );
};

export default ProductsStock;
