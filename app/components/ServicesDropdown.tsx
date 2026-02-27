"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function ServicesDropdown() {
  const [open, setOpen] = useState(false);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);

  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const openMenu = () => {
    clearCloseTimer();
    setOpen(true);
  };

  const closeMenuWithDelay = () => {
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      setOpen(false);
    }, 220);
  };

  const handleLeave = (nextTarget: EventTarget | null) => {
    const targetNode = nextTarget as Node | null;

    if (
      targetNode &&
      (triggerRef.current?.contains(targetNode) ||
        contentRef.current?.contains(targetNode))
    ) {
      openMenu();
      return;
    }

    closeMenuWithDelay();
  };

  useEffect(() => {
    return () => clearCloseTimer();
  }, []);

  return (
    <li className="hm-item hm-services-item">
      <DropdownMenu open={open} onOpenChange={setOpen} modal={false}>
        <DropdownMenuTrigger asChild>
          <button
            ref={triggerRef}
            type="button"
            className="hm-link inline-flex items-center gap-1 border-0 bg-transparent py-1 transition-colors hover:text-emerald-600 data-[state=open]:text-emerald-600"
            onClick={(event) => event.preventDefault()}
            onPointerEnter={openMenu}
            onPointerLeave={(event) => handleLeave(event.relatedTarget)}
          >
            <span>Services</span>
            <i
              className={`fas fa-angle-down transition-transform duration-300 ${
                open ? "rotate-180" : ""
              }`}
            />
          </button>
        </DropdownMenuTrigger>

        <DropdownMenuContent
          ref={contentRef}
          side="bottom"
          align="center"
          sideOffset={6}
          className="w-72 rounded-xl border-emerald-100/80 p-1.5 shadow-xl data-[state=open]:animation-duration-[240ms] data-[state=closed]:animation-duration-[180ms]"
          onPointerEnter={openMenu}
          onPointerLeave={(event) => handleLeave(event.relatedTarget)}
        >
          <DropdownMenuItem asChild>
            <Link href="/pricing">All Services</Link>
          </DropdownMenuItem>

          <DropdownMenuSeparator />

          <DropdownMenuSub>
            <DropdownMenuSubTrigger>Instagram Services</DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              <DropdownMenuItem asChild>
                <Link href="/buy-instagram-followers">
                  Buy Instagram Followers
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/buy-instagram-likes">Buy Instagram Likes</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/buy-instagram-comments">
                  Buy Instagram Comments
                </Link>
              </DropdownMenuItem>
            </DropdownMenuSubContent>
          </DropdownMenuSub>

          <DropdownMenuSub>
            <DropdownMenuSubTrigger>TikTok Services</DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              <DropdownMenuItem asChild>
                <Link href="/buy-tiktok-followers">Buy TikTok Followers</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/buy-tiktok-likes">Buy TikTok Likes</Link>
              </DropdownMenuItem>
            </DropdownMenuSubContent>
          </DropdownMenuSub>

          <DropdownMenuSub>
            <DropdownMenuSubTrigger>YouTube Services</DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              <DropdownMenuItem asChild>
                <Link href="/buy-youtube-views">Buy YouTube Views</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/buy-youtube-subscribers">
                  Buy YouTube Subscribers
                </Link>
              </DropdownMenuItem>
            </DropdownMenuSubContent>
          </DropdownMenuSub>

          <DropdownMenuSub>
            <DropdownMenuSubTrigger>Spotify Services</DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              <DropdownMenuItem asChild>
                <Link href="/buy-spotify-plays">Buy Spotify Plays</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/buy-spotify-followers">Buy Spotify Followers</Link>
              </DropdownMenuItem>
            </DropdownMenuSubContent>
          </DropdownMenuSub>
        </DropdownMenuContent>
      </DropdownMenu>
    </li>
  );
}
