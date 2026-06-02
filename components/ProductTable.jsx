import ProductCategoryRow from "./ProductCategoryRow";
import ProductRow from "./ProductRow";

function ProductTable({ products, filterText, inStockOnly }) {
  const rows = [];
  let lastCategory = null;
  let visibleCount = 0;
  products.forEach((product) => {
    // Filter by search text (case-insensitive)
    if (!product.name.toLowerCase().includes(filterText.toLowerCase())) {
      return;
    }

    // Filter by in-stock checkbox
    if (inStockOnly && !product.inStock) {
      return;
    }
    visibleCount++;
    if (product.category !== lastCategory) {
      rows.push(
        <ProductCategoryRow
          category={product.category}
          key={product.category}
        />,
      );
      lastCategory = product.category;
    }
    rows.push(<ProductRow product={product} key={product.id} />);
  });

  return (
    <div>
    <table
      style={{ borderCollapse: "collapse", width: "100%", maxWidth: "400px" }}
    >
      <thead>
        <tr>
          <th
            style={{
              textAlign: "left",
              borderBottom: "1px solid #ccc",
              paddingBottom: "0.5rem",
            }}
          >
            Name
          </th>
          <th
            style={{
              textAlign: "left",
              borderBottom: "1px solid #ccc",
              paddingBottom: "0.5rem",
            }}
          >
            Price
          </th>
        </tr>
      </thead>
      <tbody>{rows}</tbody>
    </table>
    <p style={{ fontStyle: "italic", marginTop: "1rem", color: "#666", fontSize: "0.9rem" }}>
        Showing {visibleCount} of {products.length} products
      </p>
    </div>
  );
}

export default ProductTable;
