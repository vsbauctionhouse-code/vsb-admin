import { Link } from "react-router";
import { IMAGES } from "../../utils/constant/AppImages";

export default function AuthLayout({ children }) {
  return (
    <div className="relative p-6 bg-white z-1 dark:bg-gray-900 sm:p-0">
      <div className="relative flex flex-col justify-center w-full h-screen lg:flex-row dark:bg-gray-900 sm:p-0">
        {children}
        <div className="items-center hidden w-full h-full lg:w-1/2 bg-gradient-to-br from-[#E07B2A] via-[#99b1e5] to-[#3D4A5C] dark:from-[#1E1E1E] dark:via-[#292929] dark:to-[#3D4A5C] lg:grid">
          <div className="relative z-1 flex h-full w-full flex-col items-center justify-between px-8 py-12">
            <div className="flex max-w-md flex-col items-center text-center">
              <Link to="/" className="mb-8 block">
                <img width={231} height={48} src={IMAGES.SideLogo} alt="Logo" />
              </Link>
              <h2 className="mb-3 text-2xl font-semibold text-gray-800 dark:text-white/90">
                VSB Marketplace Admin
              </h2>
              <p className="text-sm leading-6 text-black dark:text-white/60">
                Manage auctions, products, sellers, and customer activity from
                one place. Keep your marketplace running smoothly and securely.
              </p>
            </div>
            <div className="absolute bottom-0 left-0 right-0 z-1 flex w-full items-center px-2 justify-center bg-gradient-to-t from-[#eee] dark:from-white/5 ">
              <img
                src="/images/login-page.png"
                alt="Hands holding bid signs at an auction"
                className="h-auto max-w-xl  w-full "
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
