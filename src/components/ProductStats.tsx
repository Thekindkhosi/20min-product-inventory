interface Props {
  totalProducts: number;
  inStock: number;
  inventoryValue: number;
}

const ProductStats = ({ totalProducts, inStock, inventoryValue }: Props) => {
  const statVariables = [
    {
      title: "Total Products",
      value: totalProducts,
    },
    {
      title: "In Stock",
      value: inStock,
    },
    {
      title: "Inventory Value",
      value: inventoryValue,
    },
  ];

  return (
    <section>
      {statVariables.map((stat) => (
        <div>
          <p>{stat.title}</p>
          <h3>{stat.value}</h3>
        </div>
      ))}
    </section>
  );
};

export default ProductStats;
