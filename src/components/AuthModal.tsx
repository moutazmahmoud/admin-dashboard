import React from "react";

type AuthModalProps = {
  title?: string;
  description?: string;
  buttonText: string;
  onClick: () => void;
  children: React.ReactNode;
  topChildren?: React.ReactNode;
  bottomChildren?: React.ReactNode;
  buttonDisabled?: boolean;
};

/** Shared frame for the sign-in / sign-up / reset forms. */
const AuthModal = ({
  children,
  title,
  description,
  buttonText,
  onClick,
  topChildren,
  bottomChildren,
  buttonDisabled,
}: AuthModalProps) => (
  <div>
    {title && <h1 className="text-[28px] font-semibold tracking-tight text-ink">{title}</h1>}
    {description && <p className="mb-8 mt-2 text-[14.5px] text-ink-muted">{description}</p>}
    {topChildren}
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (!buttonDisabled) onClick();
      }}
    >
      {children}
      <button type="submit" disabled={buttonDisabled} className="btn-primary mt-2 h-11 w-full">
        {buttonText}
      </button>
    </form>
    {bottomChildren}
  </div>
);

export default AuthModal;
