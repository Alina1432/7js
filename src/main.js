import { products } from './data.js';

const container = document.getElementById('products');

let productList = products;

function renderProducts() {

  container.innerHTML = '';

  productList.forEach(product => {

    container.innerHTML += `
      <div>

        <h2>${product.name}</h2>

        <p>Price: ${product.price}</p>

        <button data-id="${product.id}">
          Delete
        </button>

      </div>
    `;

  });

  const buttons =
    document.querySelectorAll('button');

  buttons.forEach(button => {

    button.addEventListener('click', () => {

      const id =
        Number(button.dataset.id);

      productList =
        productList.filter(product => {
          return product.id !== id;
        });

      renderProducts();

    });

  });

}

renderProducts();