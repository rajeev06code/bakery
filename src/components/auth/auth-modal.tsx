
"use client";

import { useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { LoginForm } from "./login-form";
import { SignupForm } from "./signup-form";

interface AuthModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AuthModal({ open, onOpenChange }: AuthModalProps) {
  const [isLoginView, setIsLoginView] = useState(true);

  const toggleView = () => {
    setIsLoginView(!isLoginView);
  };
  
  const handleOpenChange = (isOpen: boolean) => {
    onOpenChange(isOpen);
    // Reset to login view when modal is closed
    if (!isOpen) {
      setTimeout(() => {
        setIsLoginView(true);
      }, 300);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-md">
        {isLoginView ? (
          <LoginForm onSwitchToSignup={toggleView} />
        ) : (
          <SignupForm onSwitchToLogin={toggleView} />
        )}
      </DialogContent>
    </Dialog>
  );
}
