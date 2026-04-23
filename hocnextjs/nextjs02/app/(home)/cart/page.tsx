import DeleteCartItem from "../_components/DeleteCartItem";
import { fetchWrapper } from "../utils/fetch";

const getShoppingCart = async (): Promise<{
  items: {
    productId: string;
    name: string;
    price: number;
    total: number;
    quantity: number;
  }[];
  total: number;
}> => {
  const response = await fetchWrapper(
    `${process.env.SERVER_API}/shopping-cart`,
  );
  const data = await response.json();
  return data;
};

export default async function CartPage() {
  const { items, total } = await getShoppingCart();

  return (
    <div>
      <h1>Shopping Cart</h1>

      <div className="relative overflow-x-auto bg-neutral-primary-soft shadow-xs rounded-base border border-default">
        <table className="w-full text-sm text-left rtl:text-right text-body">
          <thead className="text-sm text-body bg-neutral-secondary-soft border-b rounded-base border-default">
            <tr>
              <th scope="col" className="px-6 py-3 font-medium">
                Product name
              </th>
              <th scope="col" className="px-6 py-3 font-medium">
                Quantity
              </th>
              <th scope="col" className="px-6 py-3 font-medium">
                Price
              </th>
              <th scope="col" className="px-6 py-3 font-medium">
                Amount
              </th>
              <th scope="col" className="px-6 py-3 font-medium">
                Remove
              </th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.productId}>
                <th>{item.name}</th>
                <td>{item.quantity}</td>
                <td>{item.price}</td>
                <td>{item.total}</td>
                <td>
                  <DeleteCartItem productId={item.productId} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="text-right font-medium">Tổng: {total}</p>
      </div>
    </div>
  );
}
