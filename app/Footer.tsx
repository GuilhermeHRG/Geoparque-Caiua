import React from 'react'

function Footer() {
  return (
    <footer className="w-full border-t bg-white py-8 md:py-12">
      <div className="container mx-auto px-4 md:px-6 flex flex-col gap-12">
        <img
          src="/images/logo.jpg"
          alt="Logotipo Geoparque Caiuá"
          className="mx-auto h-auto max-h-32 w-auto max-w-full object-contain"
        />
        <div className="border-t pt-6">
          <p className="text-center text-xs text-gray-500 sm:text-left">
            &copy; {new Date().getFullYear()} Geoparque Caiuá. Todos os direitos
            reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
