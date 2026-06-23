import { Outlet, NavLink, useLocation } from 'react-router-dom';
import { Disclosure, DisclosureButton, DisclosurePanel, Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react';
import { Bars3Icon, BellIcon, XMarkIcon } from '@heroicons/react/24/outline';
import { MdMedicalServices } from 'react-icons/md';

const navigation = [
  { name: 'Register Doctor', href: '/progmed/register-doctor', pathMatch: '/progmed/register-doctor' },

  { name: 'Home', href: '/progmed/home', pathMatch: '/progmed/home' },
  { name: 'Calendar', href: '/progmed/calendar', pathMatch: '/progmed/calendar' },

  { name: 'New Appointment', href: '/progmed/new-appointment', pathMatch: '/progmed/new-appointment' },
  { name: 'Edit Appointment', href: '/progmed/edit-appointment', pathMatch: '/progmed/edit-appointment' },

  { name: 'Payment', href: '/progmed/payment', pathMatch: '/progmed/payment' },
  { name: 'Confirmation', href: '/progmed/confirmation', pathMatch: '/progmed/confirmation' },  
  
  { name: 'Doctor Profile', href: '/progmed/doctor-profile', pathMatch: '/progmed/doctor-profile' },
  { name: 'Patient Profile', href: '/progmed/patient-profile', pathMatch: '/progmed/patient-profile' },
  
  { name: 'Search Doctors', href: '/progmed/search-doctors', pathMatch: '/progmed/search-doctors' },  
  { name: 'Search Patients', href: '/progmed/search-patients', pathMatch: '/progmed/search-patients' }, 

  { name: 'Settings', href: '/progmed/settings', pathMatch: '/progmed/settings' },
  { name: 'About Us', href: '/progmed/about-us', pathMatch: '/progmed/about-us' },
];

function classNames(...classes) {
  return classes.filter(Boolean).join(' ');
}

function Navigation() {
  const location = useLocation();

  const isCurrentPage = (pathMatch) => {
    return location.pathname === pathMatch;
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      {/* Top Navigation Bar */}
      <Disclosure as="nav" className="relative bg-gray-800 border-b border-gray-700">
        <div className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
          <div className="relative flex h-16 items-center justify-between">
            {/* Mobile menu button */}
            <div className="absolute inset-y-0 left-0 flex items-center sm:hidden">
              <DisclosureButton className="group relative inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:bg-white/5 hover:text-white focus:outline-2 focus:-outline-offset-1 focus:outline-indigo-500">
                <span className="absolute -inset-0.5" />
                <span className="sr-only">Open main menu</span>
                <Bars3Icon aria-hidden="true" className="block size-6 group-data-open:hidden" />
                <XMarkIcon aria-hidden="true" className="hidden size-6 group-data-open:block" />
              </DisclosureButton>
            </div>

            {/* Logo and Desktop Navigation */}
            <div className="flex flex-1 items-center justify-center sm:items-stretch sm:justify-start">
              {/* Logo */}
              <div className="flex shrink-0 items-center gap-2">
                <MdMedicalServices className="h-8 w-8 text-blue-500" aria-hidden="true" />
                <span className="text-lg font-bold text-white hidden sm:inline">ProgMed</span>
              </div>

              {/* Desktop Navigation Links */}
              <div className="hidden sm:ml-6 sm:block">
                <div className="flex space-x-4">
                  {navigation.map((item) => (
                    <NavLink
                      key={item.name}
                      to={item.href}
                      className={classNames(
                        isCurrentPage(item.pathMatch)
                          ? 'bg-gray-900 text-white'
                          : 'text-gray-300 hover:bg-white/5 hover:text-white',
                        'rounded-md px-3 py-2 text-sm font-medium transition-colors',
                      )}
                      aria-current={isCurrentPage(item.pathMatch) ? 'page' : undefined}
                    >
                      {item.name}
                    </NavLink>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Panel */}
        <DisclosurePanel className="sm:hidden">
          <div className="space-y-1 px-2 pt-2 pb-3">
            {navigation.map((item) => (
              <DisclosureButton
                key={item.name}
                as={NavLink}
                to={item.href}
                className={classNames(
                  isCurrentPage(item.pathMatch)
                    ? 'bg-gray-900 text-white'
                    : 'text-gray-300 hover:bg-white/5 hover:text-white',
                  'block rounded-md px-3 py-2 text-base font-medium transition-colors',
                )}
                aria-current={isCurrentPage(item.pathMatch) ? 'page' : undefined}
              >
                {item.name}
              </DisclosureButton>
            ))}
          </div>
        </DisclosurePanel>
      </Disclosure>

      {/* Page Content */}
      <div style={{ flex: 1, overflowY: 'auto' }}>
        <Outlet />
      </div>
    </div>
  );
}

export default Navigation;