const API_URL = "https://fakestoreapi.com";

const [method, resource, title, price, category] = process.argv.slice(2);

const showHelp = () => {
  console.log(`
Comandos disponibles:

GET todos los productos:
npm run start GET products

GET producto por ID:
npm run start GET products/15

POST crear producto:
npm run start POST products T-Shirt-Rex 300 remeras

DELETE eliminar producto:
npm run start DELETE products/7
`);
};

const requestApi = async () => {
  try {
    if (!method || !resource) {
      showHelp();
      return;
    }

    const [endpoint, productId] = resource.split("/");

    if (endpoint !== "products") {
      console.log("Recurso no válido. Usa: products");
      return;
    }

    if (method === "GET" && resource === "products") {
      const response = await fetch(`${API_URL}/products`);
      const data = await response.json();

      console.log("Lista de productos:");
      console.log(data);
      return;
    }

    if (method === "GET" && productId) {
      const response = await fetch(`${API_URL}/products/${productId}`);
      const data = await response.json();

      console.log(`Producto con ID ${productId}:`);
      console.log(data);
      return;
    }

    if (method === "POST" && resource === "products") {
      if (!title || !price || !category) {
        console.log("Faltan datos. Usa:");
        console.log("npm run start POST products <title> <price> <category>");
        return;
      }

      const newProduct = {
        title,
        price: Number(price),
        category,
        description: "Producto creado desde Node.js",
        image: "https://i.pravatar.cc"
      };

      const response = await fetch(`${API_URL}/products`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(newProduct)
      });

      const data = await response.json();

      console.log("Producto creado:");
      console.log(data);
      return;
    }

    if (method === "DELETE" && productId) {
      const response = await fetch(`${API_URL}/products/${productId}`, {
        method: "DELETE"
      });

      const data = await response.json();

      console.log(`Producto eliminado con ID ${productId}:`);
      console.log(data);
      return;
    }

    console.log("Comando no reconocido.");
    showHelp();

  } catch (error) {
    console.error("Ocurrió un error:", error.message);
  }
};

requestApi();