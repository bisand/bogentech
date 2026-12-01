import { products } from "~/data/products";

// Built from the product list, so agents always see the current portfolio.
export default defineEventHandler((event) => {
  setHeader(event, "content-type", "text/plain; charset=utf-8");
  const list = products.map((p) => `- [${p.name}](${p.url}): ${p.en}`).join("\n");
  return `# BogenTech

> BogenTech AS is a small product studio in Tønsberg, Norway (org. no. 935 115 086). We turn ideas into products people actually use, from sketch to shipped product: architecture, code, design and operations. We build our own products and take on client work, especially where software meets physical things.

The site is available in Norwegian (https://www.bogentech.no/) and English (https://www.bogentech.no/en).

## Products

${list}

## Company

- [About us](https://www.bogentech.no/en/about): who we are and what we work on
- [Contact](https://www.bogentech.no/en/contact): contact form; email andre@bogentech.no
- [GitHub](https://github.com/bisand): source code for most of our open source products
- [Blog](https://medium.com/@andrebiseth)
`;
});
