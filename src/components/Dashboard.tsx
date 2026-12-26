import { useEffect, useMemo, useState } from "react";

interface Product {
  id: number;
  title: string;
  category: string;
  price: number;
  stock: number;
  rating: number;
  thumbnail: string;
}

interface ProductsResponse {
  products: Product[];
  total: number;
}

type Status = "loading" | "error" | "success";

export default function Dashboard() {
  const [products, setProducts] = useState<Product[]>([]);
  const [status, setStatus] = useState<Status>("loading");
  const [search, setSearch] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      try {
        const response = await fetch(
          "https://dummyjson.com/products?limit=30",
          { signal: controller.signal },
        );
        if (!response.ok) {
          throw new Error(`Erro HTTP ${response.status}`);
        }
        const data: ProductsResponse = await response.json();
        setProducts(data.products);
        setStatus("success");
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") {
          return; // componente desmontado, ignora
        }
        setStatus("error");
      }
    }

    loadProducts();
    return () => controller.abort();
  }, []);

  const filtered = useMemo(
    () =>
      products.filter((product) =>
        product.title.toLowerCase().includes(search.toLowerCase()),
      ),
    [products, search],
  );

  const totalStock = products.reduce((sum, p) => sum + p.stock, 0);
  const averageRating =
    products.length > 0
      ? products.reduce((sum, p) => sum + p.rating, 0) / products.length
      : 0;

  if (status === "loading") {
    return <p>Carregando produtos…</p>;
  }

  if (status === "error") {
    return (
      <p>
        Não foi possível carregar os produtos. Verifique sua conexão e
        recarregue a página.
      </p>
    );
  }

  return (
    <section>
      <h1>Dashboard</h1>

      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
        <article>
          <strong>{products.length}</strong>
          <p>Produtos cadastrados</p>
        </article>
        <article>
          <strong>{totalStock}</strong>
          <p>Itens em estoque</p>
        </article>
        <article>
          <strong>{averageRating.toFixed(1)}</strong>
          <p>Avaliação média</p>
        </article>
      </div>

      <input
        type="search"
        placeholder="Buscar produto pelo nome…"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />

      {filtered.length === 0 ? (
        <p>Nenhum produto encontrado para “{search}”.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Produto</th>
              <th>Categoria</th>
              <th>Preço</th>
              <th>Estoque</th>
              <th>Avaliação</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((product) => (
              <tr key={product.id}>
                <td>
                  <img
                    src={product.thumbnail}
                    alt=""
                    width={40}
                    height={40}
                    loading="lazy"
                  />{" "}
                  {product.title}
                </td>
                <td>{product.category}</td>
                <td>
                  {product.price.toLocaleString("en-US", {
                    style: "currency",
                    currency: "USD",
                  })}
                </td>
                <td>{product.stock}</td>
                <td>{product.rating.toFixed(1)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}
