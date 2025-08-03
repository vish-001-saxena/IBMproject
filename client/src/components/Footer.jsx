const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-200 pt-12 pb-8 mt-20">
      <div className="container mx-auto px-6 grid md:grid-cols-4 sm:grid-cols-2 gap-10 text-sm">
        {/* About */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-indigo-400"><a href="About">About</a></h3>
          <ul className="space-y-2">
            <li><a href="/" className="hover:text-white transition">Home</a></li>
            <li><a href="/products" className="hover:text-white transition">Products</a></li>
            <li><a href="/cart" className="hover:text-white transition">Cart</a></li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-indigo-400"><a href="Support">Support</a></h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white transition">Contact Us</a></li>
            <li><a href="#" className="hover:text-white transition">Return Policy</a></li>
            <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
          </ul>
        </div>

        {/* Socials */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-indigo-400">Follow Us</h3>
          <ul className="space-y-2">
            <li><a href="#" target="_blank" className="hover:text-white transition">GitHub</a></li>
            <li><a href="#" target="_blank" className="hover:text-white transition">LinkedIn</a></li>
            <li><a href="#" target="_blank" className="hover:text-white transition">Twitter</a></li>
          </ul>
        </div>

        {/* Developer */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-indigo-400"><a href="developer">Developer</a></h3>
          <p>
            Developed by{' '}
            <a className="underline text-blue-400 hover:text-blue-300 transition" target="_blank">
              Himanshu Saxena
            </a>
          </p>
          <p className="mt-2 text-xs text-gray-400">
            © {new Date().getFullYear()} All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
