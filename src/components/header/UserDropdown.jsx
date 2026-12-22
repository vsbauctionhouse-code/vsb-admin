
import React, { useEffect, useState } from "react";
import { Link } from "react-router";
import { Dropdown } from "../ui/dropdown/Dropdown";
import { DropdownItem } from "../ui/dropdown/DropdownItem";
import { useAuth } from "../../context/authContext";
import { fetchProfileDetails } from "../../service/api";
import {
  ChevronDown,
  Settings,
  User,
  LogOut,
  ShieldCheck,
} from "lucide-react";

export default function UserDropdown() {
  const { logout } = useAuth();

  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState({});

  const toggleDropdown = () => {
    setIsOpen((prev) => !prev);
  };

  const closeDropdown = () => {
    setIsOpen(false);
  };

  const fetchProfile = async () => {
    try {
      const res = await fetchProfileDetails();

      setUser(res?.data?.data || {});
    } catch (error) {
      console.error("Failed to fetch profile:", error);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  // Get initials
  const getInitials = (name = "") => {
    return (
      name
        ?.trim()
        ?.split(" ")
        ?.slice(0, 2)
        ?.map((word) => word?.[0])
        ?.join("")
        ?.toUpperCase() || "A"
    );
  };

  const initials = getInitials(user?.fullName);

  return (
    <div className="relative z-[9999]">

      {/* ================= PROFILE BUTTON ================= */}
      <button
        type="button"
        onClick={toggleDropdown}
        aria-expanded={isOpen}
        aria-haspopup="menu"
        className="
          group flex items-center gap-3
          rounded-xl
          px-2 py-1.5
          transition-all duration-200
          hover:bg-gray-50
          dark:hover:bg-gray-800/70
        "
      >

        {/* Avatar */}
        <div className="relative">

          <div
            className="
    flex h-10 w-10 items-center justify-center
    overflow-hidden rounded-full
    bg-gradient-to-br from-[#040404] via-[#171717] to-[#333333]
    text-sm font-semibold text-white
    shadow-md
    ring-2 ring-white
    dark:ring-gray-900
  "
          >
            {user?.profileImage ? (
              <img
                src={user.profileImage}
                alt={user?.fullName || "User"}
                className="h-full w-full object-cover"
              />
            ) : (
              initials
            )}
          </div>

          {/* Online indicator */}
          <span
            className="
              absolute bottom-0 right-0
              h-3 w-3
              rounded-full
              border-2 border-white
              bg-emerald-500
              dark:border-gray-900
            "
          />
        </div>

        {/* User Information */}
        <div className="hidden text-left sm:block">

          <p className="text-[11px] font-medium leading-4 text-gray-400 dark:text-gray-500">
            Welcome back 👋
          </p>

          <div className="flex items-center gap-1.5">

            <span
              className="
                max-w-[140px]
                truncate
                text-sm
                font-semibold
                text-gray-800
                dark:text-white
              "
            >
              {user?.fullName || "Admin"}
            </span>

            <ChevronDown
              size={16}
              strokeWidth={1.8}
              className={`
                text-gray-400
                transition-transform duration-200
                ${isOpen ? "rotate-180" : ""}
              `}
            />

          </div>
        </div>

        {/* Mobile arrow */}
        <ChevronDown
          size={17}
          className={`
            text-gray-400
            transition-transform
            sm:hidden
            ${isOpen ? "rotate-180" : ""}
          `}
        />
      </button>


      <Dropdown
        isOpen={isOpen}
        onClose={closeDropdown}
        className="
          absolute right-0 mt-3
          w-[290px]
          overflow-hidden
          rounded-2xl
          border border-gray-200
          bg-white
          p-0
          shadow-xl
          shadow-gray-200/40

          dark:border-gray-800
          dark:bg-gray-900
          dark:shadow-black/20
        "
      >


        <div
          className="
            border-b
            border-gray-100
            bg-gray-50/70
            px-4
            py-4
            dark:border-gray-800
            dark:bg-gray-800/40
          "
        >
          <div className="flex items-center gap-3">

            {/* Avatar */}
            <div
              className=" flex h-10 w-10 items-center justify-center
    overflow-hidden rounded-full   bg-gradient-to-br from-[#040404] via-[#171717] to-[#333333]
    text-sm font-semibold text-white shadow-md ring-2 ring-white
    dark:ring-gray-900
  "
            >
              {user?.profileImage ? (
                <img
                  src={user.profileImage}
                  alt={user?.fullName || "User"}
                  className="h-full w-full rounded-full object-cover"
                />
              ) : (
                initials
              )}
            </div>

            <div className="min-w-0">

              <h4
                className="
                  truncate
                  text-sm
                  font-semibold
                  text-gray-800
                  dark:text-white
                "
              >
                {user?.fullName || "Admin"}
              </h4>

              <p
                className="
                  mt-0.5
                  truncate
                  text-xs
                  text-gray-500
                  dark:text-gray-400
                "
              >
                {user?.email || "admin@example.com"}
              </p>

              {/* Role */}
              <div className="mt-1.5 flex items-center gap-1.5">

                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />

                <span className="text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                  {user?.role || "Administrator"}
                </span>

              </div>
            </div>
          </div>
        </div>

        <div className="p-2">

          <ul className="space-y-1">
            {/* Settings */}
            <li>
              <DropdownItem
                onItemClick={closeDropdown}
                tag="a"
                to="/setting"
                className="
                  group flex items-center gap-3
                  rounded-xl
                  px-3 py-2.5
                  text-sm font-medium
                  text-gray-700
                  transition
                  hover:bg-gray-100
                  dark:text-gray-300
                  dark:hover:bg-white/5
                "
              >
                <span
                  className="
                    flex h-9 w-9
                    items-center justify-center
                    rounded-lg
                    bg-gray-100
                    text-gray-500
                    transition
                    group-hover:bg-white
                    group-hover:text-teal-600
                    dark:bg-gray-800
                    dark:group-hover:bg-gray-700
                  "
                >
                  <Settings size={17} strokeWidth={1.8} />
                </span>

                <span className="flex-1">
                  <span className="block">General Settings</span>
                  <span className="block text-[11px] font-normal text-gray-400">
                    Manage application settings
                  </span>
                </span>
              </DropdownItem>
            </li>
          </ul>

          <div className="mt-2 border-t border-gray-100 pt-2 dark:border-gray-800">

            <button
              type="button"
              onClick={() => {
                closeDropdown();
                logout();
              }}
              className="
                group flex w-full items-center gap-3
                rounded-xl
                px-3 py-2.5
                text-sm font-medium
                text-red-500
                transition
                hover:bg-red-50
                dark:text-red-400
                dark:hover:bg-red-500/10
              "
            >
              <span
                className="
                  flex h-9 w-9
                  items-center justify-center
                  rounded-lg
                  bg-red-50
                  text-red-500
                  transition
                  group-hover:bg-red-100
                  dark:bg-red-500/10
                  dark:group-hover:bg-red-500/20
                "
              >
                <LogOut size={17} strokeWidth={1.8} />
              </span>

              <span className="flex-1 text-left">
                <span className="block">Sign Out</span>
                <span className="block text-[11px] font-normal text-red-400">
                  Sign out of your account
                </span>
              </span>
            </button>

          </div>
        </div>
      </Dropdown>
    </div>
  );
}

