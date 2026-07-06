function Footer() {
  return (
    <footer className="bg-[#020617] border-t border-gray-800 py-6">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">

        <h2 className="text-violet-400 font-bold text-xl">
          Umamani Singh
        </h2>

        <p className="text-gray-400 text-sm mt-3 md:mt-0">
          © {new Date().getFullYear()} Umamani Singh. All Rights Reserved.
        </p>

      </div>
    </footer>
  );
}

export default Footer;