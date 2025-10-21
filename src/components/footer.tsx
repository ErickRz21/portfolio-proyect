function getCurrentYear() {
  const date = new Date();
  const year = date.getFullYear();
  return year;
}

const Footer = () => {
  const currentYear = getCurrentYear();
  return (
    <>
      <footer className="py-8">
        <div className="flex flex-col items-center">
          {/* Grid for Socials & Contact */}
          <div className="grid w-full max-w-xs grid-cols-1 justify-items-center gap-0 text-center sm:grid-cols-2">
            {/* Socials Column */}
            <div>
              <h3 className="mb-2 font-semibold">Socials</h3>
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
              <h3 className="mb-2 font-semibold">Contact</h3>
              <ul className="space-y-1">
                <li>
                  <a href="mailto:example@gmail.com">Mail</a>
                </li>
              </ul>
            </div>
          </div>

          {/* Copyright / Year */}
          <p className="mt-6 text-center text-sm text-gray-500 dark:text-gray-400">
            &copy; {new Date().getFullYear()}. Who cares bruh
          </p>
        </div>
      </footer>
    </>
  );
};

export default Footer;
