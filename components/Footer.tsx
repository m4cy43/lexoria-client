const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-4 px-2.5 flex items-center justify-center bg-(--p2-gray-900)">
      <div className="text-white">&copy; {currentYear} Lexoria. All rights reserved.</div>
    </footer>
  );
};

export default Footer;
