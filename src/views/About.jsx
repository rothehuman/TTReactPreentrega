import React from 'react';

function About() {
  const fixedText = "Detalle del Producto: Esta es la vista fija de la información de un artículo específico.";

  return (
    <div className="product-detail-static">
      <h2>Información Detallada del Producto</h2>
      <p>
        {fixedText}
      </p>
      <p>
        Este componente está diseñado para mostrar los detalles del producto, pero actualmente solo contiene este texto predefinido.
      </p>
    </div>
  );
}

export default About;