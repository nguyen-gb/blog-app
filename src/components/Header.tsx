"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Search, Filter, LogOut, Menu, X } from "lucide-react";
import Image from "next/image";
import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";

import authApi from "@/apis/auth.api";
import path from "@/constants/path";
import { getProfileFromLS } from "@/utils/auth";
import { User } from "@/types/user.type";

export default function Header() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const [profile, setProfile] = useState<User | null>(null);
  const [searchText, setSearchText] = useState(
    searchParams.get("search") || ""
  );
  const [openFilter, setOpenFilter] = useState(false);
  const [openUser, setOpenUser] = useState(false);
  const [openMenu, setOpenMenu] = useState(false);
  const [mounted, setMounted] = useState(false);

  const filterRef = useRef<HTMLDivElement>(null);
  const userRef = useRef<HTMLDivElement>(null);

  const AUTH_ROUTES: string[] = [path.login, path.signUp];
  const hideHeader = AUTH_ROUTES.includes(pathname);

  const logoutMutation = useMutation({
    mutationFn: () => authApi.logout(),
  });

  const handleSearchKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      const params = new URLSearchParams(searchParams.toString());
      if (searchText) params.set("search", searchText);
      else params.delete("search");
      router.push("/?" + params.toString());
    }
  };

  const handleFilterSelect = (days: number) => {
    const params = new URLSearchParams(searchParams.toString());
    if (days === 0) params.delete("days");
    else params.set("days", days.toString());
    router.push("/?" + params.toString());
    setOpenFilter(false);
  };

  const handleLogout = () => {
    logoutMutation.mutate(undefined, {
      onSuccess: () => {
        localStorage.removeItem("profile");
        router.push(path.login);
      },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      onError: (error: any) => {
        toast.error(error.response?.data?.message || "Logout failed");
      },
    });
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (filterRef.current && !filterRef.current.contains(e.target as Node)) {
        setOpenFilter(false);
      }
      if (userRef.current && !userRef.current.contains(e.target as Node)) {
        setOpenUser(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    setProfile(getProfileFromLS());
  }, []);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || hideHeader) return null;

  return (
    <header className="bg-background text-foreground shadow-md relative">
      <div className="max-w-6xl mx-auto flex items-center justify-between p-4">
        <Link href="/" className="text-xl font-bold text-primary">
          NHub
        </Link>

        <div className="flex-1 flex items-center justify-center gap-2 mx-3">
          <div className="relative flex-1 max-w-md">
            <input
              type="text"
              placeholder="Search..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              onKeyDown={handleSearchKey}
              className="w-full pl-9 pr-3 py-2 rounded-lg bg-foreground/10 text-foreground placeholder-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <Search className="absolute left-2 top-2.5 w-5 h-5 text-foreground/60" />
          </div>

          <div
            className="relative group"
            ref={filterRef}
            onClick={() => setOpenFilter((prev) => !prev)}
          >
            <button className="p-2 rounded-lg hover:bg-foreground/10 transition cursor-pointer">
              <Filter className="w-5 h-5 text-foreground" />
            </button>
            <div className="absolute right-0 sm:left-0 w-36 h-2 bg-transparent"></div>
            <div
              className={`absolute right-0 sm:left-0 mt-2 w-36 bg-background border border-foreground/20 rounded-lg shadow-lg overflow-hidden z-10 ${
                openFilter ? "block" : "hidden group-hover:block"
              }`}
            >
              {[1, 7, 30].map((days) => (
                <button
                  key={days}
                  onClick={() => handleFilterSelect(days)}
                  className="w-full text-left px-4 py-2 hover:bg-foreground/10 transition cursor-pointer"
                >
                  Last {days} day{days > 1 ? "s" : ""}
                </button>
              ))}
              <button
                onClick={() => handleFilterSelect(0)}
                className="w-full text-left px-4 py-2 hover:bg-foreground/10 transition cursor-pointer"
              >
                Clear
              </button>
            </div>
          </div>
        </div>

        <div
          className="hidden sm:flex items-center gap-2 relative group cursor-pointer"
          ref={userRef}
          onClick={() => setOpenUser((p) => !p)}
        >
          <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-primary">
            <Image src="/avatar.svg" alt="avatar" width={32} height={32} />
          </div>
          <span className="font-medium">{profile?.fullname}</span>
          <div className="absolute top-0 left-0 w-32 h-10 bg-transparent"></div>
          <div
            className={`absolute top-10 left-0 w-32 border-foreground/20 border rounded-lg shadow-lg overflow-hidden z-10 bg-background ${
              openUser ? "block" : "hidden group-hover:block"
            }`}
          >
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 w-full px-4 py-2 text-left hover:bg-foreground/10 cursor-pointer"
            >
              <LogOut className="w-4 h-4" /> Logout
            </button>
          </div>
        </div>

        <button
          onClick={() => setOpenMenu(true)}
          className="sm:hidden p-2 rounded-lg hover:bg-foreground/10"
        >
          <Menu className="w-6 h-6" />
        </button>
      </div>

      <div
        className={`fixed inset-0 z-50 transition-opacity duration-300 ${
          openMenu ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <div
          className="absolute inset-0 bg-black/40"
          onClick={() => setOpenMenu(false)}
        ></div>

        <div
          className={`absolute top-0 right-0 w-64 h-full bg-background shadow-lg transition-transform duration-300 ${
            openMenu ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between p-4 border-b border-foreground/20">
            <span className="text-primary text-lg font-bold">NHub</span>
            <button
              onClick={() => setOpenMenu(false)}
              className="p-2 hover:bg-foreground/10 rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="p-4 flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <Image src="/avatar.svg" alt="avatar" width={32} height={32} />
              <span className="font-medium">{profile?.fullname}</span>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-2 py-2 text-left hover:bg-foreground/10 cursor-pointer rounded-md"
            >
              <LogOut className="w-4 h-4" /> Logout
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
