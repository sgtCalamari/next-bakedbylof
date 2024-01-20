'use client';
import React from 'react'

interface NavDrawerItemProps {
    children: React.ReactNode;
}

const NavDrawerItem = ({ children }:NavDrawerItemProps) => {
  return (
    <span onClick={ toggleNavDrawer }>{children}</span>
  )
}

const toggleNavDrawer = () => {
    document.getElementById('nav-drawer')?.click();
}

export default NavDrawerItem