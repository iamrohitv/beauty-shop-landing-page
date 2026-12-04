interface TopBarProps {
  onSignUpClick: () => void;
}

function SocialCircle({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <a
      href="#newsletter"
      aria-label={label}
      className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-[#1C3E22] transition-transform duration-200 hover:scale-110"
    >
      {children}
    </a>
  );
}

export function TopBar({ onSignUpClick }: TopBarProps) {
  return (
    <div className="bg-[#1C3E22] text-white">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-2 px-4 py-2 text-[11px] sm:px-6 sm:text-[12px]">
        <div className="hidden items-center gap-1.5 text-white/90 md:flex">
          <span>Call Us :</span>
          <a href="tel:+123456789" className="font-medium hover:underline">
            +123-456-789
          </a>
        </div>

        <p className="mx-auto text-center text-white/90 md:mx-0">
          Sign up and GET 20% OFF for your first order.{' '}
          <button
            type="button"
            onClick={onSignUpClick}
            className="font-semibold text-white underline underline-offset-2 transition-colors hover:text-[#E5C687]"
          >
            Sign up now
          </button>
        </p>

        <div className="hidden items-center gap-1.5 sm:flex">
          <SocialCircle label="Facebook">
            <svg viewBox="0 0 24 24" className="h-3 w-3 fill-current" aria-hidden="true">
              <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
            </svg>
          </SocialCircle>
          <SocialCircle label="X">
            <svg viewBox="0 0 24 24" className="h-2.5 w-2.5 fill-current" aria-hidden="true">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </SocialCircle>
          <SocialCircle label="Pinterest">
            <svg viewBox="0 0 24 24" className="h-3 w-3 fill-current" aria-hidden="true">
              <path d="M12 2a10 10 0 0 0-3.64 19.31c-.1-.82-.19-2.08.04-2.97l1.39-5.88s-.35-.71-.35-1.76c0-1.65.96-2.88 2.15-2.88 1.01 0 1.5.76 1.5 1.67 0 1.02-.65 2.54-.98 3.95-.28 1.18.59 2.14 1.75 2.14 2.1 0 3.72-2.22 3.72-5.42 0-2.83-2.04-4.81-4.95-4.81-3.37 0-5.35 2.53-5.35 5.14 0 1.02.39 2.11.88 2.7a.35.35 0 0 1 .08.34l-.33 1.35c-.05.22-.17.27-.4.16-1.48-.69-2.41-2.85-2.41-4.59 0-3.74 2.72-7.17 7.83-7.17 4.11 0 7.31 2.93 7.31 6.84 0 4.08-2.57 7.37-6.14 7.37-1.2 0-2.33-.62-2.71-1.36l-.74 2.81c-.27 1.03-1 2.32-1.49 3.11A10 10 0 1 0 12 2z" />
            </svg>
          </SocialCircle>
          <SocialCircle label="Instagram">
            <svg viewBox="0 0 24 24" className="h-3 w-3 fill-current" aria-hidden="true">
              <path d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9zm9.75 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />
            </svg>
          </SocialCircle>
          <SocialCircle label="YouTube">
            <svg viewBox="0 0 24 24" className="h-3 w-3 fill-current" aria-hidden="true">
              <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.75 12 4.75 12 4.75s-5.93 0-7.64.49A2.75 2.75 0 0 0 2.42 7.19C1.94 8.91 1.94 12.5 1.94 12.5s0 3.59.48 5.31a2.75 2.75 0 0 0 1.94 1.95c1.71.49 7.64.49 7.64.49s5.93 0 7.64-.49a2.75 2.75 0 0 0 1.94-1.95c.48-1.72.48-5.31.48-5.31s0-3.59-.48-5.31zM10 15.5v-6l5.2 3-5.2 3z" />
            </svg>
          </SocialCircle>
        </div>
      </div>
    </div>
  );
}
