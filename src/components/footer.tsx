function getCurrentYear() {
  const date = new Date();
  const year = date.getFullYear();
  return year;
}

const Footer = () => {
  const currentYear = getCurrentYear();
  return (
    <>
      <footer className="text-gray-900 dark:text-gray-300 py-8">
        <div className="flex flex-col items-center">
          {/* Grid for Socials & Contact */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-0 text-center max-w-xs w-full justify-items-center">
            {/* Socials Column */}
            <div>
              <h3 className="font-semibold mb-2">Socials</h3>
              <ul className="space-y-1">
                <li>
                  <a href="">LinkedIn</a>
                </li>
                <li>
                  <a href="">GitHub</a>
                </li>
              </ul>
            </div>

            {/* Contact Column */}
            <div>
              <h3 className="font-semibold mb-2">Contact</h3>
              <ul className="space-y-1">
                <li>
                  <a href="mailto:example@gmail.com">Mail</a>
                </li>
              </ul>
            </div>
          </div>

          {/* Copyright / Year */}
          <p className="text-center mt-6 text-sm text-gray-500 dark:text-gray-400">
            &copy; {new Date().getFullYear()}. Who cares bruh
          </p>
        </div>
      </footer>
    </>
  );
};

export default Footer;
