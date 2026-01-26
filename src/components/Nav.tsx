'use client'

import { useState } from 'react'
import { Dialog, DialogBackdrop, DialogPanel } from '@headlessui/react'
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'
import { Link, NavLink } from 'react-router-dom'

const navigation = [
  { name: 'Products', to: '/products' },
  { name: 'Categories', to: '/products/categories' },
  { name: 'Settings', to: '/settings' },
]

function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(' ')
}

export default function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <header className="bg-white border-b border-gray-200">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">

          {/* Mobile menu button */}
          <div className="flex lg:hidden">
            <button
              onClick={() => setOpen(true)}
              className="p-2 text-gray-400"
            >
              <Bars3Icon className="size-6" />
            </button>
          </div>

          {/* Logo */}
          <Link to="/products" className="flex items-center">
            <img
              src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=600"
              alt="Logo"
              className="h-8 w-auto"
            />
          </Link>

          {/* Desktop navigation */}
          <div className="hidden lg:flex gap-8">
            {navigation.map((item) => (
                <NavLink
                    key={item.name}
                    to={item.to}
                    end={item.to === '/products'}
                    className={({ isActive }) =>
                        classNames(
                            'text-sm font-medium',
                            isActive
                            ? 'text-indigo-600'
                            : 'text-gray-700 hover:text-gray-900'
                        )
                    }
                >
                    {item.name}
                </NavLink>
            ))}
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <Dialog open={open} onClose={setOpen} className="relative z-50 lg:hidden">
        <DialogBackdrop className="fixed inset-0 bg-black/25" />

        <DialogPanel className="fixed inset-y-0 left-0 w-full max-w-xs bg-white p-6 shadow-xl">
          <div className="flex items-center justify-between mb-6">
            <span className="text-lg font-semibold">Menu</span>
            <button onClick={() => setOpen(false)}>
              <XMarkIcon className="size-6 text-gray-500" />
            </button>
          </div>

          <div className="space-y-4">
            {navigation.map((item) => (
  <NavLink
    key={item.name}
    to={item.to}
    end={item.to === '/products'}
    onClick={() => setOpen(false)}
    className={({ isActive }) =>
      classNames(
        'block text-base font-medium',
        isActive ? 'text-indigo-600' : 'text-gray-800'
      )
    }
  >
    {item.name}
  </NavLink>
))}
          </div>
        </DialogPanel>
      </Dialog>
    </header>
  )
}
