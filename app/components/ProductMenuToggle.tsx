'use client';
import React from 'react'

interface ProductMenuToggleProps {
    children: React.ReactNode;
}

const ProductMenuToggle = ({children}:ProductMenuToggleProps) => {
  return (
    <div onClick={toggleProductsMenu}>{children}</div>
  )
}

const toggleProductsMenu = () => {
    document.getElementById('products-menu')?.click();
}

export default ProductMenuToggle