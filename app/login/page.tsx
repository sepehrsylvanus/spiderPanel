"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useMemo, useState } from "react";

type AuthTab = "signin" | "signup";

export default function LoginPage() {
  const [activeTab, setActiveTab] = useState<AuthTab>(() =>
    typeof window !== "undefined" && window.location.hash === "#signup"
      ? "signup"
      : "signin",
  );
  const [showSignInPassword, setShowSignInPassword] = useState(false);
  const [showSignUpPassword, setShowSignUpPassword] = useState(false);
  const [showSignUpConfirmPassword, setShowSignUpConfirmPassword] =
    useState(false);

  const heading = useMemo(() => {
    if (activeTab === "signup") {
      return {
        title: "Sign up to",
        accent: "Morethanpanel!",
      };
    }

    return {
      title: "Join Now",
      accent: "Grow Faster, Engage Better!",
    };
  }, [activeTab]);

  const handleSignIn = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  const handleSignUp = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  const switchTab = (tab: AuthTab) => {
    setActiveTab(tab);
    window.history.replaceState(
      null,
      "",
      tab === "signup" ? "#signup" : "#signin",
    );
  };

  return (
    <main className="min-h-screen bg-white text-gray-900">
      <section className="grid min-h-screen grid-cols-1 lg:grid-cols-[minmax(320px,1fr)_minmax(540px,1fr)]">
        <div
          className="relative flex min-h-70 flex-col justify-between bg-[#d9ccb4] bg-cover bg-center px-6 py-8"
          style={{
            backgroundImage:
              'linear-gradient(rgba(217, 204, 180, 0.42), rgba(217, 204, 180, 0.72)), url("https://images.unsplash.com/photo-1636067362957-67d7a8042b12?auto=format&fit=crop&w=1200&q=80")',
          }}
        >
          <div className="inline-flex size-21.5 items-center justify-center overflow-hidden rounded-full border border-gray-900/10 bg-white/65">
            <Image
              src="https://storage.perfectcdn.com/966zjr/mtz5m4g6njhi1apj.png"
              alt="morethanpanel.com"
              width={90}
              height={90}
              className="size-full object-cover"
              priority
            />
          </div>
          <p className="m-0 text-[27px] font-medium leading-[1.4] text-white [text-shadow:0_2px_10px_rgba(0,0,0,0.45)]">
            © Copyright 2025 | All Rights Reserved | Powered by Morethanpanel
          </p>
        </div>

        <div className="flex justify-center bg-[#f6f7fb] px-3 pb-8.5 pt-6.5 md:px-5.5 md:py-13">
          <div className="relative w-full max-w-155 lg:max-w-117.5">
            <div className="mb-3.5 flex flex-wrap items-center gap-1.5 text-sm text-slate-900 md:gap-2 md:text-[29px]">
              <span>Excellent</span>
              <strong className="font-extrabold">4.7</strong>
              <span>out of 5</span>
              <span className="ml-0.5 tracking-[1px] text-[#f4c33e]">
                ★ ★ ★ ★ ☆
              </span>
              <span className="font-bold text-gray-800">Trustpilot</span>
            </div>

            <button
              type="button"
              className="mt-2 inline-flex h-11 items-center gap-2 rounded-full bg-[#ececef] px-4 text-[23px] text-[#7a7d84] md:absolute md:right-0 md:-top-0.5 md:mt-0"
              aria-label="Go back"
            >
              ‹<span className="text-base font-medium">Back</span>
            </button>

            <h1 className="m-0 text-[clamp(30px,8vw,42px)] font-bold leading-[1.05] tracking-[-0.4px] md:text-[clamp(48px,4vw,54px)]">
              {heading.title}
              <span className="block text-[#2ea061]">{heading.accent}</span>
            </h1>

            <div
              className="mt-4.5 grid grid-cols-2 rounded-[18px] bg-[linear-gradient(90deg,#33c186_0%,#2ca66a_100%)] p-0.75"
              role="tablist"
              aria-label="Authentication tabs"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "signin"}
                className={`cursor-pointer rounded-[15px] border-0 px-2.5 py-2.75 text-lg font-semibold text-emerald-50 md:px-2.5 md:py-4.25 md:text-[26px] ${
                  activeTab === "signin"
                    ? "bg-white text-gray-900 shadow-[0_2px_12px_rgba(15,23,42,0.12)]"
                    : "bg-transparent"
                }`}
                onClick={() => switchTab("signin")}
              >
                Sign in
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "signup"}
                className={`cursor-pointer rounded-[15px] border-0 px-2.5 py-2.75 text-lg font-semibold text-emerald-50 md:px-2.5 md:py-4.25 md:text-[26px] ${
                  activeTab === "signup"
                    ? "bg-white text-gray-900 shadow-[0_2px_12px_rgba(15,23,42,0.12)]"
                    : "bg-transparent"
                }`}
                onClick={() => switchTab("signup")}
              >
                Sign up
              </button>
            </div>

            {activeTab === "signin" ? (
              <form
                className="mt-5 grid gap-3"
                onSubmit={handleSignIn}
                id="signin"
              >
                <label className="grid gap-2.25 text-xl font-bold text-gray-900 md:text-[31px]">
                  Username
                  <input
                    type="text"
                    name="username"
                    autoComplete="username"
                    required
                    className="w-full rounded-xl border-0 bg-[#eff0f2] px-3.5 py-3.5 text-base text-gray-900 outline-none focus:shadow-[inset_0_0_0_2px_rgba(46,160,97,0.45)] md:rounded-2xl md:px-4.5 md:py-4.5 md:text-[26px]"
                  />
                </label>

                <label className="grid gap-2.25 text-xl font-bold text-gray-900 md:text-[31px]">
                  Password
                  <div className="relative">
                    <input
                      type={showSignInPassword ? "text" : "password"}
                      name="password"
                      autoComplete="current-password"
                      required
                      className="w-full rounded-xl border-0 bg-[#eff0f2] px-3.5 py-3.5 pr-14.5 text-base text-gray-900 outline-none focus:shadow-[inset_0_0_0_2px_rgba(46,160,97,0.45)] md:rounded-2xl md:px-4.5 md:py-4.5 md:text-[26px]"
                    />
                    <button
                      type="button"
                      className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer border-0 bg-transparent text-2xl opacity-[0.58]"
                      onClick={() => setShowSignInPassword((prev) => !prev)}
                      aria-label="Toggle password visibility"
                    >
                      {showSignInPassword ? "🙈" : "👁"}
                    </button>
                  </div>
                </label>

                <div
                  className="mt-1.25 grid min-h-24.5 grid-cols-[auto_1fr_auto] items-center gap-3 rounded-lg border border-[#d6d9df] bg-white px-3.5 py-3"
                  role="group"
                  aria-label="captcha placeholder"
                >
                  <div className="size-7 rounded-md border-2 border-[#b5bac4]" />
                  <span className="text-lg text-gray-800 md:text-[32px]">
                    I am human
                  </span>
                  <div className="grid justify-items-end text-xs text-slate-700 md:text-[22px]">
                    <strong>hCaptcha</strong>
                    <small className="text-xs text-gray-500 md:text-[18px]">
                      Privacy • Terms
                    </small>
                  </div>
                </div>

                <div className="mt-0.75 flex items-center justify-between gap-3.5">
                  <label className="inline-flex items-center gap-2.5 text-lg font-bold text-gray-800 md:text-[33px]">
                    <input type="checkbox" name="remember" className="size-6" />
                    Remember me
                  </label>
                  <Link
                    href="/resetpassword"
                    className="text-lg font-bold text-[#2ea061] no-underline md:text-[32px]"
                  >
                    Forgot password?
                  </Link>
                </div>

                <div className="mt-1 grid grid-cols-1 gap-2 md:grid-cols-2">
                  <button
                    type="submit"
                    className="inline-flex min-h-16.75 cursor-pointer items-center justify-center gap-2.5 rounded-[18px] border-0 bg-[linear-gradient(90deg,#39c98d_0%,#1f6f53_100%)] text-lg font-semibold text-white md:text-[34px]"
                  >
                    Sign in
                  </button>

                  <button
                    type="button"
                    className="inline-flex min-h-16.75 cursor-pointer items-center justify-center gap-2.5 rounded-[18px] border border-[#e2e5ec] bg-[#f2f3f6] text-lg font-semibold text-gray-800 md:text-[34px]"
                  >
                    <span className="font-extrabold text-[#2ea061]">G</span>
                    Sign in with Google
                  </button>
                </div>

                <p className="m-[6px_0_0] inline-flex min-h-13.75 items-center justify-center rounded-2xl border border-[#e4e7ee] px-3.75 text-center text-lg text-gray-900 md:text-[31px]">
                  Do not have an account?{" "}
                  <button
                    type="button"
                    onClick={() => switchTab("signup")}
                    className="cursor-pointer border-0 bg-transparent p-0 font-medium text-[#2ea061]"
                  >
                    Sign up
                  </button>
                </p>
              </form>
            ) : (
              <form
                className="mt-5 grid gap-3"
                onSubmit={handleSignUp}
                id="signup"
              >
                <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
                  <label className="grid gap-2.25 text-xl font-bold text-gray-900 md:text-[31px]">
                    Username
                    <input
                      type="text"
                      name="registerUsername"
                      autoComplete="username"
                      required
                      className="w-full rounded-xl border-0 bg-[#eff0f2] px-3.5 py-3.5 text-base text-gray-900 outline-none focus:shadow-[inset_0_0_0_2px_rgba(46,160,97,0.45)] md:rounded-2xl md:px-4.5 md:py-4.5 md:text-[26px]"
                    />
                  </label>
                  <label className="grid gap-2.25 text-xl font-bold text-gray-900 md:text-[31px]">
                    Email
                    <input
                      type="email"
                      name="email"
                      autoComplete="email"
                      required
                      className="w-full rounded-xl border-0 bg-[#eff0f2] px-3.5 py-3.5 text-base text-gray-900 outline-none focus:shadow-[inset_0_0_0_2px_rgba(46,160,97,0.45)] md:rounded-2xl md:px-4.5 md:py-4.5 md:text-[26px]"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
                  <label className="grid gap-2.25 text-xl font-bold text-gray-900 md:text-[31px]">
                    Password
                    <div className="relative">
                      <input
                        type={showSignUpPassword ? "text" : "password"}
                        name="registerPassword"
                        autoComplete="new-password"
                        required
                        className="w-full rounded-xl border-0 bg-[#eff0f2] px-3.5 py-3.5 pr-14.5 text-base text-gray-900 outline-none focus:shadow-[inset_0_0_0_2px_rgba(46,160,97,0.45)] md:rounded-2xl md:px-4.5 md:py-4.5 md:text-[26px]"
                      />
                      <button
                        type="button"
                        className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer border-0 bg-transparent text-2xl opacity-[0.58]"
                        onClick={() => setShowSignUpPassword((prev) => !prev)}
                        aria-label="Toggle password visibility"
                      >
                        {showSignUpPassword ? "🙈" : "👁"}
                      </button>
                    </div>
                  </label>

                  <label className="grid gap-2.25 text-xl font-bold text-gray-900 md:text-[31px]">
                    Confirm password
                    <div className="relative">
                      <input
                        type={showSignUpConfirmPassword ? "text" : "password"}
                        name="confirmPassword"
                        autoComplete="new-password"
                        required
                        className="w-full rounded-xl border-0 bg-[#eff0f2] px-3.5 py-3.5 pr-14.5 text-base text-gray-900 outline-none focus:shadow-[inset_0_0_0_2px_rgba(46,160,97,0.45)] md:rounded-2xl md:px-4.5 md:py-4.5 md:text-[26px]"
                      />
                      <button
                        type="button"
                        className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer border-0 bg-transparent text-2xl opacity-[0.58]"
                        onClick={() =>
                          setShowSignUpConfirmPassword((prev) => !prev)
                        }
                        aria-label="Toggle confirm password visibility"
                      >
                        {showSignUpConfirmPassword ? "🙈" : "👁"}
                      </button>
                    </div>
                  </label>
                </div>

                <div className="mt-1 grid grid-cols-1 gap-2 md:grid-cols-2">
                  <button
                    type="submit"
                    className="inline-flex min-h-16.75 cursor-pointer items-center justify-center gap-2.5 rounded-[18px] border-0 bg-[linear-gradient(90deg,#39c98d_0%,#1f6f53_100%)] text-lg font-semibold text-white md:text-[34px]"
                  >
                    Register
                  </button>

                  <button
                    type="button"
                    className="inline-flex min-h-16.75 cursor-pointer items-center justify-center gap-2.5 rounded-[18px] border border-[#e2e5ec] bg-[#f2f3f6] text-lg font-semibold text-gray-800 md:text-[34px]"
                  >
                    <span className="font-extrabold text-[#2ea061]">G</span>
                    Sign up with Google
                  </button>
                </div>

                <p className="m-[6px_0_0] inline-flex min-h-13.75 items-center justify-center rounded-2xl border border-[#e4e7ee] px-3.75 text-center text-lg text-gray-900 md:text-[31px]">
                  Already have an account?{" "}
                  <button
                    type="button"
                    onClick={() => switchTab("signin")}
                    className="cursor-pointer border-0 bg-transparent p-0 font-medium text-[#2ea061]"
                  >
                    Sign in
                  </button>
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
