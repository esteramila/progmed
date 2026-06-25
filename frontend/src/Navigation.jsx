import { Outlet, NavLink, useLocation, Navigate } from 'react-router-dom';
import { Disclosure, DisclosureButton, DisclosurePanel } from '@headlessui/react';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';
import { MdMedicalServices, MdLock } from 'react-icons/md';

// Centralized route permissions config
const navigationConfig = [
  { name: 'Register Doctor', href: '/progmed/register-doctor', roles: ['CLINIC', 'ADMIN'], showInNavbar: true },
  { name: 'Home', href: '/progmed/home', roles: ['PATIENT', 'ADMIN'], showInNavbar: true },
  { name: 'Calendar', href: '/progmed/calendar', roles: ['DOCTOR', 'ADMIN'], showInNavbar: true },
  { name: 'New Appointment', href: '/progmed/new-appointment', roles: ['PATIENT', 'DOCTOR', 'ADMIN'], showInNavbar: true },
  
  // Hidden from navbar but fully accessible by authorized roles
  { name: 'Edit Appointment', href: '/progmed/edit-appointment', roles: ['PATIENT', 'DOCTOR', 'ADMIN'], showInNavbar: false },
  { name: 'Payment', href: '/progmed/payment', roles: ['PATIENT', 'DOCTOR', 'ADMIN'], showInNavbar: false },
  { name: 'Confirmation', href: '/progmed/confirmation', roles: ['PATIENT', 'DOCTOR', 'ADMIN'], showInNavbar: false },
  
  { name: 'Doctor Profile', href: '/progmed/doctor-profile', roles: ['DOCTOR', 'ADMIN'], showInNavbar: true },
  { name: 'Patient Profile', href: '/progmed/patient-profile', roles: ['PATIENT', 'ADMIN'], showInNavbar: true },
  { name: 'Search Doctors', href: '/progmed/search-doctors', roles: ['PATIENT', 'ADMIN'], showInNavbar: true },  
  { name: 'Search Patients', href: '/progmed/search-patients', roles: ['DOCTOR', 'ADMIN'], showInNavbar: true }, 
  { name: 'Settings', href: '/progmed/settings', roles: ['PATIENT', 'DOCTOR', 'CLINIC', 'ADMIN'], showInNavbar: true },
  { name: 'About Us', href: '/progmed/about-us', roles: ['PATIENT', 'ADMIN'], showInNavbar: true },
];

function classNames(...classes) {
  return classes.filter(Boolean).join(' ');
}

function Navigation() {
  const location = useLocation();

  // Safely extract token & associated user metadata role from state storage
  const tokenString = localStorage.getItem('userToken');
  let userRole = null;

  if (tokenString) {
    try {
      const parsedAuth = JSON.parse(tokenString);
      // Handles varying API target response nested fields safely
      userRole = parsedAuth?.user?.role || parsedAuth?.userData?.role || parsedAuth?.role;
    } catch (e) {
      console.error("Failed to parse local authentication token structures:", e);
    }
  }

  // Absolute fallback: if no valid authentication exists, send back to login
  if (!tokenString || !userRole) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  // 1. Verify access protection logic for the active matching page route path
  const activeRouteRule = navigationConfig.find(item => location.pathname === item.href);
  const isAuthorized = activeRouteRule ? activeRouteRule.roles.includes(userRole) : true;

  if (!isAuthorized) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white p-6">
        <MdLock size={64} className="text-red-500 mb-4" />
        <h1 className="text-2xl font-bold">Access Denied</h1>
        <p className="text-gray-400 mt-2 text-center max-w-sm">
          Your account role tier ({userRole}) does not possess clear security clearance to view this directory page.
        </p>
        <NavLink to="/progmed/settings" className="mt-6 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded transition-colors">
          Return to Settings
        </NavLink>
      </div>
    );
  }

  // 2. Filter list specifically for displaying visible options inside Navbar panels
  const visibleNavbarItems = navigationConfig.filter(
    item => item.showInNavbar && item.roles.includes(userRole)
  );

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
                <span className="ml-2 px-2 py-0.5 text-xs font-semibold tracking-wide rounded bg-gray-700 text-blue-400 border border-gray-600 uppercase">
                  {userRole}
                </span>
              </div>

              {/* Desktop Navigation Links */}
              <div className="hidden sm:ml-6 sm:block">
                <div className="flex space-x-4">
                  {visibleNavbarItems.map((item) => (
                    <NavLink
                      key={item.name}
                      to={item.href}
                      className={({ isActive }) =>
                        classNames(
                          isActive
                            ? 'bg-gray-900 text-white'
                            : 'text-gray-300 hover:bg-white/5 hover:text-white',
                          'rounded-md px-3 py-2 text-sm font-medium transition-colors',
                        )
                      }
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
            {visibleNavbarItems.map((item) => (
              <DisclosureButton
                key={item.name}
                as={NavLink}
                to={item.href}
                className={({ isActive }) =>
                  classNames(
                    isActive
                      ? 'bg-gray-900 text-white'
                      : 'text-gray-300 hover:bg-white/5 hover:text-white',
                    'block rounded-md px-3 py-2 text-base font-medium transition-colors',
                  )
                }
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