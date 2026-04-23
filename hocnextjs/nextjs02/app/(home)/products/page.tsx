import Image from "next/image";
import AddToCart from "../_components/AddToCart";
import Link from "next/link";

const getProducts = async (): Promise<
  {
    _id: string;
    name: string;
    image: string;
    price: number;
  }[]
> => {
  const response = await fetch(`${process.env.SERVER_API}/products`);
  const { products } = await response.json();
  return products;
};

export default async function ProductPage() {
  const products = await getProducts();
  return (
    <div>
      <h1 className="text-3xl mb-3">Product Page</h1>
      <div className="flex flex-wrap -mx-3">
        {products.map((product) => {
          return (
            <div className="px-3 w-1/4 mb-3" key={product._id}>
              <div className="border border-[#ddd] p-3">
                <Image
                  src={product.image}
                  alt={product.name}
                  width={300}
                  height={300}
                  className="h-50 object-cover"
                />
                <h2>
                  <Link href={`/products/${product._id}`}>{product.name}</Link>
                </h2>
                <p>{product.price}</p>
                <AddToCart product={product} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ở trang chi tiết bỏ input như nào bằng check prop
