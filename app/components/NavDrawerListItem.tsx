'use client';
import React from 'react'

interface NavDrawerListItemProps {
    children: React.ReactNode;
}

const NavDrawerListItem = ({ children }:NavDrawerListItemProps) => {
  return (
    <li onClick={ toggleNavDrawer }>{children}</li>
  )
}

const toggleNavDrawer = () => {
    document.getElementById('nav-drawer')?.click();
}

export default NavDrawerListItem